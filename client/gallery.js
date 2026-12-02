// The full view of a picture: one click (or tap) on a project photo (`project-slides .frame`) or on a
// picture marked `data-zoom` opens it over the page, filling the browser's window (never the whole
// screen), the picture as large as the window allows, its dots and caption on a bar over its lower
// edge; in a set of several photos it steps through the set (its arrows, the left / right keys, a
// swipe, its dots) and the page's set follows, so closing lands on the photo last seen. It is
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
    const fadeFor = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : FADE;
    let under = null;
    let row = null;
    let text = null;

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
        // It fades in and out where it is; nothing travels from or to the page's photo.
        showHideAnimationType: 'fade',
        showAnimationDuration: fadeFor,
        hideAnimationDuration: fadeFor,
        // No second level of zoom (2 Dec 2026, the owner: "we can remove the 2nd level of zoom"): a click
        // on the picture closes the view, as a click beside it does, and a double tap does nothing. Two
        // fingers on a touch screen still pinch the picture larger (zoomLevelsUpdate below).
        imageClickAction: 'close',
        bgClickAction: 'close',
        doubleTapAction: false,
        // A tap on the picture on a touch screen shows the controls when they have faded and hides them
        // when they show (PhotoSwipe's own toggle, kept in step with the fade below).
        tapAction: () => (shown() ? fade(true) : wake()),
        // No room is kept round the picture (2 Dec 2026, the owner: "Can we full screen it? captions can
        // be on a semi transparent bar over the fullscreen image"): the controls and the bar lie over it.
        padding: { top: 0, bottom: 0, left: 0, right: 0 },
    });

    // A picture is as large as the window allows and never larger than its file (the owner, 2 Dec 2026:
    // "max image size will be native image size (don't fill browser window / upsize)"; earlier that day
    // it filled the window whatever its file: "it's ok to go bigger than native image size"). There is
    // no second level: PhotoSwipe's own (its Z key) is the size at rest, so it changes nothing. What is
    // left is for a pinch on a touch screen, which may take the picture to its file's own size.
    pswp.on('zoomLevelsUpdate', ({ zoomLevels: z }) => {
        const fit = Math.min(1, z.panAreaSize.x / z.elementSize.x, z.panAreaSize.y / z.elementSize.y);
        z.fit = z.initial = z.min = z.secondary = fit;
        z.max = 1;
    });
    // Ctrl with the wheel (a trackpad's pinch) zooms nothing; PhotoSwipe already keeps it from the page.
    pswp.on('wheel', (e) => { if (e.originalEvent.ctrlKey) e.preventDefault(); });
    // While a pinch has the picture larger than its room the bar is hidden: the root is `gallery--larger`
    // (PhotoSwipe's own `pswp--zoomed-in` needs a second level, and there is none).
    const larger = () => {
        const slide = pswp.currSlide;
        pswp.element?.classList.toggle('gallery--larger', Boolean(slide) && slide.currZoomLevel > slide.zoomLevels.initial * 1.001);
    };
    pswp.on('zoomPanUpdate', larger);
    pswp.on('change', larger);

    // The bar over the picture's lower edge: the dots, then the caption; no bar with neither.
    const place = () => {
        const data = items[pswp.currIndex];
        if (!under || !data) return;
        text.innerHTML = data.caption;
        text.hidden = !data.caption;
        under.hidden = !several && !data.caption;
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
        if (row) mark(row, pswp.currIndex);
        // The page's set follows, so that the page shows the photo last seen when the full view closes.
        if (set && typeof set.goTo === 'function') set.goTo(pswp.currIndex);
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
    pswp.on('openingAnimationEnd', () => pswp.updateSize(true));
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
        pswp.element.addEventListener('wheel', wake, { passive: true });
        pswp.element.addEventListener('focusin', (e) => { if (e.target.matches?.(':focus-visible')) wake(); });
    });
    window.addEventListener('keydown', wake);
    pswp.on('change', wake);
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
