import BaseComponent from '../client/lib/BaseComponent.js';

/**
 * The home page: the grid of thumbnails and the index list, both rendered from
 * one list of projects, filtered by tag. The active tags live in the URL
 * (?filter=a,b) and in `filter`; a change is one setState, and the morph
 * removes only the cells and rows that stop matching. Pointing at a thumbnail
 * or a row, or focus in either, highlights both: the row (purple title,
 * chevron) and the thumbnail (a stronger shadow, where the device can hover);
 * from 720px up the stylesheet also slides that row's texts that are too long
 * for their column, off the same `on` class, with no script.
 * From 720px each column scrolls on its own with the browser's scroll bar, and
 * the page's own keys (Page Up / Down, Home, End, the arrows, the space bar),
 * pressed with nothing focused, scroll the column under the pointer. When the
 * pointer, or keyboard focus, rests on a row or a thumbnail for `rest` ms and the
 * other column does not show that project, the other column glides to it.
 * Static pages never carry ?filter, so the first render matches the server's;
 * a filter in the URL is applied right after it.
 */
class ProjectIndex extends BaseComponent {
    template = 'components/project-index.html';
    static props = {
        projects: [], // every published project in list order, as server/content.js shapes it (JSON)
        filter: [], // the active tags; static pages leave it empty and the URL sets it
        match: 'any', // 'any': a project shows with at least one active tag; 'all': with every one
        rest: 150, // ms the pointer or focus rests on a project before the other column glides to it (INDEX_REST in site.config.js)
    };
    static events = [];
    // hover: the project whose row and thumbnail are highlighted (pointer on either, or focus).
    state = { hover: '' };
    // The project whose row or cell the pointer is on ('' when it is outside the list): not state, it renders nothing.
    under = '';
    // The pending rest: its timer, and the row or cell it is for ('row:<slug>', 'cell:<slug>').
    resting = 0;
    restAt = '';
    // True from a scroll this script made until the pointer next really moves: meanwhile the content that passes under a
    // pointer standing still (Chromium sends mouseover for it) does not take the highlight.
    held = false;
    // Where the last pointermove in the index was: a move to the same place is none.
    lastX = NaN;
    lastY = NaN;
    // The columns the visitor set moving (the wheel or two fingers on a trackpad over it, a key handed to it, a press on its
    // bar), each until it has come to rest; and the timer of each, run again by every scroll event.
    driven = new Set();
    settling = new Map();

