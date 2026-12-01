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
 * pressed with nothing focused, scroll the column under the pointer.
 * Static pages never carry ?filter, so the first render matches the server's;
 * a filter in the URL is applied right after it.
 */
class ProjectIndex extends BaseComponent {
    template = 'components/project-index.html';
    static props = {
        projects: [], // every published project in list order, as server/content.js shapes it (JSON)
        filter: [], // the active tags; static pages leave it empty and the URL sets it
        match: 'any', // 'any': a project shows with at least one active tag; 'all': with every one
    };
    static events = [];
    // hover: the project whose row and thumbnail are highlighted (pointer on either, or focus).
    state = { hover: '' };
    // The project whose row or cell the pointer is on ('' when it is outside the list): not state, it renders nothing.
    under = '';

    connectedCallback() {
        this.addEventListener('click', e => this.click(e), { signal: this.signal });
        // A middle click in a row's room opens the project in a new tab, as on the title link; its press must not
        // start the browser's autoscroll there, which it does not start on a link either.
        this.addEventListener('mousedown', e => { if (e.button === 1 && this.roomLink(e)) e.preventDefault(); }, { signal: this.signal });
        this.addEventListener('auxclick', e => { if (e.button === 1) this.follow(e); }, { signal: this.signal });
        this.addEventListener('mouseover', e => { this.under = slugOf(e.target); this.point(e.target); }, { signal: this.signal });
        this.addEventListener('mouseleave', () => { this.under = ''; this.pointAt(''); this.column = null; }, { signal: this.signal });
        this.addEventListener('mouseover', e => { this.column = e.target.closest?.('project-index > section') ?? null; }, { signal: this.signal });
        window.addEventListener('keydown', e => this.key(e), { signal: this.signal });
        // Focus in a row or a cell highlights it; focus that lands on one of the two columns themselves (a key, a click on
        // a spot of the list that is no link or button) is no project's, and leaves the highlight with the pointer.
        this.addEventListener('focusin', e => { if (e.target.closest?.('[data-slug]')) this.point(e.target); }, { signal: this.signal });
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
        const filter = named ? this.fromUrl() : this.returning();
        if (filter.length || named) this.go(filter, 'replace');
        else remember([]);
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
        // Leaving for a project page: remember the filter, so its "back" link can bring it back.
        if (e.target.closest('a[href^="/projects/"]')) { remember(this.state.filter); return; }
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
        const columns = [...this.querySelectorAll(':scope > section > :is(.scroll, .rows)')];
        const active = document.activeElement;
        if (active && active !== document.body && !columns.includes(active)) return;
        const over = this.column?.querySelector(':scope > :is(.scroll, .rows)');
        const to = over ?? (columns.includes(active) ? active : columns[0]);
        if (to && to !== active) to.focus({ preventScroll: true });
    }

    // Apply a filter: the URL first, then state.
    go(filter, how) {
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

    // Arriving from a project page by following its link (not a reload, not back/forward):
    // the filter that was active when the project was opened.
    returning() {
        const nav = performance.getEntriesByType('navigation')[0]?.type ?? 'navigate';
        const from = document.referrer ? new URL(document.referrer) : null;
        const stored = recall();
        if (nav !== 'navigate' || from?.origin !== location.origin || !/^\/projects\/[^/]+\/$/.test(from.pathname)) return [];
        const known = new Set(this.state.projects.flatMap(p => p.tags));
        return stored.filter(t => known.has(t));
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

const SCROLL_KEYS = new Set(['PageDown', 'PageUp', 'Home', 'End', 'ArrowUp', 'ArrowDown', ' ']);

const KEY = 'tolomeo:filter';
function remember(filter) {
    try { sessionStorage.setItem(KEY, JSON.stringify(filter)); } catch { /* storage unavailable: nothing to bring back */ }
}
function recall() {
    try {
        const value = JSON.parse(sessionStorage.getItem(KEY) ?? '[]');
        return Array.isArray(value) ? value.map(String) : [];
    } catch { return []; }
}

customElements.define('project-index', ProjectIndex);
