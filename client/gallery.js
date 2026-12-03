// The full view of a picture: one click (or tap) on a project photo (`project-slides .frame`) or on a
// picture marked `data-zoom` opens it over the page, filling the browser's window (never the whole
// screen) on a see-through ground, the picture as large as the window allows less a margin, its caption
// under it; in a set of several photos it steps through the set (the picture's left and right thirds,
// its arrows, the left / right keys, a swipe) and the page's set follows, so closing lands on the photo last seen. It is
// PhotoSwipe's core (lib/vendor/photoswipe.min.js, its stylesheet beside it), fetched the first time
// the pointer comes onto a picture or presses it; until then nothing here runs but the listeners, and
// the page's HTML is not touched. What stays after closing: the one <link> to PhotoSwipe's stylesheet.
const PICTURE = '[data-zoom], project-slides .frame';
const PREV = '<svg aria-hidden="true" class="gallery-chevron" width="12.4" height="14.3" viewBox="0 0 16.5 19"><path d="M16.112 0.642 L1.45 9.5 L16.112 18.358"></path></svg>';
const NEXT = '<svg aria-hidden="true" class="gallery-chevron" width="12.4" height="14.3" viewBox="0 0 16.5 19"><path d="M0.388 0.642 L15.05 9.5 L0.388 18.358"></path></svg>';
const CLOSE = '<svg aria-hidden="true" class="gallery-close" width="12.4" height="12.4" viewBox="0 0 16 16"><path d="M1 1 L15 15 M15 1 L1 15"></path></svg>';
const HELD = new Set(['PageUp', 'PageDown', 'Home', 'End', ' ']);
// How long (ms) the controls stay without interaction before they fade: GALLERY_IDLE of site.config.js,
// printed by the server on this script's own tag.
const IDLE = Number(document.querySelector('script[src$="/client/gallery.js"]')?.dataset.idle) || 3000;
// How long (ms) the full view takes to fade in when it opens and out when it closes, at its final size and
// place (2 Dec 2026, the owner, of the picture travelling out of the page's photo: "it translates in a sort
// of genie kinda way. is that better than just popping it up?"): the site's 0.2s. 0 pops it up and away;
// PhotoSwipe also pops at 50 or less. Under prefers-reduced-motion it pops.
const FADE = 200;
// The opacity of the full view's ground, the page's ground colour (2 Dec 2026, the owner: "let's also make
// the white background semi-transparent"): the page shows faintly behind it.
const GROUND = 0.9;
// The room kept round the picture (2 Dec 2026, the owner: "with making it less fullscreen, should we revert
// to how it was before we went fullscreen?"): MARGIN px on every side from WIDE px, above and below only
// in a narrower window (the page's own photo is already the page less 24px a side there); a caption is
// CAPTION_GAP px under the picture. From WIDE px the arrows are at the window's left and right edges, outside
// the picture (3 Dec 2026, the owner: "maybe the arrows go inside the image when it's on the project detail
// page and out of the image when it's on the image detail page (lightbox)"), so there the picture keeps
// SIDE px from those edges (a 44px button and 12px of air), a picture alone as well, so every picture
// sits in the same frame.
const MARGIN = 24;
const SIDE = 56;
const WIDE = 900;
const CAPTION_GAP = 12;
// A click in the picture's middle third shows it at one file pixel per screen pixel where that is at least
// ACTUAL times its size at rest (2 Dec 2026, the owner: "think about whether zoom should either be click in
// the middle 1/3 or double-click on the whole image", "personally i never double click on webpages").
const ACTUAL = 1.1;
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
        // The file the page already shows: the full view fades in with it (PhotoSwipe waits for it to be
        // decoded) and shows it, stretched, until the sharper file has loaded.
        msrc: img.complete && img.naturalWidth ? img.currentSrc : undefined,
        caption: caption ? caption.innerHTML : '',
        // The dialog is named in the owner's words: the picture's description, or else its caption.
        name: img.alt || spaced(caption?.textContent),
    };
}