    connectedCallback() {
        this.addEventListener('click', e => this.click(e), { signal: this.signal });
        // A middle click in a row's room opens the project in a new tab, as on the title link; its press must not
        // start the browser's autoscroll there, which it does not start on a link either.
        this.addEventListener('mousedown', e => { if (e.button === 1 && this.roomLink(e)) e.preventDefault(); }, { signal: this.signal });
        this.addEventListener('auxclick', e => { if (e.button === 1) this.follow(e); }, { signal: this.signal });
        this.addEventListener('mouseover', (e) => {
            // `under` follows whatever is under the pointer, the content moving under a still pointer included; a pointer rest
            // whose project is no longer under the pointer comes to nothing (its `still()`), and a keyboard rest is not the
            // pointer's to end.
            this.under = slugOf(e.target);
            if (!this.held) this.point(e.target);
        }, { signal: this.signal });
        // Only a real movement of the pointer starts a rest (Chromium sends no pointermove when the content moves under it),
        // and not a finger: a touch screen never glides. A pointermove at the position of the last one the index saw is no
        // movement: a guard, from knowledge and not seen, for an engine that sends moves of its own after a scroll (WebKit is
        // said to). The position is forgotten when the pointer leaves the index, so coming back to the same spot counts.
        this.addEventListener('pointermove', (e) => {
            if (e.pointerType === 'touch') return;
            if (e.clientX === this.lastX && e.clientY === this.lastY) return;
            [this.lastX, this.lastY] = [e.clientX, e.clientY];
            if (this.held) { this.held = false; this.point(e.target); }
            const at = placeOf(e.target);
            if (at !== this.restAt) this.restOn(at, () => this.under === at.slice(at.indexOf(':') + 1));
        }, { signal: this.signal });
        this.addEventListener('wheel', (e) => { this.held = false; this.drive(e.target.closest?.('.scroll, .rows')); }, { passive: true, signal: this.signal });
        // A press on a column's own box (its scroll bar, or its padding), not on a row, a cell or a tag in it.
        this.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'touch' && e.target.matches?.('.scroll, .rows')) this.drive(e.target); }, { signal: this.signal });
        // Scroll events do not bubble; the index hears its columns' in the capture phase.
        this.addEventListener('scroll', e => this.scrolled(e.target), { capture: true, passive: true, signal: this.signal });
        this.addEventListener('mouseleave', () => { this.under = ''; this.lastX = this.lastY = NaN; this.unrest(); this.pointAt(''); this.column = null; }, { signal: this.signal });
        this.addEventListener('mouseover', e => { this.column = e.target.closest?.('project-index > section') ?? null; }, { signal: this.signal });
        window.addEventListener('keydown', e => this.key(e), { signal: this.signal });
        // Focus in a row or a cell highlights it; focus that lands on one of the two columns themselves (a key, a click on
        // a spot of the list that is no link or button) is no project's, and leaves the highlight with the pointer.
        // Keyboard focus (not a click's) that lands in one rests there like the pointer, and holds the highlight like a scroll
        // of the script's: the browser scrolls a column to the focused element, and what then passes under a pointer standing
        // still must not take the highlight from it, until the pointer really moves.
        this.addEventListener('focusin', (e) => {
            if (!e.target.closest?.('[data-slug]')) return;
            this.point(e.target);
            const at = placeOf(e.target);
            if (!e.target.matches(':focus-visible')) return;
            // Only where there is a pointer to end it: a screen that cannot hover sends no pointermove.
            if (matchMedia('(hover: hover)').matches) this.held = true;
            this.restOn(at, () => placeOf(document.activeElement) === at);
        }, { signal: this.signal });
        // Focus that leaves a row or a cell hands the highlight back to the pointer: to the project it is on, or to none when
        // it is outside the list, whatever focus goes to (a column, the page, another window). Not when focus goes to
        // another row or cell: its own focusin highlights that one. After the event: a morph that removes the focused row
        // fires focusout mid-morph, and a render must never start inside another; and a focusout from the browser runs its
        // microtask before the focusin that follows, while focus is on no element, so where focus is going is read from the
        // event, and once more from the page when the microtask runs.
        this.addEventListener('focusout', (e) => {
            const toRow = (el) => Boolean(el && this.contains(el) && slugOf(el));
            if (toRow(e.relatedTarget)) return;
            queueMicrotask(() => { if (!toRow(document.activeElement)) this.pointAt(this.under); });
        }, { signal: this.signal });
        // The kept place is for the next showing of this page, whatever it is: shown again from the browser's back/forward
        // cache, the page is as it was left and takes nothing, but the place is forgotten all the same, so that no later
        // load finds it.
        window.addEventListener('pageshow', (e) => { if (e.persisted) forget(); }, { signal: this.signal });
        window.addEventListener('popstate', () => {
            const filter = this.fromUrl();
            remember(filter);
            this.setState({ filter });
        }, { signal: this.signal });
        super.connectedCallback();
    }

    onConnected() {
        // ?filter= in the URL wins (unknown tags are dropped from it); else the filter a
        // project page's index link brings back; else nothing.
        const named = new URLSearchParams(location.search).has('filter');
        const back = this.returning();
        const place = take();
        const filter = named ? this.fromUrl() : back.filter;
        if (filter.length || named) this.go(filter, 'replace');
        else remember([]);
        // The places the visitor left from, used once: after a followed link from a project page, with the project they
        // came back from; after the browser's Back that loads this page again (not from its cache), the two columns alone.
        if (place && back.from !== null) this.restore(place, back.from);
        else if (place && back.nav === 'back_forward') this.restore(place, null);
    }

    onDisconnected() {
        this.unrest();
        for (const timer of this.settling.values()) clearTimeout(timer);
        this.settling.clear();
        this.driven.clear();
    }

    getTemplateContext() {
        return { shown: this.visible() };
    }

    click(e) {
        const tag = e.target.closest('[data-action="tag"]');
        if (tag) {
            const t = tag.dataset.tag;
            const { filter } = this.state;
            const top = tag.getBoundingClientRect().top;
            this.go(filter.includes(t) ? filter.filter(x => x !== t) : [...filter, t], 'push');
            // The row holding the button can stop matching; keep keyboard focus in the list.
            if (!tag.isConnected) (this.querySelector('.tag.on') ?? this.querySelector('.row .title'))?.focus();
            // Below 720px the page itself scrolls and the grid above the list grows or shrinks with the
            // filter (by thousands of pixels when a filter is turned off): keep the tag where it was tapped.
            else if (matchMedia('(max-width: 719.98px)').matches) window.scrollBy({ top: tag.getBoundingClientRect().top - top, behavior: 'instant' });
            return;
        }
        // Leaving for a project page: remember the filter, so its "back" link can bring it back, and, when this page is
        // left (a plain click), where its columns are.
        if (e.target.closest('a[href^="/projects/"]')) {
            remember(this.state.filter);
            // A rest still pending ends with the page; a ctrl-, cmd- or middle click leaves the page where it is, the rest too.
            if (e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) { this.leave(slugOf(e.target)); this.unrest(); }
            return;
        }
        this.follow(e);
    }

    // The room round a row's title answers a click. A plain click is handed to the title link itself, so the browser
    // follows it as from the link, and the link's own click above remembers the filter, once. A click with ctrl or cmd,
    // or with the middle button, opens the project in a new tab by `window.open` and leaves this page as it is: whether a
    // browser gives a click made by a script its keys and button is that browser's choice. The title stays the row's one
    // link, and a shift-click or an alt-click in the room is the browser's own (shift extends a selection).
    follow(e) {
        const link = this.roomLink(e);
        if (!link || (e.button !== 0 && e.button !== 1)) return;
        if (e.button === 1 || e.ctrlKey || e.metaKey) {
            remember(this.state.filter);
            window.open(link.href, '_blank', 'noopener');
            return;
        }
        link.click();
    }

    // The title link of the row the event is in, when it fell in the row's room: from 720px the row from its left edge
    // to the end of the title's column (its padding, the date, the chevron's room, the title's column), below 720px all
    // of the row. Never a tag or the run of tags, nothing right of the title's column, not the end of a drag that
    // selected text, and not a click with shift or alt.
    roomLink(e) {
        if (e.shiftKey || e.altKey) return null;
        const row = e.target.closest?.('.row');
        if (!row || e.target.closest('a, button, .tags')) return null;
        const link = row.querySelector('.title');
        if (!link || !getSelection().isCollapsed) return null;
        if (matchMedia('(min-width: 720px)').matches && e.clientX >= link.closest('.clip').getBoundingClientRect().right) return null;
        return link;
    }

    // The highlight follows the pointer (or focus) over a thumbnail or a row.
    point(target) {
        this.pointAt(slugOf(target));
    }

    pointAt(hover) {
        if (hover !== this.state.hover) this.setState({ hover });
    }

    // From 720px the page does not scroll, so a key that scrolls, pressed with nothing focused, moved nothing: it now
    // gives focus to the column under the pointer (the thumbnails' when the pointer is over neither and neither has
    // focus) and leaves the scrolling to the browser, with its own steps: Shift with the space bar too, which pages up. A
    // key meant for a link or a button, any other key with shift, ctrl, alt or the command key, and every key below 720px
    // are left alone.
    key(e) {
        if (e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || !SCROLL_KEYS.has(e.key) || (e.shiftKey && e.key !== ' ')) return;
        if (!matchMedia('(min-width: 720px)').matches) return;
        this.held = false;
        const columns = [...this.querySelectorAll(':scope > section > :is(.scroll, .rows)')];
        const active = document.activeElement;
        if (active && active !== document.body && !columns.includes(active)) return;
        const over = this.column?.querySelector(':scope > :is(.scroll, .rows)');
        const to = over ?? (columns.includes(active) ? active : columns[0]);
        this.drive(to);
        if (to && to !== active) to.focus({ preventScroll: true });
    }

    // A column the visitor sets moving. Its scrolls, and only those of a column so set, are watched until it comes to rest;
    // a scroll the script makes (a glide, the return after `back`) or a filter's render makes no column driven.
    drive(column) {
        if (column && this.contains(column) && matchMedia('(min-width: 720px)').matches) this.driven.add(column);
    }

    // Every scroll event of a driven column puts its rest off by `rest` ms: it has come to rest when it has not moved for that
    // long, the same wait as a pointer's rest, measured from the column's last movement. While it moves, nothing starts.
    scrolled(column) {
        if (!this.driven.has(column)) return;
        clearTimeout(this.settling.get(column));
        this.settling.set(column, setTimeout(() => this.settled(column), this.state.rest));
    }

    // A column that has come to rest under the pointer is a rest on the project there: its row and thumbnail are marked and
    // the other column glides to it, as after a pointer movement. The pointer's place is its last position in the index
    // (`lastX` / `lastY`, forgotten when it leaves), not `under`: Chromium sends a mouseover after a scroll, other engines may
    // send it late or not at all. Nothing when the pointer is outside the index, over the other column or on the bar itself.
    settled(column) {
        this.settling.delete(column);
        this.driven.delete(column);
        if (!this.isConnected || !matchMedia('(min-width: 720px)').matches || Number.isNaN(this.lastX)) return;
        const el = document.elementFromPoint(this.lastX, this.lastY);
        if (!el || !column.contains(el)) return;
        const at = placeOf(el);
        if (!at) return;
        const [where, slug] = [at.slice(0, at.indexOf(':')), at.slice(at.indexOf(':') + 1)];
        this.unrest();
        this.restAt = at;
        this.under = slug;
        this.pointAt(slug);
        const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.reveal(slug, where === 'row' ? 'cell' : 'row', smooth ? 'smooth' : 'instant');
    }

    // A rest begins on `at` (a placeOf), or none when it is ''; when it lasts `rest` ms and `still()` holds, the other
    // column glides to that project. A rest never starts a scroll of the column it is in, so a glide cannot start another:
    // only a real pointer movement or keyboard focus starts a rest, and a scroll is neither.
    restOn(at, still) {
        this.unrest();
        this.restAt = at;
        if (!at || !matchMedia('(min-width: 720px)').matches) return;
        this.resting = setTimeout(() => {
            this.resting = 0;
            if (!this.isConnected || !still()) return;
            const [where, slug] = [at.slice(0, at.indexOf(':')), at.slice(at.indexOf(':') + 1)];
            const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
            this.reveal(slug, where === 'row' ? 'cell' : 'row', smooth ? 'smooth' : 'instant');
        }, this.state.rest);
    }

    unrest() {
        clearTimeout(this.resting);
        this.resting = 0;
        this.restAt = '';
    }

    // Bring a project's thumbnail (`which` 'cell') or row ('row') wholly into view in its column, from 720px: to the nearer
    // edge, the first grid row or row of the list to the very top, the last to the very end; a thumbnail taller than its
    // column to the top. Nothing when it is in view already, or the project has no such cell, row or picture. The scroll is
    // the column's own (`scrollTo`; never `scrollIntoView`, which moves the window too); the highlight stays where it is until
    // the pointer next moves. Returns whether it scrolled.
    reveal(slug, which, behavior) {
        if (!matchMedia('(min-width: 720px)').matches) return false;
        const scroller = this.querySelector(which === 'cell' ? ':scope > .images > .scroll' : ':scope > .index > .rows');
        const item = document.getElementById(`${which}-${slug}`);
        const seen = which === 'cell' ? item?.querySelector('.box') : item;
        if (!scroller || !seen || !scroller.contains(item)) return false;
        const view = scroller.getBoundingClientRect();
        const top = view.top + scroller.clientTop;
        const bottom = top + scroller.clientHeight;
        const look = seen.getBoundingClientRect();
        if (look.top >= top - 0.5 && look.bottom <= bottom + 0.5) return false;
        const box = item.getBoundingClientRect();
        const items = scroller.querySelectorAll(which === 'cell' ? '.cell' : '.row');
        const first = Math.abs(box.top - items[0].getBoundingClientRect().top) < 0.5;
        const last = box.bottom > items[items.length - 1].getBoundingClientRect().bottom - 0.5;
        const most = scroller.scrollHeight - scroller.clientHeight;
        const to = first ? 0
            : last ? most
                : look.top < top || box.height > scroller.clientHeight ? scroller.scrollTop + box.top - top
                    : scroller.scrollTop + box.bottom - bottom;
        const goal = Math.max(0, Math.min(most, Math.round(to)));
        if (Math.abs(goal - scroller.scrollTop) < 1) return false;
        this.held = true;
        this.driven.delete(scroller);
        scroller.scrollTo({ top: goal, behavior });
        return true;
    }

    // Where this page is, kept when a project is opened from it: both columns, the window, and the project opened.
    leave(slug) {
        const [grid, list] = [':scope > .images > .scroll', ':scope > .index > .rows'].map(s => this.querySelector(s)?.scrollTop ?? 0);
        keep({ grid, list, y: scrollY, slug });
    }

    // Put the page back where it was left, at once. With `slug` (the project the visitor came back from, '' for none
    // known), that project's thumbnail and row are then brought into view, and highlighted where the device can hover,
    // until the pointer next moves; below 720px the window goes to its thumbnail instead when it is another project than
    // the one that was opened. Without `slug` (null) only the two columns.
    restore(place, slug) {
        const wide = matchMedia('(min-width: 720px)').matches;
        if (wide) {
            this.querySelector(':scope > .images > .scroll')?.scrollTo({ top: place.grid, behavior: 'instant' });
            this.querySelector(':scope > .index > .rows')?.scrollTo({ top: place.list, behavior: 'instant' });
        } else if (slug !== null) {
            window.scrollTo({ top: place.y, behavior: 'instant' });
        }
        if (!slug || !this.state.projects.some(p => p.slug === slug) || !document.getElementById(`row-${slug}`)) return;
        if (!wide) {
            const cell = document.getElementById(`cell-${slug}`);
            if (slug !== place.slug && cell) {
                const box = cell.getBoundingClientRect();
                if (box.top < 0 || box.bottom > innerHeight) window.scrollTo({ top: scrollY + (box.top < 0 || box.height > innerHeight ? box.top : box.bottom - innerHeight), behavior: 'instant' });
            }
            return;
        }
        const hover = matchMedia('(hover: hover)').matches;
        this.reveal(slug, 'cell', 'instant');
        this.reveal(slug, 'row', 'instant');
        // The mark holds until the pointer really moves, where there is a pointer to move: a screen that cannot hover sends
        // no pointermove, and there the page is as after a plain load.
        this.held = hover;
        if (hover) this.pointAt(slug);
    }

    // Apply a filter: the URL first, then state.
    go(filter, how) {
        this.unrest();
        const url = location.pathname + query(filter);
        if (url !== location.pathname + location.search) history[`${how}State`](null, '', url);
        remember(filter);
        this.setState({ filter });
    }

    visible() {
        const { projects, filter, match } = this.state;
        if (!filter.length) return projects;
        const hit = match === 'all'
            ? p => filter.every(t => p.tags.includes(t))
            : p => p.tags.some(t => filter.includes(t));
        return projects.filter(hit);
    }

    // The tags in ?filter= that exist, in the order given.
    fromUrl() {
        const known = new Set(this.state.projects.flatMap(p => p.tags));
        const raw = new URLSearchParams(location.search).get('filter') ?? '';
        return [...new Set(raw.split(',').map(t => t.trim()).filter(t => known.has(t)))];
    }

    // How this page was reached: `nav`, the navigation's type; arriving from a project page by following its link (not a
    // reload, not back/forward), `from` is that project ('' if its address names none) and `filter` the filter that was
    // active when the project was opened; otherwise `from` is null and `filter` empty.
    returning() {
        const nav = performance.getEntriesByType('navigation')[0]?.type ?? 'navigate';
        const from = document.referrer ? new URL(document.referrer) : null;
        const project = from?.pathname.match(/^\/projects\/([^/]+)\/$/);
        if (nav !== 'navigate' || from?.origin !== location.origin || !project) return { nav, from: null, filter: [] };
        const known = new Set(this.state.projects.flatMap(p => p.tags));
        let slug = '';
        try { slug = decodeURIComponent(project[1]); } catch { /* an address that names no project */ }
        return { nav, from: slug, filter: recall().filter(t => known.has(t)) };
    }
}

