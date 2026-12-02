// The full view of a picture: one click (or tap) on a project photo (`project-slides .frame`) or on a
// picture marked `data-zoom` opens it over the page, as large as the window allows, with its caption
// under it; in a set of several photos it steps through the set (its arrows, the left / right keys, a
// swipe, its dots) and the page's set follows, so closing lands on the photo last seen. It is
// PhotoSwipe's core (lib/vendor/photoswipe.min.js, its stylesheet beside it), fetched the first time
// the pointer comes onto a picture or presses it; until then nothing here runs but the listeners, and
// the page's HTML is not touched. What stays after closing: the one <link> to PhotoSwipe's stylesheet.
const PICTURE = '[data-zoom], project-slides .frame';
const PREV = '<svg aria-hidden="true" class="gallery-chevron" width="12.4" height="14.3" viewBox="0 0 16.5 19"><path d="M16.112 0.642 L1.45 9.5 L16.112 18.358"></path></svg>';
const NEXT = '<svg aria-hidden="true" class="gallery-chevron" width="12.4" height="14.3" viewBox="0 0 16.5 19"><path d="M0.388 0.642 L15.05 9.5 L0.388 18.358"></path></svg>';
const CLOSE = '<svg aria-hidden="true" class="gallery-close" width="12.4" height="12.4" viewBox="0 0 16 16"><path d="M1 1 L15 15 M15 1 L1 15"></path></svg>';
// The room round the picture: the close button's height over it, from 900px the arrows' columns
// beside it; under it the dots (12px and a 24px row) and the caption (12px and its lines), then 16px.
const TOP = 60;
const SIDE = 60;
const WIDE = 900;
const HELD = new Set(['PageUp', 'PageDown', 'Home', 'End', ' ']);
let loading = null;
let busy = false;

// PhotoSwipe's script and stylesheet, once. The stylesheet goes before the site's own, so that the
// site's rules for the full view (client/site.css) win at equal specificity.
function load() {
    if (!loading) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = '/lib/vendor/photoswipe.css';
        const css = new Promise(resolve => { link.onload = link.onerror = resolve; });
        const first = document.querySelector('link[rel="stylesheet"]');
        if (first) first.before(link);
        else document.head.append(link);
        loading = Promise.all([import('/lib/vendor/photoswipe.min.js'), css]).then(([m]) => m.default);
        loading.catch(() => { loading = null; });
    }
    return loading;
}

const spaced = (text) => (text ?? '').replace(/\s+/g, ' ').trim();

// What the full view needs of a picture on the page: its files, its size, its description and its
// caption (the page's own HTML, as the server wrote it).
function item(frame) {
    const img = frame.querySelector('img');
    const caption = frame.closest('figure, .slide')?.querySelector('figcaption, .caption');
    const width = Number(img.getAttribute('width')) || img.naturalWidth || 1500;
    const height = Number(img.getAttribute('height')) || img.naturalHeight || Math.round(width / 1.5);
    return {
        element: frame,
        src: img.getAttribute('src'),
        srcset: frame.querySelector('source')?.getAttribute('srcset') || img.getAttribute('srcset') || undefined,
        width,
        height,
        alt: img.alt,
        msrc: img.complete && img.naturalWidth ? img.currentSrc : undefined,
        caption: caption ? caption.innerHTML : '',
        // The dialog is named in the owner's words: the picture's description, or else its caption.
        name: img.alt || spaced(caption?.textContent),
    };
}

// The dots: one per photo, the current one marked; one tab stop, the arrow keys, Home and End move
// along them. The same drawing and names as the dots under a photo on the page.
function dots(count, names, go) {
    const row = document.createElement('div');
    row.className = 'dots';
    for (let i = 0; i < count; i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'dot';
        dot.setAttribute('aria-label', `Image ${i + 1} of ${count}: ${names[i]}`);
        dot.addEventListener('click', () => go(i));
        row.append(dot);
    }
    return row;
}

function mark(row, index) {
    const had = row.contains(document.activeElement);
    [...row.children].forEach((dot, i) => {
        dot.tabIndex = i === index ? 0 : -1;
        if (i === index) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
    });
    if (had) row.children[index]?.focus();
}

