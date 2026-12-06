import BaseComponent from '../client/lib/BaseComponent.js';

/**
 * One set of a project page's photos, one at a time; a page has one of these
 * per set, one under the other. Every photo is in the HTML; `index` says which
 * is the current one, and the stylesheet shows only that. The chevrons, the
 * dots (one per photo; one tab stop, the arrow keys, Home and End move along
 * them), a swipe on the photo (touch) and the left / right arrow keys move
 * through them; the chevron that leads nowhere is not printed, so the first
 * photo has no "previous" and the last no "next". The next photo is loaded
 * ahead, and the two after the current one once the visitor has stepped. A
 * click on the photo's left third steps back and on its right third
 * on; a click on its middle third opens it in
 * the full view (client/gallery.js), which steps through the set and moves
 * this one with it (goTo()).
 * Until this class is defined (JavaScript off, or the script still loading)
 * the photos are simply one under the other: project-slides.css, :defined.
 */
class ProjectSlides extends BaseComponent {
    template = 'components/project-slides.html';
    static props = {
        images: [], // the set's photos in order, as server/content.js shapes them (JSON)
        label: '', // the list's name for assistive technology
        eager: false, // the set at the top of the page: its first two photos load with the page
    };
    static events = [];
    // index: the current photo. The server renders the first.
    // near: the set has come on screen, so its current photo and the next load now. Only the
    // set at the top of the page loads them with the page (`eager`).
    state = { index: 0, near: false };
    // When a swipe last moved the set (the click that may follow it opens nothing).
    swiped = -Infinity;
    touch = null;

    connectedCallback() {
        this.addEventListener('click', e => this.click(e), { signal: this.signal });
        this.addEventListener('keydown', e => this.dotKey(e), { signal: this.signal });
        this.addEventListener('pointerdown', e => this.press(e), { signal: this.signal });
        this.addEventListener('pointerup', e => this.release(e), { signal: this.signal });
        this.addEventListener('pointercancel', () => { this.touch = null; }, { signal: this.signal });
        window.addEventListener('keydown', e => this.key(e), { signal: this.signal });
        window.addEventListener('scroll', () => this.scrolled(), { passive: true, signal: this.signal });
        super.connectedCallback();
    }