// The dots: one per photo, the current one marked; one tab stop, the arrow keys, Home and End move
// along them. The same drawing and names as the dots under a photo on the page (3 Dec 2026, the owner:
// "yes the dots were there and i already said put them back"; they were in the view until 2 Dec, when
// "let's take the dots off the image detail view" took them out).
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
    const fadeFor = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : FADE;
    const several = items.length > 1;
    let under = null;
    let row = null;
    let text = null;
    // An unseen copy of the caption, in the view's own type and width, measures the room each caption
    // takes under its picture; it goes when the view does. In a set of several photos the dots come
    // first, as under the page's photo at that width: from WIDE px 1px under the picture, a 24px row and
    // the caption 1px under it; below, 4px, the row and 14px; a photo alone has its caption CAPTION_GAP
    // under it.
    const probe = document.createElement('p');
    probe.className = 'gallery-caption gallery-measure';
    probe.setAttribute('aria-hidden', 'true');
    document.body.append(probe);
    const heights = new Map();
    const wideNow = matchMedia(`(min-width: ${WIDE}px)`);
    const captionRoom = (index, width) => {
        const data = items[index];
        const wide = wideNow.matches;
        const row = several ? (wide ? 1 : 4) + 24 : 0;
        if (!data?.caption) return row;
        const key = `${index}:${width}`;
        if (!heights.has(key)) {
            probe.innerHTML = data.caption;
            heights.set(key, probe.getBoundingClientRect().height);
        }
        return row + (several ? (wide ? 1 : 14) : CAPTION_GAP) + heights.get(key);
    };

    const pswp = new PhotoSwipe({
        dataSource: items,
        index: Math.max(0, frames.indexOf(frame)),
        bgOpacity: GROUND,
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
        // It fades in and out where it is; nothing travels from or to the page's photo.
        showHideAnimationType: 'fade',
        showAnimationDuration: fadeFor,
        hideAnimationDuration: fadeFor,
        // A click on the picture steps by its thirds or shows it at actual pixels (thirds() below); it never
        // closes the view, a click on the ground beside it does. A double tap does nothing; two fingers on a
        // touch screen still pinch the picture larger (zoomLevelsUpdate below).
        imageClickAction: (point, e) => clicked(point, e),
        bgClickAction: 'close',
        doubleTapAction: false,
        // A tap on the picture on a touch screen shows the controls when they have faded and hides them
        // when they show (PhotoSwipe's own toggle, kept in step with the fade below).
        tapAction: () => (shown() ? fade(true) : wake()),
        // The margin, and under the picture the room its caption takes.
        paddingFn: (viewport, data, index) => {
            const side = viewport.x >= WIDE ? SIDE : 0;
            return { top: MARGIN, left: side, right: side, bottom: MARGIN + captionRoom(index, viewport.x) };
        },
    });

    // A picture is as large as the window allows and never larger than its file's own pixels on this
    // screen: one pixel of the file on one pixel of the screen, so half its size in px on a screen of two
    // device pixels to the px (the owner, 2 Dec 2026: "max image size will be native image size (don't
    // fill browser window / upsize)", and, of a cap that counted px, on such a screen: "it's still
    // increasing all images to fill the browser"; earlier that day it filled the window whatever its
    // file: "it's ok to go bigger than native image size"). It is never smaller than the page shows it
    // either, so opening a small file does not shrink it: `page` is the box the page's photo has now.
    // There is no second level: PhotoSwipe's own (its Z key) is the size at rest, so it changes nothing.
    // What is left is for a pinch on a touch screen, which may take the picture to its file's size in px.
    // The page's box is the slide's own photo where the page shows it, else the photo it shows now (a
    // slide worked out ahead of a step, while the page's set is still on its neighbour).
    pswp.on('zoomLevelsUpdate', ({ zoomLevels: z, slideData }) => {
        const room = Math.min(z.panAreaSize.x / z.elementSize.x, z.panAreaSize.y / z.elementSize.y);
        const real = 1 / (window.devicePixelRatio || 1);
        const seen = (r) => r.width > 0 && r.height > 0;
        const own = slideData?.element?.getBoundingClientRect();
        const box = own && seen(own) ? own : frames.map(f => f.getBoundingClientRect()).find(seen);
        const page = box ? Math.min(box.width / z.elementSize.x, box.height / z.elementSize.y) : 0;
        const fit = Math.min(room, Math.max(real, page));
        z.fit = z.initial = z.min = z.secondary = fit;
        z.max = Math.max(1, fit, real);
    });
    // Ctrl with the wheel (a trackpad's pinch) zooms nothing; PhotoSwipe already keeps it from the page.
    pswp.on('wheel', (e) => { if (e.originalEvent.ctrlKey) e.preventDefault(); });
    // While the picture is larger than at rest (actual pixels, or a pinch) its caption is hidden and there are
    // no thirds: the root is `gallery--larger` (PhotoSwipe's own `pswp--zoomed-in` needs a second level).
    const isLarger = () => {
        const slide = pswp.currSlide;
        return Boolean(slide) && slide.currZoomLevel > slide.zoomLevels.initial * 1.001;
    };
    const larger = () => {
        pswp.element?.classList.toggle('gallery--larger', isLarger());
        if (isLarger()) aim(null);
        lay();
    };
    pswp.on('zoomPanUpdate', larger);
    pswp.on('change', larger);

    // The picture's box on screen, and from it the caption's place (CAPTION_GAP under the picture at rest)
    // and the chevrons' (on the picture's left and right edges, in the middle of its height), as custom
    // properties on the root that client/site.css places them by.
    const box = () => {
        const slide = pswp.currSlide;
        const at = slide?.container?.getBoundingClientRect();
        if (!at) return null;
        const width = slide.width * slide.currZoomLevel;
        const height = slide.height * slide.currZoomLevel;
        return { left: at.left, top: at.top, right: at.left + width, bottom: at.top + height, width, height };
    };
    const lay = () => {
        const b = box();
        const root = pswp.element;
        if (!b || !root || isLarger()) return;
        root.style.setProperty('--gallery-left', `${b.left}px`);
        root.style.setProperty('--gallery-right', `${b.right}px`);
        root.style.setProperty('--gallery-middle', `${(b.top + b.bottom) / 2}px`);
        root.style.setProperty('--gallery-under', `${b.bottom}px`);
    };

    // The thirds (2 Dec 2026, the owner: "let's widen the arrow hit areas to like 1/3 of the image"), where
    // the device can hover: the picture's left third steps back, its right third on, each with the pointer
    // while it is pointed at, and below WIDE px its chevron on the picture's edge (from WIDE px the arrows
    // stand at the window's edges with the other controls, in --link like the cross); the middle (and a side with nothing to step to) is
    // the click for actual pixels. No thirds while the picture is larger than at rest.
    const hover = matchMedia('(hover: hover)');
    const thirdAt = (x, y) => {
        const b = box();
        if (!b || isLarger() || x < b.left || x > b.right || y < b.top || y > b.bottom) return null;
        const t = (x - b.left) / b.width;
        if (t < 1 / 3 && pswp.currIndex > 0) return 'prev';
        if (t > 2 / 3 && pswp.currIndex < items.length - 1) return 'next';
        return 'middle';
    };
    const aim = (third) => {
        const root = pswp.element;
        if (!root) return;
        root.classList.toggle('gallery--at-prev', third === 'prev');
        root.classList.toggle('gallery--at-next', third === 'next');
    };
    const actual = () => {
        const slide = pswp.currSlide;
        const real = 1 / (window.devicePixelRatio || 1);
        return slide && real >= slide.zoomLevels.initial * ACTUAL ? real : 0;
    };
    const clicked = (point) => {
        const slide = pswp.currSlide;
        if (!slide) return;
        if (isLarger()) { slide.zoomTo(slide.zoomLevels.initial, point, fadeFor ? pswp.options.zoomAnimationDuration : 0); return; }
        const third = hover.matches ? thirdAt(point.x, point.y) : 'middle';
        if (third === 'prev') pswp.prev();
        else if (third === 'next') pswp.next();
        else if (actual()) slide.zoomTo(actual(), point, fadeFor ? pswp.options.zoomAnimationDuration : 0);
    };

    // Under the picture at rest: the dots, in a set of several photos, then the caption.
    const place = () => {
        const data = items[pswp.currIndex];
        if (!under || !data) return;
        text.innerHTML = data.caption;
        text.hidden = !data.caption;
        under.hidden = !data.caption && !row;
        if (row) mark(row, pswp.currIndex);
        lay();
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
        // The page's set follows, so that the page shows the photo last seen when the full view closes.
        if (set && typeof set.goTo === 'function') set.goTo(pswp.currIndex);
        // Now that the page shows this photo, its size floor is its own box: where that changes the size
        // the slide was worked out at, it is laid out again in place (what a resize does to a slide at
        // rest), so a step lands on the right size; where nothing changes, nothing is touched.
        const slide = pswp.currSlide;
        if (!slide || !set) return;
        const was = slide.zoomLevels.initial;
        slide.calculateSize();
        if (Math.abs(slide.zoomLevels.initial - was) < 1e-6 || slide.currZoomLevel !== was) return;
        slide.currentResolution = 0;
        slide.zoomAndPanToInitial();
        slide.applyCurrentZoomPan();
        slide.updateContentSize();
    });

    // PhotoSwipe lays its slides out again on a resize only once its opening has ended (before that it
    // takes the new viewport's size but leaves the slides where they were): a window resized, or a phone
    // turned, inside the opening left the picture sized and placed for the old window, off centre, with
    // the next slide in the frame (seen on 2 Dec 2026 with the whole screen asked for on opening, which
    // went the same day: the owner, "there is a goofy transition that a) turns the background black ...
    // can we do none of that?" and "not full screen mac, just make it fill the browser window"). So the
    // layout is forced once the opening has ended, and again a frame after every resize.
    let tick = 0;
    const relayout = () => {
        cancelAnimationFrame(tick);
        tick = requestAnimationFrame(() => { if (pswp.opener.isOpen && !pswp.isDestroying) pswp.updateSize(true); });
    };
    pswp.on('openingAnimationEnd', () => { pswp.updateSize(true); lay(); });
    pswp.on('resize', lay);
    window.addEventListener('resize', relayout);
    pswp.on('close', () => {
        window.removeEventListener('resize', relayout);
        cancelAnimationFrame(tick);
    });

    // The controls over the picture (the bar, the close button, the arrows: PhotoSwipe's `.pswp__hide-on-
    // close` elements, shown while the root is `pswp--ui-visible`) fade after IDLE ms without interaction
    // (2 Dec 2026, the owner: "maybe dots, caption and x fade until you're interacting?"), never while one
    // of them is pointed at or a control has keyboard focus, and come back on any interaction: a real
    // movement of the pointer, a press, a key, the wheel, a finger that moves, a step to another photo.
    // While faded they take no click (PhotoSwipe's own rule for them).
    let idle = 0;
    let lastX = NaN;
    let lastY = NaN;
    const shown = () => pswp.element?.classList.contains('pswp--ui-visible');
    const inUse = () => Boolean(pswp.element?.querySelector('.pswp__hide-on-close:hover, .pswp__hide-on-close :focus-visible'));
    const fade = (now = false) => {
        clearTimeout(idle);
        if (!now && inUse()) { idle = setTimeout(fade, IDLE); return; }
        if (!pswp.opener.isClosing && !pswp.isDestroying) pswp.element?.classList.remove('pswp--ui-visible');
    };
    const wake = () => {
        if (pswp.opener.isClosing || pswp.isDestroying) return;
        pswp.element?.classList.add('pswp--ui-visible');
        clearTimeout(idle);
        idle = setTimeout(fade, IDLE);
    };
    const moved = (e) => {
        if (e.pointerType === 'mouse' && hover.matches) aim(thirdAt(e.clientX, e.clientY));
        if (e.clientX === lastX && e.clientY === lastY) return;
        lastX = e.clientX;
        lastY = e.clientY;
        // A finger that moves (a swipe, a pinch) wakes them; a finger that only taps is PhotoSwipe's tap.
        if (e.pointerType !== 'touch' || e.buttons) wake();
    };
    const pressed = (e) => { if (e.pointerType !== 'touch') wake(); };
    pswp.on('bindEvents', () => {
        pswp.element.addEventListener('pointermove', moved);
        pswp.element.addEventListener('pointerdown', pressed);
        pswp.element.addEventListener('pointerleave', () => aim(null));
        pswp.element.addEventListener('wheel', wake, { passive: true });
        pswp.element.addEventListener('focusin', (e) => { if (e.target.matches?.(':focus-visible')) wake(); });
    });
    window.addEventListener('keydown', wake);
    pswp.on('change', wake);
    pswp.on('change', () => aim(Number.isNaN(lastX) || !hover.matches ? null : thirdAt(lastX, lastY)));
    pswp.on('openingAnimationEnd', wake);
    pswp.on('close', () => {
        clearTimeout(idle);
        window.removeEventListener('keydown', wake);
    });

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

    // The page's own scroll bar is not drawn beside the full view while it is open (2 Dec 2026, the owner,
    // of the view on a page that scrolls, where the browser draws classic bars: "also for some reason
    // there's a scrollbar"): the view is fixed in the viewport, which ends where that bar begins. The root
    // stops scrolling while the view is open, and where the bar took room its gutter is kept, so nothing
    // behind the view moves on opening or closing; the scroll position is kept.
    const html = document.documentElement;
    const gutter = window.innerWidth > html.clientWidth;
    html.classList.add('gallery-open');
    if (gutter) html.classList.add('gallery-gutter');

    pswp.on('destroy', () => {
        window.removeEventListener('keydown', hold, true);
        html.classList.remove('gallery-open', 'gallery-gutter');
        probe.remove();
        if (!html.classList.length) html.removeAttribute('class');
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