// ?filter=a,b with each tag encoded; '' when nothing is active.
function query(filter) {
    return filter.length ? `?filter=${filter.map(encodeURIComponent).join(',')}` : '';
}

// The project of the row or cell an element is in, or ''.
function slugOf(el) {
    return el?.closest?.('[data-slug]')?.dataset.slug ?? '';
}

// The row or cell an element is in, as 'row:<slug>' or 'cell:<slug>', or ''.
function placeOf(el) {
    const at = el?.closest?.('[data-slug]');
    return at ? `${at.classList.contains('row') ? 'row' : 'cell'}:${at.dataset.slug}` : '';
}

const SCROLL_KEYS = new Set(['PageDown', 'PageUp', 'Home', 'End', 'ArrowUp', 'ArrowDown', ' ']);

const KEY = 'tolomeo:filter';
function remember(filter) {
    try { sessionStorage.setItem(KEY, JSON.stringify(filter)); } catch { /* storage unavailable: nothing to bring back */ }
}
// Where the page was left (leave()), for the next showing of the page: take() hands it over and forgets it on every load,
// and a showing from the back/forward cache forgets it (the `pageshow` listener).
const PLACE = 'tolomeo:place';
function keep(place) {
    try { sessionStorage.setItem(PLACE, JSON.stringify(place)); } catch { /* storage unavailable: nothing comes back */ }
}
function forget() {
    try { sessionStorage.removeItem(PLACE); } catch { /* storage unavailable: nothing was kept */ }
}
function take() {
    try {
        const value = JSON.parse(sessionStorage.getItem(PLACE) ?? 'null');
        forget();
        const n = (x) => (Number.isFinite(x) && x > 0 ? x : 0);
        return value && typeof value === 'object' ? { grid: n(value.grid), list: n(value.list), y: n(value.y), slug: String(value.slug ?? '') } : null;
    } catch { return null; }
}
function recall() {
    try {
        const value = JSON.parse(sessionStorage.getItem(KEY) ?? '[]');
        return Array.isArray(value) ? value.map(String) : [];
    } catch { return []; }
}

customElements.define('project-index', ProjectIndex);