async function show(frame) {
    if (busy || document.querySelector('.pswp')) return;
    busy = true;
    const before = document.activeElement;
    let PhotoSwipe;
    try { PhotoSwipe = await load(); } catch { PhotoSwipe = null; } finally { busy = false; }
    if (!PhotoSwipe || !frame.isConnected) return;
    const set = frame.closest('project-slides');
    const frames = set ? [...set.querySelectorAll('.frame')] : [frame];
    const items = frames.map(item);
    const several = items.length > 1;
    let measure = null;
    let under = null;
    let row = null;
    let text = null;

    // The caption's height for a window this wide, read from an unseen copy of the caption.
    const captionHeight = (data, view) => {
        if (!data.caption || !measure) return 0;
        measure.style.width = `${captionWidth(view)}px`;
        measure.innerHTML = data.caption;
        return measure.offsetHeight;
    };
    const captionWidth = (view) => Math.min(view.x - 48, 560);
    const below = (data, view) => (several ? 36 : 0) + (data.caption ? 12 + captionHeight(data, view) : 0);
    const room = (view, data) => {
        const side = view.x >= WIDE ? SIDE : 0;
        return { top: TOP, left: side, right: side, bottom: Math.max(TOP, below(data, view) + 16) };
    };

    const pswp = new PhotoSwipe({
        dataSource: items,
        index: Math.max(0, frames.indexOf(frame)),
        bgOpacity: 1,
        loop: false,
        counter: false,
        zoom: false,
        returnFocus: false,
        closeTitle: 'Close',
        closeSVG: CLOSE,
        arrowPrevTitle: 'Previous image',
        arrowNextTitle: 'Next image',
        arrowPrevSVG: PREV,
        arrowNextSVG: NEXT,
        mainClass: 'gallery',
        paddingFn: room,
    });

    // A picture fills its room at rest, also when its file is smaller (the owner, 2 Dec 2026: "it's
    // ok to go bigger than native image size"); a click, a pinch or a double tap zooms further.
    pswp.on('zoomLevelsUpdate', ({ zoomLevels: z }) => {
        const fit = Math.min(z.panAreaSize.x / z.elementSize.x, z.panAreaSize.y / z.elementSize.y);
        z.fit = z.initial = z.min = fit;
        z.secondary = Math.max(fit * 2, Math.min(1, fit * 3));
        z.max = Math.max(fit * 4, 1);
    });

    // Directly under the picture as it rests: the dots, then the caption.
    const place = () => {
        const slide = pswp.currSlide;
        const data = items[pswp.currIndex];
        if (!under || !slide || !data) return;
        const view = pswp.viewportSize;
        const pad = room(view, data);
        const height = slide.height * slide.zoomLevels.initial;
        const area = view.y - pad.top - pad.bottom;
        under.style.top = `${pad.top + (area - height) / 2 + height}px`;
        if (text) {
            text.innerHTML = data.caption;
            text.style.width = `${captionWidth(view)}px`;
            text.hidden = !data.caption;
        }
    };

    pswp.on('uiRegister', () => {
        pswp.ui.registerElement({
            name: 'under',
            className: 'gallery-under',
            appendTo: 'root',
            onInit: (el) => {
                if (several) {
                    row = dots(items.length, items.map(d => d.alt), (i) => pswp.goTo(i));
                    el.append(row);
                }
                text = document.createElement('p');
                text.className = 'gallery-caption';
                el.append(text);
                measure = document.createElement('p');
                measure.className = 'gallery-caption gallery-measure';
                measure.setAttribute('aria-hidden', 'true');
                el.append(measure);
                under = el;
            },
        });
    });

    // The dots' own keys: Home and End go to the first and the last photo; left and right are the
    // full view's own (the previous and the next photo), and focus stays on the current dot.
    pswp.on('keydown', (e) => {
        const key = e.originalEvent;
        if (!row || !row.contains(key.target)) return;
        if (key.key === 'Home' || key.key === 'End') {
            e.preventDefault();
            pswp.goTo(key.key === 'Home' ? 0 : items.length - 1);
        }
    });

    const name = () => {
        const data = items[pswp.currIndex];
        if (data?.name) pswp.element.setAttribute('aria-label', data.name);
        else pswp.element.removeAttribute('aria-label');
    };
    pswp.on('change', () => {
        name();
        place();
        if (row) mark(row, pswp.currIndex);
        // The page's set follows, so the full view closes into the photo the page then shows.
        if (set && typeof set.goTo === 'function') set.goTo(pswp.currIndex);
    });
    pswp.on('resize', place);
    pswp.on('afterInit', place);

    // While the full view is open the page behind it stays as it is: the keys that would scroll it.
    // Tab stays inside: from its last control it goes to the first, and Shift+Tab from the first to the
    // last (PhotoSwipe only takes focus back once it has reached something else, and the page's <body>
    // is no such thing).
    const hold = (e) => {
        if (e.ctrlKey || e.altKey || e.metaKey) return;
        if (e.key === 'Tab') {
            const stops = [...pswp.element.querySelectorAll('button')].filter(el => !el.disabled && el.tabIndex >= 0 && el.getClientRects().length && getComputedStyle(el).visibility === 'visible');
            const at = stops.indexOf(document.activeElement);
            if (!stops.length) e.preventDefault();
            else if (e.shiftKey ? at <= 0 : at === stops.length - 1) {
                e.preventDefault();
                stops[e.shiftKey ? stops.length - 1 : 0].focus();
            }
            return;
        }
        if (!HELD.has(e.key)) return;
        if (e.key === ' ' && e.target.closest?.('button')) return;
        if ((e.key === 'Home' || e.key === 'End') && row?.contains(e.target)) return;
        e.preventDefault();
    };
    window.addEventListener('keydown', hold, true);

    pswp.on('destroy', () => {
        window.removeEventListener('keydown', hold, true);
        // What had keyboard focus gets it back. As a rule nothing had (a click on a picture takes it
        // from whatever had it), and then the Tab key should go on from the picture the page now
        // shows, not from the top of the page: a browser goes on from where the element with focus
        // was removed, so one is put after that picture for a moment.
        const shown = items[pswp.currIndex]?.element ?? frame;
        if (before && before !== document.body && before.isConnected) before.focus({ preventScroll: true });
        else if (shown.isConnected) {
            const spot = document.createElement('span');
            spot.tabIndex = -1;
            shown.after(spot);
            spot.focus({ preventScroll: true });
            spot.remove();
        }
    });

    pswp.init();
    pswp.element.setAttribute('aria-modal', 'true');
    name();
    if (row) mark(row, pswp.currIndex);
    place();
}

// PhotoSwipe is fetched ahead as soon as the pointer comes onto a picture, or presses it.
const ahead = (e) => { if (e.target.closest?.(PICTURE)) load().catch(() => {}); };
document.addEventListener('pointerover', ahead);
document.addEventListener('pointerdown', ahead);

document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    const frame = e.target.closest?.(PICTURE);
    if (!frame || frame.closest('.pswp')) return;
    show(frame);
});