    click(e) {
        // The click that ends a swipe opens nothing (client/gallery.js leaves a click it finds prevented).
        if (e.target.closest('.frame') && performance.now() - this.swiped < 500) {
            e.preventDefault();
            return;
        }
        // A click of the mouse (detail 1 and up; Enter or the space bar on a button make one of 0) hands
        // focus to nothing, so it leaves no ring and nothing that keeps the chevrons shown.
        const pointer = e.detail > 0;
        const dot = e.target.closest('.dot');
        if (dot) {
            this.goTo(Number(dot.dataset.index), pointer);
            return;
        }
        const action = e.target.closest('[data-action]')?.dataset.action;
        if (action) {
            this.go(action === 'prev' ? -1 : 1, pointer);
            return;
        }
        // The photo's thirds (6 Dec 2026, the owner: "the hit area of the arrows is supposed to be 1/3 width
        // on the right (full height) for next, 1/3 on the left (full height) for previous, and the center
        // 1/3 for lightbox mode"): a plain click or tap on the photo's left third steps back and on its
        // right third on, over its whole height, where there is a photo to step to. The middle third, and
        // a side third that leads nowhere (the first photo's left, the last photo's right), is left to the
        // full view, which opens nothing for a click it finds prevented.
        const frame = e.target.closest('.frame');
        if (!frame || !pointer || e.button || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
        const { left, width } = frame.getBoundingClientRect();
        const at = (e.clientX - left) / width;
        const step = at < 1 / 3 ? -1 : at > 2 / 3 ? 1 : 0;
        const to = this.state.index + step;
        if (!step || to < 0 || to >= this.state.images.length) return;
        e.preventDefault();
        this.go(step, true);
    }

    // The dots from the keyboard: left / right the photo before and after, Home and End the first and
    // the last; handled here, so the window's own left / right (key()) does not move the set again.
    dotKey(e) {
        if (!e.target.closest?.('.dot') || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
        const to = { ArrowLeft: this.state.index - 1, ArrowRight: this.state.index + 1, Home: 0, End: this.state.images.length - 1 }[e.key];
        if (to === undefined) return;
        e.preventDefault();
        this.goTo(to);
    }

    // A swipe on the photo with a finger: sideways, by 40px or more and more sideways than up or down,
    // steps to the next or the previous photo when the finger lifts (the page scrolls as ever with a
    // swipe up or down: project-slides.css gives the photo `touch-action: pan-y pinch-zoom`).
    press(e) {
        this.touch = e.pointerType === 'touch' && e.isPrimary && e.target.closest('.frame') ? { x: e.clientX, y: e.clientY } : null;
    }

    release(e) {
        const from = this.touch;
        this.touch = null;
        if (!from || e.pointerType !== 'touch') return;
        const dx = e.clientX - from.x;
        const dy = e.clientY - from.y;
        if (Math.abs(dx) < 40 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
        this.swiped = performance.now();
        this.go(dx < 0 ? 1 : -1);
    }

    // Left / right, unless a modifier makes it the browser's own shortcut (Alt+Left is "back"),
    // and only for the set that is on screen: every set on the page hears the key.
    key(e) {
        if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        if (!this.onScreen()) return;
        this.go(e.key === 'ArrowLeft' ? -1 : 1);
    }

    // The set on screen is the one with the most of itself in the window below the page's header
    // (`--head`, client/site.css), the first of two with as much. To count at all a set must
    // cover the middle of that part of the window or be more than half in view: where each set
    // fills the window that is the one in the middle, and none while the project's information
    // is there instead; where the sets are short and stand one under the other beside the
    // information, a set that ends above the middle still has the keys.
    onScreen() {
        const head = parseFloat(getComputedStyle(this).getPropertyValue('--head')) || 0;
        const middle = (head + innerHeight) / 2;
        const inView = (el) => {
            const { top, bottom, height } = el.getBoundingClientRect();
            const shown = Math.min(bottom, innerHeight) - Math.max(top, head);
            return (top <= middle && middle < bottom) || shown > height / 2 ? shown : 0;
        };
        const mine = inView(this);
        if (mine <= 0) return false;
        for (const other of document.querySelectorAll('project-slides')) {
            if (other === this) continue;
            const theirs = inView(other);
            const before = Boolean(other.compareDocumentPosition(this) & Node.DOCUMENT_POSITION_FOLLOWING);
            if (theirs > mine || (theirs === mine && before)) return false;
        }
        return true;
    }

    // The page scrolled: once any of this set is in the window, its current photo and the next
    // may load. A set the page jumps past (a link to the information, a reload further down)
    // stays as it was.
    scrolled() {
        if (this.state.eager || this.state.near) return;
        const { top, bottom } = this.getBoundingClientRect();
        if (top < innerHeight && bottom > 0) this.setState({ near: true });
    }

    // The full view moves the set to the photo it shows.
    goTo(index, pointer = false) {
        this.go(index - this.state.index, pointer);
    }

    go(step, pointer = false) {
        const index = Math.min(this.state.images.length - 1, Math.max(0, this.state.index + step));
        if (index === this.state.index) return;
        // A focused chevron leaves with its photo, however the photo was changed (the chevron
        // itself, or an arrow key while it had focus): focus goes to the same chevron of the
        // new photo, or to the other one at either end. A focused dot hands focus to the
        // current dot of the new photo. After a click of the mouse focus is let go instead.
        const focused = this.contains(document.activeElement) ? document.activeElement : null;
        this.setState({ index, near: true });
        if (focused && pointer) focused.blur();
        else if (focused?.classList.contains('dot')) this.querySelector('.current .dot[aria-current="true"]')?.focus();
        else if (focused) (this.querySelector(`.current .${step < 0 ? 'prev' : 'next'}`) ?? this.querySelector('.current .arrow'))?.focus();
    }
}

customElements.define('project-slides', ProjectSlides);
