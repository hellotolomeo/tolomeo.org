/**
 * The acceptance checks of BRIEF.md §1 and §10, against the built site in dist/.
 *
 *   npm run build && npm run verify
 *
 * Serves dist/ on a local port (404.html for unknown paths, as GitHub Pages
 * does) and drives Chromium with Playwright. What the owner's content need not
 * hold is tried on made-up cases, which never reach dist/: texts and proportions
 * set in the open page, the data layer run on made-up values, and one made-up
 * project page (under 3. below), served from memory on a second local port.
 *   1. HTML before JS: every route's raw HTML carries its content.
 *   2. Filtering: from the URL and from clicks; the morph only removes what
 *      stops matching (surviving rows and cells are the same nodes) and touches
 *      nothing else but the tag buttons' state; back/forward restore.
 *   3. Project pages: every published project's URL answers with its page, with
 *      every photo in the HTML, one slideshow per set of photos; a set's photos
 *      show one at a time (chevrons, a click or a tap on the photo's left or
 *      right third, the arrow keys, which move the set on screen and no
 *      other), and all of them with JavaScript off; once the visitor has
 *      stepped, the two photos after the current one are loaded ahead. One
 *      click on a photo's middle third opens it in the full view
 *      (client/gallery.js, PhotoSwipe's core): the picture alone on a dark
 *      ground, as large as the window allows and its file has pixels for, no
 *      dots and no caption, its cross and arrows off-white; it steps through
 *      the set and the page's set follows; the page behind it stays still; it
 *      touches nothing until a photo is opened but for the link to its
 *      stylesheet.
 *      Two of these take a page with several sets of which a later one has
 *      photos to move through: the "next" chevron of a later set moves that
 *      set only and keeps focus in it, and a click on the middle of a photo
 *      of a later set opens the full view on that set and stepping there
 *      moves it alone. The
 *      content has had no such project since 26 Nov 2026, and may have one
 *      again any day, so both run on a made-up project page on every run, and
 *      on a project of the content as well when it has one. The made-up page
 *      (`madePage`: four sets of 3, 3, 3 and 1 photos, so that the set tried
 *      has a set that can move on either side of it; a project before it and
 *      one after) is the site's own work: loadContent(), routes() and the
 *      templates, as in build.js, from a content folder in the system's
 *      temporary directory that is removed as soon as it is read, its photos
 *      pictures of the build (dist/images/manifest.json). Its pages and
 *      generated stylesheets are held in memory and served by a second local
 *      server, which answers with the files of dist/ for everything else.
 *      Nothing is written to content/, images/ or dist/. One check says that
 *      the page was made and served so, one that in the browser it is a
 *      project page like any other; the two behaviours stand on those. The
 *      photo's thirds and what a set loads ahead are tried on it once more,
 *      on a later set (the thirds of a later set step that set and no other;
 *      a later set loads nothing ahead until it has come on screen).
 *      From 900px
 *      the sets are the left half of the page, each photo right-aligned to the
 *      centre with its caption and chevrons in a row under it; the information
 *      (the description, then type, role, client, years and any details) stays
 *      in place on the right while the sets pass; nothing snaps; "previous" and
 *      "next" are fixed in the window's lower corners and lie over no caption,
 *      no text and no chevron. Below 900px the page opens on the photo and its
 *      caption, the chevrons at the page's edges; each set is as tall as its
 *      photo and the row under it, the information (one column) follows the
 *      last set directly, and nothing snaps. Until the slideshow's script has
 *      run each set shows its first photo only, so nothing moves when it
 *      arrives; with the script blocked every photo shows after a wait.
 *      Every photo of every project is measured in both layouts: as
 *      large as fits, nothing of it over anything else, its `sizes` right to
 *      the pixel. What is empty leaves no line (the page template is also
 *      rendered here with each field emptied in turn); the two words lead to
 *      the project before and the one after in the Index's order, none at
 *      either end. Where the information rests below 900px: after the title
 *      link and on a page opened at #project-info alike; clear of a header
 *      whose title wraps; in a low window its first two lines still show. An information taller than
 *      the window can be read to its end; a project with no photos does not
 *      scroll for it. The 404 page keeps its layout.
 *      About and Collaborations, the pages of text with one picture (/info/ and
 *      /collaborations/): each prints its content file's words and no others,
 *      under the project pages' header, its title not a link; the picture is
 *      the one the content names, with the description the content gives it,
 *      whole, without a border, with the shadow, its proportions from a
 *      generated rule and its `sizes` right to the pixel. From 900px the
 *      picture is the left half, as large as fits it and the window less the
 *      header less 76px, the text the right half with the footnote under it;
 *      below 900px the text, the picture and its caption, then the footnote.
 *      Nothing touches the document on load; one click on the picture opens
 *      it in the full view, alone; with JavaScript off the page is the same.
 *      Both are editable in the CMS, field for field.
 *   4. 390px: no horizontal scroll on any route; on a touch screen a project
 *      page scrolls freely.
 *   5. CMS: every front-matter key in content/ is a field in .pages.yml, and every
 *      tag in use is in the tags select.
 *   6. The home page (the redesign of 26 Nov 2026). The intro: every line of the
 *      field a part of its own, in Fluxisch Else Light in the link colour, its links
 *      underlined in the text colour; from 720px one running paragraph across the
 *      page, below that a block to a line, centred. What the intro says is the
 *      owner's: its lines, its links and how many lines it takes at a width are
 *      read from the field and the page, never expected (an intro of one line,
 *      one without a link and an empty one all pass), and each rule is tried once
 *      more on a made-up text set in its place. From 720px the page does not
 *      scroll: under the intro, however many lines it takes, the index fills what
 *      is left of the window, 20px from either edge, its two columns 29px apart,
 *      each under a 29px strip that ends in a thin line and each scrolling on its
 *      own with the browser's scroll bar under the strip (seen in a second
 *      browser that shows bars: dragged, clicked, and moving nothing else),
 *      and with the page's keys, given to the column under the pointer when
 *      nothing has focus; in the list's strip the words "Projects"
 *      and "tags" start on the left edge of the titles' and the types' column, at
 *      every width and with a filter on. A cell is a quarter of what the columns
 *      have, a list row is 23px tall, thumbnails are whole, centred, without a
 *      border, with the shadow, and as large as fits (the limiting side reaches
 *      its limit). A thumbnail and its row highlight each other (pointer or focus),
 *      the thumbnail with a stronger shadow where the device can hover, with room
 *      for it at the grid's end; a click on a row's date, chevron room or title
 *      column opens its project (with ctrl or the middle button in a
 *      second page), beside a tag nothing does, and a row holds one link.
 *      The list at 720, 800, 1024, 1366 and 1920px: every row one line and 23px
 *      tall, whatever the width; the date, the title and the type each in a column
 *      of its own, the date's as wide as the widest date printed plus 32.2px (at
 *      390px as well), by a text the build writes into client/covers.css and every
 *      row prints unseen: the same with a filter on, wider for a longer date, never
 *      more than 40% of the list; the dates Light and the titles Bold; a sub-project's
 *      row (at 390px as well) with no bullet, no date, and its title Light, 20px in
 *      from the title column's start, the indent part of what
 *      is cut and slides; text that fits its column is not faded and does
 *      not move; text that does not is cut with a fade, and while its row or its
 *      thumbnail is pointed at it slides left at 100px a second until its end is
 *      clear of the fade, moving nothing else, and is back 0.2s after the pointer
 *      leaves (a pointer that comes back sooner sees no jump); the types stand
 *      still while the pointer is on them, so a click with the mouse filters by
 *      the tag it was aimed at; a tag that is cut is reached with Tab, is then
 *      whole in its column with its focus ring, and filters on Enter. The mask
 *      takes nothing off text that fits; a date too long for its column is cut,
 *      not printed over the title; on a touch screen a column is dragged, and
 *      only one whose text is cut.
 *   7. The Index below 720px: one thumbnail to a row, each whole, centred, without
 *      a border, with the shadow, and as large as fits, its title 16px under its
 *      picture and 44px before the next one, Light, in the caption colour, at most
 *      88% of the page wide (tried on a made-up title of three lines); the list
 *      under a thin line, 16px from either edge of the page; in the list the dates
 *      Light, the titles Bold and a sub-project's Light; the same projects in the grid
 *      and the list when a tag is clicked; the list without columns (at 320px as well), a
 *      row's types following its title and wrapping, on a line of their own 15px in
 *      from where the title starts (a sub-project's, 20px in, included). From
 *      720px up the titles are not
 *      displayed and the cells keep their fixed proportion.
 *   + the type on every route is its kind of page's own and nothing else (the home page's, a project
 *     page's, a page of text's, the 404 page's): at 390px on every route, and at the other widths in
 *     each kind's own checks;
 *   + no picture's box has a border, every one has the shadow and its picture is stretched
 *     over all of it (object-fit: fill), on every route; a thumbnail's and a photo's `sizes`
 *     attribute gives the width it is shown at;
 *   + zero mutations on the first render and on a forced el.render();
 *   + zero console errors and page errors on every route, JS on and off.
 * Exits 1 if anything fails.
 */
import { createServer } from 'node:http';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { extname, join, normalize, sep, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import nunjucks from 'nunjucks';
import sharp from 'sharp';
import { chromium } from 'playwright';
import { markdown, markdownText } from '../server/markdown.js';
import { coversCss, coverSizes, homeText, order, shortYears } from '../server/content.js';
import { createEnvironment } from '../server/zeldman/zeldman.js';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(root, 'dist');
if (!existsSync(join(dist, 'index.html'))) {
    console.error('verify: dist/ is missing; run npm run build first');
    process.exit(1);
}

const results = [];
const check = (name, ok, detail = '') => {
    results.push({ name, ok, detail });
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ` — ${detail}` : ''}`);
};

// The shadow around every picture, as the browser gives it back (--frame-shadow in client/site.css).
// It is all that is left of the frame: since 19 Nov 2026 no picture has a border.
const SHADOW = 'rgba(100, 40, 95, 0.55) 1px 2px 6px 0px';
// The stronger shadow of a thumbnail whose cell or row is pointed at or has focus, on a device that can hover
// (--frame-shadow-on; the owner, 1 Dec 2026: "try: 1px 2px 9px rgba(100, 40, 95, 0.75)", then the same day "frame-shadow-on
// let's go 10px and 0.85"; on 2 Dec 2026: "1px 2px 8px 2px #99567a", the link colour with a spread), and how far it reaches
// past the picture's box on each side: the blur and the spread, less or plus the offset, worked out from the value itself so
// that neither part can be left out.
const SHADOW_ON = 'rgb(153, 86, 122) 1px 2px 8px 2px';
const reachOf = (shadow) => {
    const [x, y, blur, spread] = shadow.replace(/rgba?\([^)]*\)/, '').trim().split(/\s+/).map(parseFloat);
    const out = blur + spread;
    return { left: out - x, right: out + x, top: out - y, bottom: out + y };
};
const SHADOW_ON_REACH = reachOf(SHADOW_ON);
// How far the limiting side of a picture may be from its limit: layout works in 64ths of a pixel,
// and the side that follows from the proportions is rounded once more (0.04px at most, measured).
const EXACT = 0.1;
// The home page (the redesign of 26 Nov 2026), its own constants. The type: 12.5px on a 15.2px
// line from 720px, 14.5px on an 18px line below, Light (font-size / line-height / font-weight);
// the intro is set like the rest of the page (the owner, 26 Nov 2026: "make the intro text on the
// homepage the same size font as the text on the rest of the page"; the handoff had it at 15px and
// 17.5px on a 21px line). Its line is the body's below 720px; from 720px, where it runs on in
// two lines in most windows, it is 18px (the owner, the same day: "please put just a little more
// breathing room between line 1 and line 2 of the intro text"; it was the body's 15.2px for an
// hour). HOME_STEP is that line, in px.
const HOME_BODY = { wide: '12.5px / 15.2px / 300', narrow: '14.5px / 18px / 300' };
const HOME_TYPE = { wide: '12.5px', narrow: '14.5px' };
const HOME_INTRO = { wide: '12.5px / 18px / 300', narrow: HOME_BODY.narrow };
const HOME_STEP = { wide: 18, narrow: 18 };
// The two addresses of the home page.
const HOME_ROUTES = ['/', '/projects/'];
// From 720px: the index is 20px from either edge of the page and its two columns are 29px apart,
// so the columns have the page less 69px between them and a grid cell is a quarter of that; each
// column starts with a 29px strip. A thumbnail is as large as fits 88% of its cell's width and
// 49.9733% of that width in height (86.5% of a 341.2 : 197.12 cell).
const HOME_EDGE = 20;
const HOME_GAP = 29;
const HOME_STRIP = 29;
const homeCell = (page) => (page - 2 * HOME_EDGE - HOME_GAP) / 4;
const HOME_THUMB = { width: 0.88, height: 0.499733 };
// Below 720px: a thumbnail is as large as fits the page less 124px and 132% of the page's width
// in height; its title is 16px under it and a cell has 22px above and below, so 44px to the next.
const HOME_PHONE = { side: 124, height: 1.32, under: 16, pad: 22, name: 0.88 };
// A grid cell's thumbnail with other proportions than its own, as client/covers.css would give them
// (--a, set in the page for the test): its box and its cell, and what `sizes` the build writes for a
// picture of those proportions. For the limits no cover of the content reaches today: a picture wide
// enough to be limited by its cell's width from 720px, one tall enough to be limited in height below.
const reshaped = async (page, a) => {
    const slug = await page.evaluate(() => document.querySelector('project-index .cell:has(.box)').dataset.slug);
    const style = await page.addStyleTag({ content: `project-index #cell-${slug} { --a: ${a}; }` });
    const got = await page.evaluate((slug) => {
        const cell = document.querySelector(`#cell-${slug}`);
        const c = cell.getBoundingClientRect();
        const b = cell.querySelector('.box').getBoundingClientRect();
        return { cell: c.width, width: b.width, height: b.height, off: Math.abs((b.left + b.right) / 2 - (c.left + c.right) / 2), page: document.documentElement.clientWidth, vw: innerWidth, vh: innerHeight };
    }, slug);
    await style.evaluate(el => el.remove());
    return { ...got, a, sizes: sizesPx(coverSizes({ width: Math.round(a * 1000), height: 1000 }), got.vw, got.vh) };
};
// The list: a sub-project's title is 20px in; a column fades over its last 1em, 12.5px.
const HOME_INDENT = 20;
const HOME_FADE = 12.5;
// The home page's text as typed (the front matter of content/site/index.md), and the intro's lines: the
// lines of the field that print something (an empty line does not, nor does a line of nothing but an
// image, which the site's Markdown leaves out). The field is the owner's to edit in the CMS: it may be
// one line or many, with links or without, or empty, so the checks take from it what the page should
// hold and never expect today's four lines.
const homeFront = matter(readFileSync(join(root, 'content/site/index.md'), 'utf8'), {}).data;
const homeIntro = String(homeFront.intro ?? '').split(/\r\n?|\n/).map(l => l.trim()).filter(l => l && homeText({ intro: l }).intro.length > 0);
// The links typed in a line in the form the CMS's help gives, [words](address), by the checks' own
// reading of the line: their addresses, of those the site prints as links (web, mail, phone, a path
// on this site). A round bracket inside an address is taken with it; an image, ![words](file), is
// no link (the site prints its words).
const homeLinks = (line) => [...line.matchAll(/(!?)\[[^\]]*\]\(((?:[^()\s]|\([^()\s]*\))+)\)/g)].filter(m => !m[1]).map(m => m[2]).filter(a => /^(https?:|mailto:|tel:|\/|#|\.\.?\/)/i.test(a));
// What the site makes of the field (homeText in server/content.js): the HTML of each part, and the
// addresses of the links in a part. The site's Markdown also makes a link of an address typed bare
// (https://…, www.…, a mail address), so a part can hold more links than were typed in brackets.
const homeParts = homeText(homeFront).intro;
const homePartLinks = (part) => [...part.matchAll(/<a href="([^"]*)">/g)].map(m => m[1]);
// What the stylesheet does with an intro is checked on a made-up one as well, set in the page in place
// of its own, so that every rule is tried whatever the owner's text is. Four lines of a field, read as
// the site reads the field (homeText), so each is the HTML of one part as the template gets it: the
// first begins with a slanted word and has a link with the full stop that follows it, the third a
// link of two words. Its second part is made longer in the page, a word at a time, until the text
// takes the lines a case asks for. It is never printed on the site.
const HOME_MADE_INTRO = homeText({ intro: '*one* [two](/info/).\nthree four five\nsix [seven eight](/info/), nine.\nten:' }).intro;
// The width in px that a `sizes` attribute promises the browser in a window of vw × vh: the first entry
// whose media condition holds (the site writes only max-width / min-width in px), its length worked out
// (vw, vh, px, calc, min). NaN for anything else, so a check that compares it fails.
const sizesPx = (sizes, vw, vh) => {
    const entries = [];
    for (let i = 0, depth = 0, from = 0; i <= sizes.length; i++) {
        if (sizes[i] === '(') depth++;
        else if (sizes[i] === ')') depth--;
        if (i === sizes.length || (sizes[i] === ',' && depth === 0)) { entries.push(sizes.slice(from, i).trim()); from = i + 1; }
    }
    for (const entry of entries) {
        const m = entry.match(/^\((max|min)-width:\s*([\d.]+)px\)\s+(.+)$/);
        if (m && !(m[1] === 'max' ? vw <= Number(m[2]) : vw >= Number(m[2]))) continue;
        const sum = (m ? m[3] : entry).replace(/([\d.]+)vw/g, (_, n) => `(${n} * ${vw / 100})`).replace(/([\d.]+)vh/g, (_, n) => `(${n} * ${vh / 100})`)
            .replace(/([\d.]+)px/g, '$1').replace(/calc/g, '').replace(/min\(/g, 'Math.min(');
        if (!sum.trim() || !/^[\d\s.+\-*/(),]*$/.test(sum.replace(/Math\.min/g, ''))) return NaN;
        try { return Number(new Function(`return ${sum};`)()); } catch { return NaN; }
    }
    return NaN;
};
// Pictures as { name, width, sizes: [the <img>'s, its <source>'s or null] } in a window of vw × vh: those whose
// `sizes` does not give the width the picture is shown at, to the pixel (the browser chooses the file by it,
// before any stylesheet; it lost the border's 12px with the picture, 19 Nov 2026). A picture with one file
// has no `srcset` and needs no `sizes`.
const sizesOff = (pictures, vw, vh) => pictures.map(({ name, width, sizes: [img, source] }) => {
    if (img === null && source === null) return '';
    if (source !== null && source !== img) return `${name}: <source> says ${source}, <img> ${img}`;
    const px = sizesPx(img ?? '', vw, vh);
    return Math.abs(px - width) <= 1 ? '' : `${name}: sizes gives ${Number.isNaN(px) ? 'nothing this check can read' : `${Math.round(px * 100) / 100}px`}, the picture is ${Math.round(width * 100) / 100}px wide (${img})`;
}).filter(Boolean);

// --- The project pages and the 404 page (the redesign of 26 Nov 2026): their own measures, apart from the
// constants above, which the home page's checks share. All of them are in client/site.css (the header),
// client/project.css (the page and the information) and components/project-slides.css (a set of photos).
// (An import of its own, so that the import above, which the home page's checks share, stays as it is.)
import { markdownLines } from '../server/markdown.js';

// From this width the sets of photos are the left half of the page and the information stays in place on
// the right; below it the information comes after the sets.
const WIDE = 900;
// What the pages are held to at a window `vw` wide.
const pageOf = (vw) => (vw >= WIDE ? {
    wide: true,
    head: 71, // --head: the header while the title is one line (39px + a 16px line + 16px)
    cap: 70, // --cap: the room kept under a photo for its caption
    chevron: 36, // --arrow: a chevron's column at either end of the caption row
    side: 34, // the page's side padding
    between: 17, // between the two halves
    under: 12, // from the photo to its caption
    title: '12.5px / 16px / 700', // the header's title; `back` is the same size, Light
    back: '12.5px / 16px / 300',
    text: '12.5px / 15.2px / 300', // the description
    facts: '12.5px / 17.75px / 300', // type, role, for, the years, the details: a line of 1.42
    caption: '11.5px / 13.5px / 300',
} : {
    wide: false,
    head: 95, // 50px + a 20px line + 22px is 92px; `min-height` makes it 95px
    // --cap: the row under a photo with a caption of two lines (14px, 2 × 17.5px, 8px), the information's
    // 8px of top padding and two lines of its facts (2 × 23.43px), so that a low window shows that there is text
    cap: 111.86,
    chevron: 26,
    side: 24,
    between: 0,
    under: 14,
    title: '16.5px / 20px / 700',
    back: '16.5px / 20px / 300',
    text: '16.5px / 20px / 300',
    facts: '16.5px / 23.43px / 300',
    caption: '14.5px / 17.5px / 300',
});
// The 404 page, which keeps the layout it had: the body's own type.
const plainType = (vw) => (vw >= 720 ? '12.5px / 15.2px / 300' : '14.5px / 18px / 300');
// The room a photo has: from 900px the left half of the page (the page less its 34px paddings and the 17px
// between the halves, halved) and the window's height less the header and the caption's room; below 900px
// the page less 24px on either side, and the same of the height.
const roomOf = (vw, vh) => { const d = pageOf(vw); return { width: d.wide ? (vw - 2 * d.side - d.between) / 2 : vw - 2 * d.side, height: Math.max(160, vh - d.head - d.cap) }; };
// Every photo is as large as fits its room (until 2 Dec 2026 a photo with others in its set on a page with
// "previous" kept its lower left chevron clear of that word, `cornered`; the chevrons are on the photo's
// edges from 900px since).
const photoWidth = (a, vw, vh) => {
    const room = roomOf(vw, vh);
    return Math.min(room.width, room.height * a);
};
// The colour of a chevron on or under a project photo: --link, as the browser gives it back.
const CHEVRON = 'rgb(153, 86, 122)';
// Its edge from 900px, where it lies on the photo: a soft white glow, one 2px drop shadow in white at 0.6, as the browser
// gives it back (6 Dec 2026, the owner: "is it possible for the pink arrows to have a slight white shadow outline", and, of a
// 1px white shadow laid twice, on a dark photo: "softer"). Below 900px it stands on the page's ground and has none.
const CHEVRON_EDGE = 'drop-shadow(rgba(255, 255, 255, 0.6) 0px 0px 2px)';
// From 900px on a page with "previous" the row under a photo (its dots and its caption) keeps a side column of
// at least CLEAR px from the half's left edge: the word ends 48.4px into the half, so 11.6px of air are left.
const CLEAR = 60;
// The width a project photo's `sizes` promises (as sizesPx above, which does not read max()).
const slideSizesPx = (sizes, vw, vh) => {
    const entries = [];
    for (let i = 0, depth = 0, from = 0; i <= sizes.length; i++) {
        if (sizes[i] === '(') depth++;
        else if (sizes[i] === ')') depth--;
        if (i === sizes.length || (sizes[i] === ',' && depth === 0)) { entries.push(sizes.slice(from, i).trim()); from = i + 1; }
    }
    for (const entry of entries) {
        const m = entry.match(/^\((max|min)-width:\s*([\d.]+)px\)\s+(.+)$/);
        if (m && !(m[1] === 'max' ? vw <= Number(m[2]) : vw >= Number(m[2]))) continue;
        const sum = (m ? m[3] : entry).replace(/([\d.]+)vw/g, (_, n) => `(${n} * ${vw / 100})`).replace(/([\d.]+)vh/g, (_, n) => `(${n} * ${vh / 100})`)
            .replace(/([\d.]+)px/g, '$1').replace(/calc/g, '');
        if (!sum.trim() || !/^[\d\s.+\-*/(),]*$/.test(sum.replace(/min|max/g, ''))) return NaN;
        try { return Number(new Function(`return ${sum.replace(/(min|max)\(/g, 'Math.$1(')};`)()); } catch { return NaN; }
    }
    return NaN;
};
// The full view (client/gallery.js, PhotoSwipe's core): the browser's window (never the whole screen), on black (`bg`) at `ground`
// (6 Dec 2026, the owner: "try the dark semi-transparent background", after a reference that runs PhotoSwipe's own black at 0.8; from
// 2 Dec until then the page's ground colour at 0.9, "let's also make the white background semi-transparent"), so a pixel of it over
// the plain page is one of `over` on every channel (242 × 0.2 is 48.4); the picture alone (the owner, the same day: "no dots", "no
// captions"; the page's dots and the caption stood under it from 3 Dec until then, and their room was kept): it keeps `margin` px from
// the window's top and bottom and, from `wide` px, `side` px from its left and right edges, a 44px arrow and 12px of air (below `wide`
// px its sides reach the window's), and nothing stands under it, so it is in the middle of the window; the close cross, the arrows from
// `wide` px and their focus ring are `ink`, the page's own ground colour (the owner: 'an "X" / Esc to leave lightbox (color: slightly
// off-white)', "some arrows on screen (color: slightly off-white)", and, asked whether that is the site's own #f2f2f2, "yes"; --link
// from 3 Dec until then). It fades in and out in `fade` ms at its final size and place (the owner: "i'm not sure I like the image slide
// from where it is to "full screen""; the site's 0.2s).
const VIEW = { wide: 900, bg: 'rgb(0, 0, 0)', ground: '0.8', over: [48, 49], ink: 'rgb(242, 242, 242)', margin: 24, side: 56, arrow: 44, air: 12, fade: 200 };
const fullView = () => {
    const root = document.querySelector('.pswp');
    const a = document.activeElement;
    // The slide shown: PhotoSwipe can leave an empty holder (for no photo, before the first) unhidden after a jump by more than one,
    // so the one that holds a picture.
    const item = root ? [...root.querySelectorAll('.pswp__item[aria-hidden="false"]')].find(i => i.querySelector('img.pswp__img')) ?? null : null;
    const img = item ? [...item.querySelectorAll('img.pswp__img')].find(i => !i.classList.contains('pswp__img--placeholder')) : null;
    const r = (el) => (el && el.getClientRects().length ? el.getBoundingClientRect().toJSON() : null);
    const said = (d) => `${d.localName}.${String(d.className?.baseVal ?? d.className).trim().replace(/\s+/g, '.')}${d.getAttribute('aria-label') ? ` "${d.getAttribute('aria-label')}"` : ''}`;
    // Anything of the dots' kind, anywhere in the view: a dot or a row of them, an element marked current or named as a dot is. The
    // view has none (6 Dec 2026).
    const dotLike = root ? [...root.querySelectorAll('.dot, .dots, [aria-current], [aria-label^="Image "]')] : [];
    // Anything of a caption's kind: the elements the view had for one until 6 Dec 2026 (its text, the box under the picture, the unseen
    // copy that measured it, which was appended to <body>), anywhere in the document, and a <figcaption> or PhotoSwipe's own caption in
    // the view.
    const captionLike = [...document.querySelectorAll('.gallery-under, .gallery-caption, .gallery-measure, .pswp figcaption, .pswp [class*="caption"]')];
    // What the view holds beside PhotoSwipe's own parts (the ground, the slides and their pictures, the top bar with its preloader,
    // the close button and the two arrows, each with its drawing): nothing, so nothing can stand under the picture.
    const own = '.pswp__bg, .pswp__scroll-wrap, .pswp__container, .pswp__item, .pswp__zoom-wrap, .pswp__img, .pswp__top-bar, .pswp__preloader, .pswp__preloader *, .pswp__button--close, .pswp__button--arrow, .pswp__button svg, .pswp__button svg *';
    const extras = root ? [...root.querySelectorAll('*')].filter(el => !el.matches(own)) : [];
    // Which photo it shows, by its file's name (the name and hash before the width and the type), among the page's photos.
    const stem = (src) => (src ?? '').split('/').pop().replace(/\.\d+\.\w+$/, '');
    const frames = [...document.querySelectorAll('project-slides .frame, picture[data-zoom]')];
    const at = img ? frames.find(f => stem(f.querySelector('img')?.getAttribute('src')) === stem(img.currentSrc || img.getAttribute('src'))) : null;
    const atSet = at ? [...(at.closest('project-slides') ?? at.parentElement).querySelectorAll('.frame, picture[data-zoom]')] : [];
    const set = document.querySelector('project-slides:first-of-type');
    const button = (name) => root?.querySelector(`.pswp__button--${name}`);
    const cs = (el) => (el ? getComputedStyle(el) : null);
    // How a control is drawn: its line's colour, any edge round it, and how opaque it is.
    const look = (b) => (b ? [cs(b.querySelector('path')).stroke, cs(b.querySelector('svg')).filter, cs(b.querySelector('svg')).opacity].join(' | ') : '');
    return {
        full: Boolean(root) && document.fullscreenElement === root,
        open: document.querySelectorAll('.pswp').length,
        parent: root?.parentElement?.localName ?? '',
        role: root?.getAttribute('role') ?? '',
        modal: root?.getAttribute('aria-modal') ?? '',
        label: root?.getAttribute('aria-label') ?? null,
        focusIn: Boolean(root) && root.contains(a),
        focus: a === document.body ? 'body' : (a?.className?.baseVal ?? a?.className) || a?.localName || '',
        alt: img?.alt ?? null,
        img: r(img),
        loaded: Boolean(img) && img.complete && img.naturalWidth > 0,
        file: img?.currentSrc?.split('/').pop() ?? '',
        bg: root ? [cs(root.querySelector('.pswp__bg')).backgroundColor, cs(root.querySelector('.pswp__bg')).opacity].join(' ') : '',
        close: button('close') ? [button('close').getAttribute('aria-label'), r(button('close')) !== null, look(button('close'))] : null,
        zoomButton: Boolean(button('zoom')) && r(button('zoom')) !== null,
        counter: Boolean(root?.querySelector('.pswp__counter')),
        arrows: ['arrow--prev', 'arrow--next'].map(n => button(n)).map(b => (b ? { label: b.getAttribute('aria-label'), shown: r(b) !== null && cs(b).visibility === 'visible' && !b.disabled, disabled: b.disabled, box: r(b), drawing: r(b.querySelector('svg')), stroke: cs(b.querySelector('path'))?.stroke ?? '', look: look(b) } : null)),
        dotLike: dotLike.map(said),
        captionLike: captionLike.map(said),
        extras: extras.map(said),
        // Every word the view shows (its controls are drawings; their names are attributes).
        text: root ? root.innerText.replace(/\s+/g, ' ').trim() : '',
        crossBox: r(root?.querySelector('.pswp__button--close svg')),
        several: atSet.length > 1,
        pageGround: getComputedStyle(document.body).backgroundColor,
        rootGround: getComputedStyle(document.documentElement).backgroundColor,
        index: at ? atSet.indexOf(at) : -1,
        // The box the page shows that photo at (none while the page shows another), and the screen's pixels to the px.
        pageBox: at && at.getBoundingClientRect().width > 0 ? r(at) : null,
        dpr: devicePixelRatio,
        page: set?.state?.index ?? null,
        y: scrollY,
        vw: document.documentElement.clientWidth,
        vh: innerHeight,
        selected: String(getSelection()),
    };
};
// Until the full view is open and at rest: its picture loaded, and where it was for the last 6 frames (the opening and a step are
// animations), and PhotoSwipe's keys bound (it binds them once it has opened).
const viewRest = async (page) => (await page.evaluate(() => { window.__viewRest = 0; window.__viewWas = null; }).then(() => true, () => true)) && page.waitForFunction(() => {
    const item = [...document.querySelectorAll('.pswp--open .pswp__item[aria-hidden="false"]')].find(i => i.querySelector('img.pswp__img')) ?? null;
    const img = item && [...item.querySelectorAll('img.pswp__img')].find(i => !i.classList.contains('pswp__img--placeholder'));
    const now = img && img.complete && img.naturalWidth > 0 && !item.querySelector('.pswp__img--placeholder') ? JSON.stringify(img.getBoundingClientRect()) : null;
    window.__viewRest = now && now === window.__viewWas ? (window.__viewRest ?? 0) + 1 : 0;
    window.__viewWas = now;
    return window.__viewRest >= 6;
}, null, { timeout: 8000, polling: 'raf' }).then(() => true, () => false);
// A click at a share of the full view's picture's width, in the middle of its height (its thirds: round 9).
const thirdClick = async (page, share) => {
    const v = await page.evaluate(fullView);
    await page.mouse.click(v.img.left + v.img.width * share, v.img.top + v.img.height / 2);
};
const viewGone = (page) => page.waitForFunction(() => !document.querySelector('.pswp'), null, { timeout: 5000 }).then(() => true, () => false);
// The colours a part of the window is drawn in, from its pixels: every colour in the clip as [r, g, b, how many pixels].
const coloursOf = async (page, clip) => {
    const { data, info } = await sharp(await page.screenshot({ clip })).raw().toBuffer({ resolveWithObject: true });
    const seen = new Map();
    for (let i = 0; i < data.length; i += info.channels) { const k = `${data[i]},${data[i + 1]},${data[i + 2]}`; seen.set(k, (seen.get(k) ?? 0) + 1); }
    return [...seen].map(([k, n]) => [...k.split(',').map(Number), n]);
};
// Is a pixel the full view's ground over the plain page (black at 0.8 over #f2f2f2: 48 or 49 on every channel), and is it its
// off-white (the page's ground colour, 242 on every channel, within 2)?
const viewDark = ([r, g, b]) => [r, g, b].every(v => VIEW.over.includes(v)) && r === g && g === b;
const viewInk = ([r, g, b]) => [r, g, b].every(v => Math.abs(v - 242) <= 2);
// What is off in the pixels of a control drawn in the view's off-white on its ground (a clip that holds the drawing over the plain
// page), or '': some pixels are the off-white itself, and every other one is the ground or a grey between the two (the line's
// smoothed edge), so nothing there is drawn in another colour.
const inkOff = (colours, what) => {
    const ink = colours.filter(viewInk).reduce((sum, c) => sum + c[3], 0);
    const odd = colours.filter(([r, g, b]) => Math.max(r, g, b) - Math.min(r, g, b) > 2 || Math.min(r, g, b) < VIEW.over[0] - 1 || Math.max(r, g, b) > 244);
    return [ink > 0 ? '' : `no pixel of ${what} is rgb(242, 242, 242)`, odd.length ? `${what} has pixels of another colour: ${odd.slice(0, 3).map(c => `rgb(${c.slice(0, 3).join(', ')})`).join(', ')}` : ''].filter(Boolean).join('; ');
};
// The size the full view shows a picture at, as a share of its file's px (2 Dec 2026, the owner, a trial: "max image size will be
// native image size (don't fill browser window / upsize)", and on a screen of two device pixels to the px "it's still increasing all
// images to fill the browser"; 6 Dec 2026: "keep images their current native size. no fullscreen/upscaling"): as large as the window
// allows, but no more than one pixel of the file on one pixel of the screen, and never smaller than the page shows the photo.
// The room the picture has: the window less its margins, and nothing under the picture.
const viewRoom = (v) => {
    const side = v.vw >= VIEW.wide ? VIEW.side : 0;
    return { x: v.vw - 2 * side, y: v.vh - 2 * VIEW.margin, side };
};
const viewFit = (v, want) => {
    const space = viewRoom(v);
    const room = Math.min(space.x / want.width, space.y / want.height);
    const page = v.pageBox ? Math.min(v.pageBox.width / want.width, v.pageBox.height / want.height) : 0;
    return Math.min(room, Math.max(1 / (v.dpr || 1), page));
};
// What is off in the full view, or '': the picture at viewFit()'s size (the side that limits it on its room's edge, or one pixel of
// its file on one of the screen, or the page's own size), in the middle of the window, inside its margins (24px above and below, 56px
// beside it from 900px); alone: no dot and nothing of the dots' kind, no caption and nothing of a caption's kind (the page's photo may
// have both), no word shown, nothing in the view but PhotoSwipe's own parts; on black at 0.8; the close cross in its place, and from
// 900px the arrows in theirs, each drawn in the page's ground colour, fully opaque, with no edge.
const viewOff = (v, want) => {
    const off = [];
    if (!v.img) return 'no picture';
    const wide = v.vw >= VIEW.wide;
    const fit = viewFit(v, want);
    const near = (a, b, by = 0.6) => Math.abs(a - b) <= by;
    if (!near(v.img.width, want.width * fit) || !near(v.img.height, want.height * fit)) off.push(`the picture ${v.img.width.toFixed(1)} × ${v.img.height.toFixed(1)}, not ${(want.width * fit).toFixed(1)} × ${(want.height * fit).toFixed(1)} in a window of ${v.vw} × ${v.vh}`);
    const space = viewRoom(v);
    if (!near((v.img.left + v.img.right) / 2, v.vw / 2) || !near((v.img.top + v.img.bottom) / 2, v.vh / 2)) off.push(`the picture not in the middle of the window (${v.img.left.toFixed(1)}, ${v.img.top.toFixed(1)})`);
    if (v.img.left < space.side - 0.6 || v.img.right > v.vw - space.side + 0.6 || v.img.top < VIEW.margin - 0.6 || v.img.bottom > v.vh - VIEW.margin + 0.6) off.push(`the picture outside its margins (${JSON.stringify(v.img)})`);
    if (v.dotLike.length) off.push(`dots, or things of their kind: ${v.dotLike.slice(0, 3).join(', ')}`);
    if (v.captionLike.length) off.push(`a caption, or things of its kind: ${v.captionLike.slice(0, 3).join(', ')}`);
    if (v.text) off.push(`the view shows the words "${v.text.slice(0, 80)}"`);
    if (v.extras.length) off.push(`the view holds more than PhotoSwipe's own parts: ${v.extras.slice(0, 3).join(', ')}`);
    if (v.bg !== `${VIEW.bg} ${VIEW.ground}`) off.push(`the ground ${v.bg}, not ${VIEW.bg} at ${VIEW.ground}`);
    if (v.pageGround !== VIEW.ink) off.push(`the page's ground colour is ${v.pageGround}, not the ${VIEW.ink} the view's controls are held to`);
    // The close cross: from 900px in the arrows' column (3 Dec 2026, the owner: "pull the top right x in a few pixels. i'm not sure
    // the correct amount but it appears you've already chosen padding for the right and left arrows in lightbox mode"), its centre
    // 22px from the window's top and on the right arrow's centre line (that line, half a 44px button from the edge, when the last
    // photo has no right arrow); below 900px inside the 24px corner, over the ground above a picture that reaches the window's
    // sides. Never on the picture. In the page's ground colour (6 Dec 2026, the owner: 'an "X" / Esc to leave lightbox (color:
    // slightly off-white)').
    {
        const x = v.crossBox;
        if (!x) off.push('no close cross');
        else {
            const cx = (x.left + x.right) / 2;
            const cy = (x.top + x.bottom) / 2;
            const next = v.arrows[1];
            const line = next?.shown && next.box ? (next.box.left + next.box.right) / 2 : v.vw - VIEW.arrow / 2;
            const inPicture = x.left < v.img.right && x.right > v.img.left && x.top < v.img.bottom && x.bottom > v.img.top;
            if (wide ? (Math.abs(cx - line) > 1 || Math.abs(cy - VIEW.arrow / 2) > 1) : (x.left < v.vw - VIEW.margin - 0.5 || x.right > v.vw + 0.5 || x.top < -0.5 || x.bottom > VIEW.margin + 0.5)) off.push(`the close cross centred at ${cx.toFixed(1)}, ${cy.toFixed(1)}${wide ? `, not on the arrows' line ${line.toFixed(1)} and 22px down` : ', not inside the 24px corner'}`);
            if (inPicture) off.push('the close cross on the picture');
            if (v.close?.[2] !== `${VIEW.ink} | none | 1`) off.push(`the close cross drawn ${v.close?.[2]}, not ${VIEW.ink} | none | 1`);
        }
    }
    // From 900px the arrows are outside the picture (3 Dec 2026, the owner: "maybe the arrows go inside the image when it's on the
    // project detail page and out of the image when it's on the image detail page (lightbox)"): each one that has a photo to step
    // to is shown, a 44px button at the window's left or right edge in the middle of the window's height, at least 12px beside the
    // picture's box, drawn like the cross (6 Dec 2026, the owner: "some arrows on screen (color: slightly off-white)").
    if (wide) {
        for (const [n, a] of [['prev', v.arrows[0]], ['next', v.arrows[1]]]) {
            if (!a || a.disabled) continue;
            const b = a.box;
            if (!a.shown || !b) { off.push(`the ${n} arrow not shown`); continue; }
            const edge = n === 'prev' ? near(b.left, 0) : near(b.right, v.vw);
            const air = n === 'prev' ? v.img.left - b.right : b.left - v.img.right;
            if (!edge || !near(b.width, VIEW.arrow) || !near((b.top + b.bottom) / 2, v.vh / 2) || air < VIEW.air - 0.6) off.push(`the ${n} arrow from ${b.left.toFixed(1)} to ${b.right.toFixed(1)}, ${b.top.toFixed(1)} to ${b.bottom.toFixed(1)}, ${air.toFixed(1)}px beside the picture`);
            if (a.look !== `${VIEW.ink} | none | 1`) off.push(`the ${n} arrow drawn ${a.look}, not ${VIEW.ink} | none | 1`);
        }
    }
    return off.join('; ');
};

// --- The pages of text with one picture, About (/info/) and Collaborations (the redesign of 26 Nov 2026):
// shared/pages/sheet.html, client/sheet.css, and the header they share with the project pages (pageOf above).
// (Imports of their own, so that the imports the other checks share stay as they are.)
import { markdownInline } from '../server/markdown.js';
import { sheet as shapeSheet, figuresCss } from '../server/content.js';
import siteConfig from '../site.config.js';

// The pages, by content file (content/site/<name>.md), which is also the address (/<name>/) and the folder of
// the page's picture (images/<name>/); `title` is what the page is called when its own title is left empty.
const SHEET_PAGES = [{ name: 'info', title: 'About' }, { name: 'collaborations', title: 'Collaborations' }];
// Their content files, as typed.
const sheetFronts = SHEET_PAGES.map(s => ({ ...s, ...matter(readFileSync(join(root, 'content/site', `${s.name}.md`), 'utf8'), {}) }));
// What such a page prints, worked out from its content file: its title; its text as the site's renderer
// prints it; its picture's path under images/ ('' when the content names none, or one that is not there: the
// CMS writes the public path, and a bare file name is looked for in the page's own folder); the picture's
// description; its caption (a picture's, so none without one); its footnotes, a paragraph each, as typed and
// as their words.
const sheetWants = (s) => {
    const typed = decodeURIComponent(text(s.data.image)).replace(/\\/g, '/');
    let image = typed && !typed.includes('/') ? `${s.name}/${typed}` : typed.replace(/^\/?images\//, '').replace(/^\/+/, '');
    if (image && !existsSync(join(root, 'images', image))) image = '';
    const typedNotes = text(s.data.note).split(/\n\s*\n/).map(t => t.replace(/\s+/g, ' ').trim()).filter(Boolean);
    return { title: text(s.data.title) || s.title, body: markdown(s.content), image, alt: text(s.data.alt), caption: image ? markdownInline(text(s.data.caption)) : '', typedNotes, notes: typedNotes.map(t => words(t)) };
};
// What such a page is held to at a window `vw` wide. From 900px the picture is the left half of the page and
// the text the right, the footnote under the text; below 900px the text comes first, then the picture with
// its caption, then the footnote.
const sheetOf = (vw) => (vw >= WIDE ? {
    wide: true,
    side: 34, // the page's side padding
    between: 17, // between the two halves
    column: 292, // the text and the footnote are at most this wide
    first: 4, // from the header to the text's first line
    apart: 7, // between two paragraphs
    under: 12, // from the picture to its caption
    note: 29, // from the text, which ends with a paragraph's 7px, to the footnote
    hang: 0.8, // the lines of a footnote after its first start this many em further in
    end: 60, // under the lowest thing on the page
    text: '12.5px / 15.2px / 300',
    caption: '11.5px / 13.5px / 300',
} : {
    wide: false,
    side: 24,
    first: 30,
    apart: 15,
    picture: 28, // from the text to the picture
    under: 14,
    note: 34, // from the picture, or its caption, to the footnote
    hang: 1.1,
    end: 96,
    text: '16.5px / 20px / 300',
    caption: '14.5px / 17.5px / 300',
});
// From 900px the picture leaves this much of the window's height free, besides the header: it is as large as
// fits its half of the page and the window less the header less this, and its room is never less tall than SHEET_LEAST.
const SHEET_KEEP = 76;
const SHEET_LEAST = 160;
// A caption is at most this wide, at every width.
const SHEET_CAPTION = 420;
// The room the picture has in a window of vw × vh, and the width it is shown at with proportions a : 1.
const sheetRoom = (vw, vh) => {
    const d = sheetOf(vw);
    return d.wide ? { width: (vw - 2 * d.side - d.between) / 2, height: Math.max(SHEET_LEAST, vh - pageOf(vw).head - SHEET_KEEP) } : { width: vw - 2 * d.side, height: Infinity };
};
const sheetWidth = (a, vw, vh) => { const room = sheetRoom(vw, vh); return Math.min(room.width, room.height * a); };
// Such a page as it lies in the window: the header, the text and its paragraphs, the picture's box and its
// image, the caption, the footnote and its lines.
const sheetLie = (page) => page.evaluate(() => {
    const box = (el) => { if (!el || !el.getClientRects().length) return null; const b = el.getBoundingClientRect(); return { top: b.top, bottom: b.bottom, left: b.left, right: b.right, width: b.width, height: b.height }; };
    const type = (el) => { const s = getComputedStyle(el); return [s.fontSize, s.lineHeight, s.fontWeight].join(' / '); };
    // The lines of a piece of text as the browser laid them out, from the text itself: each { top, left, right }.
    const linesOf = (el) => {
        const rects = [];
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
            if (!n.data.trim()) continue;
            const range = document.createRange();
            range.selectNodeContents(n);
            rects.push(...[...range.getClientRects()].filter(r => r.width > 0 && r.height > 0));
        }
        const lines = [];
        for (const r of rects.sort((a, b) => a.top - b.top || a.left - b.left)) {
            const line = lines.find(l => Math.abs(l.top - r.top) < r.height / 2);
            if (line) { line.left = Math.min(line.left, r.left); line.right = Math.max(line.right, r.right); } else lines.push({ top: r.top, left: r.left, right: r.right });
        }
        return lines;
    };
    const para = (p) => ({ ...box(p), type: type(p), step: parseFloat(getComputedStyle(p).lineHeight), lines: linesOf(p) });
    const head = document.querySelector('.project-head');
    const h1 = head?.querySelector('h1');
    const back = document.querySelector('.back');
    const link = back?.querySelector('a');
    const main = document.querySelector('main.sheet');
    const textEl = main.querySelector(':scope > .text');
    const figure = main.querySelector(':scope > figure');
    const picture = figure?.querySelector('picture');
    const img = picture?.querySelector('img');
    const caption = figure?.querySelector('figcaption');
    const note = main.querySelector(':scope > .note');
    const vw = document.documentElement.clientWidth;
    const at = document.elementFromPoint(vw / 2, 10);
    const ps = picture ? getComputedStyle(picture) : null;
    return {
        y: scrollY,
        vw,
        vh: innerHeight,
        wide: document.documentElement.scrollWidth,
        tall: document.documentElement.scrollHeight,
        ground: getComputedStyle(document.body).backgroundColor,
        head: head ? { ...box(head), position: getComputedStyle(head).position, ground: getComputedStyle(head).backgroundColor, image: getComputedStyle(head).backgroundImage, onTop: Boolean(at) && head.contains(at) } : null,
        title: h1 ? { ...box(h1), type: type(h1), text: h1.textContent.trim(), link: Boolean(h1.querySelector('a')), lines: linesOf(h1) } : null,
        back: link ? { ...box(back), type: type(link), word: link.textContent, href: link.getAttribute('href'), colour: getComputedStyle(link).color, lean: getComputedStyle(link).transform } : null,
        main: box(main),
        order: [...main.children].map(el => el.className || el.localName),
        text: box(textEl),
        paras: textEl ? [...textEl.querySelectorAll(':scope > p')].map(para) : [],
        figure: box(figure),
        id: figure?.id ?? '',
        a: figure ? Number(getComputedStyle(figure).getPropertyValue('--a')) || null : null,
        picture: picture ? {
            ...box(picture),
            border: ['Top', 'Right', 'Bottom', 'Left'].map(k => ps[`border${k}Width`]).join(' '),
            padding: ['Top', 'Right', 'Bottom', 'Left'].map(k => ps[`padding${k}`]).join(' '),
            shadow: ps.boxShadow,
            clip: ps.overflow,
            cursor: ps.cursor,
            touch: ps.touchAction,
            zoom: picture.hasAttribute('data-zoom'),
        } : null,
        img: img ? {
            ...box(img),
            fit: getComputedStyle(img).objectFit,
            alt: img.getAttribute('alt'),
            loaded: img.complete && img.naturalWidth > 0,
            attrs: [Number(img.getAttribute('width')), Number(img.getAttribute('height'))],
            current: decodeURIComponent(img.currentSrc).split('/').pop(),
            sizes: [img.getAttribute('sizes'), picture.querySelector('source')?.getAttribute('sizes') ?? null],
            // The files the browser chooses from (the WebP ones where it takes those): [width, file name].
            files: (picture.querySelector('source')?.getAttribute('srcset') || img.getAttribute('srcset') || '').split(',').map(c => c.trim().split(/\s+/)).filter(c => c.length === 2).map(([url, w]) => [parseFloat(w), decodeURIComponent(url).split('/').pop()]),
        } : null,
        caption: caption ? { ...box(caption), type: type(caption), colour: getComputedStyle(caption).color, align: getComputedStyle(caption).textAlign, text: caption.textContent.replace(/\s+/g, ' ').trim(), lines: linesOf(caption) } : null,
        // The caption colour as the stylesheet names it (--caption, a hex colour), as the browser gives a colour back.
        captionInk: getComputedStyle(document.documentElement).getPropertyValue('--caption').trim().replace(/^#(..)(..)(..)$/, (_, r, g, b) => `rgb(${parseInt(r, 16)}, ${parseInt(g, 16)}, ${parseInt(b, 16)})`),
        note: note ? { ...box(note), paras: [...note.querySelectorAll(':scope > p')].map(p => ({ ...para(p), pad: parseFloat(getComputedStyle(p).paddingLeft), indent: parseFloat(getComputedStyle(p).textIndent), size: parseFloat(getComputedStyle(p).fontSize) })) } : null,
    };
});
// What of such a page is not as the design has it in its window, or '' (the page at its top).
const sheetOff = (m) => {
    const d = sheetOf(m.vw);
    const h = pageOf(m.vw);
    const off = [];
    const near = (a, b, by = 0.5) => Math.abs(a - b) <= by;
    const centre = m.vw / 2;
    // The header: the project pages', its title not a link.
    if (!m.head || !near(m.head.top, 0) || !near(m.head.height, h.head) || m.head.position !== 'sticky' || m.head.ground !== m.ground || m.head.image !== 'none' || !m.head.onTop) off.push(`the header: ${JSON.stringify(m.head)}`);
    if (!m.title || m.title.link || m.title.type !== h.title || m.title.lines.length !== 1 || !near((m.title.lines[0].left + m.title.lines[0].right) / 2, centre, 1) || !near(m.title.top, h.wide ? 39 : 50)) off.push(`the title: ${JSON.stringify(m.title)}`);
    if (!m.back || m.back.word !== 'back' || m.back.href !== '/' || m.back.type !== h.back || m.back.colour !== 'rgb(128, 114, 121)' || !/^matrix\(1, 0, 0\.105\d*, 1, 0, 0\)$/.test(m.back.lean) || !near(m.back.left, d.side) || !near(m.back.top, h.wide ? 39 : 50)) off.push(`back: ${JSON.stringify(m.back)}`);
    // The text: its place, its type, its paragraphs each whole lines and the same distance apart.
    const room = sheetRoom(m.vw, m.vh);
    const column = d.wide ? Math.min(d.column, room.width) : m.vw - 2 * d.side;
    const left = d.wide ? centre + d.between / 2 : d.side;
    if (m.text) {
        if (!near(m.text.left, left) || !near(m.text.width, column)) off.push(`the text from ${m.text.left}, ${m.text.width} wide, not from ${left}, ${column} wide`);
        if (!m.paras.length || !near(m.paras[0].top, h.head + d.first)) off.push(`the text's first line at ${m.paras[0]?.top}, not ${h.head + d.first}`);
        m.paras.forEach((p, i) => {
            if (p.type !== d.text) off.push(`paragraph ${i + 1} in ${p.type}`);
            if (!near(p.height / p.step, Math.round(p.height / p.step), 0.02) || p.lines.length !== Math.round(p.height / p.step)) off.push(`paragraph ${i + 1} is ${p.height} tall with ${p.lines.length} lines of ${p.step}`);
            if (i > 0 && !near(p.top - m.paras[i - 1].bottom, d.apart, 0.1)) off.push(`paragraph ${i + 1} is ${p.top - m.paras[i - 1].bottom} under the one before, not ${d.apart}`);
            if (!near(p.left, left) || p.right > left + column + 0.5) off.push(`paragraph ${i + 1} from ${p.left} to ${p.right}`);
        });
    }
    const last = m.paras.at(-1);
    // The picture: whole, as large as fits its room, the side that limits it on its limit; no border, the shadow.
    if (m.figure) {
        const want = sheetWidth(m.a ?? 1.5, m.vw, m.vh);
        const p = m.picture;
        if (!p || !m.img) off.push('a figure without a picture');
        else {
            if (!near(p.width, want, EXACT) || !near(p.height, want / (m.a ?? 1.5), EXACT)) off.push(`the picture is ${p.width} × ${p.height}, not ${want} × ${want / (m.a ?? 1.5)}`);
            if (!(near(p.width, room.width, EXACT) || near(p.height, room.height, EXACT))) off.push(`neither side of the picture is on its limit (${p.width} × ${p.height} in ${room.width} × ${room.height})`);
            if (p.width > room.width + EXACT || p.height > room.height + EXACT) off.push(`the picture is larger than its room (${p.width} × ${p.height} in ${room.width} × ${room.height})`);
            if (d.wide ? !near(p.right, centre - d.between / 2, EXACT) || !near(p.top, h.head, EXACT) : !near(p.left, d.side, EXACT) || !near(p.right, m.vw - d.side, EXACT)) off.push(`the picture from ${p.left} to ${p.right}, its top at ${p.top}`);
            if (!d.wide && last && !near(p.top - last.bottom, d.picture, 0.1)) off.push(`the picture is ${p.top - last.bottom} under the text, not ${d.picture}`);
            if (p.border !== '0px 0px 0px 0px' || p.padding !== '0px 0px 0px 0px' || p.shadow !== SHADOW || p.clip !== 'visible') off.push(`the picture's box: border ${p.border}, padding ${p.padding}, shadow ${p.shadow}, overflow ${p.clip}`);
            if (!near(m.figure.left, p.left, EXACT) || !near(m.figure.width, p.width, EXACT) || !near(m.figure.top, p.top, EXACT)) off.push(`the figure is not its picture's width (${m.figure.left}, ${m.figure.width})`);
            // The image is stretched over the whole box, which has the picture's proportions: nothing is cut off, nothing shows beside it.
            // (That the files themselves have those proportions, within the half pixel a resized file is rounded by, is checked from dist/.)
            if (['left', 'top', 'width', 'height'].some(k => !near(m.img[k], p[k], 0.02)) || m.img.fit !== (m.img.attrs[0] ? 'fill' : 'contain')) off.push(`the image does not cover its box (${m.img.fit}; ${m.img.width} × ${m.img.height} in ${p.width} × ${p.height})`);
            if (m.a !== null && Math.abs(m.a - Math.round((m.img.attrs[0] / m.img.attrs[1]) * 10000) / 10000) > 1e-9) off.push(`--a is ${m.a}, the image ${m.img.attrs.join(' × ')}`);
            if (!p.zoom || p.touch !== 'manipulation') off.push(`the picture is not marked to open (data-zoom: ${p.zoom}, touch-action: ${p.touch})`);
        }
        const c = m.caption;
        if (c && p) {
            if (!near(c.top - p.bottom, d.under, 0.1)) off.push(`the caption is ${c.top - p.bottom} under the picture, not ${d.under}`);
            if (c.type !== d.caption || c.colour !== m.captionInk || c.align !== 'center') off.push(`the caption in ${c.type}, ${c.colour}, ${c.align}`);
            if (c.width > SHEET_CAPTION + 0.01 || c.left < m.figure.left - 0.5 || c.right > m.figure.right + 0.5 || !near((c.left + c.right) / 2, (p.left + p.right) / 2)) off.push(`the caption from ${c.left} to ${c.right} under a picture from ${p.left} to ${p.right}`);
            if (!near(c.width, Math.min(SHEET_CAPTION, p.width), 0.1)) off.push(`the caption is ${c.width} wide, not ${Math.min(SHEET_CAPTION, p.width)}`);
            if (c.lines.some(l => l.left < c.left - 1 || l.right > c.right + 1)) off.push('a line of the caption reaches outside its box');
        }
        if (d.wide && m.text && m.figure.right > m.text.left - d.between + 0.5) off.push(`the picture reaches to ${m.figure.right}, the text starts at ${m.text.left}`);
    }
    // The footnote: under the text from 900px, after the picture and its caption below; its first line at the edge, the others hung.
    if (m.note) {
        const above = d.wide ? (last ? last.bottom + d.apart : null) : (m.caption ?? m.picture ?? last)?.bottom ?? null;
        if (above !== null && !near(m.note.top - above, d.note, 0.1)) off.push(`the footnote is ${m.note.top - above} under ${d.wide ? 'the text' : m.caption ? 'the caption' : m.picture ? 'the picture' : 'the text'}, not ${d.note}`);
        if (!near(m.note.left, left) || !near(m.note.width, column)) off.push(`the footnote from ${m.note.left}, ${m.note.width} wide, not from ${left}, ${column} wide`);
        m.note.paras.forEach((p, i) => {
            if (p.type !== d.text) off.push(`footnote ${i + 1} in ${p.type}`);
            if (!near(p.pad, d.hang * p.size, 0.01) || !near(p.indent, -p.pad, 0.01)) off.push(`footnote ${i + 1} hangs by ${p.pad} and ${p.indent}, not ${d.hang * p.size}`);
            if (!p.lines.length || !near(p.lines[0].left, m.note.left) || p.lines.slice(1).some(l => !near(l.left, m.note.left + p.pad)) || p.lines.some(l => l.right > m.note.right + 0.5)) off.push(`footnote ${i + 1}: its lines start at ${p.lines.map(l => Math.round(l.left * 100) / 100).slice(0, 3).join(', ')} in a box from ${m.note.left}`);
            if (i > 0 && !near(p.top - m.note.paras[i - 1].bottom, d.apart, 0.1)) off.push(`footnote ${i + 1} is ${p.top - m.note.paras[i - 1].bottom} under the one before`);
        });
    }
    // The order on the page, and its end: the page's bottom padding under the lowest thing on it.
    const tops = [m.text, d.wide ? null : m.figure, d.wide ? null : m.caption, m.note].filter(Boolean).map(b => b.top);
    if (tops.some((t, i) => i > 0 && t < tops[i - 1])) off.push(`the parts are not one under the other (${tops.join(', ')})`);
    if (d.wide && m.note && m.figure && m.note.left < m.figure.right) off.push('the footnote is under the picture, not under the text');
    // From 900px a caption does not count for that padding: it stands in the room the picture keeps free under itself (76px of
    // the window's height), so the page ends 60px under the text and its footnote, or where the caption ends, whichever is
    // lower. (With the 60px under the caption as well, as the design had it, the Collaborations page scrolled by 23px with
    // everything on it in the window.) A picture without a caption has the 60px under it, as it always had.
    const written = Math.max(...[m.note?.bottom, m.text ? m.text.bottom + (!d.wide && !m.note && !m.figure ? d.apart : 0) : null].filter(v => typeof v === 'number'), h.head);
    const end = d.wide && m.figure && m.caption ? Math.max(m.figure.bottom, written + d.end) : Math.max(written, m.figure?.bottom ?? 0) + d.end;
    if (!near(m.main.bottom, end, 0.1)) off.push(`the page ends at ${m.main.bottom}, not at ${end}: ${d.end}px under its lowest part${d.wide && m.caption ? ', for which a caption does not count' : ''}`);
    if (Math.abs(m.tall - Math.max(m.vh, m.main.bottom + m.y)) > 1) off.push(`the page is ${m.tall} tall, its content ends at ${m.main.bottom + m.y}`);
    if (m.wide > m.vw) off.push(`the page is ${m.wide}px wide`);
    return off.join('; ');
};

// --- what the site should contain, from content/ directly

const projectsDir = join(root, 'content/projects');
const fronts = readdirSync(projectsDir).filter(f => f.endsWith('.md'))
    .map(f => ({ file: f, ...matter(readFileSync(join(projectsDir, f), 'utf8'), {}) }));
const published = fronts.filter(f => f.data.published === true);
const html = (v) => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// One line of Markdown as the words a reader sees, by the site's own renderer.
const words = (md) => markdownText(String(md));
// HTML as its text, still escaped as html() escapes.
const textOf = (h) => String(h).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ');
// The first words of a Markdown body as the site prints them (escaped, like textOf).
const opening = (md) => textOf(markdown(String(md))).trim().split(' ').slice(0, 4).join(' ');
const photos = (p) => (p.data.images ?? []).map(im => (typeof im === 'string' ? { image: im } : im)).filter(im => im?.image);
// A project's photos by set, as the page shows them: a photo's set is its `set` (a whole number
// from 1; 1 when it is left out), the sets are in ascending number order, and the photos of a
// set keep their order in the list.
const setOf = (im) => (typeof im.set === 'number' || typeof im.set === 'string') && im.set !== '' && Number.isInteger(Number(im.set)) && Number(im.set) >= 1 ? Number(im.set) : 1;
const setsOf = (p) => [...new Set(photos(p).map(setOf))].sort((a, b) => a - b).map(n => photos(p).filter(im => setOf(im) === n));
const firstSet = (p) => setsOf(p)[0] ?? [];
// A front-matter value as text, and as a list of texts (the CMS drops what is empty; a role may be one line or several).
const text = (v) => (v === null || v === undefined ? '' : v instanceof Date ? v.toISOString().slice(0, 10) : String(v)).trim();
const texts = (v) => (Array.isArray(v) ? v : v === null || v === undefined || v === '' ? [] : [v]).map(text).filter(Boolean);
// Text as a browser prints it: white space (two spaces typed for one, a tab, a line break) is one space.
// The same white space as the build's when it writes the dates into --dates; a no-break space is not part of it.
const spaced = (t) => String(t).replace(/[\t\n\f\r ]+/g, ' ').trim();
// A project's "More details" as its page prints them, worked out here from the text as typed: blocks of lines (an empty line
// between two blocks), every line its words (one line of Markdown; the mark of a list line is dropped), nothing for what is empty.
const detailsOf = (p) => text(p.data.details).split(/\r\n?|\n/).map(line => line.trim()).join('\n').split(/\n{2,}/)
    .map(block => block.split('\n').map(line => words(line.replace(/^[-*]\s+/, ''))).filter(Boolean)).filter(block => block.length);
// The lines of a project's information beside its description, as the page prints them: type, role, for, the years, then every
// line of its details; an empty one is left out.
// White space is one space, as textOf reads it from the page (a date typed with two spaces is still one line of the same words).
const factsOf = (p) => [
    texts(p.data.tags).length ? `type: ${texts(p.data.tags).join(', ')}` : '',
    texts(p.data.role).length ? `role: ${texts(p.data.role).join(', ')}` : '',
    text(p.data.client) ? `for: ${text(p.data.client)}` : '',
    shortYears(text(p.data.years)),
    ...detailsOf(p).flat(),
].filter(Boolean).map(line => line.replace(/\s+/g, ' '));
// The information section of a project page's HTML; its facts (everything from `.facts` to the description, the links to the
// neighbours or the section's end, whichever comes first); the lines of the facts; the blocks of details among them, each a
// list of lines; and one of the two links to the neighbours.
const sectionOf = (body) => body.match(/<section class="project-info"[\s\S]*?<\/section>/)?.[0] ?? '';
const factsHtml = (section) => { const from = section.indexOf('<div class="facts">'); if (from < 0) return ''; const to = section.slice(from).search(/<div class="about">|<nav class="neighbours"|<\/section>/); return section.slice(from, from + to); };
const linesOf = (section) => [...factsHtml(section).matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map(m => textOf(m[1]).trim());
const blocksOf = (section) => [...factsHtml(section).matchAll(/<div class="extra">([\s\S]*?)<\/div>/g)].map(m => [...m[1].matchAll(/<p>([\s\S]*?)<\/p>/g)].map(l => textOf(l[1]).trim()));
const arrowOf = (section, side) => { const m = section.match(new RegExp(`<a\\s+class="${side}"\\s+href="([^"]*)"\\s+aria-label="([^"]*)"\\s*>([\\s\\S]*?)</a>`)); return m ? { href: m[1], name: m[2], word: m[3] } : null; };
// A photo's file name without its extension: the built file's name starts with it.
const stem = (im) => decodeURIComponent(String(im.image)).split('/').pop().replace(/\.[^.]+$/, '');
// The sub-projects, from the content: a project whose parent is another published project that is
// itself a main project (one level of nesting, as order() in server/content.js sorts the list; a
// project whose parent is missing, unpublished, itself or a sub-project is a main project). In the
// Index list a sub-project's row prints no bullet and no date, and its title is Light and indented
// (20 Nov 2026); its own page prints its years like any other.
const parentOf = (p) => { const q = published.find(x => x.data.slug === text(p.data.parent)); return q && q !== p ? q : null; };
const subs = new Set(published.filter(p => parentOf(p) && !parentOf(parentOf(p))).map(p => p.data.slug));
// What a project's row prints in the list's date cell: its years, short; nothing for a sub-project.
const listDate = (p) => (subs.has(p.data.slug) ? '' : shortYears(text(p.data.years)));
// Two tags to filter by, taken from the content: the most used, and the most used of the rest.
const counts = new Map();
for (const p of published) for (const t of p.data.tags ?? []) counts.set(t, (counts.get(t) ?? 0) + 1);
const [tagA, tagB] = [...counts].sort((a, b) => b[1] - a[1]).map(([t]) => t);

// The dates: the content keeps them as typed, in full; the site prints them short, everywhere.
{
    const table = [['2026', '’26'], ['2023 - 2026', '’23–26'], ['2023–2026', '’23–26'], ['2025, 2026', '’25, 26'], ['2023 –', '’23–'], ['’23–26', '’23–26'], ['', '']];
    const off = table.filter(([typed, printed]) => shortYears(typed) !== printed).map(([typed]) => `${typed} → ${shortYears(typed)}`);
    check('1. the short date format: 2026 → ’26, 2023 - 2026 → ’23–26, 2025, 2026 → ’25, 26, 2023 – → ’23–, and one typed short already stays as it is', off.length === 0, off.join('; '));
    const home = readFileSync(join(dist, 'index.html'), 'utf8');
    const wrong = [];
    const lost = [];
    for (const p of published) {
        const want = shortYears(text(p.data.years));
        const row = home.match(new RegExp(`id="row-${p.data.slug}"[^>]*><span class="years">([^<]*)</span>`))?.[1];
        const page = readFileSync(join(dist, 'projects', p.data.slug, 'index.html'), 'utf8').match(/<p class="years">([^<]*)<\/p>/)?.[1] ?? '';
        if (row !== listDate(p) || page !== want || /\d{4}/.test(row ?? '')) wrong.push(`${p.data.slug}: the list has "${row}", wanted "${listDate(p)}"; its page "${page}", wanted "${want}"`);
        if (subs.has(p.data.slug) && want && page !== want) lost.push(`${p.data.slug}: its page prints "${page}", not "${want}"`);
    }
    check(`1. every project's date is printed short on its own page, and in the Index list in the row of every main project; a sub-project's row prints none (${published.length} projects, ${subs.size} of them sub-projects)`, wrong.length === 0, wrong.slice(0, 5).join('; '));
    const dated = published.filter(p => subs.has(p.data.slug) && text(p.data.years)).length;
    if (!dated) check('1+3. a sub-project\'s own page still prints its years: ok (no sub-project in content has years; the check was skipped)', true);
    else check(`1+3. a sub-project's own page still prints its years, though its row in the list prints none (${dated} sub-projects with years)`, lost.length === 0, lost.slice(0, 5).join('; '));
    // The rows of the sub-projects, and no others, are marked `child`; no row prints a bullet, which
    // the sub-projects' titles had until 20 Nov 2026, and nothing stands between a row's `.line` and its title.
    const marked = [...home.matchAll(/id="row-([^"]+)"\s+class="row([^"]*)"/g)].filter(m => /(^| )child( |$)/.test(m[2])).map(m => m[1]).sort();
    const list = home.match(/<section class="index"[\s\S]*?<\/section>/)?.[0] ?? '';
    const titled = list.match(/<span class="line"><a class="title"/g)?.length ?? 0;
    check(`1. in the Index's HTML the rows of the sub-projects, and no others, are marked as such, and no row prints a bullet: every title is the first thing in its column (${subs.size} sub-projects)`,
        JSON.stringify(marked) === JSON.stringify([...subs].sort()) && Boolean(list) && !/class="bullet"|•|&bull;|&#8226;|&#x2022;/i.test(list) && titled === published.length,
        `marked: ${marked.join(', ') || 'none'}; wanted: ${[...subs].sort().join(', ') || 'none'}; ${titled} of ${published.length} titles first in their column; a bullet: ${/class="bullet"|•|&bull;|&#8226;|&#x2022;/i.test(list)}`);
    // The row data that rides on the page: `listYears` is what the row prints, and `years` is still
    // there, the project's date as its own page prints it. Nothing in today's template reads `years`;
    // the template from before 20 Nov 2026 printed it, and a browser that still has that one in its
    // cache when the new page arrives printed an empty date in every row without it.
    const unescaped = (t) => t.replace(/&(amp|lt|gt|quot|#(\d+));/g, (_, e, n) => (n ? String.fromCodePoint(Number(n)) : { amp: '&', lt: '<', gt: '>', quot: '"' }[e]));
    let rowData = [];
    try { rowData = JSON.parse(unescaped(home.match(/<project-index projects="([^"]*)"/)?.[1] ?? '[]')); } catch { rowData = []; }
    const bare = published.map((p) => {
        const d = rowData.find(r => r.slug === p.data.slug);
        return d && d.listYears === listDate(p) && d.years === shortYears(text(p.data.years)) ? '' : `${p.data.slug}: ${JSON.stringify({ years: d?.years, listYears: d?.listYears })}`;
    }).filter(Boolean);
    check(`1. the row data on the home page has, for every project, the date its row prints (listYears; none for a sub-project) and still its years, which a template cached from before 20 Nov 2026 prints (${rowData.length} rows)`,
        rowData.length === published.length && bare.length === 0, bare.slice(0, 5).join('; '));
}

// Which projects are sub-projects (order() in server/content.js, on made-up projects): one level of
// nesting, decided from the parents as typed, whatever the order of the files. A project whose
// parent is missing, itself, or a sub-project is a main project; so is every one of two or three
// that name each other in a ring, and a project whose parent is one of those. (Until 20 Nov 2026
// the second of two that named each other became the first one's sub-project.)
{
    const listed = (...items) => order(items.map(([slug, parent], i) => ({ slug, title: slug, order: i + 1, parent: parent ?? null })), () => {})
        .map(p => (p.parent ? `${p.parent}/${p.slug}` : p.slug)).join(' ');
    const cases = [
        ['a main project and its sub-project', listed(['a'], ['b', 'a'], ['c']), 'a a/b c'],
        ['a sub-project that comes before its main project', listed(['b', 'a'], ['a'], ['c']), 'a a/b c'],
        ['a parent that does not exist', listed(['a', 'z'], ['b', 'a']), 'a a/b'],
        ['a project that is its own parent', listed(['a', 'a'], ['b', 'a']), 'a a/b'],
        ['a sub-project of a sub-project', listed(['a'], ['b', 'a'], ['c', 'b']), 'a a/b c'],
        ['two that name each other', listed(['a', 'b'], ['b', 'a']), 'a b'],
        ['two that name each other, the other way round', listed(['b', 'a'], ['a', 'b']), 'b a'],
        ['three in a ring', listed(['a', 'b'], ['b', 'c'], ['c', 'a']), 'a b c'],
        ['a project under one of two that name each other', listed(['a', 'b'], ['b', 'a'], ['c', 'a']), 'a b c'],
    ];
    const off = cases.filter(([, got, want]) => got !== want).map(([name, got, want]) => `${name}: "${got}", wanted "${want}"`);
    check(`1. a sub-project is a project whose parent is a published main project, and nothing else: a missing parent, a project that is its own, a sub-project's sub-project and projects that name each other in a ring all stand on their own (${cases.length} cases)`, off.length === 0, off.join('; '));
}

// The list's date column is as wide as the widest date a row prints: client/covers.css carries every
// distinct date as printed (`listYears`: none for a sub-project, whose row prints no date), a date
// to a line, in one CSS string (--dates on project-index), and every row prints it, unseen, in its
// date cell. The dates are text typed in the CMS: in the string, letters, digits,
// spaces and , . - stand as they are and everything else is a hex escape, so no date can end the
// string or the rule. A CSS string as written, back to its text (the escapes a browser writes too):
const cssText = (string) => string.slice(1, -1).replace(/\\(?:([0-9a-fA-F]{1,6})[ \t\n]?|([^]))/g, (_, hex, ch) => (hex ? String.fromCodePoint(parseInt(hex, 16)) : ch));
const datesRule = (css) => css.split('\n').filter(line => line.startsWith('project-index{--dates:'));
// Made-up projects: a date with a double quote, a backslash and a line break in it; the same date
// with a space where the line break was (one line for the two: a line break prints as a space);
// one that would end a rule, a declaration or a style element; none; and an ordinary one.
const madeUp = [
    { slug: 'a', listYears: '’19 "x" \\ y\nz' }, { slug: 'b', listYears: '’19 "x" \\ y z' }, { slug: 'c', listYears: '}</style>;{' }, { slug: 'd', listYears: '' }, { slug: 'e', listYears: '’26' },
];
const madeUpDates = ['’19 "x" \\ y z', '}</style>;{', '’26'];
const madeUpCss = coversCss(madeUp, { TAG_COLOR: '#000' });
{
    const rules = datesRule(madeUpCss);
    const safe = /^project-index\{--dates:"(?:[A-Za-z0-9 ,.-]|\\[0-9a-f]{1,6} )*"\}$/;
    const back = rules.length === 1 ? cssText(rules[0].slice('project-index{--dates:'.length, -1)).split('\n') : [];
    check('6. the generated rule for the date column escapes what a date may hold: a double quote, a backslash and a line break (which prints as a space) leave one rule on one line, with nothing between its quotes but letters, digits, spaces, , . - and hex escapes, and it reads back as the dates',
        madeUpCss.trimEnd().split('\n').length === 2 && rules.length === 1 && safe.test(rules[0]) && JSON.stringify(back) === JSON.stringify(madeUpDates), `${JSON.stringify(madeUpCss)} reads back as ${JSON.stringify(back)}`);
    const none = datesRule(coversCss([{ slug: 'a', years: '’26', listYears: '' }], { TAG_COLOR: '#000' }));
    check('6. with no date at all in the list (the only project a sub-project, whose own page has years) the build writes no rule for the date column', none.length === 0, none.join(' '));
    // A date no row prints is not in the rule: a sub-project's years are on its own page only.
    const mixed = datesRule(coversCss([{ slug: 'a', years: '’23–26', listYears: '’23–26' }, { slug: 'b', years: '’25, 26', listYears: '' }, { slug: 'c', years: '’24', listYears: '’24' }], { TAG_COLOR: '#000' }));
    const kept = mixed.length === 1 ? cssText(mixed[0].slice('project-index{--dates:'.length, -1)).split('\n') : [];
    check('6. the generated rule for the date column holds the dates the rows print and no others: a sub-project\'s years, which only its own page prints, are not in it', JSON.stringify(kept) === JSON.stringify(['’23–26', '’24']), JSON.stringify(kept));
    // The built file: every date the list prints, once, in the list's order.
    const built = datesRule(readFileSync(join(dist, 'client/covers.css'), 'utf8'));
    const home = readFileSync(join(dist, 'index.html'), 'utf8');
    const unescape = (t) => t.replace(/&(amp|lt|gt|quot|#39);/g, (_, e) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" }[e]));
    const printed = [...new Set([...home.matchAll(/<span class="years">([^<]*)<\/span>/g)].map(m => spaced(unescape(m[1]))).filter(Boolean))];
    const lines = built.length === 1 ? cssText(built[0].slice('project-index{--dates:'.length, -1)).split('\n') : [];
    // What the rows print, from the content: the main projects' dates in the list's order (the home page's rows give the order).
    const order = [...home.matchAll(/id="row-([^"]+)"/g)].map(m => m[1]);
    const wanted = [...new Set(order.map(slug => published.find(p => p.data.slug === slug)).filter(Boolean).map(p => spaced(listDate(p))).filter(Boolean))];
    check(`6. client/covers.css carries every date the list prints and no other (no sub-project's: its row prints none), each once, a date to a line (${printed.length} dates)`,
        built.length === 1 && safe.test(built[0]) && JSON.stringify(lines) === JSON.stringify(printed) && JSON.stringify(lines) === JSON.stringify(wanted), `${built[0]} against ${JSON.stringify(printed)} in the page and ${JSON.stringify(wanted)} from the content`);
}

// --- a static server for dist/, like GitHub Pages

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.otf': 'font/otf', '.json': 'application/json', '.txt': 'text/plain', '.ico': 'image/x-icon' };
// `held`: what a server answers with from memory instead of a file of dist/, by path (the made-up
// site further down has such a server; the site's own has nothing held, and is dist/ and no more).
// `cache`: a Cache-Control header for every answer (the check of what the home page fetches ahead serves
// dist/ as GitHub Pages does, `max-age=600`; the site's own server sends none). `log`: a list that every
// request is added to, its path and its Sec-Purpose header (`prefetch` for what the browser fetches ahead).
const serve = async (held = new Map(), { cache = '', log = null } = {}) => {
    const server = createServer((req, res) => {
        const { pathname } = new URL(req.url, 'http://x');
        log?.push({ path: pathname, purpose: req.headers['sec-purpose'] ?? '' });
        if (cache) res.setHeader('Cache-Control', cache);
        if (held.has(pathname)) {
            res.writeHead(200, { 'Content-Type': TYPES[extname(pathname) || '.html'] ?? 'application/octet-stream' });
            return res.end(held.get(pathname));
        }
        let path = normalize(join(dist, decodeURIComponent(pathname)));
        if (!path.startsWith(dist)) { res.writeHead(403); return res.end(); }
        try { if (statSync(path).isDirectory()) path = join(path, 'index.html'); } catch { /* falls through */ }
        if (!path.startsWith(dist + sep) || !existsSync(path) || statSync(path).isDirectory()) {
            res.writeHead(404, { 'Content-Type': TYPES['.html'] });
            return res.end(readFileSync(join(dist, '404.html')));
        }
        res.writeHead(200, { 'Content-Type': TYPES[extname(path)] ?? 'application/octet-stream' });
        res.end(readFileSync(path));
    });
    await new Promise(r => server.listen(0, '127.0.0.1', r));
    return server;
};
const server = await serve();
const base = `http://127.0.0.1:${server.address().port}`;

const routes = ['/', '/projects/', '/info/', '/collaborations/', '/404.html', ...published.map(p => `/projects/${p.data.slug}/`)];
// The Index's order: the projects as the home page's list has them, sub-items in their place.
const listed = [...(await (await fetch(`${base}/`)).text()).matchAll(/id="row-([^"]+)"/g)].map(m => m[1]);
// The project pages the slideshow checks use: the one whose first set has the most photos, one with a single photo, one with captions.
const many = [...published].sort((a, b) => firstSet(b).length - firstSet(a).length)[0];
const single = published.find(p => photos(p).length === 1);
const captioned = published.find(p => firstSet(p).length > 1 && firstSet(p).some(im => im.caption));
// A project with more than one set, if the content has one (rather one where a later set has
// photos to move through), and one with a single set of several photos.
const multis = published.filter(p => setsOf(p).length > 1);
const multi = multis.find(p => setsOf(p).slice(1).some(s => s.length > 1)) ?? multis[0];
const oneSet = [...published].filter(p => setsOf(p).length === 1).sort((a, b) => photos(b).length - photos(a).length)[0];
// The project with the most to read: its information is the tallest.
const longest = [...published].filter(p => photos(p).length).sort((a, b) => b.content.length - a.content.length)[0];
// A page's scripts load only if some set has a photo to move to.
const scripted = (p) => setsOf(p).some(s => s.length > 1);

// --- A made-up project page with several sets of photos (26 Nov 2026)
//
// Two behaviours of a project page can only be seen on a page with several sets of which a later one
// has photos to move through: a chevron of one set moves that set and no other, and a click on a
// photo of a later set opens the full view on that set, where stepping moves that set alone (until
// 2 Dec 2026 the second was two quick clicks on two sets, which had to be two clicks and not the
// double click that opened a photo). The content had such a project until 26 Nov 2026, when the owner made
// Thesis Design Support one set of its three; Chapter Symbols, the one project with several sets
// that is left, has 15 photos and then 1. The content is the owner's and can change again any day,
// so the two are checked on a made-up page, on every run, and on a project of the content as well
// whenever it has a suitable one. On every run, not only when the content has no such project: the
// case is then the same each time, so a failure means the site changed and not the content, and
// what makes the page is not left unrun for months until the day it is needed.
//
// The page is the site's own work, made the way build.js makes dist/: loadContent() (server/content.js)
// reads a content folder, routes() (server/routes.js) lists its pages and createEnvironment renders
// each from the site's templates. Only the folder is another: a temporary one in the system's
// temporary directory, outside the repository, with a copy of content/site and three made-up
// projects, written as the CMS writes a project. The one in the middle has MADE_SETS photos in its
// sets, so its page has the words "previous" and "next" like any project page but the first and
// the last. The folder is removed as soon as it has been read. The photos are pictures of the build:
// dist/images/manifest.json, which processImages() (server/images.js) writes, is read (not written)
// for the files and sizes it gave build.js, and the pictures are taken from it at even steps,
// whichever the content has that day. Nothing is written to content/, images/ or dist/, which this
// script only reads: the made-up site's pages and its three generated stylesheets (client/covers.css,
// slides.css and figures.css, as build.js writes them from the same data) are held in memory, and a
// second server, on a port of its own, answers with them and with the files of dist/ for everything
// else: the stylesheets, the scripts, the components, the fonts and the pictures, all as built. The
// deploy uploads dist/, so nothing of this can reach the site.
// (Imports of their own, so that the imports the other checks share stay as they are.)
import { mkdtempSync, mkdirSync, writeFileSync, cpSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { loadContent } from '../server/content.js';
import { routes as siteRoutes } from '../server/routes.js';

// The photos in each set of the made-up page: three sets of several, then a set of one. The chevron is
// tried on the first later set of several, which is the second: it has a set that can move before it
// and one after it, so a chevron that also moved a neighbouring set would show. The full view is opened
// on the second set of several, beside the first, for the same reason. (With 3, 1 and 3,
// as it first was, the set tried was the last and its one neighbour a set of one photo, which cannot
// move, and the two clicks went to sets that are not neighbours: a click that also moved the set
// after its own, or the set before, passed every check.) The set of one is last, as in Chapter Symbols.
const MADE_SETS = [3, 3, 3, 1];
// The made-up project as the checks read a project of the content ({ data, content }: its front
// matter and text, so setsOf(), photos() and stem() read it as they read the owner's), and with it
// what its site is served from (`held`: path → text), what the data layer made of it (`project`,
// `css`), what the data layer warned of and why the page could not be made, if it could not.
const madePage = (() => {
    const out = { data: { slug: 'made-up-sets', title: '' }, content: '', held: new Map(), project: null, css: '', folder: '', warnings: [], error: '' };
    try {
        // Names no project of the content has.
        const taken = new Set(fronts.flatMap(f => [f.file.replace(/\.md$/, ''), text(f.data.slug)]));
        const free = (name) => { let slug = name; for (let n = 2; taken.has(slug); n++) slug = `${name}-${n}`; return slug; };
        const [before, slug, after] = ['made-up-before', 'made-up-sets', 'made-up-after'].map(free);
        out.data.slug = slug;
        // The build's pictures, as processImages() hands them to loadContent(): path under images/ → its files and size.
        const built = JSON.parse(readFileSync(join(dist, 'images/manifest.json'), 'utf8')).entries;
        const images = new Map(Object.entries(built).map(([rel, e]) => [rel, { src: `/images/${rel}`, type: e.type, width: e.width, height: e.height, variants: e.variants.map(v => ({ ...v })) }]));
        // Those a photo can be: resized by the build, and with a name the data layer reads back as it is written.
        const asWritten = (rel) => { try { return decodeURIComponent(rel) === rel; } catch { return false; } };
        const usable = [...images].filter(([rel, e]) => e.type === 'raster' && e.variants.length && e.width && e.height && asWritten(rel)).map(([rel]) => rel).sort();
        if (!usable.length) throw new Error('the build has no picture to make its photos of');
        const total = MADE_SETS.reduce((sum, n) => sum + n, 0);
        const picked = Array.from({ length: total }, (_, i) => usable[Math.floor((i * usable.length) / total)]);
        // The three projects, as the CMS writes one: the full /images/… path, a set number with every photo.
        const photosMade = MADE_SETS.flatMap((count, n) => Array.from({ length: count }, (_, i) => ({ set: n + 1, first: i === 0 })))
            .map(({ set, first }, i) => ({ image: `/images/${picked[i]}`, alt: `Made-up photo ${i + 1}`, ...(first ? { caption: `Made-up caption of set ${set}` } : {}), set }));
        const files = new Map([
            [before, matter.stringify('', { title: 'Made-up project before', slug: before, order: 1, published: true })],
            [slug, matter.stringify('A made-up project of scripts/verify.js, on no page of the site.\n', { title: 'Made-up sets', slug, order: 2, years: '2026', tags: ['made-up'], published: true, images: photosMade })],
            [after, matter.stringify('', { title: 'Made-up project after', slug: after, order: 3, published: true })],
        ]);
        const typed = matter(files.get(slug), {});
        out.data = typed.data;
        out.content = typed.content;
        // The data layer reads them from a folder of its own, which is gone again when it has.
        out.folder = mkdtempSync(join(tmpdir(), 'tolomeo-verify-'));
        let data;
        try {
            cpSync(join(root, 'content/site'), join(out.folder, 'content/site'), { recursive: true });
            mkdirSync(join(out.folder, 'content/projects'), { recursive: true });
            for (const [name, front] of files) writeFileSync(join(out.folder, 'content/projects', `${name}.md`), front);
            data = loadContent({ root: out.folder, images, config: siteConfig, log: (line) => { if ([before, slug, after].some(name => line.includes(name))) out.warnings.push(line); } });
        } finally {
            rmSync(out.folder, { recursive: true, force: true });
        }
        // Its pages and generated stylesheets, as build.js writes them into dist/; here they stay in memory.
        const site = createEnvironment(nunjucks, { templates: [root], components: join(root, 'components') });
        for (const route of siteRoutes(data, siteConfig)) out.held.set(route.path, site.render(route.page, route.context));
        out.held.set('/client/covers.css', data.coversCss);
        out.held.set('/client/slides.css', data.slidesCss);
        out.held.set('/client/figures.css', data.figuresCss);
        out.project = data.projects.find(p => p.slug === slug) ?? null;
        out.css = data.slidesCss;
    } catch (err) {
        out.error = String(err?.message ?? err);
    }
    return out;
})();
const madeServer = await serve(madePage.held);
const madeBase = `http://127.0.0.1:${madeServer.address().port}`;
// A project page's address: the made-up page is on the made-up site's server, every other on the site's.
const addressOf = (p, hash = '') => `${p === madePage ? madeBase : base}/projects/${p.data.slug}/${hash}`;
// Was the made-up page made as it was meant: by the data layer, with the sets it was given, every photo a
// picture of the build; is it served as rendered, beside the files as built; and does dist/ know nothing of it?
{
    const off = [];
    if (madePage.error) off.push(`it could not be made: ${madePage.error}`);
    else {
        const sets = madePage.project?.sets ?? [];
        const rendered = madePage.held.get(`/projects/${madePage.data.slug}/`) ?? '';
        if (madePage.warnings.length) off.push(`the data layer warns: ${madePage.warnings.join(' / ')}`);
        if (sets.map(set => set.slides.length).join() !== MADE_SETS.join() || setsOf(madePage).map(set => set.length).join() !== MADE_SETS.join()) off.push(`its sets hold ${sets.map(set => set.slides.length).join(' + ') || 'nothing'}`);
        if (rendered.split('<project-slides').length - 1 !== MADE_SETS.length) off.push(`its page has ${rendered.split('<project-slides').length - 1} slideshows`);
        const missing = sets.flatMap(set => set.slides).filter(sl => !existsSync(join(dist, decodeURI(sl.src)))).map(sl => sl.src);
        if (missing.length) off.push(`not files of the build: ${missing.join(', ')}`);
        if (madePage.css.split('\n').filter(line => line.startsWith(`#slides-${madePage.data.slug}-`)).length !== MADE_SETS.reduce((sum, n) => sum + n, 0)) off.push('its generated stylesheet has not one rule for each photo');
        if (!madePage.project?.prevHref || !madePage.project?.nextHref) off.push('it has no project before it or none after it');
        const served = await (await fetch(addressOf(madePage))).text();
        if (!rendered || served !== rendered) off.push('its server does not answer with the page as rendered');
        if (await (await fetch(`${madeBase}/client/slides.css`)).text() !== madePage.css) off.push('its server does not answer with its generated stylesheet');
        for (const file of ['client/project.js', 'client/gallery.js', 'components/project-slides.js', 'components/project-slides.css', 'client/project.css']) {
            if (await (await fetch(`${madeBase}/${file}`)).text() !== readFileSync(join(dist, file), 'utf8')) off.push(`its server does not answer with ${file} as built`);
        }
    }
    if (madePage.folder && existsSync(madePage.folder)) off.push(`its content folder is still there (${madePage.folder})`);
    if (madePage.folder && (madePage.folder === root || madePage.folder.startsWith(root + sep))) off.push(`its content folder was inside the repository (${madePage.folder})`);
    const inDist = [
        existsSync(join(dist, 'projects', madePage.data.slug)) ? 'a page' : '',
        readFileSync(join(dist, 'client/slides.css'), 'utf8').includes(`#slides-${madePage.data.slug}-`) ? 'rules in client/slides.css' : '',
        readFileSync(join(dist, 'index.html'), 'utf8').includes(`"row-${madePage.data.slug}"`) ? 'a row in the Index' : '',
    ].filter(Boolean);
    if (inDist.length) off.push(`dist/ has ${inDist.join(' and ')} of it`);
    check(`3. the made-up project page with several sets (${MADE_SETS.join(' + ')} photos), on which a later set's chevron and the full view of a later set are checked whatever the content holds: made by the site's data layer and templates from a content folder outside the repository, which is gone again; its photos pictures of the build; served from memory beside the files as built; nothing of it in dist/`, off.length === 0, off.join('; '));
}

// The page has come to rest: its scroll position has stopped changing (a snap, or a smooth scroll, is over).
const rest = async (page) => {
    let last = NaN;
    for (let i = 0, same = 0; i < 120; i++) {
        await page.waitForTimeout(50);
        const y = await page.evaluate(() => scrollY);
        if (y !== last) same = 0;
        else if (++same >= 3) break;
        last = y;
    }
    return last;
};
// Every slideshow of a project page has rendered (a page whose sets all hold one photo loads no slideshow script: nothing to wait for).
// No thumbnail's shadow is on its way between the two shadows (it fades in 0.2s either way).
const shadowsAtRest = (page) => page.waitForFunction(() => !document.getAnimations().some(a => a.transitionProperty === 'box-shadow'), null, { timeout: 5000 }).catch(() => {});
const slidesReady = (page) => page.waitForFunction(() => !document.querySelector('script[src$="/client/project.js"]') || [...document.querySelectorAll('project-slides')].every(el => el.rendered));
// A project page as it lies in the window: the header; each set with its current photo's box (`.frame`, a name from when it
// had a border), the slide that holds it, its chevrons and its caption; the information and its parts; the two words that
// lead to the neighbours.
const lie = (page) => page.evaluate(() => {
    const box = (el) => { if (!el) return null; const b = el.getBoundingClientRect(); return { top: b.top, bottom: b.bottom, left: b.left, right: b.right, width: b.width, height: b.height }; };
    const seen = (el) => Boolean(el) && el.getClientRects().length > 0;
    const part = (el) => (seen(el) ? box(el) : null);
    const type = (el) => { const s = getComputedStyle(el); return [s.fontSize, s.lineHeight, s.fontWeight].join(' / '); };
    // The element itself is what is at its middle: nothing lies over it.
    const onTop = (el) => { const b = el.getBoundingClientRect(); const at = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return Boolean(at) && (at === el || el.contains(at)); };
    const chevron = (el) => (seen(el) ? { ...box(el), drawing: box(el.querySelector('svg')), colour: getComputedStyle(el).color, look: [getComputedStyle(el.querySelector('path')).stroke, getComputedStyle(el.querySelector('svg')).filter, getComputedStyle(el.querySelector('svg')).opacity, getComputedStyle(el, '::before').content].join(' | ') } : null);
    const word = (side) => {
        const a = document.querySelector(`#project-info .neighbours .${side}`);
        if (!a) return null;
        const s = getComputedStyle(a);
        const span = a.querySelector('span');
        return { ...box(a), word: box(span), text: a.textContent.trim(), href: a.getAttribute('href'), position: s.position, colour: s.color, underline: s.textDecorationLine, type: type(a), lean: span ? getComputedStyle(span).transform : '', inline: span ? getComputedStyle(span).display : '' };
    };
    const info = document.querySelector('#project-info');
    const all = [...document.querySelectorAll('project-slides')];
    return {
        y: scrollY,
        max: document.documentElement.scrollHeight - innerHeight,
        vw: document.documentElement.clientWidth,
        vh: innerHeight,
        iw: innerWidth,
        wide: document.documentElement.scrollWidth,
        mouse: matchMedia('(hover: hover) and (pointer: fine)').matches,
        ground: getComputedStyle(document.body).backgroundColor,
        ink: getComputedStyle(document.body).color,
        snap: getComputedStyle(document.documentElement).scrollSnapType,
        head: box(document.querySelector('.project-head')),
        headOnTop: onTop(document.querySelector('.back a')) && onTop(document.querySelector('.project-head h1 a')),
        sets: all.map((el, n) => {
            const slides = [...el.querySelectorAll('.slide')];
            const shown = slides.filter(seen);
            const now = shown[0];
            const img = now?.querySelector('img');
            const caption = now?.querySelector('.caption');
            return {
                ...box(el),
                label: el.querySelector('.slides')?.getAttribute('aria-label') ?? '',
                count: slides.length,
                // The last of several sets: it has more room under it (client/project.css).
                last: all.length > 1 && n === all.length - 1,
                shown: shown.length,
                current: slides.indexOf(now),
                index: el.state?.index ?? 0,
                files: slides.map(sl => decodeURIComponent(sl.querySelector('img').getAttribute('src')).split('/').pop()),
                a: img ? Math.round((img.getAttribute('width') / img.getAttribute('height')) * 10000) / 10000 : null,
                slide: box(now),
                frame: box(now?.querySelector('.frame')),
                image: box(img),
                fit: img ? getComputedStyle(img).objectFit : '',
                sizes: [img?.getAttribute('sizes') ?? null, now?.querySelector('source')?.getAttribute('sizes') ?? null],
                border: now ? ['Top', 'Right', 'Bottom', 'Left'].map(k => getComputedStyle(now.querySelector('.frame'))[`border${k}Width`]).join(' ') : '',
                shadow: now ? getComputedStyle(now.querySelector('.frame')).boxShadow : '',
                prev: chevron(now?.querySelector('.prev')),
                next: chevron(now?.querySelector('.next')),
                caption: seen(caption) ? { ...box(caption), type: type(caption), colour: getComputedStyle(caption).color } : null,
                dots: seen(now?.querySelector('.dots')) ? { ...box(now.querySelector('.dots')), dots: [...now.querySelectorAll('.dot')].map(box) } : null,
            };
        }),
        info: box(info),
        position: info ? getComputedStyle(info).position : '',
        facts: part(info?.querySelector('.facts')),
        about: part(info?.querySelector('.about')),
        desc: part(info?.querySelector('.description')),
        first: part(info?.querySelector('.description p')),
        line: part(info?.querySelector('.facts p')),
        prev: word('prev'),
        next: word('next'),
    };
});
// The information at rest (client/project.css). From 900px it does not move: it stays under the header
// (its top at the header's 71px, its first lines 4px lower) while the sets scroll by on the left.
// Below 900px the title link (and a page opened at #project-info) brings it 9px under a header of one line
// (95px), so that its first line is clear of a header whose title has wrapped onto a second line. Returns
// what is off, or ''.
const restAt = (at) => (at.vw >= WIDE ? 71 : 104);
const infoOff = (at) => {
    const off = [];
    if (Math.abs(at.info.top - restAt(at)) > 0.5) off.push(`the information's top at ${at.info.top}, not ${restAt(at)}`);
    if (at.vw >= WIDE && at.first && Math.abs(at.first.top - 75) > 0.5) off.push(`the description's first line at ${at.first.top}, not 75`);
    if (at.vw >= WIDE && at.line && Math.abs(at.line.top - 75) > 0.5) off.push(`the facts' first line at ${at.line.top}, not 75`);
    return off.join('; ');
};
// What the design gives the current photo of a set, and what is under it (components/project-slides.css).
// The photo is as large as fits its room (roomOf, photoWidth): the side that limits it is exactly on its
// limit. It has no border, its picture fills its box (stretched over it, `object-fit: fill`), the shadow
// lies directly around it, and its `sizes` says its width. It stands at the top of its set: from 900px
// with its right edge at the page's centre less half the 17px between the halves, below 900px in the
// middle of the page. Under it, in a set of several photos, the dots: a 24px row 4px under the photo below
// 900px and 1px from 900px (2 Dec 2026, the owner, of a page that scrolled by 5px with everything in view:
// "not sure why this page has a scrollbar"), one 12px dot per photo at most (narrower where the row has no
// room), centred; below 900px as wide as the row, from 900px between its side columns. Then the caption's
// row: the caption (14px under the dots, or the photo, below 900px; from 900px 1px under the dots, so 26px
// from the photo, or 12px under the photo) between two side columns (26px below 900px, 36px from 900px,
// and from 900px on a page with "previous" as wide as keeps the caption and the dots CLEAR px from the
// half's left edge). The row is as wide as the photo from 900px and as the page less 24px on either side
// below 900px. Below 900px the chevrons are in that row's side columns, at its very ends, 44px tall in the
// middle of the row (52px with the 8px above them); from 900px they are on the photo, 44 × 44 at its left and
// right edges in the middle of its height, no disc.
// The chevron's drawing is 12.4 × 14.3 in the link colour at every width, fully opaque (6 Dec 2026, the owner: "let's
// try making these arrows site pink"; from 900px it was the ground colour at 0.8 with a soft edge of the text colour
// from 2 Dec until then); from 900px, on the photo, with a soft white edge (CHEVRON_EDGE), below 900px with none.
// A set is as tall as its photo, its dots and that row. From 900px a set that is alone on its page ends where
// the row ends, its caption's 8px of bottom margin not counted; one of several sets ends 20px under its row (the last of them 52px more, on a page with
// "previous"). Returns what is off, or ''.
const offDesign = (set, at) => {
    const d = pageOf(at.vw);
    const near = (a, b, by = 0.5) => Math.abs(a - b) <= by;
    const off = [];
    if (!set.frame) return 'no photo shown';
    const room = roomOf(at.vw, at.vh);
    const width = photoWidth(set.a, at.vw, at.vh);
    const frame = { width, height: width / set.a };
    if (!near(set.frame.width, frame.width) || !near(set.frame.height, frame.height)) off.push(`photo ${set.frame.width}×${set.frame.height}, not ${frame.width}×${frame.height}`);
    const limits = [[set.frame.width, room.width], [set.frame.height, room.height]];
    if (!limits.some(([side, limit]) => Math.abs(side - limit) <= EXACT)) off.push(`photo ${set.frame.width}×${set.frame.height} reaches none of its limits in ${room.width}×${room.height}`);
    if (set.frame.width > room.width + EXACT || set.frame.height > room.height + EXACT) off.push(`photo ${set.frame.width}×${set.frame.height} larger than ${room.width}×${room.height}`);
    if (set.border !== '0px 0px 0px 0px') off.push(`a border (${set.border})`);
    if (set.shadow !== SHADOW) off.push(`shadow ${set.shadow}`);
    if (!['left', 'top', 'width', 'height'].every(k => near(set.image[k], set.frame[k]))) off.push(`the picture (${set.image.width}×${set.image.height}) does not fill its box`);
    if (set.fit !== 'fill') off.push(`the picture is object-fit: ${set.fit}, which can leave a line of the ground between it and its shadow`);
    const [img, source] = set.sizes;
    if (img !== null || source !== null) {
        const px = slideSizesPx(img ?? '', at.iw, at.vh);
        if (source !== null && source !== img) off.push(`<source> says ${source}, <img> ${img}`);
        else if (!(Math.abs(px - set.frame.width) <= 1)) off.push(`sizes gives ${Number.isNaN(px) ? 'nothing this check can read' : `${Math.round(px * 100) / 100}px`}, the photo is ${Math.round(set.frame.width * 100) / 100}px wide (${img})`);
    }
    if (d.wide ? !near(set.frame.right, at.vw / 2 - d.between / 2) : !near(set.frame.left, (at.vw - frame.width) / 2)) off.push(`photo from ${set.frame.left} to ${set.frame.right} in a page ${at.vw} wide`);
    if (!near(set.frame.top, set.top)) off.push(`photo ${set.frame.top - set.top} under the set's top`);
    const row = d.wide ? { left: set.frame.left, right: set.frame.right } : { left: d.side, right: at.vw - d.side };
    if (!near(set.slide.left, row.left) || !near(set.slide.right, row.right)) off.push(`the row under the photo from ${set.slide.left} to ${set.slide.right}, not ${row.left} to ${row.right}`);
    if (!near(set.left, d.wide ? d.side : 0) || !near(set.width, d.wide ? room.width : at.vw)) off.push(`set from ${set.left}, ${set.width} wide`);
    const column = d.wide && at.prev ? Math.max(d.chevron, CLEAR - (room.width - set.frame.width)) : d.chevron;
    // The dots.
    let below = set.frame.bottom;
    if (set.count > 1) {
        const g = set.dots;
        const span = d.wide ? { left: row.left + column, right: row.right - column } : row;
        if (!g) off.push('no dots');
        else {
            const each = Math.min(12, (span.right - span.left) / set.count);
            const gap = d.wide ? 1 : 4;
            if (!near(g.top, set.frame.bottom + gap) || !near(g.height, 24) || !near(g.left, span.left) || !near(g.right, span.right)) off.push(`the dots' row from ${g.left} to ${g.right}, ${g.top - set.frame.bottom} under the photo, not ${span.left} to ${span.right}, ${gap} under`);
            if (g.dots.length !== set.count || g.dots.some(b => !near(b.width, each, 0.05) || !near(b.height, 24)) || !near((g.dots[0].left + g.dots.at(-1).right) / 2, (span.left + span.right) / 2)) off.push(`${g.dots.length} dots of ${g.dots.map(b => b.width.toFixed(1)).join(', ')}px, not ${set.count} of ${each.toFixed(1)}px, centred`);
            below = g.bottom;
        }
    } else if (set.dots) off.push('dots for a photo alone in its set');
    const chevrons = !d.wide && (set.prev || set.next);
    const under = d.wide && set.count > 1 ? 1 : d.under;
    const tail = d.wide && at.sets.length === 1 ? 0 : 8;
    const tall = Math.max(chevrons ? 52 : 0, set.caption ? set.caption.height + under + tail : 0);
    if (set.caption) {
        if (!near(set.caption.top - below, under)) off.push(`caption ${set.caption.top - below} under the ${set.count > 1 ? 'dots' : 'photo'}, not ${under}`);
        if (!near(set.caption.left, row.left + column) || !near(set.caption.right, row.right - column)) off.push(`caption from ${set.caption.left} to ${set.caption.right}, not between the side columns (${row.left + column} to ${row.right - column})`);
        if (set.caption.type !== d.caption) off.push(`caption ${set.caption.type}`);
    }
    if (set.count > 1 && !set.prev && !set.next) off.push('no chevron');
    for (const arrow of [set.prev, set.next]) {
        if (!arrow) continue;
        const name = arrow === set.prev ? 'left' : 'right';
        const g = arrow.drawing;
        if (d.wide) {
            if (!near(arrow.width, 44) || !near(arrow.height, 44) || (arrow === set.prev ? !near(arrow.left, set.frame.left) : !near(arrow.right, set.frame.right)) || !near(arrow.top + 22, set.frame.top + set.frame.height / 2)) off.push(`${name} chevron ${arrow.width}×${arrow.height} from ${arrow.left} to ${arrow.right}, ${arrow.top - set.frame.top} down the photo, not 44 × 44 on its ${name} edge in the middle of its height`);
            if (!near(g.left + g.width / 2, arrow.left + 22, 0.05) || !near(g.top + g.height / 2, arrow.top + 22, 0.05)) off.push(`${name} chevron's drawing not in the middle of its button`);
            // No disc (2 Dec 2026, the owner: "the arrows on the images should just be a semi-transparent arrow that shows on hover,
            // not the circle"): the button draws nothing but its drawing (its `::before`, the wider tap area below 900px, is off).
            if (!arrow.look.endsWith(' | none')) off.push(`${name} chevron's button draws ${arrow.look.split(' | ').pop()} beside its drawing`);
        } else {
            if (!near(arrow.width, d.chevron) || (arrow === set.prev ? !near(arrow.left, row.left) : !near(arrow.right, row.right))) off.push(`${name} chevron from ${arrow.left} to ${arrow.right}, not at the row's end`);
            const want = below + (tall - 52) / 2 + 8;
            if (!near(arrow.top, want) || !near(arrow.height, 44)) off.push(`${name} chevron ${arrow.top - below} under the ${set.count > 1 ? 'dots' : 'photo'} and ${arrow.height} tall, not ${want - below} and 44`);
            if (arrow === set.prev ? !near(g.left, arrow.left, 0.05) : !near(g.right, arrow.right, 0.05)) off.push(`${name} chevron's drawing at ${g.left - arrow.left} in its column, not at the row's end`);
            if (!near(g.top + g.height / 2, arrow.top + arrow.height / 2, 0.05)) off.push(`${name} chevron's drawing not in the middle of its button`);
        }
        if (!near(g.width, 12.4, 0.05) || !near(g.height, 14.3, 0.05)) off.push(`${name} chevron's drawing ${g.width}×${g.height}`);
        // The link colour, fully opaque, on the photo as under it (6 Dec 2026, the owner: "let's try making these arrows site
        // pink"): the button's colour, and the line of its drawing as it is drawn, on the photo with its soft white edge and
        // under it with none.
        const drawn = arrow.look.split(' | ').slice(0, 3).join(' | ');
        const wantDrawn = `${CHEVRON} | ${d.wide ? CHEVRON_EDGE : 'none'} | 1`;
        if (arrow.colour !== CHEVRON || drawn !== wantDrawn) off.push(`${name} chevron ${arrow.colour}, drawn ${drawn}, not ${wantDrawn}`);
    }
    const dots = set.count > 1 ? (d.wide ? 25 : 28) : 0;
    const height = frame.height + dots + tall + (d.wide ? (at.sets.length === 1 ? 0 : 20) + (set.last && at.prev ? 52 : 0) : 0);
    if (!near(set.height, height)) off.push(`set ${set.height} tall, not ${height}`);
    return off.join('; ');
};
// Nothing of a set's current photo, its dots, its caption and its chevrons lies over another of them or outside the page
// (from 900px the chevrons lie on the photo by design, and on nothing else), and all of it is inside its set. Returns what
// is off, or ''.
const overlapping = (set, at) => {
    const off = [];
    const over = (a, b) => a && b && a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
    const parts = [['photo', set.frame], ['dots', set.dots], ['caption', set.caption], ['left chevron', set.prev], ['right chevron', set.next]].filter(([, b]) => b);
    const onPhoto = (x, y) => at.vw >= WIDE && [x, y].includes('photo') && [x, y].some(n => n.endsWith('chevron'));
    for (let i = 0; i < parts.length; i++) for (let k = i + 1; k < parts.length; k++) if (!onPhoto(parts[i][0], parts[k][0]) && over(parts[i][1], parts[k][1])) off.push(`the ${parts[i][0]} and the ${parts[k][0]} overlap`);
    for (const [name, b] of parts) {
        if (b.left < -0.5 || b.right > at.vw + 0.5) off.push(`the ${name} reaches outside the page (${b.left} to ${b.right})`);
        if (b.bottom > set.bottom + 0.5 || b.top < set.top - 0.5) off.push(`the ${name} reaches outside its set`);
    }
    return off.join('; ');
};

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
try {
    // 1. HTML before JS
    {
        const index = await (await fetch(`${base}/`)).text();
        const missingRows = published.filter(p => !index.includes(`id="row-${p.data.slug}"`) || !index.includes(`id="cell-${p.data.slug}"`));
        check('1. index HTML has every published project as a row and a cell', missingRows.length === 0, missingRows.map(p => p.data.slug).join(', '));
        // The intro is one field of several lines. Every line that is not empty is a line of Markdown and
        // one <span class="l"> of the header's one paragraph, in the field's order, a space between two
        // of them; a link typed in a line is a link in its span, to the address typed. At both addresses
        // of the home page. The lines are the field's own, however many: one is one part, and with the
        // field left empty the header has no paragraph at all (the template leaves it out).
        const introOff = [];
        const homeBodies = {};
        for (const path of HOME_ROUTES) homeBodies[path] = path === '/' ? index : await (await fetch(base + path)).text();
        for (const path of HOME_ROUTES) {
            const body = homeBodies[path];
            const header = body.match(/<header class="site-head">([\s\S]*?)<\/header>/)?.[1];
            if (header === undefined) { introOff.push(`${path}: no header`); continue; }
            if (!homeIntro.length) {
                if (/<p[\s>]/.test(header)) introOff.push(`${path}: the header has a paragraph though the intro is empty`);
                continue;
            }
            const para = header.match(/<p>([\s\S]*?)<\/p>\s*$/)?.[1] ?? '';
            const parts = /^<span class="l">[\s\S]*<\/span>$/.test(para) ? para.slice('<span class="l">'.length, -'</span>'.length).split('</span> <span class="l">') : [];
            if (parts.length !== homeIntro.length || homeParts.length !== homeIntro.length) { introOff.push(`${path}: ${parts.length} parts on the page, ${homeParts.length} from the data layer, for ${homeIntro.length} lines`); continue; }
            homeIntro.forEach((line, i) => {
                // The part is what the site's Markdown makes of the line, to the letter (whatever the line holds:
                // a bare address is a link too). And by the checks' own reading of the line: it reads as the
                // line's words, and every link typed as [words](address) is a link to that address, in the
                // order typed.
                const hrefs = homePartLinks(parts[i]);
                const typed = homeLinks(line).map(html);
                let found = 0;
                for (const href of hrefs) if (href === typed[found]) found++;
                if (parts[i] !== homeParts[i]) introOff.push(`${path}: part ${i + 1} is ${parts[i]}, not ${homeParts[i]}`);
                if (textOf(parts[i]) !== html(words(line))) introOff.push(`${path}: part ${i + 1} reads "${textOf(parts[i])}", not "${html(words(line))}"`);
                if (found !== typed.length) introOff.push(`${path}: part ${i + 1} links to ${hrefs.join(', ') || 'nothing'}; typed, in this order: ${typed.join(', ')}`);
            });
        }
        check(`1. index HTML has the intro: every line of the field a part of its own, in order, with its links (${homeIntro.length} lines, ${homeParts.flatMap(homePartLinks).length} links${homeIntro.length ? '' : ': the field is empty and the header has no paragraph'}; / and /projects/)`,
            introOff.length === 0, introOff.slice(0, 4).join('; '));
        // The meta description is the site's own description field, as plain text; the intro's words when that is
        // empty; and with both empty the page has no such tag (shared/pages/base.html prints it only for a text).
        const described = text(homeFront.description).replace(/\s+/g, ' ') || words(homeIntro.join(' '));
        const metaOff = HOME_ROUTES.filter(path => (described ? !homeBodies[path].includes(`<meta name="description" content="${html(described)}">`) : /<meta\s+name="description"/.test(homeBodies[path])));
        check(`1. the home page's meta description is the description field of content/site/index.md${described ? '' : ', and there is no such tag, the field and the intro being empty'} (/ and /projects/)`, metaOff.length === 0, `${described}${metaOff.length ? `; not so at ${metaOff.join(', ')}` : ''}`);
        // How the field is read (homeText in server/content.js), on made-up text: Windows line ends, lines
        // that are empty or blank, white space round a line; a description of its own, and none.
        {
            const made = homeText({ intro: '  one [two](/three/).  \r\n\r\n   \nfour *five*\n', description: '' });
            const own = homeText({ intro: 'one\ntwo', description: ' six\n seven ' });
            const none = homeText({});
            check('1. the intro field is read a line at a time: empty lines dropped, each line one line of Markdown; the description is its own field, and the intro\'s words when it is empty',
                JSON.stringify(made.intro) === JSON.stringify(['one <a href="/three/">two</a>.', 'four <em><span>five</span></em>']) && made.description === 'one two. four five'
                && own.description === 'six seven' && JSON.stringify(own.intro) === JSON.stringify(['one', 'two'])
                && JSON.stringify(none) === JSON.stringify({ intro: [], description: '' }), JSON.stringify([made, own, none]));
        }
        // The owner's answer of 26 Nov 2026: the intro is set in Fluxisch Else until there is a licence for
        // Schwabacher Grotesk. No stylesheet of the built site names another family for it, and no such font file is built.
        {
            const sheets = ['client/site.css', 'components/project-index.css'].map(f => readFileSync(join(dist, f), 'utf8')).join('\n');
            const families = [...new Set([...sheets.matchAll(/font-family:\s*([^;}]+)/g)].map(m => m[1].trim()))];
            const fontFiles = readdirSync(join(dist, 'fonts'));
            const strange = fontFiles.filter(f => !/^FluxischElse-(Light|Bold)\.(woff2|otf)$/.test(f));
            check('1. the home page\'s stylesheets name no font family but Fluxisch Else (and the system fallbacks), and the built site has no font file but Fluxisch Else Light and Bold',
                families.length > 0 && families.every(f => /^("Fluxisch Else"(, Helvetica, Arial, sans-serif)?|inherit)$/.test(f)) && !/schwabacher|katsu/i.test(sheets) && strange.length === 0,
                `${families.join(' | ')}; fonts: ${fontFiles.join(', ')}`);
        }
        check('1. the home page\'s tab title is the name alone', index.includes('<title>Tolomeo</title>'));
        const unpublished = fronts.filter(f => f.data.published !== true && index.includes(`id="row-${f.data.slug}"`));
        check('1. unpublished projects are absent', unpublished.length === 0, unpublished.map(f => f.data.slug).join(', '));

        // Every address on this site that a page of the build points at is there. The pages its links lead to: the intro's,
        // the text pages', a project's description and details are typed in the CMS, a site address by hand (/collaborations/),
        // and a mistyped one is seen by nobody until a visitor follows it: the build does not know it, and every other check
        // starts from the list of pages, not from what links to them. Its stylesheets, scripts, fonts and icons. Every file of
        // every picture: `src` and each entry of a `srcset`, in the HTML and in the lists of projects and photos a component
        // carries as JSON (with the links in their captions). What the stylesheets themselves fetch (`url(…)`). And a link
        // to a place in the same page (#project-info) has that place in the page. Read from dist/ as built; addresses
        // elsewhere (https:, mailto:) are not followed.
        {
            const walk = (dir, rel = '') => readdirSync(dir, { withFileTypes: true }).flatMap(e => (e.isDirectory() ? walk(join(dir, e.name), `${rel}${e.name}/`) : [`${rel}${e.name}`]));
            const built = walk(dist);
            const unescaped = (t) => t.replace(/&(amp|lt|gt|quot|#39|#x27);/g, (_, e) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", '#x27': "'" }[e]));
            const lost = [];
            const tally = { pages: 0, sheets: 0, pointed: 0, places: 0 };
            // `address` as written in `from` (a file of dist/): is the file it names in dist/?
            const follow = (from, address, what) => {
                const ref = String(address).trim();
                if (!ref || ref.startsWith('#') || ref.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(ref)) return;
                tally.pointed++;
                let path = '';
                try { path = decodeURIComponent(new URL(ref, `http://site/${from}`).pathname); } catch { path = ''; }
                if (path.endsWith('/')) path += 'index.html';
                const file = path ? normalize(join(dist, path)) : '';
                if (!file.startsWith(dist + sep) || !existsSync(file) || !statSync(file).isFile()) lost.push(`${from}: ${what} ${ref}`);
            };
            const candidates = (from, srcset, what) => { for (const part of String(srcset).split(',')) if (part.trim()) follow(from, part.trim().split(/\s+/)[0], what); };
            // What a component carries: every `src` and `href`, every entry of a `srcset` (`webp` is one too), and the links inside any HTML it holds (a caption).
            const carried = (from, value, key = '') => {
                if (Array.isArray(value)) value.forEach(v => carried(from, v, key));
                else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) carried(from, v, k);
                else if (typeof value === 'string') {
                    if (key === 'src' || key === 'href') follow(from, value, `a component's ${key}`);
                    else if (key === 'srcset' || key === 'webp') candidates(from, value, `a component's ${key}`);
                    for (const m of value.matchAll(/\b(?:href|src)="([^"]*)"/g)) follow(from, unescaped(m[1]), 'a link in a component\'s text');
                }
            };
            // The pages are the routes' files (dist/ also holds the components' templates, which are no pages); the stylesheets, every one in dist/.
            const pageFiles = routes.map(r => (r.endsWith('/') ? `${r}index.html` : r).replace(/^\//, ''));
            for (const file of [...pageFiles, ...built.filter(f => f.endsWith('.css'))]) {
                if (!existsSync(join(dist, file))) { lost.push(`${file}: the page itself is not in the build`); continue; }
                const body = readFileSync(join(dist, file), 'utf8');
                if (file.endsWith('.html')) {
                    tally.pages++;
                    for (const m of body.matchAll(/<(a|link|script|img|source)\b([^>]*)>/g)) {
                        const attr = (name) => { const v = m[2].match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`)); return v ? unescaped(v[1]) : null; };
                        if (attr('href') !== null && attr('rel') !== 'canonical') {
                            if (attr('href').startsWith('#')) {
                                tally.places++;
                                if (!new RegExp(`\\sid="${attr('href').slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`).test(body)) lost.push(`${file}: a link to ${attr('href')}, which is not in the page`);
                            } else follow(file, attr('href'), m[1] === 'a' ? 'a link to' : 'a file');
                        }
                        if (attr('src') !== null) follow(file, attr('src'), 'a file');
                        if (attr('srcset') !== null) candidates(file, attr('srcset'), 'a picture file');
                    }
                    for (const m of body.matchAll(/\s(?:projects|images)="([^"]*)"/g)) {
                        try { carried(file, JSON.parse(unescaped(m[1]))); } catch { lost.push(`${file}: a component's list that does not read as JSON`); }
                    }
                } else if (file.endsWith('.css')) {
                    tally.sheets++;
                    for (const m of body.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) follow(file, m[1], 'a file');
                }
            }
            check(`1. every address on this site that a built page points at is a file of the build: the pages its links lead to, its stylesheets, scripts, fonts and icons, every file of every picture, in the HTML and in what the components carry, and what the stylesheets fetch (${tally.pointed} addresses in ${tally.pages} pages and ${tally.sheets} stylesheets); a link to a place in its own page has that place (${tally.places})`,
                lost.length === 0 && tally.pointed > 0 && tally.pages === routes.length, [...new Set(lost)].slice(0, 5).join(' | '));
        }
        // No script of the build registers an `unload` or `beforeunload` listener or sets `onunload` / `onbeforeunload`: either
        // would keep the home page out of the browser's back/forward cache, which brings it back as it was left (review of step
        // 2: this Chromium refuses an `unload` listener outright, so the cache check would not see one). Every .js file of
        // dist/, the site's own and the vendored ones it ships, is read as text with its comments taken out (`/* */`, and `//`
        // where it does not stand in a string or follow a ':' as in an address); what is looked for is code, not a word: a call
        // `addEventListener(` with the event's name as its first argument, in any quotes, or an assignment to `onunload` /
        // `onbeforeunload` (not a comparison). The rule is tried on made-up lines as well: it finds the four ways in, and not
        // the word in a string, in a comment, in a longer name or in a comparison.
        {
            const uncommented = (src) => src.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|[^:'"`\\])\/\/[^\n]*/g, '$1');
            const unloads = (src) => {
                const code = uncommented(src);
                return [
                    ...[...code.matchAll(/addEventListener\s*\(\s*(['"`])(?:before)?unload\1/g)].map(m => m[0]),
                    ...[...code.matchAll(/\bon(?:before)?unload\s*=(?!=)/g)].map(m => m[0]),
                ];
            };
            const found = ['window.addEventListener("unload", f);', "addEventListener( 'beforeunload' , f)", 'window.onunload = f;', 'self.onbeforeunload=f'].map(x => unloads(x).length);
            const missed = ["const word = 'unload';", '// addEventListener("unload", f)', "/* window.onunload = f */", 'x.onunloaded = 1;', 'if (onunload == null) f();', 'const a = "http://x.y/unload";'].map(x => unloads(x).length);
            const files = [];
            const walk = (dir) => { for (const name of readdirSync(dir)) { const f = join(dir, name); if (statSync(f).isDirectory()) walk(f); else if (f.endsWith('.js')) files.push(f); } };
            walk(dist);
            const hits = files.flatMap(f => unloads(readFileSync(f, 'utf8')).map(h => `${f.slice(dist.length + 1)}: ${h}`));
            check(`1. no script of the build registers an unload or beforeunload listener or sets onunload / onbeforeunload (${files.length} scripts, the vendored ones too), which would keep the home page out of the back/forward cache; the rule finds the four ways in on made-up lines and not the word in a string, a comment, a longer name or a comparison`,
                files.length > 0 && hits.length === 0 && found.every(n => n === 1) && missed.every(n => n === 0), JSON.stringify({ hits: hits.slice(0, 5), found, missed }));
        }
        let pageMisses = [];
        let photoMisses = [];
        const infoMisses = [];
        const scriptMisses = [];
        const arrowMisses = [];
        const titleOf = Object.fromEntries(published.map(p => [p.data.slug, text(p.data.title)]));
        for (const p of published) {
            const res = await fetch(`${base}/projects/${p.data.slug}/`);
            const firstWords = opening(p.content);
            const body = await res.text();
            // The information: the lines of the facts are the project's own and no others (type, role, for,
            // the years, then its details, block by block); the description is there only if there is one;
            // and the section prints nothing else but the two words that lead to its neighbours (no row,
            // no heading: the title is in the page header only). A client, a tag or a photo link may
            // well hold the title's words, so this looks for text outside the parts, not for the title.
            const section = sectionOf(body);
            const lines = linesOf(section);
            const want = factsOf(p).map(html);
            const others = section.replace(/<div class="description">[\s\S]*?<\/div>/, '').replace(/<ul class="links">[\s\S]*?<\/ul>/, '').replace(factsHtml(section), '').replace(/<nav class="neighbours"[\s\S]*?<\/nav>/, '');
            const wrong = [];
            if (lines.join(' | ') !== want.join(' | ')) wrong.push(`lines "${lines.join(' | ')}", not "${want.join(' | ')}"`);
            if (JSON.stringify(blocksOf(section)) !== JSON.stringify(detailsOf(p).map(block => block.map(html)))) wrong.push(`details in blocks of ${blocksOf(section).map(b => b.length).join(' + ') || 0} lines, not ${detailsOf(p).map(b => b.length).join(' + ') || 0}`);
            if (/<div class="description">/.test(section) !== Boolean(p.content.trim())) wrong.push('description');
            if (textOf(others).trim() || /<h\d|class="(row|title)"/.test(others)) wrong.push(`the section prints more than its lines, its description, its photo links and the links to its neighbours: "${textOf(others).trim().slice(0, 40)}"`);
            if (wrong.length) infoMisses.push(`${p.data.slug}: ${wrong.join(', ')}`);
            // A page with a photo loads client/gallery.js, which opens a photo in the full view on a click; a page
            // without one loads no script at all. The slideshow's own scripts only where a set has a photo to move to.
            const loads = [...body.matchAll(/<script[^>]*\ssrc="([^"]*)"/g)].map(m => m[1].split('/').pop());
            const wantLoads = [...(photos(p).length ? ['gallery.js'] : []), ...(scripted(p) ? ['nunjucks.min.js', 'idiomorph.min.js', 'project.js'] : [])];
            if (loads.join() !== wantLoads.join()) scriptMisses.push(`${p.data.slug}: ${loads.join(', ') || 'none'}, not ${wantLoads.join(', ') || 'none'}`);
            // gallery.js's tag is plain: the full view's controls no longer fade (3 Dec 2026, the owner: "no it can go back to what it
            // was"), so no idle time reaches the page (data-idle, GALLERY_IDLE of site.config.js until then).
            if (photos(p).length && !body.includes('<script type="module" src="/client/gallery.js"></script>')) scriptMisses.push(`${p.data.slug}: gallery.js's tag is not plain`);
            if (/data-idle|GALLERY_IDLE/.test(body)) scriptMisses.push(`${p.data.slug}: names an idle time`);
            // The arrows: to the project before and the one after in the home page's list, none at either end.
            const at = listed.indexOf(p.data.slug);
            for (const [side, word, to] of [['prev', 'Previous', listed[at - 1]], ['next', 'Next', listed[at + 1]]]) {
                const arrow = arrowOf(section, side);
                const wanted = at >= 0 && to ? { href: `/projects/${to}/`, name: `${word} project: ${html(titleOf[to])}`, word: `<span>${word.toLowerCase()}</span>` } : null;
                if (JSON.stringify(arrow) !== JSON.stringify(wanted)) arrowMisses.push(`${p.data.slug} ${side}: ${arrow ? `${arrow.href} "${arrow.name}"` : 'none'}, not ${wanted ? `${wanted.href} "${wanted.name}"` : 'none'}`);
            }
            if (res.status !== 200 || !body.includes(`<h1><a href="#project-info">${html(p.data.title)}</a></h1>`) || !body.includes('id="project-info"') || (firstWords && !textOf(body).includes(firstWords))) pageMisses.push(p.data.slug);
            const shown = body.match(/<li class="slide[ "]/g)?.length ?? 0;
            const captions = photos(p).filter(im => im.caption && !textOf(body).includes(html(words(im.caption))));
            // One slideshow per set, in set order, each with its set's photos.
            const perSet = (body.match(/<project-slides\b[\s\S]*?<\/project-slides>/g) ?? []).map(el => el.match(/<li class="slide[ "]/g)?.length ?? 0);
            const wantSets = setsOf(p).map(set => set.length);
            if (shown !== photos(p).length || captions.length || perSet.join() !== wantSets.join()) photoMisses.push(`${p.data.slug} (${shown}/${photos(p).length} photos, ${captions.length} captions missing, sets of ${perSet.join('+') || 0} not ${wantSets.join('+') || 0})`);
        }
        check('1+3. every project page answers 200 with its title and description in the HTML', pageMisses.length === 0, pageMisses.join(', '));
        check('1+3. every project page has every photo and caption in the HTML, one slideshow per set', photoMisses.length === 0, photoMisses.join(', '));
        check(`3. every project's information prints its own type, role, client and years and its details, each on a line and none for what is empty, the details in their blocks, its description if it has one, and nothing else but the links to its neighbours: not its title (${published.filter(p => detailsOf(p).length).length} project${published.filter(p => detailsOf(p).length).length === 1 ? '' : 's'} with details)`, infoMisses.length === 0, infoMisses.slice(0, 4).join('; '));
        check(`3. every project page's two words lead to the project before and the one after in the Index's order, "previous" and "next" in the HTML and each named after the project it opens, with none before the first or after the last (${listed.length} projects)`, listed.length === published.length && arrowMisses.length === 0, arrowMisses.slice(0, 4).join('; '));
        check(`3. every project page with a photo loads client/gallery.js, its tag plain (no data-idle; site.config.js has no GALLERY_IDLE: ${!('GALLERY_IDLE' in siteConfig)}), a page whose sets hold a photo to move to the slideshow's scripts as well, and a page without photos no script (${published.filter(p => photos(p).length).length} pages with photos, ${published.filter(scripted).length} with a slideshow to move)`, scriptMisses.length === 0 && !('GALLERY_IDLE' in siteConfig), scriptMisses.slice(0, 4).join('; '));

        // The page template with each field emptied in turn (the content need not have such a project).
        {
            const site = createEnvironment(nunjucks, { templates: [root], components: join(root, 'components') });
            const full = { slug: 'x', title: 'A title', href: '/projects/x/', years: '2020', tags: ['one', 'two'], role: 'maker', client: 'someone', details: '', body: '<p>Words.</p>', sets: [], scripted: false, photoLinks: [], prevHref: '/projects/w/', prevTitle: 'Before', nextHref: '/projects/y/', nextTitle: 'After' };
            const more = '<div class="extra">\n<p>A line</p>\n<p>Another</p>\n</div>';
            const render = (over) => sectionOf(site.render('shared/pages/project.html', { pageTitle: full.title, project: { ...full, ...over } }));
            const all = ['type: one, two', 'role: maker', 'for: someone', '2020'];
            const wrong = [];
            const expect = (name, over, lines, has = {}) => {
                const section = render(over);
                const got = linesOf(section);
                const parts = { facts: lines.length > 0, extra: false, about: true, description: true, links: false, neighbours: true, prev: true, next: true, ...has };
                if (got.join(' | ') !== lines.join(' | ')) wrong.push(`${name}: lines "${got.join(' | ')}"`);
                if (/<p[^>]*>\s*<\/p>|<span class="label">[^<]*<\/span>\s*<\/p>|<div class="extra">\s*<\/div>/.test(section)) wrong.push(`${name}: an empty line, an empty block or a label with nothing after it`);
                for (const [part, there] of Object.entries(parts)) if (new RegExp(`class="${part}"`).test(section) !== there) wrong.push(`${name}: ${part} ${there ? 'missing' : 'printed'}`);
            };
            expect('everything filled in', {}, all);
            expect('no tags', { tags: [] }, all.filter(l => !l.startsWith('type')));
            expect('no role', { role: '' }, all.filter(l => !l.startsWith('role')));
            expect('no client', { client: '' }, all.filter(l => !l.startsWith('for')));
            expect('no years', { years: '' }, all.slice(0, 3));
            expect('years only', { tags: [], role: '', client: '' }, ['2020']);
            expect('details', { details: more }, [...all, 'A line', 'Another'], { extra: true });
            expect('details only', { tags: [], role: '', client: '', years: '', details: more }, ['A line', 'Another'], { extra: true });
            expect('no description', { body: '' }, all, { about: false, description: false });
            expect('nothing at all', { tags: [], role: '', client: '', years: '', body: '' }, [], { about: false, description: false });
            expect('photo links and no description', { body: '', photoLinks: [{ label: 'Photos', url: 'https://example.com/' }] }, all, { description: false, links: true });
            expect('the first project', { prevHref: '', prevTitle: '' }, all, { prev: false });
            expect('the last project', { nextHref: '', nextTitle: '' }, all, { next: false });
            expect('the only project', { prevHref: '', prevTitle: '', nextHref: '', nextTitle: '' }, all, { neighbours: false, prev: false, next: false });
            check('3. the information leaves out what is empty: no line or label for missing tags, role, client or years, no block without details, no column for a missing description (the photo links alone if there are any), no word where there is no neighbour (the page template, each field emptied in turn)', wrong.length === 0, wrong.slice(0, 4).join('; '));
        }
        // "More details", from the text as typed to what the page prints (server/markdown.js, server/content.js): an empty
        // line ends a block; every other line is a line of its own; a line is one line of Markdown (a link, bold, slanted
        // words); the mark of a list line is dropped; raw HTML comes out escaped; nothing typed prints nothing.
        {
            const lines = (typed) => markdownLines(typed);
            const table = [
                ['one line', 'A line', [['A line']]],
                ['two lines are two lines, not one paragraph', 'First\nSecond', [['First', 'Second']]],
                ['an empty line starts a new block', 'First\n\nSecond\nThird', [['First'], ['Second', 'Third']]],
                ['several empty lines, and lines of spaces, are one break', 'First\n\n  \n\t\nSecond', [['First'], ['Second']]],
                ['empty lines at either end make no block', '\n\nFirst\n\n', [['First']]],
                ['Windows line ends', 'First\r\nSecond\r\n\r\nThird', [['First', 'Second'], ['Third']]],
                ['a link', '[KIOSK](https://kioskrotterdam.com/)', [['<a href="https://kioskrotterdam.com/">KIOSK</a>']]],
                ['bold', '**stockists:**', [['<strong>stockists:</strong>']]],
                ['slanted words', 'In *The Title*', [['In <em><span>The</span> <span>Title</span></em>']]],
                ['the mark of a list line is dropped', '- one\n* two\n  - three', [['one', 'two', 'three']]],
                ['a line that only looks like a list line is kept', '-5 degrees\n*slanted*', [['-5 degrees', '<em><span>slanted</span></em>']]],
                ['raw HTML is escaped', 'A <b>bold</b> <script>alert(1)</script> line', [['A &lt;b&gt;bold&lt;/b&gt; &lt;script&gt;alert(1)&lt;/script&gt; line']]],
                ['an ampersand and a quote are escaped', 'Fish & "chips"', [['Fish &amp; &quot;chips&quot;']]],
                ['a link that is not a web, mail or site address prints its words only', '[x](javascript:alert(1))', [['x']]],
                ['nothing typed', '', []],
                ['only white space', '  \n\n ', []],
            ];
            const off = table.filter(([, typed, want]) => JSON.stringify(lines(typed)) !== JSON.stringify(want)).map(([name, typed]) => `${name}: ${JSON.stringify(lines(typed))}`);
            const none = [undefined, null, 5, {}].filter(v => lines(v).length).length;
            check(`3. "More details": every line typed is a line, an empty line starts a new block, a line takes a link, bold and slanted words, the mark of a list line is dropped, raw HTML is escaped, and nothing typed gives nothing (${table.length} cases)`, off.length === 0 && none === 0, off.slice(0, 3).join('; ') || `${none} values that are no text gave lines`);
            // On the page each block is a <div class="extra"> of <p>s, in the facts, after the years.
            const withDetails = published.filter(p => detailsOf(p).length);
            const placed = withDetails.filter((p) => {
                const facts = factsHtml(sectionOf(readFileSync(join(dist, 'projects', p.data.slug, 'index.html'), 'utf8')));
                const years = facts.indexOf('<p class="years">');
                const first = facts.indexOf('<div class="extra">');
                const inside = [...facts.matchAll(/<div class="extra">([\s\S]*?)<\/div>/g)].map(m => m[1]);
                return !(first > 0 && (years < 0 || years < first) && inside.every(block => !/<(?!\/?(?:p|a|strong|em|span)\b)/.test(block)));
            }).map(p => p.data.slug);
            if (!withDetails.length) check('3. a project\'s details on its page: ok (no project in content has details; the check was skipped)', true);
            else check(`3. a project's details are in its facts, after the years, each block a group of lines and nothing in them but lines, links, bold and slanted words (${withDetails.map(p => p.data.slug).join(', ')})`, placed.length === 0, placed.join(', '));
        }
        // The pages of text with one picture, About and Collaborations: each answers at its address with its own
        // words and no others. The tab title and the header's title are the page's; the text is every paragraph
        // of its content file, as the site's renderer prints it; the picture is the one the content names, with
        // the description the content gives it (none is written for it anywhere else: an empty one stays empty);
        // the caption and the footnote are there only if the content has them; the description for search
        // engines is the site's, as on the home page.
        {
            const home = await (await fetch(`${base}/`)).text();
            const about = home.match(/<meta name="description" content="([^"]*)">/)?.[1] ?? '';
            const wrong = [];
            const loads = [];
            const files = [];
            const rules = [];
            let pictured = 0;
            for (const s of sheetFronts) {
                const res = await fetch(`${base}/${s.name}/`);
                const body = await res.text();
                const want = sheetWants(s);
                const main = body.match(/<main class="sheet">([\s\S]*?)<\/main>/)?.[1] ?? '';
                const part = (re) => main.match(re)?.[1] ?? null;
                const off = [];
                if (res.status !== 200) off.push(`answers ${res.status}`);
                if (!body.includes(`<title>Tolomeo — ${html(want.title)}</title>`)) off.push(`tab title ${body.match(/<title>[^<]*<\/title>/)?.[0]}`);
                if (!/<header class="project-head">\s*<p class="back"><a href="\/">back<\/a><\/p>\s*<h1>([^<]*)<\/h1>\s*<\/header>/.test(body) || body.match(/<h1>([^<]*)<\/h1>/)?.[1] !== html(want.title)) off.push(`the header is not back and the title "${want.title}", unlinked`);
                if (!about || body.match(/<meta name="description" content="([^"]*)">/)?.[1] !== about) off.push(`its description is not the site's ("${about}")`);
                if (body.match(/<link rel="canonical" href="([^"]*)">/)?.[1] !== `${siteConfig.SITE_URL}/${s.name}/`) off.push(`canonical ${body.match(/<link rel="canonical" href="([^"]*)">/)?.[1]}`);
                // The text: the content's paragraphs, each one typed, in the renderer's HTML.
                const typed = s.content.split(/\n\s*\n/).map(t => t.trim()).filter(Boolean).length;
                const printed = part(/<div class="text">\s*([\s\S]*?)\s*<\/div>/);
                if ((printed ?? '') !== want.body || (printed?.match(/<p>/g)?.length ?? 0) !== typed || Boolean(printed) !== Boolean(typed)) off.push(`the text is ${printed?.match(/<p>/g)?.length ?? 0} paragraphs for ${typed} typed, or not the renderer's`);
                // The picture, its description, its caption.
                const img = main.match(/<img\b[^>]*>/)?.[0] ?? '';
                const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? null;
                if (Boolean(img) !== Boolean(want.image)) off.push(want.image ? 'no picture' : 'a picture the content does not have');
                if (img) {
                    pictured++;
                    const src = decodeURIComponent(attr(img, 'src') ?? '');
                    if (!src.startsWith(`/images/${want.image.replace(/\.[^.]+$/, '')}.`)) off.push(`the picture is ${src}, the content's ${want.image}`);
                    if (attr(img, 'alt') !== html(want.alt)) off.push(`the picture's description is "${attr(img, 'alt')}", the content's "${want.alt}"`);
                    if (!/<figure id="figure-[a-z]+">\s*<picture data-zoom>/.test(main)) off.push('the picture is not in a figure with an id, marked data-zoom');
                    const source = main.match(/<source\b[^>]*>/)?.[0] ?? '';
                    // Its proportions: the original's own size is in `width` and `height`, and client/figures.css has them as --a, by the figure's id.
                    const meta = await sharp(join(root, 'images', want.image)).metadata();
                    const [w, h] = (meta.orientation ?? 1) >= 5 ? [meta.height, meta.width] : [meta.width, meta.height];
                    // Every file the HTML offers is there, as wide as the HTML says, and has the original's proportions: its height is the
                    // nearest whole number of pixels, so the stretch over the picture's box (object-fit: fill) is half a pixel of the file at most.
                    for (const [url, said] of [[attr(img, 'src'), ''], ...[attr(img, 'srcset'), attr(source, 'srcset')].flatMap(set => (set ?? '').split(',').map(c => c.trim().split(/\s+/)).filter(c => c[0]))]) {
                        const file = join(dist, decodeURIComponent(url));
                        if (!existsSync(file)) { files.push(`${s.name}: ${url} is not in dist/`); continue; }
                        const built = await sharp(file).metadata();
                        if ((said && `${built.width}w` !== said) || Math.abs(built.height - (built.width * h) / w) > 0.5) files.push(`${s.name}: ${url} is ${built.width} × ${built.height}${said ? `, offered as ${said}` : ''}; the original is ${w} × ${h}`);
                    }
                    if (Number(attr(img, 'width')) !== w || Number(attr(img, 'height')) !== h) rules.push(`${s.name}: width and height ${attr(img, 'width')} × ${attr(img, 'height')}, the original is ${w} × ${h}`);
                    const rule = `#figure-${s.name}{--a:${Math.round((w / h) * 10000) / 10000}}`;
                    if (!readFileSync(join(dist, 'client/figures.css'), 'utf8').split('\n').includes(rule)) rules.push(`${s.name}: client/figures.css lacks ${rule}`);
                }
                const caption = part(/<figcaption>([\s\S]*?)<\/figcaption>/);
                if ((caption ?? '') !== want.caption) off.push(`the caption is "${textOf(caption ?? '')}", not "${textOf(want.caption)}"`);
                // The footnote: one paragraph for each one typed, with the words typed, the mark each starts with included.
                const notes = [...(part(/<div class="note">([\s\S]*?)<\/div>/) ?? '').matchAll(/<p>([\s\S]*?)<\/p>/g)].map(m => textOf(m[1]).trim());
                if (notes.join(' | ') !== want.notes.map(html).join(' | ') || notes.some((n, i) => !n.startsWith(html(want.typedNotes[i][0])))) off.push(`the footnote is "${notes.join(' | ').slice(0, 60)}", not "${want.notes.join(' | ').slice(0, 60)}"`);
                // And nothing else: the page's words are the title, the word back, the text, the caption and the footnote.
                const all = textOf(body.match(/<body>([\s\S]*?)<\/body>/)?.[1] ?? '').trim();
                const said = ['back', html(want.title), textOf(want.body).trim(), textOf(want.caption).trim(), want.notes.map(html).join(' ')].filter(Boolean).join(' ');
                if (all !== said) off.push(`the page says more, or less, than its content: "${all.slice(0, 80)}…"`);
                if (/\sstyle="/.test(body)) off.push('an inline style');
                if (off.length) wrong.push(`/${s.name}/: ${off.join('; ')}`);
                // What it loads: the site's stylesheet and its own, never the project pages'; client/gallery.js if it has a picture, and no other script.
                const sheets = [...body.matchAll(/<link rel="stylesheet" href="([^"]*)">/g)].map(m => m[1]);
                const scripts = [...body.matchAll(/<script[^>]*\ssrc="([^"]*)"/g)].map(m => m[1]);
                const wantScripts = want.image ? ['/client/gallery.js'] : [];
                if (!sheets.includes('/client/site.css') || !sheets.includes('/client/sheet.css') || sheets.includes('/client/figures.css') !== Boolean(want.image) || sheets.some(href => /project|slides/.test(href)) || scripts.join() !== wantScripts.join() || (want.image && !body.includes('<script type="module" src="/client/gallery.js"></script>')) || /data-idle|GALLERY_IDLE/.test(body) || /<script(?![^>]*\ssrc=)/.test(body)) loads.push(`/${s.name}/: stylesheets ${sheets.join(', ')}; scripts ${scripts.join(', ') || 'none'}`);
            }
            check(`1+3. the About and Collaborations pages answer with their own words and no others: the tab title and the header's title (not a link), every paragraph of the text, the picture the content names with the description the content gives it and no other, the caption and the footnote where the content has them; their description for search engines is the home page's, and each names its own address as the canonical one (${sheetFronts.map(s => `/${s.name}/`).join(', ')})`, wrong.length === 0, wrong.join(' | '));
            check('3. the About and Collaborations pages load the site\'s stylesheet and client/sheet.css, not the project pages\' stylesheets; with a picture also client/figures.css and client/gallery.js, as a module, and no other script', loads.length === 0, loads.join(' | '));
            check(`3. the picture of the About and of the Collaborations page: every file its HTML offers is in dist/, as wide as the HTML says and in the original's proportions to within half a pixel; its width and height are the original's, and client/figures.css gives its proportions by the figure's id, never an inline style (${pictured} pictures)`, files.length === 0 && rules.length === 0, [...files, ...rules].slice(0, 4).join(' | '));
            const css = readFileSync(join(dist, 'client/figures.css'), 'utf8');
            check('3. client/figures.css holds one rule for each page of text that has a picture and nothing else', css.split('\n').filter(Boolean).length === pictured && css.split('\n').filter(Boolean).every(line => /^#figure-[a-z]+\{--a:\d+(\.\d+)?\}$/.test(line)), JSON.stringify(css));
        }
        // The data layer on made-up pages (sheet() and figuresCss() in server/content.js): every field is defaulted,
        // because the CMS drops an empty one; the mark a footnote starts with stays (read as a block of Markdown, "* By …"
        // would be a list item and lose it), and so does a lone asterisk in the text; an empty line starts a second
        // footnote; a caption is the picture's and is not printed without one; the picture may be named by its public
        // path, its path under images/, or its bare file name in the page's own folder; one that is not there is left
        // out, with a warning; one whose size the build could not read gets no proportions.
        {
            const known = { src: '/images/x/a.jpg', type: 'raster', width: 900, height: 600, variants: [{ width: 600, jpg: '/images/x/a.1.600.jpg', webp: '/images/x/a.1.600.webp' }, { width: 900, jpg: '/images/x/a.1.900.jpg', webp: '/images/x/a.1.900.webp' }] };
            const images = new Map([['x/a.jpg', known], ['x/b c.jpg', known], ['x/drawing.svg', { src: '/images/x/drawing.svg', type: 'copy', width: null, height: null, variants: [] }]]);
            const warned = [];
            const made = (data, content = '') => shapeSheet({ name: 'x', title: 'A page' }, { data, content }, { images, warn: w => warned.push(w) });
            const off = [];
            const same = (name, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) off.push(`${name}: ${JSON.stringify(got)}`); };
            same('nothing filled in', made({}), { name: 'x', href: '/x/', title: 'A page', body: '', id: 'figure-x', picture: null, caption: '', note: '' });
            same('nothing filled in, said by null', made({ title: null, image: null, alt: null, caption: null, note: null }, undefined), { name: 'x', href: '/x/', title: 'A page', body: '', id: 'figure-x', picture: null, caption: '', note: '' });
            same('its own title', made({ title: 'Its own' }).title, 'Its own');
            same('a lone asterisk in the text stays', made({}, 'a decolonial* foundation\n\nSecond.').body, '<p>a decolonial* foundation</p>\n<p>Second.</p>');
            same('a footnote keeps its mark', made({ note: '* By ‘this’, I mean that.' }).note, '<p>* By ‘this’, I mean that.</p>');
            same('two footnotes, the first on two lines', made({ note: '* One note\non two lines.\n\n** A second.' }).note, '<p>* One note on two lines.</p>\n<p>** A second.</p>');
            same('Windows line ends, lines of spaces', made({ note: '* One\r\n \r\n\r\n† Two' }).note, '<p>* One</p>\n<p>† Two</p>');
            same('a footnote takes a link and slanted words', made({ note: '* See [this](https://example.org/) and *That*' }).note, '<p>* See <a href="https://example.org/">this</a> and <em><span>That</span></em></p>');
            same('raw HTML in a footnote is escaped', made({ note: '* <b>x</b>' }).note, '<p>* &lt;b&gt;x&lt;/b&gt;</p>');
            same('a caption without a picture is not printed', made({ caption: 'A caption' }).caption, '');
            const full = made({ image: '/images/x/a.jpg', alt: 'What it shows', caption: 'A *Title*' });
            same('a picture', full.picture, { src: '/images/x/a.1.900.jpg', srcset: '/images/x/a.1.600.jpg 600w, /images/x/a.1.900.jpg 900w', webp: '/images/x/a.1.600.webp 600w, /images/x/a.1.900.webp 900w', sizes: '(max-width: 899px) calc(100vw - 48px), min(calc(50vw - 42.5px), calc(max(160px, 100vh - 147px) * 1.5))', width: 900, height: 600, alt: 'What it shows' });
            same('its caption', full.caption, 'A <em><span>Title</span></em>');
            same('no description written', made({ image: '/images/x/a.jpg' }).picture?.alt, '');
            for (const spelled of ['images/x/a.jpg', 'x/a.jpg', 'a.jpg', '/images/x/b%20c.jpg', 'b c.jpg']) same(`the picture named ${spelled}`, made({ image: spelled }).picture?.width, 900);
            const before = warned.length;
            same('a picture that is not there', made({ image: '/images/x/gone.jpg', caption: 'A caption' }), { name: 'x', href: '/x/', title: 'A page', body: '', id: 'figure-x', picture: null, caption: '', note: '' });
            if (warned.length !== before + 1 || before !== 0) off.push(`${warned.length - before} warnings for a picture that is not there, ${before} before it`);
            const drawn = made({ image: 'drawing.svg' });
            same('a picture whose size is not known', drawn.picture, { src: '/images/x/drawing.svg', srcset: '', webp: '', sizes: drawn.picture?.sizes, width: '', height: '', alt: '' });
            same('the generated rules', figuresCss([full, made({}), drawn]), '#figure-x{--a:1.5}\n');
            same('no rule without a picture', figuresCss([made({})]), '');
            check('3. a page of text with a picture, in the data layer: every field is defaulted; a footnote keeps the mark it starts with and a lone asterisk in the text stays; an empty line starts a second footnote; a caption needs a picture; the picture may be named by its public path, its path under images/ or its bare file name in the page\'s folder, is left out with a warning if it is not there, and gets no proportions if its size is not known (made-up pages)', off.length === 0, off.slice(0, 3).join(' | '));
        }
        // The page template with each field emptied in turn (the content need not have such a page).
        {
            const site = createEnvironment(nunjucks, { templates: [root], components: join(root, 'components') });
            const picture = { src: '/images/x/a.900.jpg', srcset: '/images/x/a.600.jpg 600w, /images/x/a.900.jpg 900w', webp: '/images/x/a.600.webp 600w, /images/x/a.900.webp 900w', sizes: '100vw', width: 900, height: 600, alt: 'What it shows' };
            const full = { name: 'x', href: '/x/', title: 'A title', body: '<p>Words.</p>', id: 'figure-x', picture, caption: 'A caption', note: '<p>* A note</p>' };
            const render = (over) => site.render('shared/pages/sheet.html', { pageTitle: full.title, sheet: { ...full, ...over }, description: 'About the site', canonical: 'https://example.org/x/' });
            const wrong = [];
            const expect = (name, over, has = {}) => {
                const page = render(over);
                const parts = { text: true, figure: true, picture: true, source: true, caption: true, note: true, zoom: true, rules: true, ...has };
                const found = {
                    text: /<div class="text">/.test(page), figure: /<figure id="figure-x">/.test(page), picture: /<picture data-zoom>/.test(page), source: /<source\b/.test(page), caption: /<figcaption>/.test(page),
                    note: /<div class="note">/.test(page), zoom: /<script type="module" src="\/client\/gallery\.js"[^>]*>/.test(page), rules: /href="\/client\/figures\.css"/.test(page),
                };
                for (const [part, there] of Object.entries(parts)) if (found[part] !== there) wrong.push(`${name}: ${part} ${there ? 'missing' : 'printed'}`);
                if (/<(div|figure|figcaption|p|picture)[^>]*>\s*<\/\1>/.test(page)) wrong.push(`${name}: an empty element`);
                if (!/<h1>A title<\/h1>/.test(page) || !page.includes('<title>Tolomeo — A title</title>')) wrong.push(`${name}: the title`);
                return page;
            };
            expect('everything filled in', {});
            expect('no text', { body: '' }, { text: false });
            expect('no caption', { caption: '' }, { caption: false });
            expect('no footnote', { note: '' }, { note: false });
            expect('no picture', { picture: null, caption: '' }, { figure: false, picture: false, source: false, caption: false, zoom: false, rules: false });
            expect('a caption and no picture', { picture: null }, { figure: false, picture: false, source: false, caption: false, zoom: false, rules: false });
            expect('the text alone', { picture: null, caption: '', note: '' }, { figure: false, picture: false, source: false, caption: false, note: false, zoom: false, rules: false });
            const bare = expect('no description of the picture', { picture: { ...picture, alt: '' } });
            if (!/\salt=""/.test(bare)) wrong.push('no description of the picture: alt is not empty');
            if (!/\salt="What it shows"/.test(render({}))) wrong.push('a description of the picture is not its alt');
            const one = expect('a picture with one file, its size not known', { picture: { src: '/images/x/a.svg', srcset: '', webp: '', sizes: '100vw', width: '', height: '', alt: '' } }, { source: false });
            if (/\ssrcset=|\ssizes=/.test(one.slice(one.indexOf('<main'))) || !/\swidth=""/.test(one)) wrong.push('a picture with one file: srcset or sizes printed, or a width');
            check('3. a page of text leaves out what is empty: no box for a missing text, picture, caption or footnote, no script and no generated stylesheet without a picture, an empty description of the picture where none is written (the page template, each field emptied in turn)', wrong.length === 0, wrong.slice(0, 4).join('; '));
        }
        const hidden = fronts.find(f => f.data.published !== true);
        if (hidden) {
            const gone = await fetch(`${base}/projects/${hidden.data.slug}/`);
            check('3. an unpublished project has no page (404)', gone.status === 404, hidden.data.slug);
        }
    }

    // zero mutations, console errors with JS on
    const errorsOn = [];
    {
        const page = await browser.newPage();
        page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errorsOn.push(`${page.url()} ${m.type()}: ${m.text()}`); });
        page.on('pageerror', e => errorsOn.push(`${page.url()} pageerror: ${e.message}`));
        await page.addInitScript(() => {
            const records = [];
            const watch = new MutationObserver(r => records.push(...r));
            const define = customElements.define.bind(customElements);
            // Watch from the first class definition on: what the parser built is the server's HTML.
            customElements.define = (...args) => {
                watch.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true });
                watch.takeRecords();
                return define(...args);
            };
            window.__mutations = () => {
                records.push(...watch.takeRecords());
                const inside = records.filter(m => {
                    const el = m.target.nodeType === 1 ? m.target : m.target.parentElement;
                    return el?.closest('project-index, project-slides');
                }).map(m => `${m.type} ${m.target.nodeName}${m.attributeName ? ` [${m.attributeName}]` : ''}`);
                records.length = 0;
                return inside;
            };
        });
        // Every component on the page: a project page has one <project-slides> per set.
        const slideshows = published.filter(scripted).map(p => [`/projects/${p.data.slug}/`, 'project-slides']);
        for (const [path, tag] of [['/', 'project-index'], ['/projects/', 'project-index'], ...slideshows]) {
            await page.goto(base + path);
            await page.waitForFunction((t) => { const els = [...document.querySelectorAll(t)]; return els.length > 0 && els.every(el => el.rendered); }, tag);
            const first = await page.evaluate(() => window.__mutations());
            check(`zero mutations on first render: ${path}`, first.length === 0, first.slice(0, 5).join('; '));
            const forced = await page.evaluate((t) => { for (const el of document.querySelectorAll(t)) el.render(); return window.__mutations(); }, tag);
            check(`zero mutations on el.render(): ${path}`, forced.length === 0, forced.slice(0, 5).join('; '));
        }

        // 2. filtering
        await page.goto(base + '/');
        await page.waitForFunction(() => document.querySelector('project-index')?.rendered);
        const tagged = (t) => published.filter(p => (p.data.tags ?? []).includes(t)).map(p => p.data.slug).sort();
        const click = await page.evaluate(async (tag) => {
            const before = new Map([...document.querySelectorAll('project-index .row, project-index .cell')].map(e => [e.id, e]));
            window.__mutations();
            document.querySelector(`project-index .tag[data-tag="${CSS.escape(tag)}"]`).click();
            await new Promise(r => setTimeout(r, 50));
            const rows = [...document.querySelectorAll('project-index .row')];
            const cells = [...document.querySelectorAll('project-index .cell')];
            const muts = window.__mutations();
            return {
                url: location.search,
                rows: rows.map(r => r.dataset.slug).sort(),
                cells: cells.map(c => c.dataset.slug).sort(),
                same: [...rows, ...cells].every(e => before.get(e.id) === e),
                other: muts.filter(m => !m.startsWith('childList') && !/\[(class|aria-pressed)\]$/.test(m)),
                buttons: muts.filter(m => m.startsWith('attributes')).every(m => m.startsWith('attributes BUTTON')),
                active: [...document.querySelectorAll('project-index .tag.on')].every(b => b.dataset.tag === tag),
            };
        }, tagA);
        const want = tagged(tagA);
        check(`2. clicking a tag filters rows and cells (OR) and writes ?filter= (${tagA})`, click.url === `?filter=${encodeURIComponent(tagA)}` && JSON.stringify(click.rows) === JSON.stringify(want) && JSON.stringify(click.cells) === JSON.stringify(want), `${click.url} rows=${click.rows.length} want=${want.length}`);
        check('2. the morph keeps surviving rows/cells as the same nodes and touches only tag state', click.same && click.other.length === 0 && click.buttons, click.other.slice(0, 5).join('; '));
        check('2. active tags are marked', click.active);
        const either = [...new Set([...tagged(tagA), ...tagged(tagB)])].sort();
        const both = `${encodeURIComponent(tagA)},${encodeURIComponent(tagB)}`;
        // The filter in the address is applied by the script, right after its first render: wait for that
        // (an active tag shows) and not for a fixed 100ms, which on a busy machine ran out before the
        // script had started; the check then read all the rows of the server's HTML ("29 vs 10").
        await page.goto(`${base}/?filter=${both}`);
        await page.waitForFunction(() => document.querySelector('project-index .tag.on') !== null, null, { timeout: 10000 }).catch(() => {});
        const fromUrl = await page.evaluate(() => [...document.querySelectorAll('project-index .row')].map(r => r.dataset.slug).sort());
        check(`2. ?filter=${tagA},${tagB} shows projects with either tag`, JSON.stringify(fromUrl) === JSON.stringify(either), `${fromUrl.length} vs ${either.length}`);
        await page.evaluate(async (tags) => {
            for (const t of tags) document.querySelector(`project-index .tag.on[data-tag="${CSS.escape(t)}"]`)?.click();
            await new Promise(r => setTimeout(r, 50));
        }, [tagA, tagB]);
        const cleared = await page.evaluate(() => ({ url: location.search, rows: document.querySelectorAll('project-index .row').length }));
        check('2. removing the last active tag restores everything', cleared.url === '' && cleared.rows === published.length, JSON.stringify(cleared));
        // Turning off a tag with the keyboard while its row is about to drop out: no error,
        // and focus stays in the list. The filter in the address is applied by the script, so wait for
        // it (a fixed pause was too short on a busy machine, and the check was then silently left out).
        await page.goto(`${base}/?filter=${both}`);
        await page.waitForFunction(() => document.querySelector('project-index .tag.on') !== null, null, { timeout: 10000 }).catch(() => {});
        const lone = await page.evaluate((t) => {
            const btn = [...document.querySelectorAll(`project-index .tag.on[data-tag="${CSS.escape(t)}"]`)]
                .find(b => b.closest('.row').querySelectorAll('.tag.on').length === 1);
            if (!btn) return false;
            btn.focus();
            return true;
        }, tagA);
        if (lone) {
            await page.keyboard.press('Enter');
            await page.waitForTimeout(100);
            const focus = await page.evaluate(() => document.activeElement?.closest('project-index .index') !== null);
            check('2. removing a focused row keeps keyboard focus in the list (errors are checked below)', focus);
        } else {
            check(`2. removing a focused row: ok (no row has "${tagA}" as its only active tag; the check was skipped)`, true);
        }
        // Back after two tags were turned off, one after the other: the filter that was there before the second click, in the
        // same page (the address changes and the list follows; nothing is loaded again). Each step waits for the page, not for a
        // fixed 100ms: the filter in the address is applied by the script, and with the script 300ms late (measured with the
        // component's files served slowly) the clicks found no active tag, turned nothing off, and Back then left for the page
        // before: the check failed, or passed without having tried what it names.
        await page.goto(`${base}/?filter=${both}`);
        await page.waitForFunction(() => document.querySelector('project-index .tag.on') !== null, null, { timeout: 10000 }).catch(() => {});
        const off = await page.evaluate(async (tags) => {
            window.__stayed = true;
            for (const t of tags) document.querySelector(`project-index .tag.on[data-tag="${CSS.escape(t)}"]`)?.click();
            await new Promise(r => setTimeout(r, 50));
            return { url: location.search, rows: document.querySelectorAll('project-index .row').length };
        }, [tagA, tagB]);
        await page.goBack();
        await page.waitForFunction(() => location.search !== '' && document.querySelector('project-index .tag.on') !== null, null, { timeout: 10000 }).catch(() => {});
        const back = await page.evaluate(() => ({ url: location.search, rows: document.querySelectorAll('project-index .row').length, stayed: window.__stayed === true }));
        check('2. back restores the previous filter', off.url === '' && off.rows === published.length && back.url === `?filter=${encodeURIComponent(tagB)}` && back.rows === tagged(tagB).length && back.stayed, `with both tags off: ${JSON.stringify(off)}; after Back: ${JSON.stringify(back)}; wanted ?filter=${encodeURIComponent(tagB)} with ${tagged(tagB).length} rows, in the same page`);
        await page.goto(`${base}/`);
        const reset = await page.evaluate(() => document.querySelectorAll('project-index .row').length);
        check('2. / with no query shows everything', reset === published.length);

        // pointing at a thumbnail highlights its row and its own cell (the owner, 1 Dec 2026: "thumbnail hover and project
        // row (on desktop) should be tied together"), and changes nothing else: the class of that row and of that cell
        {
            await page.goto(`${base}/`);
            await page.waitForFunction(() => document.querySelector('project-index')?.rendered);
            const slug = published[1].data.slug;
            await page.evaluate(() => window.__mutations());
            await page.hover(`#cell-${slug}`);
            await page.waitForFunction(s => document.querySelector(`#row-${s}`)?.classList.contains('on'), slug, { timeout: 5000 }).catch(() => {});
            const hover = await page.evaluate(() => ({
                on: [...document.querySelectorAll('project-index .on:is(.row, .cell)')].map(r => r.id).sort(),
                muts: window.__mutations(),
            }));
            check('pointing at a thumbnail highlights its row and its own cell, and touches nothing else', hover.on.join() === [`cell-${slug}`, `row-${slug}`].join() && hover.muts.includes('attributes LI [class]') && hover.muts.includes('attributes A [class]') && hover.muts.every(m => m === 'attributes LI [class]' || m === 'attributes A [class]'), `${hover.on.join(',')} ${hover.muts.slice(0, 5).join('; ')}`);
        }

        // The tie the other way, and the stronger shadow (the owner, 1 Dec 2026: "on hover box shadow should be probably
        // slightly darker and possibly slightly more spread. try: 1px 2px 9px rgba(100, 40, 95, 0.75) ... hovering the
        // project row should highlight the thumbnail"; then, the same day: "frame-shadow-on let's go 10px and 0.85"; on 2 Dec 2026: "1px 2px 8px 2px #99567a"). At 1366 × 710: the pointer on a row (in its left padding, on no
        // link) puts `on` on that project's cell, and on nothing else, and takes it off when it leaves; once the shadow
        // has faded (0.2s, waited for), that thumbnail has the stronger shadow and every other the usual one, and all of
        // them the usual one again after. Keyboard focus does the same, from the row's title and from the thumbnail.
        {
            await page.setViewportSize({ width: 1366, height: 710 });
            await page.mouse.move(1, 1);
            await page.goto(`${base}/`);
            await page.waitForFunction(() => document.querySelector('project-index')?.rendered);
            const slug = await page.evaluate(() => [...document.querySelectorAll('project-index .cell')].find(c => c.querySelector('.box') && c.getBoundingClientRect().bottom < innerHeight)?.dataset.slug);
            const look = () => page.evaluate(() => ({
                on: [...document.querySelectorAll('project-index .on:is(.row, .cell)')].map(e => e.id).sort().join(),
                shadows: Object.fromEntries([...document.querySelectorAll('project-index .cell')].filter(c => c.querySelector('.box')).map(c => [c.dataset.slug, getComputedStyle(c.querySelector('.box')).boxShadow])),
                transition: getComputedStyle(document.querySelector('project-index .box')).transition,
            }));
            const shadowed = (at, lit) => Object.entries(at.shadows).every(([k, v]) => v === (k === lit ? SHADOW_ON : SHADOW));
            const both = slug ? [`cell-${slug}`, `row-${slug}`].join() : 'none';
            const states = {};
            if (slug) {
                await page.evaluate(s => document.querySelector(`#row-${s}`).scrollIntoView({ block: 'center', behavior: 'instant' }), slug);
                await page.hover(`#row-${slug}`, { position: { x: 4, y: 11 } });
                await page.waitForFunction(s => document.querySelector(`#cell-${s}`)?.classList.contains('on'), slug, { timeout: 5000 }).catch(() => {});
                await shadowsAtRest(page);
                states.row = await look();
                await page.mouse.move(1, 1);
                await page.waitForFunction(() => !document.querySelector('project-index .on:is(.row, .cell)'), null, { timeout: 5000 }).catch(() => {});
                await shadowsAtRest(page);
                states.left = await look();
                await page.focus(`#row-${slug} .title`);
                await shadowsAtRest(page);
                states.title = await look();
                await page.evaluate(() => document.activeElement.blur());
                await page.focus(`#cell-${slug}`);
                await shadowsAtRest(page);
                states.cell = await look();
                await page.evaluate(() => document.activeElement.blur());
                await shadowsAtRest(page);
            }
            check('6. pointing at a row puts `on` on its own thumbnail\'s cell and on no other, and takes it off when the pointer leaves; the thumbnail then has the stronger shadow (1px 2px 8px 2px, the link colour), every other the usual one, faded in 0.2s', Boolean(slug)
                && states.row.on === both && shadowed(states.row, slug) && /box-shadow 0\.2s/.test(states.row.transition)
                && states.left.on === '' && shadowed(states.left, ''), JSON.stringify({ slug, row: states.row?.on, lit: states.row?.shadows[slug], left: states.left?.on, transition: states.row?.transition }));
            check('6. keyboard focus on a row\'s title or on a thumbnail highlights the row and the thumbnail, the thumbnail with the stronger shadow', Boolean(slug)
                && states.title.on === both && shadowed(states.title, slug) && states.cell.on === both && shadowed(states.cell, slug), JSON.stringify({ title: states.title?.on, cell: states.cell?.on, shadows: [states.title?.shadows[slug], states.cell?.shadows[slug]] }));

            // The highlight follows the pointer, not the columns' focus: from 720px a key or a click can give focus to a column
            // itself (`.scroll`, `.rows`: no project's), and that leaves `on` where the pointer put it. The pointer on a row's
            // date, then Home; on a thumbnail, then Home; on the spot between a row's two columns, then a click there; on a
            // row's date, then a press and release of the right button. Whatever had focus before: the click and the right-button
            // press once more with focus first on a tag of another row (clicked twice: the filter on, then off) and once more with
            // keyboard focus on another row's title; focus that leaves them for a column hands the highlight back to the pointer.
            // Each is read two animation frames after the event, by when its handling has rendered.
            {
                const tie = [];
                const ons = () => page.evaluate(() => [...document.querySelectorAll('project-index .on:is(.row, .cell)')].map(e => e.id).sort().join());
                const spot = () => page.evaluate(() => {
                    const r = [...document.querySelectorAll('project-index .row:not(.child)')].find(x => x.querySelector('.tag') && document.querySelector(`#cell-${x.dataset.slug} .box`));
                    const y = r.getBoundingClientRect();
                    const years = r.querySelector('.years').getBoundingClientRect();
                    const box = document.querySelector(`#cell-${r.dataset.slug} .box`).getBoundingClientRect();
                    return { slug: r.dataset.slug, y: y.top + y.height / 2, date: years.left + 2, gap: r.querySelector('.clip').getBoundingClientRect().right + 7, cell: { x: (box.left + box.right) / 2, y: (box.top + box.bottom) / 2 } };
                });
                const frames = () => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
                const cases = [['Home on a date', 'date'], ['Home on a thumbnail', 'cell'], ['a click between the columns', 'gap'], ['a right-button press on a date', 'right']];
                const runs = [...cases.map(c => [...c, '']), ...cases.slice(2).map(c => [...c, 'tag']), ...cases.slice(2).map(c => [...c, 'title'])];
                for (const [name, how, first] of runs) {
                    await page.goto(`${base}/`);
                    await page.waitForFunction(() => document.querySelector('project-index')?.rendered);
                    await page.evaluate(() => document.fonts.ready.then(() => true));
                    const at = await spot();
                    // Focus first elsewhere in the list: a tag of another row, clicked twice, or that row's title, from the keyboard.
                    const other = await page.evaluate(s => [...document.querySelectorAll('project-index .row:not(.child)')].find(r => r.dataset.slug !== s && r.querySelector('.tag'))?.dataset.slug, at.slug);
                    if (first === 'tag') {
                        await page.click(`#row-${other} .tag`);
                        await page.waitForFunction(() => location.search !== '', null, { timeout: 5000 }).catch(() => {});
                        await page.click(`#row-${other} .tag`);
                        await page.waitForFunction(() => location.search === '', null, { timeout: 5000 }).catch(() => {});
                    } else if (first === 'title') {
                        await page.mouse.move(1, 1);
                        await page.focus(`#row-${other} .title`);
                    }
                    const had = await page.evaluate(() => document.activeElement.localName + '.' + document.activeElement.className);
                    if (first && !had.includes(first)) tie.push(`${name}, after ${first} focus: focus was on ${had}`);
                    const [x, y] = how === 'cell' ? [at.cell.x, at.cell.y] : [how === 'gap' ? at.gap : at.date, at.y];
                    await page.mouse.move(1, 1);
                    await page.mouse.move(x, y, { steps: 2 });
                    await page.waitForFunction(s => document.querySelector(`#row-${s}`)?.classList.contains('on'), at.slug, { timeout: 5000 }).catch(() => {});
                    const before = await ons();
                    if (how === 'gap') await page.mouse.click(x, y);
                    else if (how === 'right') { await page.mouse.down({ button: 'right' }); await page.mouse.up({ button: 'right' }); }
                    else await page.keyboard.press('Home');
                    await frames();
                    const after = await ons();
                    const want = [`cell-${at.slug}`, `row-${at.slug}`].join();
                    if (before !== want || after !== want) tie.push(`${name}${first ? `, after ${first} focus` : ''}: ${before || 'none'} → ${after || 'none'} (${await page.evaluate(() => document.activeElement.localName + '.' + document.activeElement.className)})`);
                }
                await page.keyboard.press('Escape');
                await page.mouse.move(1, 1);
                check('6. a column that takes focus (a key, a click on no link or button, a right-button press) leaves the highlight where the pointer put it: on its row and its thumbnail (Home on a date, Home on a thumbnail, a click between a row\'s columns, a right-button press on a date; the click and the press also with focus first on another row\'s tag and on another row\'s title; 1366 × 710)', tie.length === 0, tie.join(' | '));
            }

            await page.setViewportSize({ width: 1280, height: 720 });
        }

        // No thumbnail's shadow fades in when the home page loads (review of step 1, 1 Dec 2026, R3-N1): with the shadow's
        // 0.2s fade declared on every box, about 1 load in 25 with a warm cache (back from a project page, a reload, / to /)
        // had every thumbnail's shadow start a box-shadow transition from nothing at first paint. The fade now runs only once
        // the index has been pointed at or has held focus during the page's life (`--index-awake`). Two ways of seeing it:
        // (a) loads, each read for a `transitionrun` of box-shadow from before the page's first script to two frames after
        // its load event, the pointer never moved over the page: plain, reload, back from a project page, a filter in the
        // address, at 1366 × 710 and 390 × 844 (LOAD_ROUNDS each, 32 loads, about 15s); on 1b24fd9 the fault came in about 1 load in 25 (10 of 240 loads, measured),
        // so 32 loads see it about 3 runs in 4 (the one run tried there saw it on 4 loads), and (b) makes it certain: on a loaded page, before the pointer has moved, the shadow's value is changed under the boxes and
        // back (as a style that arrives late changes it), and no box may start a transition. On 1b24fd9 every box did. Then,
        // at 1366 × 710 with the pointer, the fade still runs: in when a thumbnail is pointed at, out when the pointer leaves
        // the index altogether, in and out for keyboard focus.
        {
            const LOAD_ROUNDS = 4;
            const fades = [];
            const ctx = await browser.newContext({ deviceScaleFactor: 1 });
            const p = await ctx.newPage();
            await p.addInitScript(() => {
                window.__fades = [];
                document.addEventListener('transitionrun', e => { if (e.propertyName === 'box-shadow') window.__fades.push(e.target.closest('[data-slug]')?.dataset.slug ?? e.target.className); }, true);
            });
            const settled = () => p.evaluate(async () => {
                if (document.readyState !== 'complete') await new Promise(r => addEventListener('load', r, { once: true }));
                await customElements.whenDefined('project-index');
                await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
                return window.__fades.splice(0);
            });
            const project = `/projects/${published[1].data.slug}/`;
            let loads = 0;
            for (const [width, height] of [[1366, 710], [390, 844]]) {
                await p.setViewportSize({ width, height });
                for (let i = 0; i < LOAD_ROUNDS; i++) {
                    const flows = [
                        ['plain', () => p.goto(`${base}/`)],
                        ['reload', () => p.reload()],
                        ['back', async () => { await p.goto(base + project); await p.click('.back a'); await p.waitForURL(`${base}/`); }],
                        ['filter', () => p.goto(`${base}/?filter=${encodeURIComponent(tagA)}`)],
                    ];
                    for (const [name, go] of flows) {
                        await go();
                        const ran = await settled();
                        loads++;
                        if (ran.length) fades.push(`${width}px ${name}: ${ran.length} (${ran[0]})`);
                    }
                }
            }
            await p.setViewportSize({ width: 1366, height: 710 });
            await p.goto(`${base}/`);
            await settled();
            const model = await p.evaluate(async () => {
                const s = document.createElement('style');
                s.textContent = ':root { --frame-shadow: none }';
                document.head.append(s);
                getComputedStyle(document.querySelector('project-index .box')).boxShadow;
                s.remove();
                await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
                return window.__fades.splice(0);
            });
            if (model.length) fades.push(`the shadow changed under the boxes: ${model.length} (${model[0]})`);
            const lit = await p.evaluate(() => [...document.querySelectorAll('project-index .cell')].find(c => c.querySelector('.box') && c.getBoundingClientRect().bottom < innerHeight)?.dataset.slug);
            const live = {};
            const step = async (name, act) => {
                await act();
                await shadowsAtRest(p);
                live[name] = (await p.evaluate(() => window.__fades.splice(0))).join();
            };
            await step('in', () => p.hover(`#cell-${lit} .box`));
            await step('out', () => p.mouse.move(683, 2));
            await step('focus', () => p.focus(`#row-${lit} .title`));
            await step('blur', () => p.evaluate(() => document.activeElement.blur()));
            const fadesRun = Object.values(live).every(v => v === lit);
            await ctx.close();
            check(`6. no thumbnail's shadow starts a transition when the home page loads (${loads} loads: plain, reload, back from a project page, a filter in the address, at 1366 × 710 and 390 × 844), nor when the shadow's value changes under the boxes before the pointer has moved; the 0.2s fade still runs on that thumbnail alone when it is pointed at, when the pointer leaves the index altogether, and for keyboard focus in and out`,
                fades.length === 0 && fadesRun, `${fades.slice(0, 4).join('; ')} ${JSON.stringify({ lit, live })}`);
        }

        // A column glides to the project the pointer rests on in the other (1 Dec 2026, the owner: "if you hover a project row
        // and the thumbnail is off-screen, it should scroll to the thumbnail ... debounced so it's not janky", and on the other
        // way round: "thumbnail scrolls list: sure"). From 720px, when the pointer (or keyboard focus) has stayed on one row or
        // thumbnail for INDEX_REST ms (site.config.js, printed on <project-index> as `rest`) and the other column does not show
        // that project wholly, that column glides until it does: to the nearer edge, the first row of the grid or of the list
        // to the very top, the last to the very end. Only a real movement of the pointer or keyboard focus starts it: a column
        // moving under a still pointer (the wheel, Page Down, the glide itself) never drags the other along, and while a glide
        // made by the script passes under a still pointer the highlight stays where it was. Nothing moves below 720px, nor from
        // a finger on a screen that cannot hover. "Nothing happened" is read after QUIET ms (twice the rest and the time a glide
        // takes to start), counting every scroll event of the two columns and of the window.
        {
            const REST = siteConfig.INDEX_REST;
            const QUIET = 2 * REST + 300;
            const errors = [];
            const ctx = await browser.newContext({ deviceScaleFactor: 1 });
            const p = await ctx.newPage();
            p.on('pageerror', e => errors.push(e.message));
            await p.addInitScript(() => {
                window.__scrolls = [];
                addEventListener('scroll', (e) => {
                    const t = e.target === document ? 'window' : e.target.classList?.contains('scroll') ? 'grid' : e.target.classList?.contains('rows') ? 'list' : '';
                    if (t) window.__scrolls.push([t, t === 'window' ? scrollY : e.target.scrollTop, performance.now()]);
                }, true);
                window.__ons = [];
                document.addEventListener('DOMContentLoaded', () => new MutationObserver(() => {
                    const now = [...document.querySelectorAll('project-index .row.on')].map(e => e.dataset.slug).join();
                    if (window.__ons.at(-1) !== now) window.__ons.push(now);
                }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] }));
            });
            const open = async (width, height, reduced = 'no-preference') => {
                await p.emulateMedia({ reducedMotion: reduced });
                await p.setViewportSize({ width, height });
                await p.mouse.move(1, 1);
                await p.goto(`${base}/`);
                await p.waitForFunction(() => document.querySelector('project-index')?.rendered);
                await p.evaluate(() => document.fonts.ready.then(() => true));
            };
            const cols = () => p.evaluate(() => {
                const g = document.querySelector('project-index .scroll');
                const l = document.querySelector('project-index .rows');
                return { grid: g.scrollTop, list: l.scrollTop, gridMax: g.scrollHeight - g.clientHeight, listMax: l.scrollHeight - l.clientHeight, y: scrollY };
            });
            const set = (grid, list) => p.evaluate(([g, l]) => {
                document.querySelector('project-index .scroll').scrollTop = g;
                document.querySelector('project-index .rows').scrollTop = l;
            }, [grid, list]).then(() => p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => { window.__scrolls.length = 0; r(); })))));
            // Whether a project's thumbnail ('cell') or row is wholly in its column's view, and where its row or thumbnail is.
            const where = (slug, which) => p.evaluate(([s, w]) => {
                const sc = document.querySelector(w === 'cell' ? 'project-index .scroll' : 'project-index .rows');
                const v = sc.getBoundingClientRect();
                const el = document.querySelector(`#${w}-${CSS.escape(s)}${w === 'cell' ? ' .box' : ''}`)?.getBoundingClientRect();
                return { seen: Boolean(el) && el.top >= v.top - 0.5 && el.bottom <= v.top + sc.clientHeight + 0.5 };
            }, [slug, which]);
            // The spot to point at: a row's date cell (the row's left padding), or the middle of a thumbnail.
            const spot = (slug, which) => p.evaluate(([s, w]) => {
                const el = document.querySelector(w === 'cell' ? `#cell-${CSS.escape(s)} .box` : `#row-${CSS.escape(s)}`).getBoundingClientRect();
                return w === 'cell' ? { x: (el.left + el.right) / 2, y: (el.top + el.bottom) / 2 } : { x: el.left + 4, y: el.top + el.height / 2 };
            }, [slug, which]);
            const restOn = async (slug, which) => {
                const at = await spot(slug, which);
                await p.mouse.move(at.x, at.y, { steps: 2 });
            };
            const scrolled = () => p.evaluate(() => window.__scrolls.splice(0));
            const settle = (which) => p.waitForFunction((w) => {
                const s = window.__scrolls.filter(x => x[0] === w);
                return s.length > 0 && performance.now() - s.at(-1)[2] > 150;
            }, which, { timeout: 5000 }).catch(() => {});
            const quiet = () => p.waitForTimeout(QUIET);
            // After a column the visitor moved (`moving`): wait until neither column has moved for QUIET ms, then hold that the
            // other did not move before the moving one had been still for INDEX_REST ms (less a tenth for the timer's own
            // slack), that it then moved one way only, and that the project under the pointer at (x, y) is marked and shown
            // wholly in the other column.
            const follows = async (moving, x, y, label) => {
                await p.waitForFunction((m) => window.__scrolls.some(e => e[0] === m), moving, { timeout: 3000 }).catch(() => {});
                await p.waitForFunction((q) => performance.now() - (window.__scrolls.at(-1)?.[2] ?? 0) > q, QUIET, { timeout: 10000 }).catch(() => {});
                const ev = await scrolled();
                const own = ev.filter(e => e[0] === moving);
                const other = ev.filter(e => e[0] !== moving && e[0] !== 'window');
                const lastOwn = own.at(-1)?.[2] ?? 0;
                const early = other.filter(e => e[2] < lastOwn + REST * 0.9);
                const way = Math.sign((other.at(-1)?.[1] ?? 0) - (other[0]?.[1] ?? 0));
                const oneWay = other.every((e, i) => i === 0 || Math.sign(e[1] - other[i - 1][1]) === way || e[1] === other[i - 1][1]);
                const slug = await p.evaluate(([px, py]) => document.elementFromPoint(px, py)?.closest('[data-slug]')?.dataset.slug ?? '', [x, y]);
                const seen = slug ? (await where(slug, moving === 'grid' ? 'row' : 'cell')).seen : false;
                const on = await p.evaluate(() => [...document.querySelectorAll('project-index .on')].map(e => e.id).sort().join());
                if (!own.length || early.length || !oneWay || !seen || on !== [`cell-${slug}`, `row-${slug}`].join()) none.push(`${label}: the ${moving} moved ${own.length} times, the other ${other.length} (${early.length} before it had been still ${REST}ms${oneWay ? '' : ', both ways'}); under the pointer ${slug || 'nothing'}, shown in the other: ${seen}, marked: ${on || 'nothing'}`);
                return { own: own.length, other: other.length };
            };
            const order = listed;
            const glide = [];
            const none = [];
            for (const [width, height] of [[1366, 710], [800, 600]]) {
                const at = `${width} × ${height}`;
                await open(width, height);
                // A row in view whose thumbnail is below the grid's view: the grid glides, the thumbnail ends wholly in view
                // at the grid's lower edge (the nearer one), in more than one step.
                const far = await p.evaluate(() => {
                    const sc = document.querySelector('project-index .scroll').getBoundingClientRect();
                    const list = document.querySelector('project-index .rows').getBoundingClientRect();
                    return [...document.querySelectorAll('project-index .row')].find(r => {
                        const b = r.getBoundingClientRect();
                        const box = document.querySelector(`#cell-${CSS.escape(r.dataset.slug)} .box`)?.getBoundingClientRect();
                        return b.top > list.top && b.bottom < list.bottom && box && box.top > sc.bottom && r.nextElementSibling;
                    })?.dataset.slug;
                });
                await scrolled();
                await restOn(far, 'row');
                await p.waitForFunction((s) => { const sc = document.querySelector('project-index .scroll'); const b = document.querySelector(`#cell-${CSS.escape(s)} .box`).getBoundingClientRect(); const v = sc.getBoundingClientRect(); return b.bottom <= v.top + sc.clientHeight + 0.5 && b.top >= v.top - 0.5; }, far, { timeout: 5000 }).catch(() => {});
                await settle('grid');
                const steps = (await scrolled()).filter(s => s[0] === 'grid');
                const edge = await p.evaluate((s) => { const sc = document.querySelector('project-index .scroll'); return sc.getBoundingClientRect().top + sc.clientHeight - document.querySelector(`#cell-${CSS.escape(s)}`).getBoundingClientRect().bottom; }, far);
                if (!far || !(await where(far, 'cell')).seen || steps.length < 2 || Math.abs(edge) > 1) glide.push(`${at}: resting on ${far}'s row: in view ${(await where(far, 'cell')).seen}, ${steps.length} scroll steps, its cell ${edge.toFixed(1)}px from the lower edge`);
                // A second rest on the same row (the pointer out of the index and back), and a rest on a row whose thumbnail is
                // in view: nothing scrolls.
                await p.mouse.move(1, 1);
                await scrolled();
                await restOn(far, 'row');
                await quiet();
                const again = await scrolled();
                if (again.length) none.push(`${at}: a second rest on ${far}'s row scrolled ${again.length} times`);
                await p.mouse.move(1, 1);
                await set(0, 0);
                const shown = order[0];
                await restOn(shown, 'row');
                await quiet();
                const still = await scrolled();
                if (still.length) none.push(`${at}: a rest on ${shown}'s row, its thumbnail in view, scrolled ${still.length} times`);
                // The first and the last project: the grid at its very top and its very end.
                await p.mouse.move(1, 1);
                const ends = await cols();
                await set(ends.gridMax, 0);
                await restOn(order[0], 'row');
                await p.waitForFunction(() => document.querySelector('project-index .scroll').scrollTop === 0, null, { timeout: 5000 }).catch(() => {});
                const top = (await cols()).grid;
                await p.mouse.move(1, 1);
                await set(0, ends.listMax);
                await restOn(order.at(-1), 'row');
                await p.waitForFunction((m) => Math.abs(document.querySelector('project-index .scroll').scrollTop - m) < 1, ends.gridMax, { timeout: 5000 }).catch(() => {});
                const end = (await cols()).grid;
                if (top !== 0 || Math.abs(end - ends.gridMax) >= 1) glide.push(`${at}: the first project's rest left the grid at ${top}, the last's at ${end} of ${ends.gridMax}`);
                // A sweep down twelve rows, each pointed at for less than a third of the rest, ending outside the index: nothing.
                await p.mouse.move(1, 1);
                await set(ends.gridMax, 0);
                const swept = await p.evaluate(() => [...document.querySelectorAll('project-index .row')].slice(0, 12).map((r) => { const b = r.getBoundingClientRect(); return [b.left + 4, b.top + b.height / 2]; }));
                const t0 = Date.now();
                for (const [x, y] of swept) { await p.mouse.move(x, y); await p.waitForTimeout(REST / 4); }
                const sweptIn = Date.now() - t0;
                await p.mouse.move(1, 1);
                await quiet();
                const sweep = await scrolled();
                if (sweep.length || sweptIn > swept.length * REST * 0.9) none.push(`${at}: a sweep over ${swept.length} rows in ${sweptIn}ms scrolled ${sweep.length} times`);
                // The other way: a thumbnail whose row is out of the list's view brings the row in (the list scrolls only where it
                // is taller than its column; at 1920 × 1080 it fits).
                const listMax = (await cols()).listMax;
                if (listMax > 0) {
                    await set(ends.gridMax, 0);
                    const last = await p.evaluate(() => [...document.querySelectorAll('project-index .cell')].filter(c => c.querySelector('.box')).at(-1).dataset.slug);
                    const hidden = !(await where(last, 'row')).seen;
                    await restOn(last, 'cell');
                    await p.waitForFunction((m) => Math.abs(document.querySelector('project-index .rows').scrollTop - m) < 1, listMax, { timeout: 5000 }).catch(() => {});
                    const reached = await where(last, 'row');
                    if (!hidden || !reached.seen || Math.abs((await cols()).list - listMax) >= 1) glide.push(`${at}: resting on the last thumbnail (${last}, its row hidden: ${hidden}) left the list at ${(await cols()).list} of ${listMax}`);
                } else glide.push(`${at}: the list does not scroll, so the other way could not be tried`);
                // Keyboard focus: a title whose thumbnail is out of view, then a thumbnail whose row is out of view.
                await p.mouse.move(1, 1);
                await set(ends.gridMax, listMax);
                await p.evaluate((s) => document.querySelector(`#row-${CSS.escape(s)} .title`).focus({ focusVisible: true }), order[0]);
                await p.waitForFunction(() => document.querySelector('project-index .scroll').scrollTop === 0, null, { timeout: 5000 }).catch(() => {});
                const byTitle = (await cols()).grid;
                await p.evaluate(() => document.activeElement.blur());
                let byCell = 'not tried';
                if (listMax > 0) {
                    await set(ends.gridMax, 0);
                    const last = await p.evaluate(() => [...document.querySelectorAll('project-index .cell')].at(-1).dataset.slug);
                    await p.evaluate((s) => document.getElementById(`cell-${s}`).focus({ focusVisible: true }), last);
                    await p.waitForFunction((s) => { const sc = document.querySelector('project-index .rows'); const b = document.getElementById(`row-${s}`).getBoundingClientRect(); const v = sc.getBoundingClientRect(); return b.top >= v.top - 0.5 && b.bottom <= v.top + sc.clientHeight + 0.5; }, last, { timeout: 5000 }).catch(() => {});
                    byCell = (await where(last, 'row')).seen;
                    await p.evaluate(() => document.activeElement.blur());
                }
                if (byTitle !== 0 || byCell === false) glide.push(`${at}: keyboard focus on the first title left the grid at ${byTitle}; on the last thumbnail, its row in view: ${byCell}`);
                // A column the visitor scrolls, with the pointer resting on it, never moves the other while it moves; once it has
                // come to rest (no scroll event for INDEX_REST ms) the project then under the pointer is a rest like any other:
                // its row and thumbnail are marked and the other column glides once (one way, no turning back) until it shows that
                // project wholly (the owner, 2 Dec 2026: "if i scroll say using 2 fingers, even though the cursor is now over an
                // image, it doesn't do the sympathetic scroll unless i then move the mouse a bit"; until then the wheel or Page
                // Down in one column never moved the other at all). The wheel and Page Down in the list, the wheel in the grid.
                if (listMax > 0) {
                    await set(0, 0);
                    const rowAt = await spot(order[0], 'row');
                    await p.mouse.move(rowAt.x, rowAt.y, { steps: 2 });
                    await quiet();
                    await scrolled();
                    await p.mouse.wheel(0, 120);
                    await follows('list', rowAt.x, rowAt.y, `${at}: the wheel in the list`);
                    await set((await cols()).grid, 0);
                    await p.keyboard.press('PageDown');
                    await follows('list', rowAt.x, rowAt.y, `${at}: Page Down in the list`);
                    await p.mouse.move(1, 1);
                    await p.evaluate(() => document.activeElement?.blur());
                    await set(0, 0);
                    const cell = await spot(order[0], 'cell');
                    await p.mouse.move(cell.x, cell.y, { steps: 2 });
                    await quiet();
                    await scrolled();
                    await p.mouse.wheel(0, 400);
                    await follows('grid', cell.x, cell.y, `${at}: the wheel in the grid`);
                    await p.mouse.wheel(0, 400);
                    await follows('grid', cell.x, cell.y, `${at}: the wheel in the grid, again`);
                }
            }
            // The glide made by keyboard focus passes under a pointer standing still on the grid: the highlight stays on the
            // project focus put it on, with at most that one change; the next real movement puts it where the pointer is.
            await open(1366, 710);
            const parkedOn = await p.evaluate(() => { const b = document.querySelector('project-index .cell .box').getBoundingClientRect(); return { x: b.left + 30, y: b.top + 30 }; });
            await p.mouse.move(parkedOn.x, parkedOn.y, { steps: 2 });
            await p.waitForFunction((s) => document.getElementById(`row-${s}`)?.classList.contains('on'), order[0], { timeout: 5000 }).catch(() => {});
            await p.evaluate(() => { window.__ons.length = 0; });
            await scrolled();
            await p.evaluate((s) => document.querySelector(`#row-${CSS.escape(s)} .title`).focus({ focusVisible: true }), order.at(-1));
            await settle('grid');
            await p.waitForTimeout(QUIET);
            const parked = await p.evaluate(() => ({ ons: [...window.__ons], grid: document.querySelector('project-index .scroll').scrollTop }));
            await p.mouse.move(parkedOn.x + 3, parkedOn.y + 3, { steps: 2 });
            await p.waitForFunction((s) => !document.getElementById(`row-${s}`)?.classList.contains('on'), order.at(-1), { timeout: 2000 }).catch(() => {});
            const moved = await p.evaluate(() => [...document.querySelectorAll('project-index .row.on')].map(e => e.dataset.slug).join());
            await p.evaluate(() => document.activeElement.blur());
            const under = await p.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest('[data-slug]')?.dataset.slug, [parkedOn.x + 3, parkedOn.y + 3]);
            const parkedOk = parked.grid > 0 && parked.ons.length <= 1 && parked.ons.every(s => s === order.at(-1)) && moved === under && under !== order.at(-1);
            // Tab through every thumbnail with the pointer parked over the grid, and through every title with it parked over the
            // list (800 × 600): the browser scrolls the column to the focused element under the still pointer, and that must
            // neither take the highlight from the focused project nor end its rest: each time the highlight is on the focused
            // project alone and its row (or thumbnail) comes wholly into view in the other column.
            const tabbed = [];
            for (const [which, other] of [['cell', 'row'], ['row', 'cell']]) {
                await open(800, 600);
                const park = await p.evaluate((w) => { const r = document.querySelector(w === 'cell' ? 'project-index .scroll' : 'project-index .rows').getBoundingClientRect(); return { x: r.left + r.width / 3, y: r.top + r.height / 2 }; }, which);
                await p.mouse.move(park.x, park.y, { steps: 2 });
                await p.evaluate((w) => {
                    const start = w === 'cell' ? [...document.querySelectorAll('a[href], button')].filter(el => !el.closest('project-index')).at(-1) : [...document.querySelectorAll('project-index .cell')].at(-1);
                    start.focus({ focusVisible: true });
                }, which);
                let seen = 0;
                for (let i = 0; i < 200 && seen < listed.length; i++) {
                    await p.keyboard.press('Tab');
                    const at = await p.evaluate((w) => { const a = document.activeElement; const r = a.closest('[data-slug]'); return r && r.classList.contains(w) && (w === 'cell' || a.classList.contains('title')) ? r.dataset.slug : (r ? '' : null); }, which === 'cell' ? 'cell' : 'row');
                    if (at === null) break;
                    if (!at) continue;
                    seen++;
                    // Once the browser's scroll to the focused element is over (no scroll event for 60ms) and two frames have
                    // passed, the highlight is the focused project's (Chromium's mouseover for what came under the pointer has
                    // come by then: without the hold it took the highlight on 9 of the 29 thumbnails).
                    await p.waitForFunction(() => performance.now() - (window.__scrolls.at(-1)?.[2] ?? 0) > 60, null, { timeout: 3000 }).catch(() => {});
                    await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
                    const lit = await p.evaluate(() => document.querySelector('project-index .row.on')?.dataset.slug ?? '');
                    if (lit !== at) tabbed.push(`${which === 'cell' ? 'thumbnail' : 'title'} ${at}: the highlight on ${lit || 'nothing'} after the browser's scroll`);
                    const ok = await p.waitForFunction(([s, o]) => {
                        const sc = document.querySelector(o === 'cell' ? 'project-index .scroll' : 'project-index .rows');
                        const el = o === 'cell' ? document.querySelector(`#cell-${CSS.escape(s)} .box`) : document.getElementById(`row-${s}`);
                        const on = [...document.querySelectorAll('project-index .on')].map(e => e.id).sort().join();
                        if (on !== [`cell-${s}`, `row-${s}`].join()) return false;
                        if (!el) return true;
                        const v = sc.getBoundingClientRect();
                        const b = el.getBoundingClientRect();
                        return b.top >= v.top - 0.5 && b.bottom <= v.top + sc.clientHeight + 0.5;
                    }, [at, other], { timeout: 3000 }).then(() => true).catch(() => false);
                    if (!ok) tabbed.push(`${which === 'cell' ? 'thumbnail' : 'title'} ${at}: ${await p.evaluate(() => [...document.querySelectorAll('project-index .on')].map(e => e.id).join() || 'none')} on`);
                }
                if (seen !== listed.length) tabbed.push(`${which}: ${seen} of ${listed.length} reached by Tab`);
            }
            // A pointermove that is no movement (at the position of the last one) starts no glide: a guard for an engine that sends
            // moves of its own after a scroll (WebKit is said to; not seen). At 800 × 600 the pointer rests on the list's second
            // row, the list is then moved under it (another row comes under the pointer, its thumbnail out of view), and the
            // browser is sent a trusted move to the very same position (through the DevTools protocol), then one 1px away: the
            // first glides nothing, the second glides the grid to the new row's thumbnail.
            await open(800, 600);
            const cdp = await ctx.newCDPSession(p);
            await set((await cols()).gridMax, 0);
            const firstRow = await p.evaluate(() => { const r = document.querySelectorAll('project-index .row')[1].getBoundingClientRect(); return { x: Math.round(r.left + 4), y: Math.round(r.top + r.height / 2) }; });
            await p.mouse.move(firstRow.x, firstRow.y, { steps: 2 });
            await p.waitForFunction(() => document.querySelector('project-index .scroll').scrollTop === 0, null, { timeout: 5000 }).catch(() => {});
            await quiet();
            await set((await cols()).gridMax, 46);
            const movedUnder = await p.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest('[data-slug]')?.dataset.slug, [firstRow.x, firstRow.y]);
            const hiddenUnder = !(await where(movedUnder, 'cell')).seen;
            await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: firstRow.x, y: firstRow.y });
            await quiet();
            const sameSpot = await scrolled();
            await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: firstRow.x + 1, y: firstRow.y });
            await p.waitForFunction((s) => { const sc = document.querySelector('project-index .scroll'); const b = document.querySelector(`#cell-${CSS.escape(s)} .box`).getBoundingClientRect(); const v = sc.getBoundingClientRect(); return b.top >= v.top - 0.5 && b.bottom <= v.top + sc.clientHeight + 0.5; }, movedUnder, { timeout: 5000 }).catch(() => {});
            const movedOn = (await where(movedUnder, 'cell')).seen;
            await cdp.detach();
            const sameOk = hiddenUnder && sameSpot.length === 0 && movedOn;
            // A rest the pointer began comes to nothing when the content carries its project away from under the still pointer
            // before the rest is over (its `still()`): at 800 × 600, the pointer comes to the list's second row (its thumbnail out
            // of view) and, in the same task, the list moves under it by two rows, with the mouseover the browser sends for the
            // row that comes under it. All three are dispatched in the page, so that the order does not depend on the machine.
            await open(800, 600);
            await set((await cols()).gridMax, 0);
            const carried = await p.evaluate(() => {
                const rows = document.querySelectorAll('project-index .row');
                const b = rows[1].querySelector('.years').getBoundingClientRect();
                const at = { clientX: b.left + 2, clientY: b.top + b.height / 2, bubbles: true };
                rows[1].querySelector('.years').dispatchEvent(new MouseEvent('mouseover', at));
                rows[1].querySelector('.years').dispatchEvent(new PointerEvent('pointermove', { ...at, pointerType: 'mouse' }));
                document.querySelector('project-index .rows').scrollTop = 46;
                const now = document.elementFromPoint(at.clientX, at.clientY);
                now.dispatchEvent(new MouseEvent('mouseover', at));
                return { rested: rows[1].dataset.slug, now: now.closest('[data-slug]')?.dataset.slug };
            });
            await quiet();
            const carriedAway = (await scrolled()).filter(x => x[0] === 'grid');
            const carriedOk = carried.now && carried.now !== carried.rested && carriedAway.length === 0;
            // Streams of wheel events, as two fingers on a trackpad or a wheel send them (each event moves the column at once in
            // this Chromium; measured, 2 Dec 2026). Over the grid at 1366 × 710, ending with the pointer on a thumbnail whose row
            // is out of the list's view; over the list at 800 × 600 for the grid; a slow stream (a few px every 2/3 of the rest, so
            // a thumbnail stays under the pointer for well over INDEX_REST ms while the column still creeps); one that slows down
            // to a pixel an event. Each: the other column does not move while the stream lasts, and glides once after it.
            const streamed = [];
            const stream = async (n, dy, gap) => { for (let i = 0; i < n; i++) { await p.mouse.wheel(0, typeof dy === 'function' ? dy(i) : dy); await p.waitForTimeout(gap); } };
            const gridEnd = async () => {
                await open(1366, 710);
                const target = await p.evaluate(() => {
                    const g = document.querySelector('project-index .scroll');
                    g.scrollTop = g.scrollHeight;
                    const c = [...document.querySelectorAll('project-index .cell')].filter(x => x.querySelector('.box')).at(-1);
                    const b = c.querySelector('.box').getBoundingClientRect();
                    return { slug: c.dataset.slug, x: Math.round(b.left + b.width / 2), y: Math.round(b.top + b.height / 2) };
                });
                await set(1200, 0);
                await p.mouse.move(target.x, target.y, { steps: 2 });
                await quiet();
                await set(1200, 0);
                return { ...target, hidden: !(await where(target.slug, 'row')).seen };
            };
            for (const [name, n, dy, gap] of [['a stream over the grid', 30, 60, 16], ['a slow stream over the grid', 20, 4, Math.round(REST * 2 / 3)], ['a slowing stream over the grid', 14, i => Math.max(1, Math.round(240 / (i + 1))), 40]]) {
                const t = await gridEnd();
                await stream(n, dy, gap);
                const before = none.length;
                const got = await follows('grid', t.x, t.y, name);
                const under = await p.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest('[data-slug]')?.dataset.slug, [t.x, t.y]);
                if (name === 'a stream over the grid' && (!t.hidden || under !== t.slug || got.other === 0)) streamed.push(`${name}: the row was out of view ${t.hidden}, under the pointer ${under} for ${t.slug}, the list moved ${got.other} times`);
                if (none.length > before) streamed.push(...none.splice(before));
            }
            {
                await open(800, 600);
                await set(0, 0);
                const r = await p.evaluate(() => { const l = document.querySelector('project-index .rows').getBoundingClientRect(); return { x: Math.round(l.left + 6), y: Math.round(l.bottom - 40) }; });
                await p.mouse.move(r.x, r.y, { steps: 2 });
                await quiet();
                await set(0, 0);
                await stream(10, 40, 16);
                const before = none.length;
                const got = await follows('list', r.x, r.y, 'a stream over the list (800 × 600)');
                if (got.other === 0) streamed.push('a stream over the list (800 × 600): the grid did not follow');
                if (none.length > before) streamed.push(...none.splice(before));
            }
            // Nothing when the pointer, once the column has stopped, is outside the index, on the strip over the list, or on the
            // grid's own box beside its cells (where its bar is): the wheel's mark, the pointer's last move and the scroll are
            // dispatched in the page, one task each case, so the order does not hang on the machine.
            const elsewhere = [];
            for (const [name, how] of [['outside the index', 'leave'], ['on the strip over the list', 'head'], ['on the grid beside its cells', 'bar']]) {
                await open(1366, 710);
                await set(0, 0);
                await p.evaluate((h) => {
                    const ix = document.querySelector('project-index');
                    const g = document.querySelector('project-index .scroll');
                    g.querySelector('.cell').dispatchEvent(new WheelEvent('wheel', { bubbles: true, deltaY: 300 }));
                    if (h === 'leave') ix.dispatchEvent(new MouseEvent('mouseleave'));
                    else {
                        const el = h === 'head' ? document.querySelector('project-index .head') : g;
                        const b = el.getBoundingClientRect();
                        const at = { clientX: h === 'head' ? b.left + 30 : b.right - 3, clientY: b.top + (h === 'head' ? 10 : b.height - 30), bubbles: true };
                        el.dispatchEvent(new PointerEvent('pointermove', { ...at, pointerType: 'mouse' }));
                    }
                    g.scrollTop = 1400;
                }, how);
                await quiet();
                const ev = await scrolled();
                if (ev.some(e => e[0] === 'list')) elsewhere.push(`${name}: the list moved`);
            }
            // A glide starts none: a rest on a row whose thumbnail is out of view glides the grid (no column the visitor set
            // moving), and the list, under the still pointer, does not move after it.
            await open(1366, 710);
            await set(1400, 0);
            const glided = await spot(order[0], 'row');
            await p.mouse.move(glided.x, glided.y, { steps: 2 });
            await p.waitForFunction(() => document.querySelector('project-index .scroll').scrollTop === 0, null, { timeout: 5000 }).catch(() => {});
            await quiet();
            const afterGlide = await scrolled();
            if (!afterGlide.some(e => e[0] === 'grid') || afterGlide.some(e => e[0] === 'list')) elsewhere.push(`a glide: ${afterGlide.map(e => e[0]).join(',')}`);
            // Under reduced motion a stream's follower arrives at once.
            await open(1366, 710, 'reduce');
            {
                const t = await p.evaluate(() => {
                    const g = document.querySelector('project-index .scroll');
                    g.scrollTop = g.scrollHeight;
                    const c = [...document.querySelectorAll('project-index .cell')].filter(x => x.querySelector('.box')).at(-1);
                    const b = c.querySelector('.box').getBoundingClientRect();
                    return { x: Math.round(b.left + b.width / 2), y: Math.round(b.top + b.height / 2) };
                });
                await set(1200, 0);
                await p.mouse.move(t.x, t.y, { steps: 2 });
                await quiet();
                await set(1200, 0);
                await stream(30, 60, 16);
                await p.waitForFunction((q) => performance.now() - (window.__scrolls.at(-1)?.[2] ?? 0) > q, QUIET, { timeout: 10000 }).catch(() => {});
                const ev = (await scrolled()).filter(e => e[0] === 'list');
                if (!ev.length || !ev.every(e => e[1] === ev.at(-1)[1])) elsewhere.push(`reduced motion: the list's scrolls ${ev.map(e => e[1]).join(',')}`);
            }
            await p.emulateMedia({ reducedMotion: 'no-preference' });
            // Reduced motion: the glide arrives at once (its scroll events all at the place it ends).
            await open(1366, 710, 'reduce');
            const farR = await p.evaluate(() => { const sc = document.querySelector('project-index .scroll').getBoundingClientRect(); const list = document.querySelector('project-index .rows').getBoundingClientRect(); return [...document.querySelectorAll('project-index .row')].find(r => { const b = r.getBoundingClientRect(); const box = document.querySelector(`#cell-${CSS.escape(r.dataset.slug)} .box`)?.getBoundingClientRect(); return b.bottom < list.bottom && box && box.top > sc.bottom + 300; })?.dataset.slug; });
            await scrolled();
            await restOn(farR, 'row');
            await settle('grid');
            const jumps = (await scrolled()).filter(s => s[0] === 'grid');
            const reducedOk = Boolean(farR) && jumps.length > 0 && jumps.every(s => s[1] === jumps.at(-1)[1]) && (await where(farR, 'cell')).seen;
            await p.emulateMedia({ reducedMotion: 'no-preference' });
            // A filter turned on while a rest is pending, the rested row staying under the pointer (it is the first row of the
            // tag's projects and is put at the list's top first, where the filtered list has it) and its thumbnail out of view
            // in the filtered grid: nothing scrolls after the filter's own render, nothing is thrown.
            await open(1366, 710);
            const pend = await p.evaluate((t) => {
                const rows = [...document.querySelectorAll('project-index .row')];
                const r = rows.find(x => x.querySelector(`.tag[data-tag="${CSS.escape(t)}"]`));
                const l = document.querySelector('project-index .rows');
                l.scrollTop = r.offsetTop - rows[0].offsetTop;
                const g = document.querySelector('project-index .scroll');
                g.scrollTop = g.scrollHeight;
                return r.dataset.slug;
            }, tagA);
            await set((await cols()).gridMax, (await cols()).list);
            // The pointer's coming to the row (its mouseover and pointermove) and the click on the tag are dispatched in one task,
            // so that the click comes before the rest is over whatever the machine (review of step 2, C-F3: with a real move
            // and a separate click, more than INDEX_REST ms between them let the glide happen first, and the check went to
            // its "skipped" branch, which holds only that nothing was thrown).
            await p.evaluate(([s, t]) => {
                const row = document.getElementById(`row-${s}`);
                const b = row.querySelector('.years').getBoundingClientRect();
                const at = { clientX: b.left + 2, clientY: b.top + b.height / 2, bubbles: true };
                row.querySelector('.years').dispatchEvent(new MouseEvent('mouseover', at));
                row.querySelector('.years').dispatchEvent(new PointerEvent('pointermove', { ...at, pointerType: 'mouse' }));
                row.querySelector(`.tag[data-tag="${CSS.escape(t)}"]`).click();
            }, [pend, tagA]);
            await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
            await scrolled();
            const pending = await p.evaluate(([s, x, y]) => ({ search: location.search, under: document.elementFromPoint(x, y)?.closest('[data-slug]')?.dataset.slug === s }), [pend, ...Object.values(await spot(pend, 'row'))]);
            const hiddenAfter = !(await where(pend, 'cell')).seen;
            await quiet();
            const filtered = await scrolled();
            const filterTried = pending.search !== '' && pending.under && hiddenAfter;
            const filterOk = filtered.length === 0 && (await where(pend, 'cell')).seen === false;
            // Below 720px the page scrolls and the columns do not: resting on a row or a thumbnail moves nothing.
            await open(390, 844);
            await p.evaluate(() => scrollTo({ top: document.querySelector('project-index .index').offsetTop, behavior: 'instant' }));
            await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
            await scrolled();
            const phoneRow = await p.evaluate(() => { const r = [...document.querySelectorAll('project-index .row')].find(x => x.getBoundingClientRect().top > 100); const b = r.querySelector('.years').getBoundingClientRect(); return { x: b.left + 2, y: b.top + 5 }; });
            await p.mouse.move(phoneRow.x, phoneRow.y, { steps: 2 });
            await quiet();
            const phone = await scrolled();
            // At 600px the wheel moves the page, not a column, and nothing follows it.
            await open(600, 800);
            const wideRow = await p.evaluate(() => { scrollTo({ top: document.querySelector('project-index .index').offsetTop, behavior: 'instant' }); const r = [...document.querySelectorAll('project-index .row')].find(x => x.getBoundingClientRect().top > 100).querySelector('.years').getBoundingClientRect(); return { x: r.left + 2, y: r.top + 5 }; });
            await p.mouse.move(wideRow.x, wideRow.y, { steps: 2 });
            await quiet();
            await scrolled();
            await p.mouse.wheel(0, 200);
            await quiet();
            const at600 = (await scrolled()).filter(e => e[0] !== 'window');
            phone.push(...at600);
            await ctx.close();
            // A finger at 820px on a screen that cannot hover: a tap on a row's spot that opens nothing (between its columns).
            const tctx = await browser.newContext({ viewport: { width: 820, height: 1180 }, deviceScaleFactor: 1, hasTouch: true });
            const t = await tctx.newPage();
            await t.addInitScript(() => { window.__scrolls = []; addEventListener('scroll', e => window.__scrolls.push(e.target === document ? 'window' : e.target.className), true); });
            await t.goto(`${base}/`);
            await t.waitForFunction(() => document.querySelector('project-index')?.rendered);
            await t.evaluate(() => { document.querySelector('project-index .scroll').scrollTop = 100000; return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => { window.__scrolls.length = 0; r(); }))); });
            const tap = await t.evaluate(() => { const r = document.querySelector('project-index .row:not(.child)'); const c = r.querySelector('.clip').getBoundingClientRect(); return { x: c.right + 7, y: c.top + c.height / 2 }; });
            await t.touchscreen.tap(tap.x, tap.y);
            await t.waitForTimeout(QUIET);
            // And a finger held on a row's date and moved by a few pixels (which Chromium sends to the page as pointermove with
            // pointerType touch), then lifted with the gesture cancelled: nothing glides either.
            const cdpT = await tctx.newCDPSession(t);
            const held = await t.evaluate(() => { const r = document.querySelectorAll('project-index .row')[1].querySelector('.years').getBoundingClientRect(); return { x: r.left + 3, y: r.top + r.height / 2 }; });
            await cdpT.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: held.x, y: held.y }] });
            await cdpT.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: held.x + 2, y: held.y + 1 }] });
            await cdpT.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: held.x + 4, y: held.y + 1 }] });
            await t.waitForTimeout(QUIET);
            await cdpT.send('Input.dispatchTouchEvent', { type: 'touchCancel', touchPoints: [] });
            await t.waitForTimeout(QUIET);
            const touched = await t.evaluate(() => ({ s: window.__scrolls, url: location.pathname, hover: matchMedia('(hover: none)').matches }));
            // And a finger that drags the grid (it scrolls under the finger): the list does not follow when it stops.
            await t.evaluate(() => { document.querySelector('project-index .scroll').scrollTop = 0; document.querySelector('project-index .rows').scrollTop = 0; return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => { window.__scrolls.length = 0; r(); }))); });
            const drag = await t.evaluate(() => { const b = document.querySelector('project-index .scroll').getBoundingClientRect(); return { x: b.left + 100, y: b.top + 400 }; });
            await cdpT.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: drag.x, y: drag.y }] });
            for (let k = 1; k <= 10; k++) await cdpT.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: drag.x, y: drag.y - 30 * k }] });
            await cdpT.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
            await t.waitForTimeout(QUIET * 2);
            const draggedEv = await t.evaluate(() => window.__scrolls.splice(0));
            const dragged = [];
            if (!draggedEv.includes('scroll')) dragged.push('the grid did not move under the finger');
            if (draggedEv.includes('rows')) dragged.push('the list moved');
            await tctx.close();
            check(`6. from 720px a rest of ${REST}ms on a row whose thumbnail is out of view glides the grid until the thumbnail is wholly in view, at the nearer edge; the first project to the grid's very top and the last to its very end; a rest on a thumbnail brings its row into view in the list; keyboard focus on a title and on a thumbnail does the same (1366 × 710 and 800 × 600)`,
                glide.length === 0, glide.slice(0, 4).join(' | '));
            check(`6. a second rest on the same row, a rest on a row whose thumbnail is in view, and a sweep over 12 rows faster than the rest scroll nothing; while the wheel or Page Down moves the list, or the wheel the grid, the other column does not move, and ${REST}ms after the column has come to rest under the pointer the other glides once to show the project the pointer is on, marked (1366 × 710 and 800 × 600; "nothing" read after ${QUIET}ms)`,
                none.length === 0, none.slice(0, 4).join(' | '));
            check('6. while a glide started by keyboard focus passes under a pointer standing still on the grid, the highlight stays on the focused project (at most that one change), and the next movement of the pointer puts it on the thumbnail under it (1366 × 710)',
                parkedOk, JSON.stringify({ parked, moved, under, want: order.at(-1) }));
            check(`6. Tab through every thumbnail with the pointer parked over the grid, and through every title with it parked over the list: each time the highlight is on the focused project alone and its row (or thumbnail) comes wholly into view, though the browser's own scroll to the focused element moves content under the still pointer (800 × 600)`,
                tabbed.length === 0, tabbed.slice(0, 4).join(' | '));
            check('6. a pointermove at the position of the last one starts no glide, one 1px away does (after the list moved under the still pointer; trusted moves sent through the DevTools protocol; 800 × 600)',
                sameOk, JSON.stringify({ movedUnder, hiddenUnder, sameSpot, movedOn }));
            check('6. a rest the pointer began glides nothing when the column moved its project away from under the still pointer before the rest was over (the move, the scroll and the browser\'s mouseover dispatched in the page; 800 × 600)',
                carriedOk, JSON.stringify({ carried, carriedAway }));
            check(`6. a stream of wheel events over the grid that ends with the pointer on a thumbnail whose row is out of view moves the list not at all while it lasts, and ${REST}ms after the grid has stopped the list glides once until that row is wholly in view, row and thumbnail marked; the same over the list for the grid (800 × 600), and for a slow stream and one that slows to a pixel an event (nothing until the column stops)`,
                streamed.length === 0, streamed.slice(0, 4).join(' | '));
            check('6. a column that comes to rest with the pointer outside the index, on the strip over the list or on the grid beside its cells moves nothing; a glide starts none; under reduced motion the column that follows a stream arrives at once (1366 × 710)',
                elsewhere.length === 0, elsewhere.slice(0, 4).join(' | '));
            check('6. under prefers-reduced-motion: reduce the column arrives at once, without a glide', reducedOk, JSON.stringify({ farR, jumps: jumps.map(s => s[1]) }));
            if (!filterTried) check(`6. a filter while a rest is pending: ok (with "${tagA}" the rested row did not stay under the pointer with its thumbnail out of view; the check was skipped)`, errors.length === 0, JSON.stringify({ pending, hiddenAfter, errors }));
            else check('6. a filter turned on while a rest is pending (its row still under the pointer, its thumbnail out of view) scrolls nothing and throws nothing', filterOk && errors.length === 0, JSON.stringify({ filtered, errors }));
            check(`6. below 720px a rest on a row moves neither the window nor a column (390 × 844); at 820px on a screen that cannot hover a tap in a row, and a finger held on a row and moved, move nothing either; at 600px the wheel moves the page and no column, and at 820px a finger that drags the grid leaves the list where it is`,
                phone.length === 0 && touched.s.length === 0 && touched.url === '/' && touched.hover && dragged.length === 0, JSON.stringify({ phone, touched, dragged }));
        }

        // the project page's Back link brings the filter back. The filter is the script's to apply, on the way out (it is
        // remembered when a project is opened, so it must be on by then) and on the way back: both are waited for, where a
        // fixed 100ms each had run out before a script 300ms late.
        await page.goto(`${base}/?filter=${encodeURIComponent(tagA)}`);
        await page.waitForFunction(() => document.querySelector('project-index .tag.on') !== null, null, { timeout: 10000 }).catch(() => {});
        const leaving = await page.evaluate(() => document.querySelectorAll('project-index .row').length);
        await page.click('project-index .row .title');
        await page.waitForURL(/\/projects\/.+\//);
        await page.click('.back a');
        await page.waitForFunction(() => document.querySelector('project-index')?.rendered);
        await page.waitForFunction(q => location.search === q && document.querySelector('project-index .tag.on') !== null, `?filter=${encodeURIComponent(tagA)}`, { timeout: 10000 }).catch(() => {});
        const returned = await page.evaluate(() => ({ url: location.search, rows: document.querySelectorAll('project-index .row').length }));
        check('2. the project page\'s Back link keeps the filter', leaving === tagged(tagA).length && returned.url === `?filter=${encodeURIComponent(tagA)}` && returned.rows === tagged(tagA).length, `${leaving} rows when the project was opened; back on the home page: ${JSON.stringify(returned)}; wanted ${tagged(tagA).length} rows`);

        // The list comes back to its place after `back` (1 Dec 2026, the owner: "it just feels right now like going from project
        // list to project detail takes awhile / is a lot of hunt-and-peck work", and on the plan: the list restored where it was
        // left). When a project is opened from the home page, the two columns' places (below 720px the window's) are kept for
        // the tab; reached again by a project page's link (`back`), the page has its filter and its places back, at once, and the
        // project the visitor came back from (the referrer: after `next` the project last seen) in view in both columns and
        // highlighted until the pointer moves. A reload, a page reached from elsewhere and a later plain visit start at the top.
        // The browser's Back that loads the page again (not from its cache) brings back the two columns.
        {
            const errors = [];
            const ctx = await browser.newContext({ deviceScaleFactor: 1, viewport: { width: 1366, height: 710 } });
            const p = await ctx.newPage();
            p.on('pageerror', e => errors.push(e.message));
            await p.addInitScript(() => {
                window.__scrolls = [];
                addEventListener('scroll', (e) => {
                    const t = e.target === document ? 'window' : e.target.classList?.contains('scroll') ? 'grid' : e.target.classList?.contains('rows') ? 'list' : '';
                    if (t) window.__scrolls.push([t, t === 'window' ? scrollY : e.target.scrollTop]);
                }, true);
                // What the returning load changes in the index, from its first class definition (as the zero-mutation check).
                const records = [];
                const watch = new MutationObserver(r => records.push(...r));
                const define = customElements.define.bind(customElements);
                customElements.define = (...args) => { watch.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true }); return define(...args); };
                window.__muts = () => { records.push(...watch.takeRecords()); return records.splice(0).filter(m => (m.target.nodeType === 1 ? m.target : m.target.parentElement)?.closest('project-index')).map(m => `${m.type} ${m.target.nodeName}${m.target.id ? `#${m.target.id}` : ''}${m.attributeName ? ` [${m.attributeName}]` : ''}`); };
            });
            const ready = async (filtered = false) => {
                await p.waitForFunction(() => document.querySelector('project-index')?.rendered);
                if (filtered) await p.waitForFunction(() => document.querySelector('project-index .tag.on') !== null, null, { timeout: 10000 }).catch(() => {});
            };
            const read = () => p.evaluate(() => {
                const g = document.querySelector('project-index .scroll');
                const l = document.querySelector('project-index .rows');
                const inView = (el, sc) => { if (!el) return false; const v = sc.getBoundingClientRect(); const b = el.getBoundingClientRect(); return b.top >= v.top - 0.5 && b.bottom <= v.top + sc.clientHeight + 0.5; };
                const on = [...document.querySelectorAll('project-index .on:is(.row, .cell)')].map(e => e.id).sort().join();
                const slug = document.querySelector('project-index .row.on')?.dataset.slug;
                return {
                    search: location.search, grid: g.scrollTop, list: l.scrollTop, y: scrollY, on,
                    seen: slug ? [inView(document.querySelector(`#cell-${CSS.escape(slug)} .box`), g), inView(document.getElementById(`row-${slug}`), l)] : null,
                    scrolls: window.__scrolls.splice(0),
                };
            });
            const wrong = [];
            const want = (name, ok, got) => { if (!ok) wrong.push(`${name}: ${JSON.stringify(got)}`); };
            // From a thumbnail far down, with a filter on and both columns scrolled.
            await p.goto(`${base}/`);
            await ready();
            await p.click(`project-index .tag[data-tag="${tagA}"]`);
            await p.waitForFunction(() => location.search !== '');
            const left = await p.evaluate(() => {
                const g = document.querySelector('project-index .scroll');
                const l = document.querySelector('project-index .rows');
                g.scrollTop = g.scrollHeight;
                l.scrollTop = l.scrollHeight;
                const v = g.getBoundingClientRect();
                const c = [...document.querySelectorAll('project-index .cell')].filter(x => x.querySelector('.box')).filter(x => { const b = x.getBoundingClientRect(); return b.top >= v.top && b.bottom <= v.bottom; }).at(-1);
                return { grid: g.scrollTop, list: l.scrollTop, slug: c.dataset.slug, gridMax: g.scrollHeight - g.clientHeight };
            });
            await p.click(`#cell-${left.slug} .box`);
            await p.waitForURL(/\/projects\/.+\//);
            await p.click('.back a');
            await ready(true);
            const back = await read();
            const both = [`cell-${left.slug}`, `row-${left.slug}`].join();
            want('from a thumbnail, with a filter', back.search === `?filter=${encodeURIComponent(tagA)}` && Math.abs(back.grid - left.grid) < 1 && Math.abs(back.list - left.list) < 1 && back.on === both && back.seen?.every(Boolean) && left.grid > 0, { left, back });
            // The highlight stays while the pointer stands still, and moves to the row the pointer moves onto.
            const other = await p.evaluate((s) => { const r = [...document.querySelectorAll('project-index .row')].find(x => x.dataset.slug !== s && x.getBoundingClientRect().top > document.querySelector('project-index .rows').getBoundingClientRect().top); const b = r.getBoundingClientRect(); return { slug: r.dataset.slug, x: b.left + 4, y: b.top + b.height / 2 }; }, left.slug);
            await p.mouse.move(other.x, other.y, { steps: 3 });
            await p.waitForFunction((s) => document.getElementById(`row-${s}`)?.classList.contains('on'), other.slug, { timeout: 5000 }).catch(() => {});
            const moved = await read();
            want('a pointer movement onto another row', moved.on === [`cell-${other.slug}`, `row-${other.slug}`].join(), moved);
            await p.mouse.move(1, 1);
            // From a row's date, no filter; the returning load changes the classes of that row and that cell and nothing else.
            await p.goto(`${base}/`);
            await ready();
            const dated = await p.evaluate(() => {
                const l = document.querySelector('project-index .rows');
                l.scrollTop = Math.round((l.scrollHeight - l.clientHeight) / 2);
                const v = l.getBoundingClientRect();
                const r = [...document.querySelectorAll('project-index .row:not(.child)')].filter(x => { const b = x.getBoundingClientRect(); return b.top >= v.top && b.bottom <= v.bottom; }).at(-2);
                const d = r.querySelector('.years').getBoundingClientRect();
                return { slug: r.dataset.slug, x: d.left + 2, y: d.top + d.height / 2, list: l.scrollTop };
            });
            await p.mouse.click(dated.x, dated.y);
            await p.waitForURL(/\/projects\/.+\//);
            await p.mouse.move(1, 1);
            await p.click('.back a');
            await ready();
            await p.waitForFunction((s) => document.getElementById(`row-${s}`)?.classList.contains('on'), dated.slug, { timeout: 5000 }).catch(() => {});
            const fromDate = await read();
            const muts = await p.evaluate(() => window.__muts());
            want('from a row\'s date', fromDate.search === '' && Math.abs(fromDate.list - dated.list) < 1 && fromDate.on === [`cell-${dated.slug}`, `row-${dated.slug}`].join() && fromDate.seen?.every(Boolean), { dated, fromDate });
            want('the returning load changes only the classes of that row and that cell', muts.length === 2 && muts.includes(`attributes LI#row-${dated.slug} [class]`) && muts.includes(`attributes A#cell-${dated.slug} [class]`), muts);
            // After `next` on the project page, `back` brings the project last seen into view, highlighted.
            await p.goto(`${base}/`);
            await ready();
            const first = await p.evaluate(() => { const g = document.querySelector('project-index .scroll'); g.scrollTop = 0; return document.querySelector('project-index .cell').dataset.slug; });
            await p.click(`#cell-${first} .box`);
            await p.waitForURL(/\/projects\/.+\//);
            const seenLast = await p.evaluate(() => document.querySelector('.neighbours .next')?.getAttribute('href'));
            let viaNext = null;
            if (seenLast) {
                await p.evaluate(() => document.querySelector('.neighbours .next').click());
                await p.waitForURL(`${base}${seenLast}`);
                await p.evaluate(() => document.querySelector('.back a').click());
                await ready();
                const s = seenLast.split('/')[2];
                await p.waitForFunction((x) => document.getElementById(`row-${x}`)?.classList.contains('on'), s, { timeout: 5000 }).catch(() => {});
                viaNext = await read();
                want('after next, the project last seen', viaNext.on === [`cell-${s}`, `row-${s}`].join() && viaNext.seen?.every(Boolean), viaNext);
            } else want('after next', false, 'the first project has no next');
            // The pointer resting over another row on the return: the mark stays on the project come back from until the pointer
            // really moves, also through a mouseover for the row under the still pointer (Chromium sends none after the return's
            // own scrolls, measured, so the check dispatches the one an engine might send); a 1px move hands the mark to that row.
            {
                await p.goto(`${base}/`);
                await ready();
                const d = await p.evaluate(() => { document.querySelector('project-index .rows').scrollTop = 60; const r = document.querySelectorAll('project-index .row')[12]; const b = r.querySelector('.years').getBoundingClientRect(); return { slug: r.dataset.slug, x: Math.round(b.left + 3), y: Math.round(b.top + b.height / 2) }; });
                await p.mouse.move(d.x, d.y, { steps: 2 });
                await p.mouse.click(d.x, d.y);
                await p.waitForURL(/\/projects\/.+\//);
                await p.focus('.neighbours .next');
                await p.keyboard.press('Enter');
                await p.waitForURL(u => /\/projects\//.test(u.pathname) && !u.pathname.includes(`/${d.slug}/`));
                const now = new URL(p.url()).pathname.split('/')[2];
                await p.focus('.back a');
                await p.keyboard.press('Enter');
                await p.waitForURL(`${base}/`);
                await ready();
                await p.waitForFunction((s) => document.getElementById(`row-${s}`)?.classList.contains('on'), now, { timeout: 5000 }).catch(() => {});
                const parked = await p.evaluate(([x, y]) => {
                    const under = document.elementFromPoint(x, y);
                    under.dispatchEvent(new MouseEvent('mouseover', { clientX: x, clientY: y, bubbles: true }));
                    return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r({ under: under.closest('[data-slug]')?.dataset.slug, on: document.querySelector('project-index .row.on')?.dataset.slug ?? '' }))));
                }, [d.x, d.y]);
                await p.mouse.move(d.x + 1, d.y);
                await p.waitForFunction((s) => document.getElementById(`row-${s}`)?.classList.contains('on'), parked.under, { timeout: 5000 }).catch(() => {});
                const after = await p.evaluate(() => document.querySelector('project-index .row.on')?.dataset.slug ?? '');
                want('the pointer resting over another row on the return', parked.under && parked.under !== now && parked.on === now && after === parked.under, { opened: d.slug, now, parked, after });
                await p.mouse.move(1, 1);
            }
            // A reload restores nothing; nor does a later plain visit; nor a page reached from About.
            const plain = async (name, go) => {
                await p.goto(`${base}/`);
                await ready();
                await p.evaluate(() => { document.querySelector('project-index .scroll').scrollTop = 600; document.querySelector('project-index .rows').scrollTop = 60; });
                await p.click('project-index .row .title');
                await p.waitForURL(/\/projects\/.+\//);
                await go();
                await ready();
                await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
                const at = await read();
                want(name, at.grid === 0 && at.list === 0 && at.on === '', at);
            };
            await plain('a later plain visit', () => p.goto(`${base}/`));
            await plain('from About', async () => { await p.goto(`${base}/info/`); await p.click('.back a'); await p.waitForURL(`${base}/`); });
            // Used once: back from a project page reached by its address (no place kept since the last return) starts at the top.
            const another = listed.find(x => x !== listed[0]);
            await plain('back from a project reached by its address, after a return', async () => { await p.click('.back a'); await ready(); await p.goto(`${base}/projects/${another}/`); await p.click('.back a'); await p.waitForURL(`${base}/`); });
            // A reload of a home page that has a place kept and not yet taken (kept by a click whose way out the check stops):
            // nothing comes back, though the reload has the project page as its referrer.
            await plain('a reload with a place kept', async () => {
                await p.click('.back a');
                await ready();
                await p.evaluate(() => {
                    document.querySelector('project-index .scroll').scrollTop = 900;
                    document.querySelector('project-index .rows').scrollTop = 40;
                    addEventListener('click', e => e.preventDefault(), { once: true });
                    document.querySelector('project-index .row:nth-child(3) .title').click();
                });
                const kept = await p.evaluate(() => sessionStorage.getItem('tolomeo:place'));
                if (!kept) want('a reload with a place kept: the place was kept', false, kept);
                await p.reload();
            });
            // The browser's Back that loads the page again, not from its back/forward cache (which Playwright turns off, with
            // --disable-back-forward-cache): the two columns come back.
            await p.goto(`${base}/`);
            await ready();
            const kept = await p.evaluate(() => { const g = document.querySelector('project-index .scroll'); const l = document.querySelector('project-index .rows'); g.scrollTop = 900; l.scrollTop = 80; return { grid: g.scrollTop, list: l.scrollTop }; });
            await p.click('project-index .row:nth-child(10) .title');
            await p.waitForURL(/\/projects\/.+\//);
            await p.goBack();
            await ready();
            const again = await read();
            const reloaded = await p.evaluate(() => performance.getEntriesByType('navigation')[0]?.type);
            want('the browser\'s Back without its cache', reloaded === 'back_forward' && Math.abs(again.grid - kept.grid) < 1 && Math.abs(again.list - kept.list) < 1, { kept, again, reloaded });
            await ctx.close();
            // Below 720px the window comes back to where it was, at once (every scroll event of the window at that place).
            const phone = await browser.newContext({ deviceScaleFactor: 1, viewport: { width: 390, height: 844 } });
            const q = await phone.newPage();
            await q.addInitScript(() => { window.__ys = []; addEventListener('scroll', () => window.__ys.push(scrollY)); });
            await q.goto(`${base}/`);
            await q.waitForFunction(() => document.querySelector('project-index')?.rendered);
            const y0 = await q.evaluate(() => { const c = document.querySelectorAll('project-index .cell')[6]; scrollTo({ top: c.getBoundingClientRect().top + scrollY - 100, behavior: 'instant' }); return { y: scrollY, slug: c.dataset.slug }; });
            await q.click(`#cell-${y0.slug} .box`);
            await q.waitForURL(/\/projects\/.+\//);
            await q.click('.back a');
            await q.waitForFunction(() => document.querySelector('project-index')?.rendered);
            const y1 = await q.evaluate(() => ({ y: scrollY, ys: [...window.__ys] }));
            await phone.close();
            want('at 390 × 844 the window, at once', Math.abs(y1.y - y0.y) < 1 && y0.y > 0 && y1.ys.every(v => Math.abs(v - y0.y) < 1), { y0, y1 });
            // On a touch screen, after a return the page behaves as after a plain load: the mouseover a tap sends marks the row it
            // lands on, as on a fresh page. A tap anywhere in a row there opens its project or presses a tag (focus, which marks
            // the row by itself, and Chromium moves a tap beside a tag onto the tag), so the tap's mouseover is dispatched in the
            // page, on a row's date, alone.
            const touch = await browser.newContext({ deviceScaleFactor: 1, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
            const tp = await touch.newPage();
            const tapOver = () => tp.evaluate(() => {
                const r = document.querySelectorAll('project-index .row')[5];
                r.querySelector('.years').dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
                return new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => done({ want: r.dataset.slug, on: document.querySelector('project-index .row.on')?.dataset.slug ?? '' }))));
            });
            await tp.goto(`${base}/`);
            await tp.waitForFunction(() => document.querySelector('project-index')?.rendered);
            const fresh = await tapOver();
            await tp.goto(`${base}/`);
            await tp.waitForFunction(() => document.querySelector('project-index')?.rendered);
            await tp.evaluate(() => document.querySelector('project-index .cell:nth-child(4) .box').click());
            await tp.waitForURL(/\/projects\/.+\//);
            await tp.evaluate(() => document.querySelector('.back a').click());
            await tp.waitForURL(`${base}/`);
            await tp.waitForFunction(() => document.querySelector('project-index')?.rendered);
            const returned = await tapOver();
            await touch.close();
            want('at 390 × 844 with touch, after a return the mouseover of a tap marks its row as on a fresh page', fresh.on === fresh.want && returned.on === returned.want, { fresh, returned });
            // The same at 820 × 1180 on a screen that cannot hover, where the page has its two columns (a tablet): after a return,
            // and after keyboard focus on a title (a tablet with a keyboard), the mouseover of a tap on another row marks that
            // row. Nothing there could end a hold: a finger sends no pointermove the index counts.
            const tablet = await browser.newContext({ deviceScaleFactor: 1, viewport: { width: 820, height: 1180 }, hasTouch: true });
            const tb = await tablet.newPage();
            const overRow = (i) => tb.evaluate((k) => {
                const r = document.querySelectorAll('project-index .row')[k];
                r.querySelector('.years').dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
                return new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => done({ want: r.dataset.slug, on: document.querySelector('project-index .row.on')?.dataset.slug ?? '' }))));
            }, i);
            await tb.goto(`${base}/`);
            await tb.waitForFunction(() => document.querySelector('project-index')?.rendered);
            const noHover = await tb.evaluate(() => matchMedia('(hover: none)').matches);
            await tb.evaluate(() => document.querySelector('project-index .cell:nth-child(4) .box').click());
            await tb.waitForURL(/\/projects\/.+\//);
            await tb.evaluate(() => document.querySelector('.back a').click());
            await tb.waitForURL(`${base}/`);
            await tb.waitForFunction(() => document.querySelector('project-index')?.rendered);
            const tabletReturn = await overRow(6);
            await tb.goto(`${base}/`);
            await tb.waitForFunction(() => document.querySelector('project-index')?.rendered);
            await tb.evaluate(() => document.querySelector('project-index .row:nth-child(2) .title').focus({ focusVisible: true }));
            const tabletFocus = await overRow(6);
            await tablet.close();
            want('at 820 × 1180 on a screen that cannot hover, the mouseover of a tap marks its row after a return and after keyboard focus on a title', noHover && tabletReturn.on === tabletReturn.want && tabletFocus.on === tabletFocus.want, { noHover, tabletReturn, tabletFocus });
            check('2. after `back` from a project page the home page is where it was left: its filter, both columns where they were (below 720px the window), at once; the project come back from (after `next`, the one last seen) in view in both columns and highlighted until the pointer moves onto another row, the only change the classes of its row and cell; a reload, a visit from About and a later plain visit start at the top; the browser\'s Back without its cache brings the two columns back (1366 × 710, 390 × 844)',
                wrong.length === 0 && errors.length === 0, `${wrong.slice(0, 3).join(' | ')} ${errors.join('; ')}`);

            // The browser's own Back from its back/forward cache still brings the page back as it was, with nothing run again.
            // Playwright turns that cache off (--disable-back-forward-cache) and the headless shell has none; the full Chromium
            // build has it once the flag is left out. Without that build (or with CHROMIUM_PATH) the check is skipped.
            let full = null;
            try { full = process.env.CHROMIUM_PATH ? null : await chromium.launch({ channel: 'chromium', ignoreDefaultArgs: ['--disable-back-forward-cache'] }); } catch { full = null; }
            if (!full) check('2. the browser\'s Back from its back/forward cache: ok (no full Chromium build to drive that cache; the check was skipped)', true);
            else {
                const fp = await full.newPage({ viewport: { width: 1366, height: 710 } });
                await fp.addInitScript(() => {
                    window.__shows = [];
                    addEventListener('pageshow', e => window.__shows.push(e.persisted));
                    window.__defines = 0;
                    const define = customElements.define.bind(customElements);
                    customElements.define = (...args) => { window.__defines++; return define(...args); };
                });
                await fp.goto(`${base}/`);
                await fp.waitForFunction(() => document.querySelector('project-index')?.rendered);
                await fp.mouse.move(1, 1);
                const before = await fp.evaluate(() => {
                    window.__marker = true;
                    const g = document.querySelector('project-index .scroll');
                    const l = document.querySelector('project-index .rows');
                    g.scrollTop = 700;
                    l.scrollTop = 40;
                    window.__watch = new MutationObserver(() => {});
                    window.__watch.observe(document.querySelector('project-index'), { subtree: true, attributes: true, childList: true, characterData: true });
                    return { grid: g.scrollTop, list: l.scrollTop };
                });
                // The project is opened at once after the pointer came to its row, whose thumbnail is out of view: the rest that
                // began is dropped with the page, and nothing glides, neither on the page being left nor after the Back (a
                // timer frozen with the page would run then). The move is dispatched in the page, with the click in the same
                // task, so that the click comes before the rest's INDEX_REST ms whatever the machine; "nothing" is read
                // 2 × INDEX_REST + 300ms after the Back.
                await fp.evaluate(() => {
                    const row = document.querySelector('project-index .row:nth-child(3)');
                    const b = row.querySelector('.years').getBoundingClientRect();
                    const at = { clientX: b.left + 2, clientY: b.top + b.height / 2, bubbles: true };
                    row.querySelector('.years').dispatchEvent(new MouseEvent('mouseover', at));
                    row.querySelector('.years').dispatchEvent(new PointerEvent('pointermove', { ...at, pointerType: 'mouse' }));
                    row.querySelector('.title').click();
                });
                await fp.waitForURL(/\/projects\/.+\//);
                await fp.goBack({ waitUntil: 'commit' });
                await fp.waitForFunction(() => window.__shows?.length === 2, null, { timeout: 10000 }).catch(() => {});
                await fp.waitForTimeout(2 * siteConfig.INDEX_REST + 300);
                const after = await fp.evaluate(() => ({
                    marker: window.__marker === true, shows: window.__shows, defines: window.__defines,
                    grid: document.querySelector('project-index .scroll').scrollTop, list: document.querySelector('project-index .rows').scrollTop,
                    changed: window.__watch.takeRecords().length,
                    kept: sessionStorage.getItem('tolomeo:place'),
                }));
                // The place kept when the project was opened is forgotten by that showing: the visitor scrolls back to the top,
                // reaches another project by its address and follows its `back`, and nothing comes back.
                await fp.evaluate(() => { document.querySelector('project-index .scroll').scrollTop = 0; document.querySelector('project-index .rows').scrollTop = 0; });
                await fp.goto(`${base}/projects/${listed.at(-1)}/`);
                await fp.click('.back a');
                await fp.waitForURL(`${base}/`);
                await fp.waitForFunction(() => document.querySelector('project-index')?.rendered);
                const later = await fp.evaluate(() => ({ grid: document.querySelector('project-index .scroll').scrollTop, list: document.querySelector('project-index .rows').scrollTop, on: document.querySelectorAll('project-index .on').length }));
                await full.close();
                check('2. the browser\'s Back restores the home page from its back/forward cache (full Chromium build): the same document, both columns where they were (a rest begun just before the project was opened glides nothing, before or after), the component not defined again and nothing in it changed; that showing forgets the place kept when the project was opened, so a later `back` from a project reached by its address starts at the top',
                    after.marker && JSON.stringify(after.shows) === '[false,true]' && after.defines === 1 && after.grid === before.grid && after.list === before.list && after.changed === 0 && after.kept === null && later.grid === 0 && later.list === 0 && later.on === 0, JSON.stringify({ before, after, later }));
            }
        }

        // The whole row opens its project (the owner, 1 Dec 2026: "the entire row should be clickable (year, arrow, title).
        // the tags should still function as tags", and on the plan: "right click open in new tab is important. maybe the
        // link stays a link, and just the areas around it have the click handler"). The title stays the row's one link;
        // the room round it hands a click to it. At 1366 × 710: a click on the date, in the chevron's room and in the empty
        // end of the title's column opens the row's project; a click between the two columns, beside a tag, on the comma
        // between two tags and in the 16px after the types' column stays on the page with no filter; the cursor is a pointer over
        // the first and not over the second; a tag still filters; opened from the date with a filter on, the project
        // page's back brings the filter back; a ctrl-click and a middle click on the date open the project in a second
        // page by `window.open` and leave the first where it was, and a shift-click there opens nothing and goes nowhere
        // (on a fresh page and after a click in the intro, which leaves a caret for shift to extend); a drag over the date that selects it opens nothing; every
        // row holds exactly one link, in the server's HTML as in the page.
        {
            await page.setViewportSize({ width: 1366, height: 710 });
            const home = async (q = '') => {
                await page.goto(`${base}/${q}`);
                await page.waitForFunction(() => document.querySelector('project-index')?.rendered);
                if (q) await page.waitForFunction(() => document.querySelector('project-index .tag.on') !== null, null, { timeout: 10000 }).catch(() => {});
                await page.evaluate(() => document.fonts.ready.then(() => true));
            };
            // The places in a row, in the window: a main project's row with at least two tags on one line and a title that
            // ends well before its column does.
            const places = (slug) => page.evaluate((slug) => {
                const rows = [...document.querySelectorAll('project-index .row:not(.child)')];
                const r = slug ? document.querySelector(`#row-${slug}`) : rows.find((r) => {
                    const t = r.querySelectorAll('.tag');
                    return t.length > 1 && t[0].getBoundingClientRect().top === t[1].getBoundingClientRect().top
                        && r.querySelector('.title').getBoundingClientRect().right < r.querySelector('.clip').getBoundingClientRect().right - 20;
                });
                if (!r) return null;
                r.scrollIntoView({ block: 'center', behavior: 'instant' });
                const b = r.getBoundingClientRect();
                const [first, second] = [...r.querySelectorAll('.clip')].map(c => c.getBoundingClientRect());
                const years = r.querySelector('.years').getBoundingClientRect();
                const title = r.querySelector('.title').getBoundingClientRect();
                const tags = [...r.querySelectorAll('.tag')].map(t => t.getBoundingClientRect());
                const y = b.top + b.height / 2;
                // The cursor the pointer would show there: a pseudo-element answers for its element, so the chevron
                // (`.what::before`, drawn while the row is pointed at) is read as such.
                const what = r.querySelector('.what').getBoundingClientRect();
                const cursor = (x) => {
                    const el = document.elementFromPoint(x, y);
                    if (el.matches('.what') && x < what.left) return getComputedStyle(el, '::before').cursor;
                    return getComputedStyle(el).cursor;
                };
                const at = {
                    open: { date: years.left + 2, chevron: years.right + 12, title: (title.right + first.right) / 2 },
                    stay: { between: first.right + 7, beside: tags.at(-1).right + 4, comma: (tags[0].right + tags[1].left) / 2, after: second.right + 6 },
                };
                return {
                    slug: r.dataset.slug,
                    href: r.querySelector('.title').getAttribute('href'),
                    y,
                    at,
                    tag: { name: r.querySelector('.tag').dataset.tag, x: (tags[0].left + tags[0].right) / 2 },
                    cursors: Object.fromEntries(Object.entries({ ...at.open, ...at.stay }).map(([k, x]) => [k, cursor(x)])),
                    second: Boolean(second),
                };
            }, slug);
            await home();
            const row = await places();
            const opened = {};
            const stayed = {};
            const extra = [];
            if (row) {
                for (const [name, x] of Object.entries(row.at.open)) {
                    await home();
                    await places(row.slug);
                    await page.mouse.click(x, row.y);
                    opened[name] = await page.waitForURL(`**${row.href}`, { timeout: 5000 }).then(() => true, () => page.url());
                }
                for (const [name, x] of Object.entries(row.at.stay)) {
                    await home();
                    await places(row.slug);
                    await page.mouse.click(x, row.y);
                    await page.waitForTimeout(300);
                    stayed[name] = page.url() === `${base}/` ? true : page.url();
                }
                // A tag, clicked where it is: it filters, and the address says so.
                await home();
                await places(row.slug);
                await page.mouse.click(row.tag.x, row.y);
                const filtered = await page.waitForFunction((t) => new URLSearchParams(location.search).get('filter') === t, row.tag.name, { timeout: 5000 }).then(() => true, () => page.url());
                // With that filter on, the project opened from the date, and the project page's back.
                await home(`?filter=${encodeURIComponent(row.tag.name)}`);
                const kept = await places(row.slug);
                await page.mouse.click(kept.at.open.date, kept.y);
                const there = await page.waitForURL(`**${row.href}`, { timeout: 5000 }).then(() => true, () => false);
                let back = 'the project did not open';
                if (there) {
                    await page.click('.back a');
                    await page.waitForFunction(() => document.querySelector('project-index')?.rendered);
                    await page.waitForFunction(q => location.search === q && document.querySelector('project-index .tag.on') !== null, `?filter=${encodeURIComponent(row.tag.name)}`, { timeout: 10000 }).catch(() => {});
                    back = await page.evaluate(() => location.search);
                }
                // Ctrl and the middle button: a second page with the project, opened by `window.open` (not left to whatever a browser
                // makes of a click made by a script), this one where it was. Shift: nothing opens and nothing moves, on a fresh page
                // and after a click in the intro.
                const second = {};
                for (const [name, how] of [['ctrl', { key: 'Control' }], ['middle', { button: 'middle' }], ['shift', { key: 'Shift' }], ['shift after a click in the intro', { key: 'Shift', intro: true }]]) {
                    await home();
                    await places(row.slug);
                    if (how.intro) await page.mouse.click(300, 10);
                    await page.evaluate(() => {
                        window.__opened = [];
                        const open = window.open.bind(window);
                        window.open = (...args) => { window.__opened.push(args.slice(0, 3).join(' ')); return open(...args); };
                    });
                    const before = page.context().pages().length;
                    const opening = page.context().waitForEvent('page', { timeout: how.key === 'Shift' ? 1500 : 5000 }).catch(() => null);
                    if (how.key) await page.keyboard.down(how.key);
                    await page.mouse.click(row.at.open.date, row.y, how.button ? { button: how.button } : {});
                    if (how.key) await page.keyboard.up(how.key);
                    const other = await opening;
                    if (other) await other.waitForURL(`**${row.href}`, { timeout: 5000 }).catch(() => {});
                    await page.waitForTimeout(200);
                    const opened = page.url() === `${base}/` ? await page.evaluate(() => window.__opened) : [];
                    second[name] = { other: other?.url() ?? '', here: page.url(), pages: page.context().pages().length - before, opened };
                    for (const p of page.context().pages()) if (p !== page) await p.close();
                }
                // A drag over the date that selects it: nothing opens.
                await home();
                const drag = await places(row.slug);
                await page.mouse.move(drag.at.open.date - 1, drag.y);
                await page.mouse.down();
                await page.mouse.move(drag.at.open.chevron + 8, drag.y, { steps: 6 });
                await page.mouse.up();
                await page.waitForTimeout(300);
                const selected = await page.evaluate(() => getSelection().toString().trim());
                extra.push({ filtered, there, back, second, drag: { url: page.url(), selected } });
            }
            const [more] = extra;
            check(`6. at 1366px a click on a row's date, in its chevron's room and in the empty end of its title's column opens the row's project, with a pointer over each (${row?.slug})`,
                Boolean(row) && Object.values(opened).every(v => v === true) && Object.keys(row.at.open).every(k => row.cursors[k] === 'pointer'), JSON.stringify({ opened, cursors: row?.cursors }));
            check('6. at 1366px a click between the title\'s and the types\' column, beside a tag, on the comma between two tags and in the 16px after the types\' column opens nothing and filters nothing, and the cursor there is not a pointer',
                Boolean(row) && Object.values(stayed).every(v => v === true) && Object.keys(row.at.stay).every(k => row.cursors[k] !== 'pointer'), JSON.stringify({ stayed, cursors: row?.cursors }));
            check('6. at 1366px a tag in a row still filters and the address says so; opened from the date with that filter on, the project page\'s back brings the filter back',
                Boolean(more) && more.filtered === true && more.there && more.back === `?filter=${encodeURIComponent(row.tag.name)}`, JSON.stringify(more ? { filtered: more.filtered, there: more.there, back: more.back } : {}));
            check('6. at 1366px a ctrl-click and a middle click on a row\'s date open its project in a second page, by window.open, and leave the home page where it was; a shift-click there opens nothing and goes nowhere, on a fresh page and after a click in the intro',
                Boolean(more) && ['ctrl', 'middle'].every(k => more.second[k].other.endsWith(row.href) && more.second[k].here === `${base}/` && more.second[k].pages === 1 && more.second[k].opened.join() === `${new URL(row.href, base).href} _blank noopener`)
                && ['shift', 'shift after a click in the intro'].every(k => more.second[k].other === '' && more.second[k].here === `${base}/` && more.second[k].pages === 0 && more.second[k].opened.length === 0), JSON.stringify(more?.second));
            check('6. at 1366px a drag that selects a row\'s date opens nothing', Boolean(more) && more.drag.url === `${base}/` && more.drag.selected.length > 0, JSON.stringify(more?.drag));
            await home();
            const links = await page.evaluate(() => [...document.querySelectorAll('project-index .row')].map(r => r.querySelectorAll('a').length));
            const served = [...(await (await fetch(`${base}/`)).text()).matchAll(/<li\s[^>]*class="row[\s\S]*?<\/li>/g)].map(m => (m[0].match(/<a\s/g) ?? []).length);
            check(`6. every row of the list holds exactly one link, its title, in the server's HTML and in the page (${links.length} rows)`, links.length === published.length && links.every(n => n === 1) && served.length === published.length && served.every(n => n === 1), JSON.stringify({ links, served }));
            await page.setViewportSize({ width: 1280, height: 720 });
        }

        // 3. a project from the grid
        await page.goto(`${base}/`);
        const first = published.find(p => !p.data.parent) ?? published[0];
        await page.click(`#cell-${first.data.slug}`);
        await page.waitForURL(`**/projects/${first.data.slug}/`);
        check('3. a grid cell opens its project page', (await page.textContent('h1')).trim() === String(first.data.title).trim());

        // 3. the photos of a set, one at a time (the first set: the one on screen when the page opens)
        const top = 'project-slides:first-of-type';
        if (many && firstSet(many).length > 2) {
            const count = firstSet(many).length;
            await page.goto(`${base}/projects/${many.data.slug}/`);
            await slidesReady(page);
            const look = () => page.evaluate(() => {
                const seen = (el) => Boolean(el) && el.getClientRects().length > 0;
                const slides = [...document.querySelectorAll('project-slides:first-of-type .slide')];
                const shown = slides.filter(seen);
                return {
                    shown: shown.length,
                    current: slides.indexOf(shown[0]),
                    prev: seen(shown[0]?.querySelector('.prev')),
                    next: seen(shown[0]?.querySelector('.next')),
                    focus: document.activeElement?.className ?? '',
                    open: document.querySelectorAll('.pswp').length,
                };
            });
            const start = await look();
            check('3. a project page shows its first photo only, with no "previous"', start.shown === 1 && start.current === 0 && !start.prev && start.next, JSON.stringify(start));
            await page.evaluate(() => window.__mutations());
            await page.click(`${top} .current .next`);
            const second = await look();
            const muts = await page.evaluate(() => window.__mutations());
            const other = muts.filter(m => !['attributes LI [class]', 'attributes IMG [loading]', 'characterData #text'].includes(m));
            const letGo = await page.evaluate(() => !document.activeElement?.closest('project-slides') && !document.querySelector('project-slides :focus-visible'));
            check('3. a click of the mouse on the "next" chevron shows the second photo, between two chevrons, and leaves focus on no control of the set (no ring, nothing that keeps the chevrons shown)', second.shown === 1 && second.current === 1 && second.prev && second.next && !second.focus.includes('arrow') && letGo, JSON.stringify({ ...second, letGo }));
            check('3. changing photo touches only the current class, the loading of the photos after it and the status line', other.length === 0, other.slice(0, 5).join('; '));
            // A click on the photo's middle third opens it in the full view (client/gallery.js) at once: no photo moves on,
            // and closed, the left arrow key goes back. (Its left and right thirds step: their own check is below.)
            const shownAlt = await page.evaluate(() => document.querySelector('project-slides:first-of-type .current img').alt);
            await page.click(`${top} .current .frame`);
            await viewRest(page);
            const clickedOpen = await page.evaluate(fullView);
            await page.keyboard.press('Escape');
            await viewGone(page);
            const third = await look();
            await page.keyboard.press('ArrowLeft');
            const left = await look();
            check('3. a click on the middle of the photo opens that photo in the full view and moves the set on to no other photo; closed, the left arrow key goes back',
                clickedOpen.open === 1 && clickedOpen.index === 1 && clickedOpen.alt === shownAlt && clickedOpen.page === 1 && third.current === 1 && third.open === 0 && left.current === 0, `${JSON.stringify({ open: clickedOpen.open, index: clickedOpen.index, alt: clickedOpen.alt, page: clickedOpen.page })}; then photo ${third.current + 1}, then ${left.current + 1}`);
            await page.keyboard.press('ArrowRight');
            await page.focus(`${top} .current .next`);
            await page.keyboard.press('ArrowRight');
            const kept = await page.evaluate(() => document.activeElement?.closest('project-slides:first-of-type .slide.current') !== null && document.activeElement?.classList.contains('arrow'));
            check('3. an arrow key pressed while a chevron has focus keeps focus on a chevron of the new photo', kept);
            for (let i = 0; i < count + 1; i++) await page.keyboard.press('ArrowRight');
            const end = await look();
            await page.click(`${top} .current .frame`);
            await viewRest(page);
            const lastOpen = await page.evaluate(fullView);
            await page.keyboard.press('Escape');
            await viewGone(page);
            const still = await look();
            check('3. the last photo has no "next", and a click on its middle opens that photo in the full view; closed, the set is still on it', end.current === count - 1 && end.prev && !end.next && lastOpen.index === count - 1 && still.current === count - 1 && still.open === 0, JSON.stringify({ end, open: lastOpen.index, still: still.current }));
        }
        if (captioned) {
            const at = firstSet(captioned).findIndex(im => im.caption);
            await page.goto(`${base}/projects/${captioned.data.slug}/`);
            await slidesReady(page);
            for (let i = 0; i < at; i++) await page.keyboard.press('ArrowRight');
            const shown = await page.evaluate(() => [...document.querySelectorAll('project-slides:first-of-type .caption')].filter(c => c.getClientRects().length).map(c => c.textContent.replace(/\s+/g, ' ').trim()));
            check('3. a photo\'s caption shows under it, and only its own', shown.length === 1 && shown[0] === words(firstSet(captioned)[at].caption), shown.join(' | '));
        }
        // 3. the dots under a photo of a set of several (2 Dec 2026, the owner: "dots should be clickable and arrowable"): one per
        // photo, named as the status line names a photo, this photo's marked (aria-current) and the one tab stop; a click on a dot
        // shows that photo; on a dot the left and right arrow keys move one photo (and only one), Home and End to the first and the
        // last, focus following to the current dot. From 900px the chevrons are on the photo's edges: shown while the set is pointed
        // at or holds keyboard focus (where the device can hover), and a click on one steps and opens nothing.
        if (many && firstSet(many).length > 2) {
            const count = firstSet(many).length;
            await page.setViewportSize({ width: 1366, height: 710 });
            await page.goto(`${base}/projects/${many.data.slug}/`);
            await slidesReady(page);
            const dotsAt = () => page.evaluate(() => {
                const set = document.querySelector('project-slides:first-of-type');
                const slide = set.querySelector('.slide.current');
                const dots = [...slide.querySelectorAll('.dot')];
                return {
                    index: set.state.index,
                    names: dots.map(d => d.getAttribute('aria-label')),
                    current: dots.map(d => d.getAttribute('aria-current')),
                    tabs: dots.map(d => d.tabIndex),
                    alts: [...set.querySelectorAll('.slide img')].map(i => i.alt),
                    focus: document.activeElement?.matches('project-slides:first-of-type .slide.current .dot[aria-current="true"]') ?? false,
                    open: document.querySelectorAll('.pswp').length,
                };
            });
            const dotOff = (v, at) => {
                const off = [];
                if (v.index !== at) off.push(`photo ${v.index + 1}, not ${at + 1}`);
                if (v.names.length !== count || v.names.some((n, i) => n !== `Image ${i + 1} of ${count}: ${v.alts[i]}`)) off.push(`dots named ${v.names.slice(0, 2).join(' | ')}…`);
                if (v.current.some((c, i) => (i === at ? c !== 'true' : c !== null)) || v.tabs.some((t, i) => t !== (i === at ? 0 : -1))) off.push(`current ${v.current.join(',')}, tabindex ${v.tabs.join(',')}`);
                return off.join('; ');
            };
            const tried = [];
            const start = await dotsAt();
            if (dotOff(start, 0)) tried.push(`at the start: ${dotOff(start, 0)}`);
            await page.click(`${top} .current .dot:nth-child(${count})`);
            const clicked = await dotsAt();
            if (dotOff(clicked, count - 1) || clicked.open) tried.push(`a click on the last dot: ${dotOff(clicked, count - 1)} ${clicked.open ? 'and the full view opened' : ''}`);
            // A click of the mouse lets focus go; from the keyboard the current dot has it.
            await page.focus(`${top} .current .dot[aria-current="true"]`);
            for (const [key, at] of [['Home', 0], ['ArrowRight', 1], ['ArrowRight', 2], ['ArrowLeft', 1], ['End', count - 1]]) {
                await page.keyboard.press(key);
                const v = await dotsAt();
                if (dotOff(v, at) || !v.focus) tried.push(`${key} on a dot: ${dotOff(v, at)}${v.focus ? '' : ', focus not on the current dot'}`);
            }
            // One tab stop: Tab from the current dot leaves the dots, Shift+Tab comes back to it.
            await page.keyboard.press('Tab');
            const out = await page.evaluate(() => !document.activeElement?.classList.contains('dot'));
            await page.keyboard.press('Shift+Tab');
            const back = await dotsAt();
            check(`3. under a photo of a set of several, one dot per photo, each named "Image n of ${count}: <description>", this photo's marked for a screen reader and the one tab stop; a click on a dot shows that photo; on a dot the arrow keys move one photo, Home and End to the first and the last, focus on the current dot (${many.data.slug})`,
                tried.length === 0 && out && back.focus, `${tried.join(' | ')}${out ? '' : ' Tab stayed on a dot'}${back.focus ? '' : ' Shift+Tab did not come back to the current dot'}`);
            // The chevrons on the photo, from 900px: hidden until the set is pointed at, shown while it is or while it holds
            // keyboard focus; a click on one moves one photo and opens nothing.
            await page.keyboard.press('Home');
            await page.evaluate(() => document.activeElement?.blur());
            await page.mouse.move(1300, 650);
            const shown = () => page.evaluate(() => [...document.querySelectorAll('project-slides:first-of-type .slide.current .arrow')].map(a => getComputedStyle(a).opacity).join());
            await page.waitForFunction(() => [...document.querySelectorAll('project-slides:first-of-type .slide.current .arrow')].every(a => getComputedStyle(a).opacity === '0'), null, { timeout: 3000 }).catch(() => {});
            const away = await shown();
            await page.hover(`${top} .current .frame`);
            await page.waitForFunction(() => [...document.querySelectorAll('project-slides:first-of-type .slide.current .arrow')].every(a => getComputedStyle(a).opacity === '1'), null, { timeout: 3000 }).catch(() => {});
            const over = await shown();
            await page.click(`${top} .current .next`);
            const stepped = await dotsAt();
            await page.mouse.move(1300, 650);
            // Keyboard focus: Tab from the header's title lands on the chevron, with its ring.
            await page.evaluate(() => document.querySelector('.project-head h1 a').focus());
            await page.keyboard.press('Tab');
            await page.waitForFunction(() => [...document.querySelectorAll('project-slides:first-of-type .slide.current .arrow')].every(a => getComputedStyle(a).opacity === '1'), null, { timeout: 3000 }).catch(() => {});
            const focused = await shown();
            const ringed = await page.evaluate(() => document.activeElement?.matches('project-slides:first-of-type .slide.current .arrow:focus-visible') && getComputedStyle(document.activeElement.querySelector('svg')).outlineStyle === 'solid');
            check('3. from 900px the chevrons are on the photo: hidden while the set is not pointed at, shown while it is pointed at or holds keyboard focus (with its ring); a click on one moves one photo and does not open the full view',
                away === '0' && over === '1' && stepped.index === 1 && stepped.open === 0 && focused === '1,1' && ringed, JSON.stringify({ away, over, stepped: [stepped.index, stepped.open], focused, ringed }));
            // The owner, 2 Dec 2026: "when i click through the images on the last project, the left arrow is still visible even when
            // i mouse off the image". Clicked through to the last photo with the mouse, the pointer then off the set: no chevron shows
            // and nothing has a ring; the same with the last click on a dot. With the keyboard (Enter on the chevron) focus follows
            // from photo to photo with its ring, and the chevrons stay shown with the pointer away.
            const stuck = async () => {
                await page.mouse.move(1300, 650);
                await page.waitForFunction(() => [...document.querySelectorAll('project-slides:first-of-type .slide.current .arrow')].every(a => getComputedStyle(a).opacity === '0'), null, { timeout: 3000 }).catch(() => {});
                return page.evaluate(() => ({ index: document.querySelector('project-slides').state.index, shown: [...document.querySelectorAll('project-slides:first-of-type .slide.current .arrow')].map(a => getComputedStyle(a).opacity).join(), ring: Boolean(document.querySelector('project-slides :focus-visible')), focus: document.activeElement?.closest('project-slides') ? document.activeElement.className : 'outside' }));
            };
            await page.evaluate(() => { document.activeElement?.blur(); document.querySelector('project-slides').goTo(0); });
            for (let i = 0; i < count - 1; i++) { await page.hover(`${top} .current .frame`); await page.click(`${top} .current .next`); }
            const byChevron = await stuck();
            await page.hover(`${top} .current .frame`);
            await page.click(`${top} .current .dot:nth-child(2)`);
            const byDot = await stuck();
            await page.evaluate(() => { document.querySelector('project-slides').goTo(0); document.querySelector('.project-head h1 a').focus(); });
            await page.keyboard.press('Tab');
            for (let i = 0; i < count - 1; i++) await page.keyboard.press('Enter');
            await page.mouse.move(1300, 650);
            await page.waitForTimeout(300);
            const keyed = await page.evaluate(() => ({ index: document.querySelector('project-slides').state.index, shown: [...document.querySelectorAll('project-slides:first-of-type .slide.current .arrow')].map(a => getComputedStyle(a).opacity).join(), ring: Boolean(document.activeElement?.matches('project-slides:first-of-type .slide.current .arrow:focus-visible')) }));
            check(`3. from 900px, clicked through to the last photo with the mouse (the chevron, then a dot) and the pointer moved off the set, no chevron shows and no control has a ring; with the keyboard (Enter on the chevron, through to the last photo) focus follows with its ring and the chevrons stay shown (${many.data.slug})`,
                byChevron.index === count - 1 && byChevron.shown === '0' && !byChevron.ring && byDot.index === 1 && byDot.shown === '0,0' && !byDot.ring && keyed.index === count - 1 && keyed.shown === '1' && keyed.ring, JSON.stringify({ byChevron, byDot, keyed }));
            await page.evaluate(() => document.activeElement?.blur());
        }
        // 3. the photo's thirds on the page (6 Dec 2026, the owner: "the hit area of the arrows is supposed to be 1/3 width on the
        // right (full height) for next, 1/3 on the left (full height) for previous, and the center 1/3 for lightbox mode. currently
        // only hitting the exact arrow goes right, for example"; asked whether on touch screens too: "yes"). A plain click or tap on
        // a photo's left third steps back and on its right third on, over the photo's whole height, where there is a photo to step
        // to, and opens nothing; on its middle third, and on a side third that leads nowhere (the first photo's left, the last
        // photo's right, a photo alone), it opens that photo in the full view and steps nothing. Tried with a mouse at 1366 × 710
        // and on a touch screen at 390 × 844 (a browser context each), on the first, a middle and the last photo of the set with the
        // most photos and on a project with one photo: in the middle of each third near the photo's top, its middle and its bottom,
        // and, on the photos of the set, on the whole pixel nearest either side of each of the two borders between the thirds
        // (until the review of 6 Dec 2026 2 to 3% of the photo's width either side, which a build with its borders at 35% and
        // 65% passed). And once more, with fewer places, at the other layout for each pointer: with a mouse below 900px (800 ×
        // 600, the chevrons under the photo) and on a touch screen from 900px (1024 × 768, the chevrons on the photo). What a
        // click did is read in the page once the click has been dispatched (a listener on the window counts them, and says whether
        // the set prevented it, which is how it keeps a step from the full view); every full view that is ever put in the page is
        // counted too, so one that a step opened late would show. A full view that opens is in the page as soon as its click has
        // been dispatched (PhotoSwipe is fetched beforehand); which photo it shows is read once it has faded in, when PhotoSwipe
        // has put the photo's own picture in it and takes keys, and then it is closed; how it looks at rest is the full view's
        // own checks'. And once more on the made-up page (madePage), on a later set with a set that can move on either side of
        // it, which the content need not have: there a step moves that set and no other.
        {
            const ACROSS = [1 / 6, 1 / 2, 5 / 6];
            const DOWN = [0.04, 0.5, 0.96];
            // The two borders, at one third and at two thirds of the photo's width, held to the pixel. A click's place reaches the
            // page in whole pixels: a mouse click's is cut down to one and a tap's rounded to one (both measured in this
            // Chromium, each at two window sizes), and a whole pixel arrives as it was sent. So on
            // either side of each border the place is the whole pixel nearest to it that is at least NEAR[0]px from it (so that
            // no answer hangs on a click that falls on the border itself), which is at most NEAR[1]px from it; the click must
            // then say that very pixel. Each is a place [share of the width, share of the height, side of the border].
            const NEAR = [0.25, 1.25];
            const sideOf = (share) => (share < 1 / 3 ? -1 : share > 2 / 3 ? 1 : 0);
            const nine = ACROSS.flatMap(x => DOWN.map(y => [x, y]));
            const beside = [1 / 3, 2 / 3].flatMap(x => [[x, 0.25, -1], [x, 0.25, 1]]);
            const whole = [...nine, ...beside];
            const row = ACROSS.map(x => [x, 0.5]);
            // A page made ready: the set brought under the header, PhotoSwipe fetched (so a full view that opens is in the page as
            // soon as its click has been dispatched), the clicks and the full views counted from here on.
            const ready = async (page, address, n) => {
                await page.goto(address);
                await slidesReady(page);
                await page.evaluate(() => document.fonts.ready.then(() => true));
                await page.evaluate(([n, head]) => window.scrollTo({ top: n ? document.querySelectorAll('project-slides')[n].getBoundingClientRect().top + scrollY - head : 0, behavior: 'instant' }), [n, pageOf(page.viewportSize().width).head]);
                await rest(page);
                await page.evaluate(async (n) => {
                    window.__clicks = [];
                    window.__views = 0;
                    for (const type of ['click', 'auxclick']) window.addEventListener(type, (e) => window.__clicks.push({ type, prevented: e.defaultPrevented, detail: e.detail, x: e.clientX }));
                    new MutationObserver((list) => { for (const m of list) for (const node of m.addedNodes) if (node.nodeType === 1 && node.matches('.pswp')) window.__views++; }).observe(document.body, { childList: true });
                    document.querySelectorAll('project-slides')[n].querySelector('.frame').dispatchEvent(new PointerEvent('pointerover', { bubbles: true }));
                    await import('/lib/vendor/photoswipe.min.js');
                    await new Promise((done) => { const wait = () => (document.querySelector('link[href="/lib/vendor/photoswipe.css"]')?.sheet ? done() : requestAnimationFrame(wait)); wait(); });
                }, n);
            };
            const read = (page) => page.evaluate(() => ({ clicks: window.__clicks.length, last: window.__clicks.at(-1) ?? null, at: [...document.querySelectorAll('project-slides')].map(s => s.state?.index ?? 0), open: document.querySelectorAll('.pswp').length, views: window.__views }));
            // The place of a share of the set's current photo, and what is there: the photo itself or a chevron's button on it.
            // With a side (-1 before, 1 after), the share is a border between two thirds and the place the whole pixel nearest
            // to it on that side that is at least NEAR[0]px from it; `from` is how far from the border that is.
            const spotOf = (page, n, share, down, side = 0) => page.evaluate(([n, share, down, side, least]) => {
                const set = document.querySelectorAll('project-slides')[n];
                const f = (set.querySelector('.slide.current') ?? set).querySelector('.frame');
                const r = f.getBoundingClientRect();
                const at = r.left + r.width * share;
                const x = side < 0 ? Math.floor(at - least) : side > 0 ? Math.ceil(at + least) : at;
                const y = r.top + r.height * down;
                const el = document.elementFromPoint(x, y);
                return { x, y, from: Math.abs(x - at), on: el?.closest('.arrow') ? 'chevron' : el?.closest('.frame') === f ? 'photo' : `${el?.localName ?? 'nothing'}`, whole: r.top >= -0.5 && r.bottom <= innerHeight + 0.5 && r.left >= -0.5 && r.right <= document.documentElement.clientWidth + 0.5 };
            }, [n, share, down, side, NEAR[0]]);
            // One click or tap, dispatched and counted; what the page is then.
            const press = async (page, touch, x, y, how = {}) => {
                const before = await read(page);
                if (touch) await page.touchscreen.tap(x, y);
                else await page.mouse.click(x, y, how);
                const came = await page.waitForFunction((n) => window.__clicks.length > n, before.clicks, { timeout: 3000 }).then(() => true, () => false);
                return { before, after: await read(page), came };
            };
            // The full view has faded in (PhotoSwipe ends its opening by taking the transition off its root), or there is none.
            const fadedIn = (page) => page.waitForFunction(() => { const r = document.querySelector('.pswp'); return !r || (getComputedStyle(r).opacity === '1' && r.style.transition === 'none'); }, null, { timeout: 5000, polling: 'raf' }).then(() => true, () => false);
            // An open full view closed: once it has faded in (until then PhotoSwipe takes no key), Escape, and the view gone.
            const shut = async (page) => {
                for (let k = 0; k < 5 && (await read(page)).open; k++) {
                    await fadedIn(page);
                    await page.keyboard.press('Escape');
                    await page.waitForFunction(() => !document.querySelector('.pswp'), null, { timeout: 1500 }).catch(() => {});
                }
            };
            // Every point of `points` on each photo of `indexes` in set `n` of the page at `address`: what is off, and how much was tried.
            const tryThirds = async (page, touch, address, n, indexes, points) => {
                const off = [];
                const tally = { points: 0, steps: 0, opens: 0, photo: 0, chevron: 0, beside: 0 };
                await ready(page, address, n);
                const alts = await page.evaluate((n) => [...document.querySelectorAll('project-slides')[n].querySelectorAll('.frame img')].map(i => i.alt), n);
                const count = alts.length;
                for (const i of indexes) {
                    for (const [share, down, side = 0] of points) {
                        const said = `photo ${i + 1} of ${count}, ${side ? `the whole pixel ${side < 0 ? 'before' : 'after'} the border at ${share < 0.5 ? 'one third' : 'two thirds'} of its width,` : `${Math.round(share * 100)}% across and`} ${Math.round(down * 100)}% down`;
                        await shut(page);
                        await page.evaluate(([n, i]) => document.querySelectorAll('project-slides')[n].goTo?.(i), [n, i]);
                        const spot = await spotOf(page, n, share, down, side);
                        if (!spot.whole || !['photo', 'chevron'].includes(spot.on)) { off.push(`${said}: ${spot.whole ? `${spot.on} is there, not the photo` : 'the photo is not whole in the window'}`); continue; }
                        // Near the photo's top and its bottom there is no chevron: there the photo itself must answer.
                        if (down !== 0.5 && spot.on !== 'photo') { off.push(`${said}: a chevron there`); continue; }
                        if (side && !(Number.isInteger(spot.x) && spot.from >= NEAR[0] && spot.from <= NEAR[1])) { off.push(`${said}: the place, ${spot.x}px, is ${spot.from}px from the border`); continue; }
                        const { before, after, came } = await press(page, touch, spot.x, spot.y);
                        tally.points++;
                        tally[spot.on]++;
                        if (side) tally.beside++;
                        // Which third the place is in: by its share of the width, or, beside a border, by the side of it the pixel is on.
                        const step = side ? (share < 0.5 ? Math.min(side, 0) : Math.max(side, 0)) : sideOf(share);
                        const to = i + step;
                        const others = after.at.every((v, k) => k === n || v === before.at[k]);
                        if (!came) off.push(`${said}: no click came of it`);
                        else if (side && after.last.x !== spot.x) off.push(`${said}: the click sent to ${spot.x}px says ${after.last.x}px`);
                        else if (step && to >= 0 && to < count) {
                            tally.steps++;
                            if (after.at[n] !== to || !others || after.open !== 0 || after.views !== before.views || (spot.on === 'photo' && after.last.prevented !== true)) off.push(`${said}: the sets at ${after.at.join()} (set ${n + 1} should be on photo ${to + 1}, the others as they were: ${before.at.join()}), ${after.open} full view open, the click ${after.last.prevented ? 'kept from the full view' : 'left to the full view'}`);
                        } else {
                            tally.opens++;
                            if (after.at.join() !== before.at.join() || after.open !== 1 || after.last.prevented) off.push(`${said}: the sets at ${after.at.join()} (they were at ${before.at.join()}), ${after.open} full view open, where this should open the photo and step nothing`);
                            else {
                                const faded = await fadedIn(page);
                                const v = await page.evaluate(fullView);
                                if (!faded || v.open !== 1 || v.index !== i || v.alt !== alts[i] || v.label !== (alts[i] || v.label)) off.push(`${said}: the full view shows photo ${v.index + 1}, "${v.alt}"${faded ? '' : ', and has not faded in'}`);
                            }
                        }
                    }
                }
                await shut(page);
                const end = await read(page);
                if (end.views !== tally.opens) off.push(`${end.views} full views were opened in all, for ${tally.opens} clicks that should open one`);
                return { off, tally, count };
            };
            const told = (t) => `${t.points} ${t.points === 1 ? 'place' : 'places'}: ${t.steps} step, ${t.opens} open the full view; ${t.photo} on the photo itself, ${t.chevron} on a chevron's button`;
            const sum = (list) => list.reduce((a, b) => Object.fromEntries(Object.keys(a).map(k => [k, a[k] + b[k]])));
            const kinds = [['with a mouse at 1366 × 710', 'a click', false, { viewport: { width: 1366, height: 710 } }], ['on a touch screen at 390 × 844', 'a tap', true, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }]];
            const made = [];
            // With which pointers the made-up page was tried to its end: both, or its check has not run.
            const madeWith = [];
            for (const [where, what, touch, options] of kinds) {
                const context = await browser.newContext(options);
                const p = await context.newPage();
                const off = [];
                const tallies = [];
                let said = '';
                try {
                    const hover = await p.evaluate(() => matchMedia('(hover: hover)').matches);
                    if (hover === touch) off.push(`this context ${hover ? 'can' : 'cannot'} hover`);
                    if (many && firstSet(many).length > 2) {
                        const count = firstSet(many).length;
                        const tried = await tryThirds(p, touch, addressOf(many), 0, [0, Math.floor(count / 2), count - 1], whole);
                        off.push(...tried.off.map(o => `${many.data.slug}: ${o}`));
                        tallies.push(tried.tally);
                        said = `${many.data.slug}, photos 1, ${Math.floor(count / 2) + 1} and ${count} of ${count}`;
                    } else off.push('no project has a set of three photos or more');
                    if (single) {
                        const tried = await tryThirds(p, touch, addressOf(single), 0, [0], nine);
                        off.push(...tried.off.map(o => `${single.data.slug}: ${o}`));
                        tallies.push(tried.tally);
                        said += `; ${single.data.slug}, one photo`;
                    } else off.push('no project has exactly one photo');
                    // The made-up page: its second set (three photos, a set of three before it and one after it), then its last (one photo).
                    if (madePage.error) made.push(`the made-up page could not be made: ${madePage.error}`);
                    else {
                        const b = MADE_SETS.findIndex((c, k) => k > 0 && c > 2);
                        const alone = MADE_SETS.findIndex(c => c === 1);
                        const later = await tryThirds(p, touch, addressOf(madePage), b, [0, 1, MADE_SETS[b] - 1], row);
                        const lone = await tryThirds(p, touch, addressOf(madePage), alone, [0], row);
                        made.push(...later.off.map(o => `${where}, set ${b + 1}: ${o}`), ...lone.off.map(o => `${where}, set ${alone + 1}: ${o}`));
                        if (b < 1 || alone < 0 || later.tally.steps !== 4 || later.tally.opens !== 5 || lone.tally.opens !== 3 || lone.tally.steps !== 0) made.push(`${where}: ${told(later.tally)}; alone, ${told(lone.tally)}`);
                        madeWith.push(where);
                    }
                } catch (e) { off.push(`stopped: ${String(e.message).split('\n')[0]}`); }
                await context.close();
                const t = tallies.length ? sum(tallies) : { points: 0, steps: 0, opens: 0, photo: 0, chevron: 0, beside: 0 };
                check(`3. ${where} ${what} on a photo's left third steps back and on its right third steps on, over the photo's whole height (near its top, its middle and its bottom, and on the whole pixel nearest either side of each of the two borders between the thirds, within ${NEAR[1]}px of it), opening nothing; ${what} on its middle third, or on a side third that leads nowhere (the first photo's left, the last photo's right, a photo alone), opens that photo in the full view and steps nothing (${said}; ${told(t)}, ${t.beside} of them beside a border)`,
                    off.length === 0 && t.steps > 0 && t.opens > 0 && t.photo > t.chevron && t.beside === 3 * beside.length, off.slice(0, 4).join(' | '));
            }
            check(`3. the photo's thirds on the made-up page, with a mouse at 1366 × 710 and on a touch screen at 390 × 844: on the first, the middle and the last photo of a later set (set ${MADE_SETS.findIndex((c, k) => k > 0 && c > 2) + 1} of ${MADE_SETS.join(' + ')} photos) the left and right thirds step that set and no other and open nothing, the middle and a side that leads nowhere open that set's photo in the full view; on the set of one photo every third opens it`, made.length === 0 && madeWith.length === kinds.length,
                [...made.slice(0, 4), ...(madeWith.length === kinds.length ? [] : [`tried to its end ${madeWith.length ? `only ${madeWith.join(' and ')}` : 'with neither pointer'}, not with both`])].join(' | '));
            // The rule is for every width, and the two above try each pointer at one: so once more at the other layout for each
            // (the review of 6 Dec 2026). With a mouse below 900px, where the chevrons are under the photo and none is on it, and
            // on a touch screen from 900px, where they are on the photo and always shown: on the first, a middle and the last
            // photo of the set with the most photos, the middle of each third and the whole pixel either side of each border.
            if (many && firstSet(many).length > 2) {
                const others = [['with a mouse at 800 × 600', false, { viewport: { width: 800, height: 600 } }], ['on a touch screen at 1024 × 768', true, { viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true }]];
                const count = firstSet(many).length;
                const off = [];
                const tallies = [];
                for (const [where, touch, options] of others) {
                    const context = await browser.newContext(options);
                    const p = await context.newPage();
                    try {
                        const hover = await p.evaluate(() => matchMedia('(hover: hover)').matches);
                        if (hover === touch) off.push(`${where}: this context ${hover ? 'can' : 'cannot'} hover`);
                        const tried = await tryThirds(p, touch, addressOf(many), 0, [0, Math.floor(count / 2), count - 1], [...row, ...beside]);
                        off.push(...tried.off.map(o => `${where}: ${o}`));
                        tallies.push(tried.tally);
                        // Where the chevrons are at this width: on the photo from 900px, under it below.
                        const onPhoto = await p.evaluate(() => { const s = document.querySelector('project-slides .slide.current'); const f = s.querySelector('.frame').getBoundingClientRect(); return [...s.querySelectorAll('.arrow')].map(a => a.getBoundingClientRect()).every(r => r.top >= f.top - 0.5 && r.bottom <= f.bottom + 0.5); });
                        if (onPhoto !== options.viewport.width >= WIDE) off.push(`${where}: the chevrons are ${onPhoto ? 'on' : 'not on'} the photo`);
                    } catch (e) { off.push(`${where} stopped: ${String(e.message).split('\n')[0]}`); }
                    await context.close();
                }
                const t = tallies.length ? sum(tallies) : { points: 0, steps: 0, opens: 0, photo: 0, chevron: 0, beside: 0 };
                check(`3. the photo's thirds at the other layout for each pointer, with a mouse at 800 × 600 (below 900px, the chevrons under the photo) and on a touch screen at 1024 × 768 (from 900px, the chevrons on the photo): the left third steps back, the right third steps on, the middle, or a side third that leads nowhere, opens that photo in the full view and steps nothing, in the middle of each third and on the whole pixel nearest either side of each of the two borders between the thirds, within ${NEAR[1]}px of it (${many.data.slug}, photos 1, ${Math.floor(count / 2) + 1} and ${count} of ${count}; ${told(t)}, ${t.beside} of them beside a border)`,
                    off.length === 0 && tallies.length === others.length && tallies.every(y => y.points === 3 * (row.length + beside.length) && y.steps > 0 && y.opens > 0 && y.beside === 3 * beside.length),
                    others.flatMap(([where]) => off.filter(o => o.startsWith(where)).slice(0, 2)).join(' | '));
            }
            // What is never a step: a click on a side third with ctrl, cmd, shift or alt held, or with the middle button (the
            // browser's own, and the full view opens for none of them either), and a click made without a pointer, as Enter or the
            // space bar makes one on a button (detail 0; made here by a script on the photo's right third). The keyboard still
            // steps where it always did: Enter on a chevron's button, and the left and right arrow keys, each one photo, opening
            // nothing. On a touch screen the chevrons under the photo still step when tapped. On a middle photo of the set with the
            // most photos.
            if (many && firstSet(many).length > 2) {
                const never = [];
                const count = firstSet(many).length;
                const i = Math.floor(count / 2);
                const context = await browser.newContext({ viewport: { width: 1366, height: 710 } });
                const p = await context.newPage();
                try {
                    await ready(p, addressOf(many), 0);
                    await p.evaluate((i) => document.querySelector('project-slides').goTo(i), i);
                    const still = (r) => r.after.at[0] === i && r.after.open === 0 && r.after.views === r.before.views;
                    for (const share of [1 / 6, 5 / 6]) {
                        const spot = await spotOf(p, 0, share, 0.25);
                        for (const key of ['Control', 'Meta', 'Shift', 'Alt']) {
                            await p.keyboard.down(key);
                            const r = await press(p, false, spot.x, spot.y);
                            await p.keyboard.up(key);
                            await p.evaluate(() => getSelection().removeAllRanges());
                            if (!r.came || !still(r) || r.after.last.prevented) never.push(`${key} with a click ${Math.round(share * 100)}% across: photo ${r.after.at[0] + 1}, ${r.after.open} full view open${r.after.last?.prevented ? ', the click prevented' : ''}`);
                        }
                        const r = await press(p, false, spot.x, spot.y, { button: 'middle' });
                        if (!r.came || !still(r) || r.after.last.type !== 'auxclick') never.push(`the middle button ${Math.round(share * 100)}% across: photo ${r.after.at[0] + 1}, ${r.after.open} full view open`);
                        // A click without a pointer: no step. (It is left to the full view like any click the set does not take.)
                        const before = await read(p);
                        await p.evaluate(([x, y]) => document.querySelector('project-slides .slide.current .frame').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, composed: true, view: window, clientX: x, clientY: y, detail: 0, button: 0 })), [spot.x, spot.y]);
                        const after = await read(p);
                        if (after.clicks !== before.clicks + 1 || after.at[0] !== i || after.last.prevented) never.push(`a click without a pointer ${Math.round(share * 100)}% across: photo ${after.at[0] + 1}${after.last?.prevented ? ', prevented' : ''}`);
                        await shut(p);
                    }
                    // The keyboard.
                    const at = () => p.evaluate(() => [document.querySelector('project-slides').state.index, document.querySelectorAll('.pswp').length, window.__views].join());
                    const views = (await read(p)).views;
                    const keyed = [];
                    await p.focus(`${top} .current .next`);
                    await p.keyboard.press('Enter');
                    keyed.push(await at());
                    await p.focus(`${top} .current .prev`);
                    await p.keyboard.press('Enter');
                    keyed.push(await at());
                    await p.evaluate(() => document.activeElement?.blur());
                    await p.keyboard.press('ArrowRight');
                    keyed.push(await at());
                    await p.keyboard.press('ArrowLeft');
                    keyed.push(await at());
                    const wantKeyed = [i + 1, i, i + 1, i].map(k => [k, 0, views].join());
                    if (keyed.join(' ') !== wantKeyed.join(' ')) never.push(`the keyboard (Enter on "next", Enter on "previous", the right key, the left key; photo, full views open, full views ever): ${keyed.join(' ')}, not ${wantKeyed.join(' ')}`);
                } catch (e) { never.push(`stopped: ${String(e.message).split('\n')[0]}`); }
                await context.close();
                // A touch screen: the chevrons under the photo.
                const tcontext = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
                const tp = await tcontext.newPage();
                try {
                    await ready(tp, addressOf(many), 0);
                    await tp.evaluate((i) => document.querySelector('project-slides').goTo(i), i);
                    const tapped = [];
                    for (const name of ['next', 'prev']) {
                        const c = await tp.evaluate((name) => { const r = document.querySelector(`project-slides .slide.current .${name}`).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, name);
                        const r = await press(tp, true, c[0], c[1]);
                        tapped.push([r.after.at[0], r.after.open, r.after.views - r.before.views].join());
                    }
                    if (tapped.join(' ') !== `${i + 1},0,0 ${i},0,0`) never.push(`on a touch screen a tap on "next", then on "previous" under the photo: ${tapped.join(' ')}, not ${i + 1},0,0 ${i},0,0`);
                } catch (e) { never.push(`touch stopped: ${String(e.message).split('\n')[0]}`); }
                await tcontext.close();
                check(`3. never a step: a click on a photo's left or right third with ctrl, cmd, shift or alt held or with the middle button neither steps nor opens the full view, and a click made without a pointer (detail 0, as the keyboard makes one) steps nothing; the keyboard still steps, one photo each and opening nothing: Enter on a chevron's button, the right and left arrow keys; and on a touch screen a tap on a chevron under the photo (${many.data.slug}, photo ${i + 1} of ${count}; 1366 × 710, 390 × 844)`, never.length === 0, never.slice(0, 4).join(' | '));
            }
        }
        // The page as the server sent it, parsed again in the page: is the document still that?
        const asSent = () => page.evaluate(async () => {
            const sent = new DOMParser().parseFromString(await (await fetch(location.pathname)).text(), 'text/html');
            return sent.body.innerHTML === document.body.innerHTML && sent.head.innerHTML === document.head.innerHTML;
        });
        if (single) {
            await page.goto(`${base}/projects/${single.data.slug}/`);
            await page.waitForTimeout(150);
            const lone = await page.evaluate(() => ({ arrows: document.querySelectorAll('project-slides .arrow').length, dots: document.querySelectorAll('.dot').length, slides: document.querySelectorAll('project-slides .slide').length, scripts: [...document.scripts].map(s => s.src.split('/').pop()).join(), defined: Boolean(customElements.get('project-slides')) }));
            check('3. a project with one photo has no chevrons and no dots, and no script but gallery.js: its photo is the server\'s HTML', lone.arrows === 0 && lone.dots === 0 && lone.slides === 1 && lone.scripts === 'gallery.js' && !lone.defined, JSON.stringify(lone));
        }

        // 3. the full view (client/gallery.js, PhotoSwipe's core): one click on a photo's middle opens it over the page, on a
        // dark ground, alone (6 Dec 2026, the owner: "no dots", "no captions", "try the dark semi-transparent background"), as
        // large as the window allows and its file has pixels for; it steps through the set and the page's set follows; the page
        // behind it does not move; Escape, the close button and a click beside the picture close it; focus goes in, stays
        // in and comes back. Read in the page, at rest (viewRest), never after a fixed time.
        // What the page shows of a set's photos, for what the full view must show of them.
        const pagePhotos = (page, sel = 'project-slides:first-of-type') => page.evaluate((sel) => {
            const probe = document.createElement('i');
            probe.style.cssText = 'position: absolute; color: var(--caption);';
            document.body.append(probe);
            const color = getComputedStyle(probe).color;
            probe.remove();
            const root = document.querySelector(sel);
            return [...root.querySelectorAll('.frame, picture[data-zoom]')].map((f, i, all) => {
                const img = f.querySelector('img');
                const cap = f.closest('figure, .slide')?.querySelector('figcaption, .caption');
                return { width: Number(img.getAttribute('width')), height: Number(img.getAttribute('height')), alt: img.alt, caption: cap ? cap.textContent.replace(/\s+/g, ' ').trim() : '', count: all.length, color };
            });
        }, sel);
        if (many && firstSet(many).length > 2) {
            await page.setViewportSize({ width: 1366, height: 710 });
            await page.goto(`${base}/projects/${many.data.slug}/`);
            await slidesReady(page);
            const want = await pagePhotos(page);
            const count = want.length;
            await page.click(`${top} .current .frame`);
            await viewRest(page);
            const opened = await page.evaluate(fullView);
            const ground = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
            // The ground from its pixels too (6 Dec 2026, the owner: "try the dark semi-transparent background"): beside the picture,
            // over a strip of the page that is plain ground (the page's 34px of right padding, under the header and the close cross
            // and above the right arrow), black at 0.8 over #f2f2f2 is 48 or 49 on every channel, every pixel of the strip. The
            // pointer is put on the ground beside the picture first, clear of the strip and of the controls.
            await page.mouse.move(opened.img ? Math.min(1366 - 60, opened.img.right + 40) : 1300, 600);
            const strip = await coloursOf(page, { x: 1366 - 30, y: 100, width: 26, height: 200 });
            const lit = strip.filter(c => !viewDark(c));
            const dark = strip.length > 0 && lit.length === 0;
            check(`3. one click on a photo's middle opens it in the full view at once, in the window and not the whole screen (nothing is the fullscreen element), over the page and appended to <body>: the photo that was clicked, whole and alone, as large as its room allows, in the middle of the window, 56px from the window's sides (room for the arrows) and 24px from its top and bottom; no dot, no caption and no word under it or anywhere in the view, which holds nothing but PhotoSwipe's own parts; on black at 0.8, by its computed style and by its pixels (beside the picture over the plain page every pixel rgb(48 or 49, …)); the set on the page does not move and nothing is selected (${many.data.slug}, 1366 × 710)`,
                !opened.full && opened.open === 1 && opened.parent === 'body' && opened.index === 0 && opened.alt === want[0].alt && opened.page === 0 && opened.loaded && opened.bg === `${VIEW.bg} ${VIEW.ground}` && dark && ground === VIEW.ink && opened.rootGround === ground && opened.selected === '' && viewOff(opened, want[0]) === '', `${viewOff(opened, want[0])} ${JSON.stringify({ full: opened.full, open: opened.open, parent: opened.parent, index: opened.index, alt: opened.alt, page: opened.page, bg: opened.bg, strip: lit.slice(0, 4) })}`);
            // The close button on the ground in the window's upper right corner (round 9: always beside the picture, never on it):
            // from 900px its cross in the arrows' column, 22px down (round 13), and from 900px the arrows at the window's edges; the
            // cross and the arrows in the page's ground colour, fully opaque, with no edge (6 Dec 2026, the owner: 'an "X" / Esc to
            // leave lightbox (color: slightly off-white)', "some arrows on screen (color: slightly off-white)"; --link from 3 Dec
            // until then), by their computed style and by their pixels: in the box of each drawing some pixels are rgb(242, 242,
            // 242) and every other one is the ground or a grey between the two.
            const cross = opened.crossBox;
            const cornered = Boolean(cross) && Math.abs((cross.left + cross.right) / 2 - (opened.arrows[1].box.left + opened.arrows[1].box.right) / 2) <= 1 && Math.abs((cross.top + cross.bottom) / 2 - 22) <= 1 && cross.left > opened.img.right;
            const around = (b) => ({ x: Math.floor(b.left) - 2, y: Math.floor(b.top) - 2, width: Math.ceil(b.width) + 5, height: Math.ceil(b.height) + 5 });
            const drawn = [cross ? inkOff(await coloursOf(page, around(cross)), 'the cross') : 'no cross', opened.arrows[1]?.drawing ? inkOff(await coloursOf(page, around(opened.arrows[1].drawing)), 'the right arrow') : 'no right arrow'].filter(Boolean);
            check('3. the full view is a dialog (aria-modal) named after the photo, with keyboard focus inside it; its only controls are "Close", a thin cross in the window\'s upper right corner, from 900px its centre 22px down and on the right arrow\'s centre line, and the arrows "Previous image" and "Next image" (none before the first photo), from 900px at the window\'s edges; the cross and the arrows drawn in the page\'s ground colour, rgb(242, 242, 242), fully opaque, with no edge, by their computed style and by their pixels; no dots and nothing of their kind, no caption, no zoom button, no counter',
                opened.role === 'dialog' && opened.modal === 'true' && opened.label === want[0].alt && opened.focusIn && opened.close?.[0] === 'Close' && opened.close?.[1] && opened.close?.[2] === `${VIEW.ink} | none | 1` && cornered && !opened.zoomButton && !opened.counter
                && opened.arrows[0]?.label === 'Previous image' && !opened.arrows[0].shown && opened.arrows[1]?.label === 'Next image' && opened.arrows[1].shown && opened.arrows[1].look === `${VIEW.ink} | none | 1` && ground === VIEW.ink && drawn.length === 0 && opened.dotLike.length === 0 && opened.captionLike.length === 0 && opened.extras.length === 0, `${drawn.join('; ')} ${JSON.stringify({ role: opened.role, modal: opened.modal, label: opened.label, focus: opened.focus, close: opened.close, cross, zoom: opened.zoomButton, counter: opened.counter, arrows: opened.arrows, dots: opened.dotLike, captions: opened.captionLike, extras: opened.extras })}`);
            // It steps through the set by its arrows, its thirds and the arrow keys, and the page's set follows; every photo of the
            // set is shown alone, as large as fits, in the middle of the window, under its own name (6 Dec 2026, the owner: "no dots",
            // "no captions"; until then a click on a dot stepped too, and each photo had its caption and the dots under it).
            const steps = [];
            const step = async (how, act, at) => {
                // A step that closes the view or cannot be taken is a failure, and the view is opened again on the page's photo.
                try { await act(); } catch (e) { steps.push(`${how}: ${String(e.message).split('\n')[0]}`); }
                if (!(await page.evaluate(fullView)).open) {
                    steps.push(`${how}: the view closed`);
                    await page.click(`${top} .current .frame`);
                }
                await viewRest(page);
                const v = await page.evaluate(fullView);
                const off = viewOff(v, want[at]);
                if (v.open !== 1 || v.index !== at || v.alt !== want[at].alt || v.label !== want[at].alt || v.page !== at || off) steps.push(`${how}: photo ${v.index + 1} (the page's set on ${v.page + 1}), not ${at + 1}${off ? `; ${off}` : ''}`);
                return v;
            };
            await step('the right arrow key', () => page.keyboard.press('ArrowRight'), 1);
            await step('a click in the picture\'s right third', () => thirdClick(page, 5 / 6), 2);
            await step('a click in the picture\'s left third', () => thirdClick(page, 1 / 6), 1);
            await step('Enter on "Next image"', async () => { await page.focus('.pswp__button--arrow--next', { timeout: 3000 }); await page.keyboard.press('Enter'); }, 2);
            await step('Enter on "Previous image"', async () => { await page.focus('.pswp__button--arrow--prev', { timeout: 3000 }); await page.keyboard.press('Enter'); }, 1);
            await step('the left arrow key', () => page.keyboard.press('ArrowLeft'), 0);
            for (let at = 1; at < count; at++) await step(`the right arrow key to photo ${at + 1}`, () => page.keyboard.press('ArrowRight'), at);
            for (let at = count - 2; at >= 2; at--) await step(`the left arrow key to photo ${at + 1}`, () => page.keyboard.press('ArrowLeft'), at);
            const captions = want.filter(w => w.caption).length;
            check(`3. the full view steps through the set, and the page's set follows: the arrow keys, a click in the picture's left or right third and Enter on its arrows each show that photo alone, as large as fits, in the middle of the window, under its own name, with no dots and no caption, whatever the page has under that photo; every photo of the set so (${count} photos, ${captions} with a caption on the page)`, steps.length === 0 && viewOff(opened, want[0]) === '', [viewOff(opened, want[0]), ...steps].filter(Boolean).join(' | '));
            // From the keyboard: Tab goes round the close button and the arrows and nothing else (no dot: until 6 Dec 2026 the
            // current dot was a stop), and stays in the full view; on each, Home and End move neither the full view nor the page's
            // set nor the page. Each stop shows its focus ring round its drawing, 2px in the page's ground colour, 6px off (the
            // owner's off-white; --link until then), by its computed style, and the close button's by its pixels too: in the
            // square round the cross that holds the ring, far more pixels are rgb(242, 242, 242) than the cross alone has (its
            // 18 here; the ring adds about 100, of which 60 are asked for), and no pixel is another colour than that, the ground
            // or a grey between the two.
            const tabs = [];
            const homed = [];
            const rings = [];
            const was = await page.evaluate(fullView);
            for (let i = 0; i < 6; i++) {
                await page.keyboard.press('Tab');
                tabs.push(await page.evaluate(() => (document.activeElement?.closest('.pswp') ? document.activeElement.getAttribute('aria-label') || document.activeElement.className : `outside: ${document.activeElement?.localName}`)));
                {
                    const ring = await page.evaluate(() => { const b = document.activeElement; const svg = b?.matches?.('.pswp__button:focus-visible') ? b.querySelector('svg') : null; const s = svg ? getComputedStyle(svg) : null; const r = svg?.getBoundingClientRect(); return s ? { ring: [s.outlineStyle, s.outlineWidth, s.outlineColor, s.outlineOffset].join(' '), own: getComputedStyle(b).outlineStyle, box: { left: r.left, top: r.top, width: r.width, height: r.height } } : null; });
                    if (!ring || ring.ring !== `solid 2px ${VIEW.ink} 6px` || ring.own !== 'none') rings.push(`${tabs.at(-1)}: ${JSON.stringify(ring)}`);
                    else if (tabs.at(-1) === 'Close' && !rings.includes('seen')) {
                        const round = await coloursOf(page, { x: Math.floor(ring.box.left) - 9, y: Math.floor(ring.box.top) - 9, width: Math.ceil(ring.box.width) + 18, height: Math.ceil(ring.box.height) + 18 });
                        const lit = round.filter(viewInk).reduce((sum, c) => sum + c[3], 0);
                        const odd = inkOff(round, 'the ring round the cross');
                        if (lit < 60 || odd) rings.push(`Close: ${lit} pixels of the ring's colour round the cross${odd ? `; ${odd}` : ''}`);
                        else rings.push('seen');
                    }
                }
                for (const key of ['Home', 'End']) {
                    await page.keyboard.press(key);
                    await viewRest(page);
                    const v = await page.evaluate(fullView);
                    if (v.index !== was.index || v.page !== was.page || v.y !== was.y) homed.push(`${key} on ${tabs.at(-1)}: photo ${v.index + 1}, the page's set on ${v.page + 1}, the page at ${v.y}`);
                }
            }
            const named = [...new Set(tabs)].sort().join(', ');
            const ringed = rings.filter(x => x !== 'seen');
            check('3. from the keyboard the full view\'s tab stops are the close button and the arrows and no other (no dot), and Tab stays in it; each shows its focus ring round its drawing, 2px in the page\'s ground colour, 6px off, by its computed style, and the close button\'s by its pixels; Home and End on any of them move neither the photo nor the page\'s set nor the page',
                homed.length === 0 && tabs.every(t => !t.startsWith('outside')) && named === 'Close, Next image, Previous image' && ringed.length === 0 && rings.includes('seen'), `${[...homed, ...ringed].join(' | ')} Tab: ${tabs.join(', ')}${rings.includes('seen') ? '' : '; the close button\'s ring was not read from the pixels'}`);
            // No dots to take the keys (6 Dec 2026, the owner: "no dots"; until then, with a dot focused, the arrow keys moved along
            // the dots, End and Home went to the last and the first photo, and focus stayed on the current dot). With keyboard
            // focus on the close button: the right and left arrow keys step the view and the page's set with it (the owner: "arrow
            // keys navigate"), End and Home move nothing, focus stays on the close button, each photo is shown alone, and the page
            // behind does not move.
            {
                const keyed = [];
                await page.focus('.pswp__button--close');
                const start = (await page.evaluate(fullView));
                const onClose = async (key, at) => {
                    await page.keyboard.press(key);
                    await viewRest(page);
                    const v = await page.evaluate(fullView);
                    const focused = await page.evaluate(() => document.activeElement?.matches('.pswp__button--close') ?? false);
                    const off = viewOff(v, want[at]);
                    if (v.open !== 1 || v.index !== at || v.page !== at || !focused || v.y !== start.y || off) keyed.push(`${key}: photo ${v.index + 1}, the page's set on ${v.page + 1}, focus ${focused ? 'on the close button' : `on ${v.focus}`}, not ${at + 1}${off ? `; ${off}` : ''}`);
                };
                // On the second photo, which has one before it and one after it (the set has three or more), so that End and Home
                // would each show.
                for (let k = start.index; k > 1; k--) await onClose('ArrowLeft', k - 1);
                for (let k = start.index; k < 1; k++) await onClose('ArrowRight', k + 1);
                await onClose('End', 1);
                await onClose('Home', 1);
                await onClose('ArrowRight', 2);
                await onClose('ArrowLeft', 1);
                check(`3. the full view has no dots to take the keys: with keyboard focus on the close button the right and left arrow keys step the view and the page's set with it, End and Home move nothing (from a dot they went to the last and the first photo until 6 Dec 2026), focus stays on the close button, each photo is shown alone, and the page behind stays where it is (on photo 2 of ${count})`, keyed.length === 0 && start.open === 1, keyed.join(' | '));
            }
            // The page behind does not move.
            const before = await page.evaluate(fullView);
            await page.evaluate(() => document.querySelector('.pswp').focus());
            for (const key of ['PageDown', 'End', 'Space', 'ArrowDown', 'PageUp', 'Home', 'ArrowUp']) await page.keyboard.press(key);
            await page.mouse.move(683, 300);
            await page.mouse.wheel(0, 600);
            await rest(page);
            const behind = await page.evaluate(fullView);
            check('3. while the full view is open, Page Down, Page Up, Home, End, the space bar, the up and down arrows and the wheel leave the page behind it as it is: the same place, the same photo, the full view open on it',
                behind.open === 1 && behind.y === before.y && behind.page === before.page && behind.index === before.index && behind.focusIn, JSON.stringify({ y: [before.y, behind.y], page: [before.page, behind.page], index: [before.index, behind.index], focus: behind.focus }));
            // Every way to close it: Escape, the close button, a click beside the picture. Each time on photo 3, which the
            // page's set is then on; the page where it was; Tab goes on from that photo, not from the top of the page.
            const closes = [];
            for (const how of ['Escape', 'the close button', 'a click beside the picture']) {
                if (!(await page.evaluate(fullView)).open) { await page.click(`${top} .current .frame`); await viewRest(page); }
                for (let k = 0; k < 6 && (await page.evaluate(fullView)).index !== 2; k++) {
                    await page.keyboard.press((await page.evaluate(fullView)).index < 2 ? 'ArrowRight' : 'ArrowLeft');
                    await viewRest(page);
                }
                const was = await page.evaluate(fullView);
                if (how === 'Escape') await page.keyboard.press('Escape');
                else if (how === 'the close button') await page.click('.pswp__button--close');
                else await page.mouse.click(Math.max(5, was.img.left / 2), was.img.top + was.img.height / 2);
                const gone = await viewGone(page);
                const screenLeft = await page.waitForFunction(() => !document.fullscreenElement, null, { timeout: 3000 }).then(() => true, () => false);
                const after = await page.evaluate(fullView);
                const shown = await page.evaluate(() => [...document.querySelectorAll('project-slides:first-of-type .slide')].findIndex(s => s.getClientRects().length));
                await page.keyboard.press('Tab');
                const tabbed = await page.evaluate(() => (document.activeElement?.closest('project-slides:first-of-type .slide.current') ? 'that photo\'s chevron' : document.activeElement?.closest('.project-head') ? 'the header' : document.activeElement?.localName));
                if (was.full || !screenLeft || !gone || after.page !== 2 || shown !== 2 || after.y !== was.y || tabbed !== 'that photo\'s chevron') closes.push(`${how}: ${was.full ? 'on the whole screen' : 'in the window'}, ${screenLeft ? 'nothing fullscreen after' : 'something fullscreen after'}, ${gone ? 'closed' : 'still open'}, the set on photo ${after.page + 1} (${shown + 1} shown), at ${after.y}, Tab to ${tabbed}`);
                await page.keyboard.press('Shift+Tab');
                if (!gone) { await page.keyboard.press('Escape'); await viewGone(page); }
            }
            check('3. Escape, the close button and a click on the ground beside the picture each close the full view, which filled the window and not the screen, into the photo it showed, nothing fullscreen after: the page\'s set is on that photo, the page where it was, and Tab goes on from that photo, not from the top of the page', closes.length === 0, closes.join(' | '));
            // The full view never asks for the whole screen (2 Dec 2026, the owner: "not full screen mac, just make it fill the
            // browser window"; it asked for it on opening, from round 3 of that day until this): every call of requestFullscreen()
            // is counted in the page, and the full view is opened, stepped and closed.
            {
                const ctx = await browser.newContext({ viewport: { width: 1366, height: 710 } });
                await ctx.addInitScript(() => {
                    window.__asked = 0;
                    const own = Element.prototype.requestFullscreen;
                    Element.prototype.requestFullscreen = function (...args) { window.__asked++; return own.apply(this, args); };
                });
                const p = await ctx.newPage();
                const errors = [];
                p.on('pageerror', e => errors.push(e.message));
                await p.goto(`${base}/projects/${many.data.slug}/`);
                await slidesReady(p);
                await p.click(`${top} .current .frame`);
                await viewRest(p);
                const v = await p.evaluate(fullView);
                await p.keyboard.press('ArrowRight');
                await viewRest(p);
                await p.keyboard.press('Escape');
                const gone = await viewGone(p);
                const after = await p.evaluate(() => ({ asked: window.__asked, full: Boolean(document.fullscreenElement) }));
                await ctx.close();
                check('3. the full view asks for no fullscreen and none is on: it fills the window, as large as the window allows, opened, stepped and closed without a call of requestFullscreen() and with no error',
                    v.open === 1 && !v.full && viewOff(v, want[0]) === '' && gone && after.asked === 0 && !after.full && errors.length === 0, JSON.stringify({ open: v.open, full: v.full, off: viewOff(v, want[0]), gone, after, errors }));
            }
            // The full view fades in and out at its final size and place (2 Dec 2026, the owner, of the picture travelling out of
            // the page's photo while it grew: "it translates in a sort of genie kinda way. is that better than just popping it up?"):
            // every frame of the opening and of the closing is read in the page. From the first frame in which the view shows
            // (its root's opacity over 0.01), the picture's box is its final one (within 1px; the page's own file stands in for
            // the sharper one until it loads), and only the opacity changes; the opening ends within VIEW.fade ms of its first
            // shown frame (and one frame), the closing within that of the click, both through frames between 0.05 and 0.95.
            // Under reduced motion neither fades: no frame of either is between.
            {
                const faded = [];
                for (const reducedMotion of ['no-preference', 'reduce']) {
                    const ctx = await browser.newContext({ viewport: { width: 1366, height: 710 }, reducedMotion });
                    const p = await ctx.newPage();
                    await p.goto(`${base}/projects/${many.data.slug}/`);
                    await slidesReady(p);
                    await p.hover(`${top} .current .frame`);
                    await p.waitForFunction(() => document.querySelector('link[href="/lib/vendor/photoswipe.css"]'), null, { timeout: 5000 }).catch(() => {});
                    await p.evaluate(() => {
                        window.__frames = [];
                        const tick = () => {
                            const root = document.querySelector('.pswp');
                            const img = root && [...root.querySelectorAll('.pswp__item[aria-hidden="false"] img.pswp__img')].pop();
                            const b = img?.getBoundingClientRect();
                            window.__frames.push({ t: performance.now(), open: Boolean(root), opacity: root ? Number(getComputedStyle(root).opacity) : 0, box: b ? [b.left, b.top, b.width, b.height] : null });
                            requestAnimationFrame(tick);
                        };
                        requestAnimationFrame(tick);
                    });
                    const frames = () => p.evaluate(() => window.__frames.splice(0));
                    await p.click(`${top} .current .frame`);
                    await viewRest(p);
                    await p.waitForTimeout(150);
                    const opening = (await frames()).filter(f => f.open);
                    const end = opening.at(-1)?.box;
                    const t0 = await p.evaluate(() => performance.now());
                    await p.mouse.click(5, 355);
                    const gone = await viewGone(p);
                    await p.waitForTimeout(100);
                    const closing = (await frames()).filter(f => f.t >= t0);
                    await ctx.close();
                    const how = reducedMotion === 'reduce' ? 'under reduced motion' : '';
                    const moved = (list) => list.filter(f => f.open && f.opacity > 0.01 && (!f.box || !end || f.box.some((v, i) => Math.abs(v - end[i]) > 1)));
                    const between = (list) => list.filter(f => f.open && f.opacity > 0.05 && f.opacity < 0.95).length;
                    const shown = opening.filter(f => f.opacity > 0.01);
                    const done = opening.find(f => f.opacity >= 0.999);
                    const shut = closing.find(f => !f.open);
                    const said = `${how} opening: ${between(opening)} frames fading, ${moved(opening).length} off the final box ${JSON.stringify(moved(opening)[0] ?? null)}, ${done && shown[0] ? Math.round(done.t - shown[0].t) : '?'}ms; closing: ${gone ? 'closed' : 'still open'}, ${between(closing)} frames fading, ${moved(closing).length} off the box, ${shut ? Math.round(shut.t - t0) : '?'}ms`;
                    if (!end || !shown.length || !done || moved(opening).length || moved(closing).length || !gone || !shut) faded.push(said);
                    else if (reducedMotion === 'reduce' ? between(opening) + between(closing) > 0 : between(opening) < 3 || between(closing) < 3 || done.t - shown[0].t > VIEW.fade + 20 || shut.t - t0 > VIEW.fade + 120) faded.push(said);
                }
                check(`3. the full view fades in on opening and out on closing (here by a click on the ground beside the picture) at its final size and place: from the first frame it shows, its picture's box is its final one and only the opacity changes, in about ${VIEW.fade}ms either way; under reduced motion it neither fades nor moves (${many.data.slug}, 1366 × 710)`, faded.length === 0, faded.join(' | '));
            }
            // The window changes size while the full view opens (2 Dec 2026, the owner, in a real browser whose switch to the whole
            // screen, asked for on opening until round 5, landed inside the opening: "the image opens large but off center ... and the
            // proceeding image is partially in the frame"; a window resized or a phone turned does the same). The race is made here by
            // resizing the window: inside the opening animation, just after it, and at rest,
            // each to another size. At rest the picture is as large as the new window allows, in the middle of it to the pixel, the
            // side that limits it on its margin, nothing under it, and no other slide's picture is in the window.
            {
                const raced = [];
                const sizes = { inside: { width: 1800, height: 1000 }, after: { width: 1000, height: 800 }, rest: { width: 1500, height: 650 } };
                for (const [when, size] of Object.entries(sizes)) {
                    const ctx = await browser.newContext({ viewport: { width: 1366, height: 710 } });
                    await ctx.addInitScript(() => { delete Element.prototype.requestFullscreen; });
                    const p = await ctx.newPage();
                    await p.goto(`${base}/projects/${many.data.slug}/`);
                    await slidesReady(p);
                    await p.hover(`${top} .current .frame`);
                    await p.waitForFunction(() => document.querySelector('link[href="/lib/vendor/photoswipe.css"]'), null, { timeout: 5000 }).catch(() => {});
                    await p.click(`${top} .current .frame`);
                    await p.waitForSelector('.pswp');
                    if (when === 'after') await p.waitForFunction(() => { const r = document.querySelector('.pswp'); return r && getComputedStyle(r).opacity === '1'; }, null, { timeout: 3000, polling: 'raf' }).catch(() => {});
                    if (when === 'rest') await viewRest(p);
                    const opening = await p.evaluate(() => Number(getComputedStyle(document.querySelector('.pswp')).opacity) < 1 || Boolean(document.querySelector('.pswp--animating, .pswp .pswp__img--placeholder')));
                    await p.setViewportSize(size);
                    await viewRest(p);
                    const v = await p.evaluate(fullView);
                    v.others = await p.evaluate(() => {
                        const vw = document.documentElement.clientWidth;
                        return [...document.querySelectorAll('.pswp__item')].filter(it => it.getAttribute('aria-hidden') !== 'false').map(it => [...it.querySelectorAll('img.pswp__img')].pop()?.getBoundingClientRect()).filter(r => r && r.right > 0.5 && r.left < vw - 0.5).length;
                    });
                    await ctx.close();
                    const off = viewOff(v, want[0]);
                    v.cur = v.img;
                    const [w, h] = [want[0].width * viewFit(v, want[0]), want[0].height * viewFit(v, want[0])];
                    const ok = off === '' && v.others === 0;
                    if (!ok) raced.push(`${when}${when === 'inside' ? ` (opening: ${opening})` : ''}: in ${v.vw} × ${v.vh} the picture ${v.cur ? `${v.cur.width.toFixed(1)} × ${v.cur.height.toFixed(1)} at ${v.cur.left.toFixed(1)}, ${v.cur.top.toFixed(1)}` : 'missing'}, not ${w.toFixed(1)} × ${h.toFixed(1)} centred: ${off}; ${v.others} other slide(s) in the window`);
                }
                check(`3. a window that changes size while the full view opens (inside the opening animation, just after it, and at rest, each to another size: ${Object.values(sizes).map(z => `${z.width} × ${z.height}`).join(', ')}) leaves the picture as large as its room in the new window allows, in the middle of it, alone, nothing under it, and no other slide in it`, raced.length === 0, raced.join(' | '));
            }
            // The controls stay (3 Dec 2026, the owner: "no it can go back to what it was"; from 2 Dec they faded after 3 seconds
            // without interaction, "maybe dots, caption and x fade until you're interacting?"): with the pointer resting on the picture
            // and nothing else happening, well past the old 3 seconds (4.5s, measured in the page from the opening's end), the close
            // button and the arrow still show, fully opaque, and each still takes a click at its middle; they are all the controls
            // there are (6 Dec 2026, the owner: "no dots", "no captions": nothing of either is in the view, then or later). On a
            // touch screen a tap on the picture hides them and the next shows them, PhotoSwipe's own tap; hidden they take no tap.
            {
                const stay = [];
                const ctx = await browser.newContext({ viewport: { width: 1366, height: 710 } });
                const p = await ctx.newPage();
                const look = () => p.evaluate(() => {
                    const root = document.querySelector('.pswp');
                    const hit = (el) => { const r = el?.getBoundingClientRect(); if (!r || !r.width) return false; const at = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return Boolean(at && el.contains(at)); };
                    const close = root?.querySelector('.pswp__button--close');
                    const next = root?.querySelector('.pswp__button--arrow--next');
                    return {
                        shown: Boolean(root?.classList.contains('pswp--ui-visible')),
                        opacity: [close?.closest('.pswp__top-bar'), next].map(el => (el ? getComputedStyle(el).opacity : '')).join(' '),
                        hits: [hit(close), hit(next)].join(' '),
                        // The controls PhotoSwipe shows and hides together: the top bar with the close button, and the two arrows.
                        controls: root ? [...root.querySelectorAll('.pswp__hide-on-close')].map(el => (el.classList.contains('pswp__top-bar') ? 'bar' : el.getAttribute('aria-label') ?? el.className)).join(', ') : '',
                        under: document.querySelectorAll('.pswp .dot, .pswp .dots, .gallery-under, .gallery-caption, .gallery-measure').length,
                    };
                });
                try {
                    await p.goto(`${base}/projects/${many.data.slug}/`);
                    await slidesReady(p);
                    await p.mouse.move(683, 300);
                    await p.click(`${top} .current .frame`);
                    await viewRest(p);
                    const opened = await look();
                    await p.evaluate(() => { window.__opened = performance.now(); });
                    await p.waitForFunction(() => performance.now() - window.__opened > 4500, null, { timeout: 10000, polling: 100 });
                    const later = await look();
                    for (const [when, v] of [['on opening', opened], ['4.5s later', later]]) {
                        if (!v.shown || v.opacity !== '1 1' || v.hits !== 'true true' || v.controls !== 'bar, Previous image, Next image' || v.under !== 0) stay.push(`${when}: ${JSON.stringify(v)}`);
                    }
                } catch (e) { stay.push(`stopped: ${String(e.message).split('\n')[0]}`); }
                await ctx.close();
                const tctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
                const tp = await tctx.newPage();
                try {
                    await tp.goto(`${base}/projects/${many.data.slug}/`);
                    await slidesReady(tp);
                    const c = await tp.evaluate((sel) => { const r = document.querySelector(sel).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, `${top} .current .frame`);
                    await tp.touchscreen.tap(...c);
                    await viewRest(tp);
                    const ui = (want) => tp.waitForFunction((want) => document.querySelector('.pswp')?.classList.contains('pswp--ui-visible') === want, want, { timeout: 3000 }).then(() => true, () => false);
                    if (!(await ui(true))) stay.push('touch: not shown on opening');
                    const v = await tp.evaluate(fullView);
                    await tp.touchscreen.tap(v.img.left + v.img.width / 2, v.img.top + v.img.height / 2);
                    if (!(await ui(false))) stay.push('touch: a tap on the picture did not hide them');
                    const hidden = await tp.evaluate(() => { const close = document.querySelector('.pswp__button--close'); const r = close.getBoundingClientRect(); const at = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return Boolean(at && close.contains(at)); });
                    if (hidden) stay.push('touch: the hidden close button still takes a tap');
                    await tp.touchscreen.tap(v.img.left + v.img.width / 2, v.img.top + v.img.height / 2);
                    if (!(await ui(true))) stay.push('touch: the next tap did not show them');
                } catch (e) { stay.push(`touch stopped: ${String(e.message).split('\n')[0]}`); }
                await tctx.close();
                check(`3. the full view's controls do not fade: with the pointer resting on the picture, 4.5s after opening (the fade took 3s until 3 Dec 2026) the close button and the arrow still show, fully opaque, each taking a click, they and the other arrow all the controls there are, and no dot or caption has come under the picture; on a touch screen a tap on the picture hides them, hidden they take no tap, and the next tap shows them (${many.data.slug}, 1366 × 710 and 390 × 844)`,
                    stay.length === 0, stay.join(' | '));
            }
            // What had keyboard focus when the full view opened has it again when it closes. Opened by a click from a script:
            // a press of the mouse would itself take focus from the chevron.
            await page.focus(`${top} .current .next`);
            await page.evaluate(() => document.querySelector('project-slides:first-of-type .current .frame').click());
            await viewRest(page);
            const taken = await page.evaluate(fullView);
            await page.keyboard.press('Escape');
            await viewGone(page);
            const given = await page.evaluate(() => document.activeElement?.matches('project-slides:first-of-type .slide.current .next') ?? false);
            check('3. what had keyboard focus when the full view opened has it again when it closes', taken.open === 1 && taken.focusIn && given, `${taken.focus}, then ${given ? 'the chevron again' : await page.evaluate(() => document.activeElement?.localName)}`);
        }
        // A click on the middle of a photo of a later set opens the full view on that set: its photos, from that photo, and
        // stepping moves that set and no other; the view shows each photo alone, the one with a caption on the page and the one
        // without. It takes a page with two sets of several photos: the made-up one (madePage), on every run, and a project of
        // the content as well when it has one.
        {
            const later = async (p) => {
                const counts = setsOf(p).map(set => set.length);
                const pair = counts.map((n, i) => (n > 1 ? i : -1)).filter(i => i >= 0).slice(0, 2);
                await page.goto(addressOf(p));
                await slidesReady(page);
                const there = await page.evaluate(() => document.querySelectorAll('project-slides').length);
                if (there !== counts.length || pair.length < 2) return { pair, ok: false, said: `${p.data.slug}: ${there} slideshows on the page, ${counts.join(' + ') || 'no'} photos wanted` };
                const [, b] = pair;
                const alts = await page.evaluate((b) => [...document.querySelectorAll('project-slides')[b].querySelectorAll('img')].map(i => i.alt), b);
                await page.evaluate((b) => { const set = document.querySelectorAll('project-slides')[b]; set.scrollIntoView({ block: 'center', behavior: 'instant' }); }, b);
                await rest(page);
                const want = await pagePhotos(page, `project-slides:nth-of-type(${b + 1})`);
                await page.click(`project-slides:nth-of-type(${b + 1}) .current .frame`);
                await viewRest(page);
                const opened = await page.evaluate(fullView);
                await page.keyboard.press('ArrowRight');
                await viewRest(page);
                const moved = await page.evaluate(fullView);
                await page.keyboard.press('Escape');
                await viewGone(page);
                const at = await page.evaluate(() => [...document.querySelectorAll('project-slides')].map(el => el.state.index).join());
                const wantAt = counts.map((_, i) => (i === b ? 1 : 0)).join();
                const offs = [viewOff(opened, want[0]), viewOff(moved, want[1])];
                const shape = `a photo ${want[0].caption ? 'with' : 'without'} a caption on the page, then one ${want[1].caption ? 'with' : 'without'}`;
                // The made-up page's sets have a caption under their first photo and none under the others, and dots under each:
                // the view shows neither, for either photo (viewOff).
                const captioned = p !== madePage || (Boolean(want[0].caption) && !want[1].caption && want.length > 1);
                return { pair, shape, ok: offs.every(o => o === '') && captioned && opened.index === 0 && moved.index === 1 && opened.alt === alts[0] && moved.alt === alts[1] && opened.label === alts[0] && moved.label === alts[1] && at === wantAt, said: `${p.data.slug}: set ${b + 1} opened on "${opened.alt}" (photo ${opened.index + 1}), then "${moved.alt}" (photo ${moved.index + 1}), ${shape}; ${offs.filter(Boolean).join('; ') || 'as designed'}; the sets at ${at}, not ${wantAt}` };
            };
            await page.setViewportSize({ width: 1366, height: 710 });
            const own = published.find(p => setsOf(p).filter(set => set.length > 1).length > 1);
            const tried = madePage.error ? [{ pair: [], ok: false, said: `the made-up page could not be made: ${madePage.error}` }] : [await later(madePage)];
            if (own) tried.push(await later(own));
            check(`3. a click on the middle of a photo of a later set opens the full view on that set, from that photo, and stepping there moves that set and no other, the picture alone each time, with no dots and no caption under it, named by its own description (${tried.map(t => t.shape).filter(Boolean).join('; ')}; the made-up page, ${MADE_SETS.join(' + ')} photos${own ? `; ${own.data.slug}` : '; no project in content has two sets of several photos'})`,
                tried.every(t => t.ok), tried.map(t => t.said).join('; '));
        }
        // The page's own scroll bar is not drawn beside the full view (2 Dec 2026, the owner, of the view on a page that scrolls:
        // "also for some reason there's a scrollbar"). Headless Chromium hides scroll bars, so this runs in a browser that draws
        // them: on a page that scrolls (scrolled part way) and on one that does not, at 1366 × 710. While the view is open the
        // last 16 columns of the window, beside a picture narrower than it, are dark like the view's ground, every pixel of them
        // (6 Dec 2026: black at 0.8 over the plain page, rgb(48 or 49, …); until then the page's ground colour): where the page
        // had a bar its gutter is kept and is dark too, the root's background rgb(48, 48, 48) while the view is open and the
        // page's ground again once it has closed; the page's photo is where it was to the pixel before, while the view is open
        // and after it has closed, the scroll position too; on a page without a bar nothing is added (no gutter, the same client
        // width, the root's background as it was).
        {
            const shown = await chromium.launch({ ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}), ignoreDefaultArgs: ['--hide-scrollbars'] });
            const ctx = await shown.newContext({ viewport: { width: 1366, height: 710 } });
            const p = await ctx.newPage();
            const ground = [242, 242, 242];
            const read = async () => {
                // The rows of the view's right arrow, if it shows one, are left out: its drawing ends where the 16 columns begin.
                const skip = await p.evaluate(() => { const a = document.querySelector('.pswp__button--arrow--next svg'); return a?.getClientRects().length ? [a.getBoundingClientRect().top - 2 - 200, a.getBoundingClientRect().bottom + 2 - 200] : null; });
                const raw = await sharp(await p.screenshot({ clip: { x: 1366 - 16, y: 200, width: 16, height: 300 } })).raw().toBuffer({ resolveWithObject: true });
                let off = 0;
                let lit = 0;
                for (let i = 0; i < raw.data.length; i += raw.info.channels) {
                    const row = Math.floor(i / raw.info.channels / raw.info.width);
                    if (skip && row >= skip[0] && row <= skip[1]) continue;
                    if (ground.some((v, k) => Math.abs(raw.data[i + k] - v) > 2)) off++;
                    if (!viewDark([raw.data[i], raw.data[i + 1], raw.data[i + 2]])) lit++;
                }
                return p.evaluate(([off, lit]) => {
                    const pic = document.querySelector('project-slides .current .frame, picture[data-zoom]').getBoundingClientRect();
                    return { off, lit, bar: innerWidth - document.documentElement.clientWidth, y: scrollY, photo: [pic.left, pic.top, pic.width, pic.height].map(n => Math.round(n * 100) / 100).join(), open: document.querySelectorAll('.pswp').length, root: getComputedStyle(document.documentElement).backgroundColor, gutter: document.documentElement.classList.contains('gallery-gutter'), marked: document.documentElement.className };
                }, [off, lit]);
            };
            const tried = [];
            const pages = [...published.map(x => addressOf(x)), ...sheetFronts.filter(f => sheetWants(f).image).map(f => `${base}/${f.name}/`)];
            const want = { scrolls: null, still: null };
            for (const address of pages) {
                if (want.scrolls && want.still) break;
                await p.goto(address);
                await p.waitForTimeout(150);
                const pictured = await p.evaluate(() => Boolean(document.querySelector('project-slides .current .frame, picture[data-zoom]')));
                if (!pictured) continue;
                const has = await p.evaluate(() => innerWidth > document.documentElement.clientWidth);
                if (has && !want.scrolls) want.scrolls = address;
                if (!has && !want.still) want.still = address;
            }
            for (const [kind, address] of Object.entries(want)) {
                if (!address) { tried.push(`no page that ${kind === 'scrolls' ? 'scrolls' : 'does not scroll'} at 1366 × 710`); continue; }
                await p.goto(address);
                await p.evaluate(() => document.fonts.ready);
                await slidesReady(p);
                await p.evaluate(() => { const pic = document.querySelector('project-slides .current .frame, picture[data-zoom]').getBoundingClientRect(); scrollTo({ top: Math.max(0, Math.min(scrollY + pic.top - 120, (document.documentElement.scrollHeight - innerHeight) / 2)), behavior: 'instant' }); });
                await rest(p);
                const before = await read();
                const spot = await p.evaluate(() => { const r = document.querySelector('project-slides .current .frame, picture[data-zoom]').getBoundingClientRect(); return [r.left + r.width / 2, Math.max(r.top, 80) + 40]; });
                await p.mouse.click(...spot);
                await viewRest(p);
                const during = await read();
                const narrow = await p.evaluate(() => { const img = [...document.querySelectorAll('.pswp__item[aria-hidden="false"] img.pswp__img')].pop(); return img ? img.getBoundingClientRect().right < document.documentElement.clientWidth - 16 : false; });
                await p.keyboard.press('Escape');
                await viewGone(p);
                await rest(p);
                const after = await read();
                const slug = address.replace(base, '');
                if (kind === 'scrolls' && !(before.bar > 0 && before.off > 0)) tried.push(`${slug}: no bar drawn before the view opened (${JSON.stringify(before)}), so this proves nothing`);
                const paper = `rgb(${ground.join(', ')})`;
                // The root's background: dark while the view is open where the bar's gutter is kept, untouched where there is none;
                // the page's ground before and after, with no class left on the root.
                const rooted = before.root === paper && after.root === paper && after.marked === '' && (kind === 'scrolls' ? during.gutter && during.root === 'rgb(48, 48, 48)' : !during.gutter && during.root === paper);
                if (during.open !== 1 || !narrow || during.lit !== 0 || !rooted || during.photo !== before.photo || during.y !== before.y || after.photo !== before.photo || after.y !== before.y || after.bar !== before.bar || (after.off > 0) !== (before.off > 0) || (kind === 'still' && (during.bar !== before.bar || before.off !== 0)))
                    tried.push(`${slug}: ${JSON.stringify({ before, during, after, narrow })}`);
                else tried.push('');
            }
            await shown.close();
            check(`3. with the browser's scroll bars drawn, the page's bar does not show beside the full view: the window's last 16 columns are dark like the view's ground, every pixel rgb(48 or 49, …), the gutter kept where the bar took room dark too (the root rgb(48, 48, 48) while the view is open, the page's ground again after it has closed, the bar drawn as before); and nothing behind it moves: the page's photo and the scroll position before, while it is open and after it has closed are the same, on a page that scrolls and on one that does not, where nothing is added (${want.scrolls?.replace(base, '') ?? '-'}, ${want.still?.replace(base, '') ?? '-'}; 1366 × 710)`,
                tried.length === 2 && tried.every(t => t === ''), tried.filter(Boolean).join(' | '));
        }
        // Nothing zooms with a mouse (the owner, 2 Dec 2026: "we can remove the 2nd level of zoom"; and 3 Dec 2026, of the middle click
        // that showed actual pixels from 2 Dec: "sometimes, not always, clicking in the middle of a lightbox image zooms / fullscreens
        // it. can we turn that off?"; the checks of the thirds and of the middle are further on). On the photo whose original is
        // the narrowest, at 1920 × 1080, at viewFit()'s size (the page's own, more than its file's pixels): neither the Z key nor
        // ctrl with the wheel (a trackpad's pinch) nor a click in its middle nor a double click makes it larger, every frame of it no
        // larger than at rest; no click on it closes the view (round 9; until then a click on the picture closed it); the cursor
        // over its middle is the plain arrow, no zoom cursor (the owner: "let's remove the + and - zoom mouse pointers"); a click on
        // the ground beside it closes the full view into its photo.
        {
            const manifest = JSON.parse(readFileSync(join(dist, 'images/manifest.json'), 'utf8')).entries;
            const picOf = (p, im) => { let v = String(im.image).trim().replace(/^\/?images\//, ''); if (!v.includes('/')) v = `projects/${p.data.slug}/${v}`; return manifest[v] ?? null; };
            const small = [...published].flatMap(p => photos(p).map(im => ({ p, im, pic: picOf(p, im) }))).filter(x => x.pic?.width).sort((x, y) => x.pic.width - y.pic.width)[0];
            if (small) {
                await page.setViewportSize({ width: 1920, height: 1080 });
                await page.goto(`${base}/projects/${small.p.data.slug}/`);
                await slidesReady(page);
                const [n, i] = await page.evaluate((w) => {
                    const sets = [...document.querySelectorAll('project-slides')];
                    for (let n = 0; n < sets.length; n++) {
                        const i = [...sets[n].querySelectorAll('img')].findIndex(img => Number(img.getAttribute('width')) === w);
                        if (i >= 0) return [n, i];
                    }
                    return [0, 0];
                }, small.pic.width);
                const want = await pagePhotos(page, `project-slides:nth-of-type(${n + 1})`);
                await page.evaluate(([n, i]) => { const set = document.querySelectorAll('project-slides')[n]; set.goTo?.(i); set.scrollIntoView({ block: 'start', behavior: 'instant' }); }, [n, i]);
                await rest(page);
                await page.click(`project-slides:nth-of-type(${n + 1}) .current .frame`);
                await viewRest(page);
                const v = await page.evaluate(fullView);
                const off = viewOff(v, want[i]);
                const mid = { x: v.img.left + v.img.width / 2, y: v.img.top + v.img.height / 2 };
                const width = () => page.evaluate(() => [...document.querySelectorAll('.pswp__item[aria-hidden="false"] img.pswp__img')].pop()?.getBoundingClientRect().width ?? 0);
                const cursor = await page.evaluate(({ x, y }) => getComputedStyle(document.elementFromPoint(x, y)).cursor, mid);
                await page.mouse.move(mid.x, mid.y);
                await page.keyboard.press('z');
                await page.waitForTimeout(500);
                const byZ = await width();
                await page.keyboard.down('Control');
                await page.mouse.wheel(0, -400);
                await page.keyboard.up('Control');
                await page.waitForTimeout(500);
                const byWheel = await width();
                const pageZoom = await page.evaluate(() => visualViewport.scale);
                await page.evaluate(() => {
                    window.__widest = 0;
                    const tick = () => { const img = [...document.querySelectorAll('.pswp__item[aria-hidden="false"] img.pswp__img')].pop(); if (img) window.__widest = Math.max(window.__widest, img.getBoundingClientRect().width); if (document.querySelector('.pswp')) requestAnimationFrame(tick); };
                    requestAnimationFrame(tick);
                });
                await page.mouse.dblclick(mid.x, mid.y);
                await page.waitForTimeout(500);
                await page.mouse.click(mid.x, mid.y);
                await page.waitForTimeout(500);
                const afterClicks = await page.evaluate(() => ({ open: document.querySelectorAll('.pswp').length, widest: window.__widest }));
                const byClicks = await width();
                await page.mouse.click(Math.max(5, v.img.left / 2), mid.y);
                const groundGone = await viewGone(page);
                if (!groundGone) { await page.keyboard.press('Escape'); await viewGone(page); }
                const at = await page.evaluate((n) => document.querySelectorAll('project-slides')[n].state?.index ?? 0, n);
                const said = `${off} ${small.p.data.slug}: an original ${small.pic.width}px wide, shown ${Math.round(v.img?.width ?? 0)}px wide at 1920 × 1080; the cursor ${cursor}; after Z ${Math.round(byZ)}px, after ctrl + wheel ${Math.round(byWheel)}px (the page at ${pageZoom}); after a double click and a click in its middle ${afterClicks.open} open, ${Math.round(byClicks)}px, at most ${Math.round(afterClicks.widest)}px wide; a click on the ground ${groundGone ? 'closed it' : 'left it open'}, the page's set on photo ${at + 1}`;
                check(`3. the full view at its size (${small.p.data.slug}, an original ${small.pic.width}px wide, shown ${Math.round(v.img?.width ?? 0)}px wide at 1920 × 1080); with a mouse nothing zooms it further (the Z key, ctrl with the wheel, a click in its middle, a double click), no click on it closes the view, the cursor over it is the plain arrow, and a click on the ground beside it closes the full view into its photo`,
                    off === '' && cursor === 'default' && Math.abs(byZ - v.img.width) <= 1 && Math.abs(byWheel - v.img.width) <= 1 && pageZoom === 1
                    && afterClicks.open === 1 && Math.abs(byClicks - v.img.width) <= 1 && afterClicks.widest <= v.img.width + 1 && groundGone && at === i, said);
            }
        }
        // The thirds and the middle click (2 Dec 2026, the owner: "let's widen the arrow hit areas to like 1/3 of the image", "think
        // about whether zoom should either be click in the middle 1/3 or double-click on the whole image", "personally i never double
        // click on webpages", "let's remove the + and - zoom mouse pointers, they're distracting"; then "yeah do it"), and where the
        // arrows are (3 Dec 2026, the owner: "maybe the arrows go inside the image when it's on the project detail page and out of the
        // image when it's on the image detail page (lightbox)"). On the set with the most photos, in a window from 900px wide (1366 ×
        // 710) and one narrower (800 × 600). From 900px both arrows that have a photo to step to show whenever the controls do, 44px
        // buttons at the window's left and right edges in the middle of its height, at least 12px beside the picture, in the page's
        // ground colour like the close cross (6 Dec 2026, the owner: "some arrows on screen (color: slightly off-white)"; --link
        // from 3 Dec until then, --tag before), at rest, pointed at and with a third pointed at; pointed at, the picture's right
        // third gives the pointer, and its left third; the middle the plain arrow. Below 900px a third shows its chevron on that
        // edge of the picture, in the middle of its height, drawn in the ground colour with a soft edge of the text colour at 0.8
        // (1 while pointed at), and the middle shows none. On the first photo the left third is the middle, on the last the right
        // third. A click in a side third steps; a click or a double click in the middle third (or a side with nothing to step to)
        // changes nothing (3 Dec 2026). No click on the picture closes the view. A picture alone is all middle: no arrow, no step.
        // Nothing stands under the picture at any point (no caption, no dots: 6 Dec 2026).
        for (const [W, H] of [[1366, 710], [800, 600]]) {
            const wide = W >= VIEW.wide;
            let count = 0;
            const thirds = [];
            const ctx = await browser.newContext({ viewport: { width: W, height: H } });
            const p = await ctx.newPage();
            try {
            const state = () => p.evaluate(() => {
                const root = document.querySelector('.pswp');
                if (!root) return { open: 0 };
                const img = [...root.querySelectorAll('.pswp__item[aria-hidden="false"] img.pswp__img')].pop();
                const r = img.getBoundingClientRect();
                const arrow = (n) => { const b = root.querySelector(`.pswp__button--arrow--${n}`); if (!b || b.disabled || !b.getClientRects().length) return null; const q = b.getBoundingClientRect(); const svg = getComputedStyle(b.querySelector('svg')); return { left: q.left, right: q.right, width: q.width, middle: (q.top + q.bottom) / 2, opacity: getComputedStyle(b).opacity, visibility: getComputedStyle(b).visibility, color: getComputedStyle(b.querySelector('path')).stroke, look: [svg.filter, svg.opacity].join(' | '), label: b.getAttribute('aria-label') }; };
                const under = document.querySelectorAll('.pswp .dot, .pswp .dots, .gallery-under, .gallery-caption, .gallery-measure').length;
                const close = root.querySelector('.pswp__button--close');
                const paint = (v) => { const i = document.createElement('i'); i.style.color = v; document.body.append(i); const c = getComputedStyle(i).color; i.remove(); return c; };
                return { open: 1, vw: innerWidth, vh: innerHeight, index: document.querySelector('project-slides')?.state?.index ?? 0, img: { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height }, natural: Number(img.getAttribute('width')) || img.naturalWidth, prev: arrow('prev'), next: arrow('next'), cursor: getComputedStyle(img).cursor, under, close: close ? [getComputedStyle(close.querySelector('path')).stroke, getComputedStyle(close.querySelector('svg')).filter, getComputedStyle(close.querySelector('svg')).opacity].join(' | ') : '', tag: paint('var(--tag)'), link: paint('var(--link)'), ground: paint('var(--ground)'), ink: paint('var(--text)') };
            });
            // Wait for the chevrons' 0.2s to end and the picture to be still.
            const settle = async () => { await viewRest(p); await p.waitForTimeout(260); return state(); };
            const at = async (share, y = 0.5) => { const v = await state(); await p.mouse.move(v.img.left + v.img.width * share, v.img.top + v.img.height * y); return settle(); };
            const near = (a, b) => Math.abs(a - b) <= 1;
            // From 900px: shown at the window's edge, in the page's ground colour, fully opaque with no edge, at rest and lit alike
            // (6 Dec 2026, the owner: "some arrows on screen (color: slightly off-white)"). Below: on the picture's edge, the ground
            // colour with the soft edge, at 0.8 (1 while pointed at), shown only while lit.
            const placed = (a, n, v) => {
                if (wide) {
                    const edge = n === 'prev' ? near(a.left, 0) : near(a.right, v.vw);
                    const air = n === 'prev' ? v.img.left - a.right : a.left - v.img.right;
                    return edge && near(a.width, VIEW.arrow) && near(a.middle, v.vh / 2) && air >= VIEW.air - 0.6;
                }
                return (n === 'prev' ? near(a.left, v.img.left) : near(a.right, v.img.right)) && near(a.middle, (v.img.top + v.img.bottom) / 2);
            };
            const lit = (a, n, v) => Boolean(a) && a.opacity === '1' && a.visibility === 'visible' && placed(a, n, v) && v.ground === VIEW.ink && (wide ? a.color === VIEW.ink && a.look === 'none | 1' : a.color === v.ground && a.look === `drop-shadow(${v.ink} 0px 0px 1px) drop-shadow(${v.ink} 0px 0px 1px) drop-shadow(${v.ink} 0px 0px 0.5px) | 0.8`);
            const unlit = (a, n, v) => (wide ? Boolean(a) && a.opacity === '1' && a.visibility === 'visible' && placed(a, n, v) && a.color === VIEW.ink && a.look === 'none | 1' : !a || a.opacity === '0');
            const absent = (a) => !a;
            const hiddenNow = (a) => !a || a.visibility === 'hidden' || a.opacity === '0';
            await p.goto(`${base}/projects/${many.data.slug}/`);
            await slidesReady(p);
            count = await p.evaluate(() => document.querySelectorAll('project-slides:first-of-type .slide').length);
            await p.click(`${top} .current .frame`);
            let v = await settle();
            const file = await p.evaluate(() => Number(document.querySelector('project-slides:first-of-type .current img').getAttribute('width')));
            // The first photo: left third is middle.
            v = await at(1 / 6);
            if (!absent(v.prev) || !unlit(v.next, 'next', v) || v.cursor !== 'default') thirds.push(`photo 1, left third: ${JSON.stringify({ prev: v.prev, next: v.next, cursor: v.cursor })}`);
            v = await at(1 / 2);
            if (!absent(v.prev) || !unlit(v.next, 'next', v) || v.cursor !== 'default') thirds.push(`photo 1, middle: ${JSON.stringify({ prev: v.prev, next: v.next, cursor: v.cursor })}`);
            v = await at(5 / 6);
            if (!lit(v.next, 'next', v) || !absent(v.prev) || v.cursor !== 'pointer' || v.next.label !== 'Next image') thirds.push(`photo 1, right third: ${JSON.stringify({ next: v.next, img: v.img, cursor: v.cursor })}`);
            await p.mouse.down(); await p.mouse.up();
            v = await at(1 / 6);
            if (v.index !== 1 || !lit(v.prev, 'prev', v) || !unlit(v.next, 'next', v) || v.cursor !== 'pointer' || v.prev.label !== 'Previous image') thirds.push(`a click in the right third, then the left third: ${JSON.stringify({ index: v.index, prev: v.prev, next: v.next, img: v.img, cursor: v.cursor })}`);
            v = await at(1 / 2);
            if (!unlit(v.prev, 'prev', v) || !unlit(v.next, 'next', v) || v.cursor !== 'default') thirds.push(`photo 2, middle: ${JSON.stringify({ prev: v.prev, next: v.next, cursor: v.cursor })}`);
            // From 900px, the pointer on each arrow itself (photo 2 has both): it stays as at rest, in the ground colour, fully
            // opaque with no edge, where it was. (Until the review of 6 Dec 2026 no pointer was ever put on an arrow, only on a
            // third of the picture and on the close cross.) Read once the button is the one pointed at and nothing of it is on
            // its way to another look.
            if (wide) {
                for (const n of ['prev', 'next']) {
                    const b = v[n];
                    if (!b) { thirds.push(`photo 2 has no ${n === 'prev' ? 'left' : 'right'} arrow to point at`); continue; }
                    await p.mouse.move((b.left + b.right) / 2, b.middle);
                    const on = await p.waitForFunction((n) => { const el = document.querySelector(`.pswp__button--arrow--${n}`); return Boolean(el) && el.matches(':hover') && !document.getAnimations().some(a => el.contains(a.effect?.target)); }, n, { timeout: 3000, polling: 'raf' }).then(() => true, () => false);
                    const w = await state();
                    if (!on || !lit(w[n], n, w)) thirds.push(`photo 2, the pointer on the ${n === 'prev' ? 'left' : 'right'} arrow${on ? '' : ', which it did not come to rest on'}: ${JSON.stringify(w[n])}`);
                }
            }
            v = await at(1 / 6);
            await p.mouse.down(); await p.mouse.up();
            v = await settle();
            if (v.index !== 0) thirds.push(`a click in the left third went to photo ${v.index + 1}`);
            // The middle (3 Dec 2026, the owner: "sometimes, not always, clicking in the middle of a lightbox image zooms / fullscreens
            // it. can we turn that off?"): a click and a double click there change nothing, though the file has more pixels than are
            // shown: the picture's box, the photo and the arrows as they were, nothing under the picture before or after, the view
            // open, no gallery--larger, the plain arrow.
            const rest0 = v.img;
            if (v.under !== 0) thirds.push(`${v.under} things of a caption's or the dots' kind in the view`);
            const was = JSON.stringify({ img: v.img, under: v.under, prev: v.prev, next: v.next });
            for (const how of ['a click', 'a double click']) {
                await at(1 / 2, 0.4);
                if (how === 'a click') { await p.mouse.down(); await p.mouse.up(); } else await p.mouse.dblclick(rest0.left + rest0.width / 2, rest0.top + rest0.height * 0.4);
                v = await settle();
                const larger = await p.evaluate(() => document.querySelector('.pswp')?.classList.contains('gallery--larger') ?? null);
                if (v.open !== 1 || v.index !== 0 || larger !== false || v.cursor !== 'default' || JSON.stringify({ img: v.img, under: v.under, prev: v.prev, next: v.next }) !== was) thirds.push(`${how} in the middle (file ${file}px, shown ${rest0.width.toFixed(1)}px): ${JSON.stringify({ open: v.open, index: v.index, larger, cursor: v.cursor, width: v.img?.width, under: v.under })}`);
            }
            if (!(file > rest0.width * 1.1)) thirds.push(`the file (${file}px) has no more pixels than the picture shows (${rest0.width.toFixed(1)}px), so the middle proves less`);
            // The thirds still step after it.
            v = await at(5 / 6);
            await p.mouse.down(); await p.mouse.up();
            v = await settle();
            if (v.index !== 1) thirds.push(`after the middle, a click in the right third went to photo ${v.index + 1}`);
            // The last photo: the right third is middle.
            for (let k = v.index; k < count - 1; k++) { await p.keyboard.press('ArrowRight'); await viewRest(p); }
            v = await at(5 / 6);
            if (v.index !== count - 1 || !absent(v.next) || !unlit(v.prev, 'prev', v) || v.cursor !== 'default') thirds.push(`photo ${count}, right third: ${JSON.stringify({ index: v.index, prev: v.prev, next: v.next, cursor: v.cursor })}`);
            await p.mouse.down(); await p.mouse.up();
            v = await settle();
            if (v.open !== 1 || v.index !== count - 1) thirds.push(`a click in the last photo's right third: ${JSON.stringify({ open: v.open, index: v.index })}`);
            await p.keyboard.press('Escape');
            await viewGone(p);
            // Keyboard focus on a chevron lights it, wherever the pointer is.
            await p.click(`${top} .current .frame`);
            await settle();
            await p.mouse.move(5, 5);
            await p.focus('.pswp__button--arrow--prev');
            await p.keyboard.press('Shift+Tab');
            await p.keyboard.press('Tab');
            v = await settle();
            // The close button pointed at keeps the ground colour, fully opaque, with no edge, as at rest (6 Dec 2026; --link until then).
            if (v.close !== `${VIEW.ink} | none | 1`) thirds.push(`the close button at rest: ${v.close}`);
            await p.hover('.pswp__button--close');
            await p.waitForTimeout(260);
            const hovered = await state();
            if (hovered.close !== `${VIEW.ink} | none | 1`) thirds.push(`the close button pointed at: ${hovered.close}`);
            await p.mouse.move(5, 300);
            const focusedArrow = await p.evaluate(() => document.activeElement?.matches('.pswp__button--arrow:focus-visible') ? document.activeElement.getAttribute('aria-label') : '');
            const which = focusedArrow === 'Next image' ? 'next' : 'prev';
            const fa = v[which];
            if (!focusedArrow || !fa || fa.opacity !== '1' || !placed(fa, which, v) || (wide ? fa.color !== VIEW.ink || fa.look !== 'none | 1' : fa.color !== v.ground)) thirds.push(`a chevron with keyboard focus (${focusedArrow || 'none'}) is not lit: ${JSON.stringify({ prev: v.prev, next: v.next })}`);
            await p.keyboard.press('Escape');
            await viewGone(p);
            // A picture alone: all middle.
            if (single) {
                await p.goto(`${base}/projects/${single.data.slug}/`);
                await p.click('project-slides .frame');
                v = await settle();
                for (const share of [1 / 6, 1 / 2, 5 / 6]) {
                    const w = await at(share);
                    if (w.prev || w.next || w.cursor !== 'default') thirds.push(`${single.data.slug} alone, at ${share.toFixed(2)}: ${JSON.stringify({ prev: w.prev, next: w.next, cursor: w.cursor })}`);
                    await p.mouse.down(); await p.mouse.up();
                    const after = await settle();
                    if (after.open !== 1) { thirds.push(`${single.data.slug} alone: a click at ${share.toFixed(2)} closed the view`); break; }
                    if (after.img.width > v.img.width * 1.001) { await p.mouse.down(); await p.mouse.up(); await settle(); }
                }
                if ((await state()).open) { await p.keyboard.press('Escape'); await viewGone(p); }
            }
            } catch (e) { thirds.push(`stopped: ${String(e.message).split('\n')[0]}`); }
            await ctx.close();
            check(wide
                ? `3. the full view's arrows from 900px and its thirds: both arrows that have a photo to step to show with the controls, 44px buttons at the window's left and right edges in the middle of its height, at least 12px beside the picture, in the page's ground colour like the close cross, fully opaque with no edge, at rest, pointed at and with a third pointed at; the picture's left and right thirds step back and on and give the pointer; the middle (and a side with nothing to step to, and a picture alone) the plain arrow, and a click or a double click there changes nothing (no zoom, no gallery--larger, nothing under the picture); no click on the picture closes the view; an arrow with keyboard focus is the ground colour too, and the close cross pointed at (${many.data.slug}, ${count} photos${single ? `; ${single.data.slug} alone` : ''}; ${W} × ${H})`
                : `3. the full view's thirds below 900px where the device can hover: the left and right thirds of the picture step back and on, each showing its chevron on that edge of the picture, in the middle of its height, in the ground colour with the soft edge, and the pointer; the middle (and a side with nothing to step to, and a picture alone) no chevron and the plain arrow, and a click or a double click there changes nothing (no zoom, no gallery--larger, nothing under the picture); no click on the picture closes the view; a chevron with keyboard focus shows; the close cross in the ground colour with no edge, at rest and pointed at (${many.data.slug}, ${count} photos${single ? `; ${single.data.slug} alone` : ''}; ${W} × ${H})`,
                thirds.length === 0, thirds.join(' | '));
        }
        // What stands in for a picture that has not come (the review of 6 Dec 2026, of the dark view of that day). On a step to a
        // photo whose file has not loaded PhotoSwipe puts a box in the picture's place until it has (only the photo the view
        // was opened on has the page's own file there instead), and viewRest() waits for that box to be gone before anything is
        // read: a light slab on the dark ground would have passed every other check. So here every image file is held back
        // from the moment before the view is asked for, and a step is made from the first photo to the second: the box is in
        // the slide shown, where the picture that has not come is and as large, whole in the window, its background #222
        // (--pswp-placeholder-bg), and every pixel of it in the window is that colour. The
        // view's other values for a file on its way or lost are held as the view computes them, each painted as a colour: its
        // two preloader colours (the page's ground colour at 0.3, and the ground colour; no rule of the vendored stylesheet
        // draws with either, PhotoSwipe 5.4.4's preloader takes its icon colours, so there is nothing drawn to read them
        // from) and its error text's; then the held files are refused, and the error text is read as drawn (PhotoSwipe's own
        // words, which this check does not hold) in the page's ground colour.
        if (many && firstSet(many).length > 1) {
            const STAND = 'rgb(34, 34, 34)';
            const off = [];
            let said = '';
            const ctx = await browser.newContext({ viewport: { width: 1366, height: 710 } });
            const p = await ctx.newPage();
            let decide = () => {};
            try {
                await p.goto(`${base}/projects/${many.data.slug}/`);
                await slidesReady(p);
                await p.waitForFunction(() => { const i = document.querySelector('project-slides:first-of-type .slide.current img'); return i.complete && i.naturalWidth > 0; }, null, { timeout: 8000 });
                // No image file arrives from here on: each request waits to be told, and is then let through or refused.
                const fate = new Promise((done) => { decide = done; });
                await p.route(/\/images\//, async (route) => { const refused = (await fate) === 'refused'; await (refused ? route.abort() : route.continue()).catch(() => {}); });
                await p.click(`${top} .current .frame`);
                // The view has faded in (PhotoSwipe ends its opening by taking the transition off its root, and takes keys from then).
                const opened = await p.waitForFunction(() => { const r = document.querySelector('.pswp'); return Boolean(r) && getComputedStyle(r).opacity === '1' && r.style.transition === 'none'; }, null, { timeout: 5000, polling: 'raf' }).then(() => true, () => false);
                await p.keyboard.press('ArrowRight');
                // The box of the slide now shown, where it was for the last 6 frames (the step is an animation).
                await p.evaluate(() => { window.__boxRest = 0; window.__boxWas = null; });
                const still = await p.waitForFunction(() => {
                    const item = [...document.querySelectorAll('.pswp--open .pswp__item[aria-hidden="false"]')].find(i => i.querySelector('div.pswp__img--placeholder')) ?? null;
                    const now = item ? JSON.stringify(item.querySelector('div.pswp__img--placeholder').getBoundingClientRect()) : null;
                    window.__boxRest = now && now === window.__boxWas ? window.__boxRest + 1 : 0;
                    window.__boxWas = now;
                    return window.__boxRest >= 6;
                }, null, { timeout: 8000, polling: 'raf' }).then(() => true, () => false);
                const b = await p.evaluate(() => {
                    const root = document.querySelector('.pswp');
                    const item = root ? [...root.querySelectorAll('.pswp__item[aria-hidden="false"]')].find(i => i.querySelector('div.pswp__img--placeholder')) ?? null : null;
                    const box = item?.querySelector('div.pswp__img--placeholder') ?? null;
                    const img = item ? [...item.querySelectorAll('img.pswp__img')].find(i => !i.classList.contains('pswp__img--placeholder')) ?? null : null;
                    // A value of the view's, painted: what colour the browser makes of it.
                    const paint = (name) => { const i = document.createElement('i'); i.style.color = root ? getComputedStyle(root).getPropertyValue(name) : ''; document.body.append(i); const c = i.style.color ? getComputedStyle(i).color : ''; i.remove(); return c; };
                    return {
                        box: box ? box.getBoundingClientRect().toJSON() : null,
                        ground: box ? getComputedStyle(box).backgroundColor : '',
                        img: img ? { ...img.getBoundingClientRect().toJSON(), come: img.complete && img.naturalWidth > 0 } : null,
                        preloader: [paint('--pswp-preloader-color'), paint('--pswp-preloader-color-secondary')],
                        error: paint('--pswp-error-text-color'),
                        vw: document.documentElement.clientWidth,
                        vh: innerHeight,
                    };
                });
                if (!opened || !still) off.push(`the view ${opened ? 'opened' : 'did not open'}${still ? '' : ', and no box came to rest in the slide shown after the step'}`);
                const near = (x, y) => Math.abs(x - y) <= 1;
                // Nothing to read: no box, no picture on its way beside it (or one that has come), or a box not whole in the window.
                if (!b.box || !b.img || b.img.come || b.box.width < 100 || b.box.height < 100 || b.box.top < 0 || b.box.left < 0 || b.box.bottom > b.vh || b.box.right > b.vw) off.push(`no box whole in the window beside a picture that has not come: ${JSON.stringify({ box: b.box, picture: b.img })} in ${b.vw} × ${b.vh}`);
                else if (!['left', 'top', 'width', 'height'].every(k => near(b.box[k], b.img[k]))) off.push(`the box is not where the picture that has not come is, or not as large: ${JSON.stringify({ box: b.box, picture: b.img })}`);
                else {
                    // Its pixels: the whole box but its outermost pixel on each side.
                    const clip = { x: Math.ceil(b.box.left) + 1, y: Math.ceil(b.box.top) + 1, width: Math.floor(b.box.width) - 3, height: Math.floor(b.box.height) - 3 };
                    const colours = await coloursOf(p, clip);
                    const odd = colours.filter(([r, g, bl]) => `rgb(${r}, ${g}, ${bl})` !== STAND);
                    if (odd.length || colours.length !== 1) off.push(`${odd.reduce((sum, c) => sum + c[3], 0)} of the box's ${clip.width * clip.height} pixels are not ${STAND}: ${odd.slice(0, 3).map(c => `rgb(${c.slice(0, 3).join(', ')})`).join(', ')}`);
                    said = `, its box ${Math.round(b.box.width)} × ${Math.round(b.box.height)}px`;
                }
                if (b.ground !== STAND) off.push(`the box's background is ${b.ground || 'none'}`);
                if (b.preloader[0] !== 'rgba(242, 242, 242, 0.3)' || b.preloader[1] !== VIEW.ink) off.push(`the preloader's colours compute to ${b.preloader.map(c => c || 'nothing').join(' and ')}`);
                if (b.error !== VIEW.ink) off.push(`the error text's colour computes to ${b.error || 'nothing'}`);
                // The held files refused: the error text in the slide shown, as drawn.
                decide('refused');
                await p.waitForFunction(() => Boolean(document.querySelector('.pswp__item[aria-hidden="false"] .pswp__error-msg')?.getClientRects().length), null, { timeout: 5000 }).catch(() => {});
                const lost = await p.evaluate(() => { const e = document.querySelector('.pswp__item[aria-hidden="false"] .pswp__error-msg'); return e && e.getClientRects().length ? { text: e.innerText.trim(), color: getComputedStyle(e).color } : null; });
                if (!lost || !lost.text || lost.color !== VIEW.ink) off.push(`the error text once the files are refused: ${JSON.stringify(lost)}`);
            } catch (e) { off.push(`stopped: ${String(e.message).split('\n')[0]}`); }
            decide('refused');
            await ctx.close();
            check(`3. the full view while a picture has not come: with every image file held back, a step to the next photo puts a box in the picture's place, as large as the picture, its background #222 (${STAND}) and every pixel of it that colour; the view's two preloader colours compute to the page's ground colour at 0.3 and to the ground colour, its error text's to the ground colour, and once the files are refused the error text is drawn in it (${many.data.slug}, photo 2 of ${firstSet(many).length}${said}; 1366 × 710)`,
                off.length === 0, off.join(' | '));
        }
        // The middle does nothing at one and at two device pixels to the px (3 Dec 2026, the owner: "sometimes, not always, clicking in
        // the middle of a lightbox image zooms / fullscreens it. can we turn that off?"; from 2 Dec a click there showed a file with more
        // pixels than shown at one file pixel per screen pixel, which is why it happened on some pictures and windows only): on the
        // photo with the most pixels (more than are shown) and on the narrowest (no more than are shown), a click and then a double
        // click in the middle leave the picture's box where it was, the view open and no gallery--larger; a click on the ground beside
        // it then closes the view.
        // (At 1920 × 1080 with one device pixel to the px, where the narrowest original is shown larger than its file; at 1366 × 710
        // with two.)
        for (const [dpr, W, H] of [[1, 1920, 1080], [2, 1366, 710]]) {
            const mid = [];
            const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: dpr });
            const p = await ctx.newPage();
            const tries = [];
            try {
            const read = () => p.evaluate(() => { const root = document.querySelector('.pswp'); const img = [...document.querySelectorAll('.pswp__item[aria-hidden="false"] img.pswp__img')].pop(); const r = img?.getBoundingClientRect(); return { open: document.querySelectorAll('.pswp').length, larger: root?.classList.contains('gallery--larger') ?? null, left: r?.left, top: r?.top, width: r?.width, height: r?.height }; });
            const manifest = JSON.parse(readFileSync(join(dist, 'images/manifest.json'), 'utf8')).entries;
            const all = published.flatMap(q => photos(q).map((im, k) => ({ q, k, pic: manifest[String(im.image).replace(/^\/?images\//, '')] }))).filter(x => x.pic?.width);
            const big = [...all].sort((x, y) => y.pic.width * y.pic.height - x.pic.width * x.pic.height)[0];
            const narrow = [...all].sort((x, y) => x.pic.width - y.pic.width)[0];
            for (const [what, x] of [['the most pixels', big], ['the narrowest', narrow]]) {
                await p.goto(`${base}/projects/${x.q.data.slug}/`);
                await slidesReady(p);
                const name = String(photos(x.q)[x.k].image).split('/').pop().replace(/\.[^.]+$/, '');
                const n = await p.evaluate((name) => { const sets = [...document.querySelectorAll('project-slides')]; for (let n = 0; n < sets.length; n++) { const i = [...sets[n].querySelectorAll('.frame img')].findIndex(img => (img.getAttribute('src') ?? '').split('/').pop().startsWith(`${name}.`)); if (i >= 0) { sets[n].goTo?.(i); sets[n].scrollIntoView({ block: 'start', behavior: 'instant' }); return n; } } return -1; }, name);
                await rest(p);
                await p.click(`project-slides:nth-of-type(${n + 1}) .current .frame`);
                await viewRest(p);
                const before = await read();
                const more = x.pic.width / dpr >= before.width * 1.1;
                const cx = before.left + before.width / 2;
                const cy = before.top + before.height * 0.4;
                const same = (a) => a.open === 1 && a.larger === false && ['left', 'top', 'width', 'height'].every(k => Math.abs(a[k] - before[k]) <= 0.6);
                await p.mouse.click(cx, cy);
                await viewRest(p);
                await p.waitForTimeout(400);
                const clicked = await read();
                await p.mouse.dblclick(cx, cy);
                await viewRest(p);
                await p.waitForTimeout(400);
                const doubled = await read();
                tries.push(`${what} (${x.q.data.slug}, ${x.pic.width}px, shown ${before.width.toFixed(1)}px): ${clicked.width?.toFixed(1)}, ${doubled.width?.toFixed(1)}px`);
                if (!same(clicked) || !same(doubled)) mid.push(`${tries.at(-1)}: ${JSON.stringify({ before, clicked, doubled })}`);
                if (what === 'the most pixels' && !more) mid.push(`${what}: no more pixels than shown, so this proves less`);
                if (what === 'the narrowest' && more) mid.push(`${what}: more pixels than shown`);
                await p.mouse.click(Math.max(5, before.left / 2), before.top + before.height / 2);
                if (!(await viewGone(p))) { mid.push(`${what}: a click on the ground beside the picture did not close the view`); await p.keyboard.press('Escape'); await viewGone(p); }
            }
            } catch (e) { mid.push(`stopped: ${String(e.message).split('\n')[0]}`); }
            await ctx.close();
            check(`3. with ${dpr} device pixel${dpr > 1 ? 's' : ''} to the px a click and a double click in the middle of the full view's picture change nothing, on a file with more pixels than shown and on one without: the picture where it was, the view open, no gallery--larger; a click on the ground beside it closes the view (${tries.join('; ')}; ${W} × ${H})`, mid.length === 0, mid.join(' | '));
        }
        // No zoom cursor anywhere (the owner: "let's remove the + and - zoom mouse pointers, they're distracting"): none in the site's
        // own stylesheets, and where a photo or a picture opens its cursor is the pointer (a defined set's photo, a photo alone; the
        // pages of text are held by their own checks).
        {
            const sheetsCss = readdirSync(join(dist, 'client')).filter(f => f.endsWith('.css')).map(f => join(dist, 'client', f)).concat(readdirSync(join(dist, 'components')).filter(f => f.endsWith('.css')).map(f => join(dist, 'components', f)));
            const zooms = sheetsCss.filter(f => /zoom-(in|out)/.test(readFileSync(f, 'utf8'))).map(f => f.replace(dist, ''));
            const cursors = [];
            for (const q of [many, single].filter(Boolean)) {
                await page.setViewportSize({ width: 1366, height: 710 });
                await page.goto(`${base}/projects/${q.data.slug}/`);
                await slidesReady(page);
                cursors.push(`${q.data.slug}: ${await page.evaluate(() => getComputedStyle(document.querySelector('project-slides .current .frame')).cursor)}`);
            }
            check(`3. no zoom cursor: none in the site's stylesheets (${sheetsCss.length}), and a photo that opens has the pointer (${cursors.join(', ')})`, zooms.length === 0 && cursors.every(c => c.endsWith(': pointer')), `${zooms.join(', ')} ${cursors.join(', ')}`);
        }
        // A project page with everything in view does not scroll (2 Dec 2026, the owner, of the Marxism page at about 1619 × 910:
        // "not sure why this page has a scrollbar"; from 900px the dots and a caption of two lines took 75px under a photo that
        // leaves 70px). For every photo of every project with one set of several photos, at 1366 × 710, 1619 × 910 and 1920 × 1080:
        // where the photo fills the height left to it and its caption has at most three lines, the document is no taller than the
        // window, unless the information is what makes it taller. And a click on a dot, which answers over 12 × 24px under the
        // photo and not on it, shows that photo and opens nothing.
        {
            const fit = [];
            let tried = 0;
            for (const [width, height] of [[1366, 710], [1619, 910], [1920, 1080]]) {
                const ctx = await browser.newContext({ viewport: { width, height } });
                const p = await ctx.newPage();
                for (const q of published.filter(x => setsOf(x).length === 1 && setsOf(x)[0].length > 1)) {
                    await p.goto(`${base}/projects/${q.data.slug}/`);
                    await slidesReady(p);
                    await p.evaluate(() => document.fonts.ready);
                    const seen = await p.evaluate(() => {
                        const set = document.querySelector('project-slides');
                        const info = document.querySelector('#project-info');
                        const out = [];
                        const count = set.querySelectorAll('.slide').length;
                        for (let i = 0; i < count; i++) {
                            set.goTo(i);
                            const slide = set.querySelector('.slide.current');
                            const f = slide.querySelector('.frame').getBoundingClientRect();
                            const cap = slide.querySelector('.caption');
                            const lines = cap ? Math.round(cap.getBoundingClientRect().height / parseFloat(getComputedStyle(cap).lineHeight)) : 0;
                            const dots = slide.querySelector('.dots')?.getBoundingClientRect();
                            out.push({ i, fills: Math.abs(f.bottom - (innerHeight - 70)) < 0.6, lines, doc: document.documentElement.scrollHeight, info: info.getBoundingClientRect().bottom + scrollY, dotsTop: dots ? dots.top - f.bottom : null });
                        }
                        set.goTo(0);
                        return out;
                    });
                    for (const x of seen) {
                        if (!x.fills || x.lines > 3 || x.info > height + 0.5) continue;
                        tried++;
                        if (x.doc > height) fit.push(`${q.data.slug} photo ${x.i + 1} at ${width} × ${height}: the document ${x.doc}px for a window of ${height}px (a caption of ${x.lines} lines, the dots ${x.dotsTop}px under the photo)`);
                    }
                }
                if (width === 1366) {
                    await p.goto(`${base}/projects/${many.data.slug}/`);
                    await slidesReady(p);
                    const dot = await p.evaluate(() => { const d = document.querySelector('project-slides:first-of-type .current .dot:nth-child(2)'); const r = d.getBoundingClientRect(); const f = document.querySelector('project-slides:first-of-type .current .frame').getBoundingClientRect(); return { width: r.width, height: r.height, under: r.top - f.bottom }; });
                    await p.click('project-slides:first-of-type .current .dot:nth-child(2)');
                    await p.waitForTimeout(500);
                    const after = await p.evaluate(() => ({ open: document.querySelectorAll('.pswp').length, index: document.querySelector('project-slides').state.index }));
                    if (Math.abs(dot.width - 12) > 0.05 || Math.abs(dot.height - 24) > 0.05 || dot.under < 0 || after.open !== 0 || after.index !== 1) fit.push(`a dot ${dot.width} × ${dot.height}, ${dot.under}px under the photo; its click opened ${after.open} and showed photo ${after.index + 1}`);
                }
                await ctx.close();
            }
            check(`3. from 900px a project page with one set of several photos is no taller than the window where the photo fills its height and its caption has up to three lines (the dots 26px from the photo to the caption, the last caption's 8px not counted), unless its information makes it taller (${tried} cases at 1366 × 710, 1619 × 910 and 1920 × 1080); a dot answers over 12 × 24px under the photo, and its click shows that photo and opens nothing`,
                fit.length === 0 && tried > 0, fit.slice(0, 4).join(' | '));
        }
        // The size cap, a trial (2 Dec 2026, the owner: "max image size will be native image size (don't fill browser window /
        // upsize)", and, of a cap that counted px, on a screen of two device pixels to the px: "it's still increasing all images to
        // fill the browser"): viewFit(). At 1366 × 710 with 1, 2 and 3 device pixels to the px (a browser context each), on the photo
        // with the most pixels and on the one with the narrowest original: a file with more pixels than the window fills its limiting
        // side, one with fewer is shown at exactly one pixel of the file on one pixel of the screen, centred, and a small file is never
        // shown smaller than the page shows it. Then, with 2 device pixels to the px, every photo of every set of several reached by
        // stepping from the one before (the page's set following): each at viewFit()'s size, never smaller than the page then shows it.
        {
            const manifest = JSON.parse(readFileSync(join(dist, 'images/manifest.json'), 'utf8')).entries;
            const picOf = (p, im) => { let v = String(im.image).trim().replace(/^\/?images\//, ''); if (!v.includes('/')) v = `projects/${p.data.slug}/${v}`; return manifest[v] ? { ...manifest[v], name: v.split('/').pop().replace(/\.[^.]+$/, '') } : null; };
            const all = published.flatMap(p => photos(p).map(im => ({ p, pic: picOf(p, im) }))).filter(x => x.pic?.width);
            const most = [...all].sort((x, y) => y.pic.width * y.pic.height - x.pic.width * x.pic.height)[0];
            const least = [...all].sort((x, y) => x.pic.width - y.pic.width)[0];
            const capOff = [];
            const kinds = { fills: [], real: [], page: [] };
            const kindOf = (v, want) => {
                const space = viewRoom(v);
                const room = Math.min(space.x / want.width, space.y / want.height);
                const fit = viewFit(v, want);
                return Math.abs(fit - room) < 1e-6 ? 'fills' : Math.abs(fit - 1 / v.dpr) < 1e-6 ? 'real' : 'page';
            };
            for (const dpr of [1, 2, 3]) {
                const ctx = await browser.newContext({ viewport: { width: 1366, height: 710 }, deviceScaleFactor: dpr });
                const p = await ctx.newPage();
                for (const [what, x] of [['the most pixels', most], ['the narrowest', least]]) {
                    if (!x) { capOff.push(`no photo with ${what}`); continue; }
                    await p.goto(`${base}/projects/${x.p.data.slug}/`);
                    await slidesReady(p);
                    const [n, i] = await p.evaluate((name) => {
                        const sets = [...document.querySelectorAll('project-slides')];
                        for (let n = 0; n < sets.length; n++) {
                            const i = [...sets[n].querySelectorAll('.frame img')].findIndex(img => (img.getAttribute('src') ?? '').split('/').pop().startsWith(`${name}.`));
                            if (i >= 0) return [n, i];
                        }
                        return [-1, -1];
                    }, x.pic.name);
                    if (n < 0) { capOff.push(`${dpr}x: ${x.pic.name} not found on its page`); continue; }
                    const want = await pagePhotos(p, `project-slides:nth-of-type(${n + 1})`);
                    await p.evaluate(([n, i]) => { const set = document.querySelectorAll('project-slides')[n]; set.goTo?.(i); set.scrollIntoView({ block: 'start', behavior: 'instant' }); }, [n, i]);
                    await rest(p);
                    await p.click(`project-slides:nth-of-type(${n + 1}) .current .frame`);
                    await viewRest(p);
                    const v = await p.evaluate(fullView);
                    await p.keyboard.press('Escape');
                    await viewGone(p);
                    const off = viewOff(v, want[i]);
                    const kind = off ? 'off' : kindOf(v, want[i]);
                    const said = `${dpr}x ${x.p.data.slug} (${want[i].width} × ${want[i].height}): ${Math.round(v.img?.width ?? 0)} × ${Math.round(v.img?.height ?? 0)}, the page ${Math.round(v.pageBox?.width ?? 0)}px, ${kind}`;
                    if (off || !v.pageBox || v.img.width < v.pageBox.width - 1) capOff.push(`${said}${off ? `: ${off}` : ''}`);
                    else kinds[kind].push(said);
                }
                if (dpr === 2) {
                    const stepped = [];
                    let steps = 0;
                    for (const pr of published.filter(q => setsOf(q).some(set => set.length > 1))) {
                        await p.goto(`${base}/projects/${pr.data.slug}/`);
                        await slidesReady(p);
                        const counts = await p.evaluate(() => [...document.querySelectorAll('project-slides')].map(el => el.querySelectorAll('.slide').length));
                        for (let n = 0; n < counts.length; n++) {
                            if (counts[n] < 2) continue;
                            const want = await pagePhotos(p, `project-slides:nth-of-type(${n + 1})`);
                            await p.evaluate((n) => { const set = document.querySelectorAll('project-slides')[n]; set.goTo?.(0); set.scrollIntoView({ block: 'start', behavior: 'instant' }); }, n);
                            await rest(p);
                            await p.click(`project-slides:nth-of-type(${n + 1}) .current .frame`);
                            await viewRest(p);
                            for (let i = 1; i < counts[n]; i++) {
                                await p.keyboard.press('ArrowRight');
                                await viewRest(p);
                                const v = await p.evaluate(fullView);
                                steps++;
                                const off = v.index !== i ? `photo ${v.index + 1}` : viewOff(v, want[i]);
                                if (off || !v.pageBox || v.img.width < v.pageBox.width - 1) stepped.push(`${pr.data.slug} photo ${i + 1}: ${Math.round(v.img?.width ?? 0)}px, the page ${Math.round(v.pageBox?.width ?? 0)}px${off ? `: ${off}` : ''}`);
                            }
                            await p.keyboard.press('Escape');
                            await viewGone(p);
                        }
                    }
                    if (stepped.length || !steps) capOff.push(`after a step (${steps} steps): ${stepped.slice(0, 4).join('; ') || 'none taken'}`);
                    kinds.steps = steps;
                }
                await ctx.close();
            }
            const need = ['fills', 'real', 'page'].filter(k => !kinds[k].length);
            check(`3. the full view's size, a trial: at 1366 × 710 with 1, 2 and 3 device pixels to the px, a file with more pixels than the window fills its limiting side, one with fewer is shown at one pixel of the file on one pixel of the screen, centred, a small file never smaller than the page shows it; and at 2 device pixels every photo reached by a step (${kinds.steps ?? 0}) at that size, never smaller than the page then shows it (${[...kinds.fills, ...kinds.real, ...kinds.page].join('; ')})`,
                capOff.length === 0 && need.length === 0, [...capOff, ...need.map(k => `no case of ${k}`)].join(' | '));
        }
        if (single) {
            await page.setViewportSize({ width: 1366, height: 710 });
            await page.goto(`${base}/projects/${single.data.slug}/`);
            await page.waitForTimeout(250);
            const loaded = await asSent();
            const want = await pagePhotos(page);
            await page.hover('project-slides .frame');
            await page.click('project-slides .frame');
            await viewRest(page);
            const opened = await page.evaluate(fullView);
            await page.keyboard.press('Escape');
            await viewGone(page);
            // What stays: the one <link> to PhotoSwipe's stylesheet, put in front of the site's own; nothing else.
            const closed = await page.evaluate(async () => {
                const sent = new DOMParser().parseFromString(await (await fetch(location.pathname)).text(), 'text/html');
                const link = document.head.querySelector('link[href="/lib/vendor/photoswipe.css"]');
                const next = link?.nextElementSibling?.getAttribute('href');
                link?.remove();
                const same = sent.body.innerHTML === document.body.innerHTML && sent.head.innerHTML === document.head.innerHTML;
                return { link: Boolean(link), next, same };
            });
            check('3. client/gallery.js touches nothing until a photo is opened, and leaves nothing behind but the link to PhotoSwipe\'s stylesheet in front of the site\'s own: on a page with one photo the document is the server\'s HTML after loading, and again after the photo was opened (with no dots and no arrows) and closed',
                loaded && opened.open === 1 && opened.label === want[0].alt && opened.dotLike.length === 0 && opened.arrows.every(a => !a?.shown) && viewOff(opened, want[0]) === '' && closed.link && closed.next === '/client/site.css' && closed.same, JSON.stringify({ loaded, open: opened.open, label: opened.label, off: viewOff(opened, want[0]), closed }));
        }

        // 3. the page's two layouts. Helpers for both.
        {
            const near = (a, b, by = 0.5) => Math.abs(a - b) <= by;
            const open = async (p, hash = '') => {
                await page.goto(addressOf(p, hash));
                await slidesReady(page);
                await page.mouse.move(Math.round(page.viewportSize().width / 2), 400);
                return lie(page);
            };
            const scrollTo = async (y) => {
                await page.evaluate(to => window.scrollTo({ top: to === 'end' ? document.documentElement.scrollHeight : to, behavior: 'instant' }), y);
                return lie(page);
            };
            // One turn of the wheel, more than half a set.
            const wheel = async (down = true) => {
                await page.mouse.wheel(0, (down ? 1 : -1) * Math.round((await page.evaluate(() => innerHeight) - pageOf(page.viewportSize().width).head) * 0.6));
                await rest(page);
                return lie(page);
            };
            // Do the two words that are fixed in the window's lower corners lie over anything? The word itself
            // over a line of a caption, a dot or a line of the information (2px of air), or the link's box within 8px of a
            // chevron's drawing. (Over a photo of a later set they may be: the sets pass under them.)
            const covered = () => page.evaluate(() => {
                const hit = (a, b, air) => a.left < b.right + air && b.left < a.right + air && a.top < b.bottom + air && b.top < a.bottom + air;
                const textRects = (el) => {
                    const out = [];
                    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
                    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
                        if (!n.data.trim()) continue;
                        const range = document.createRange();
                        range.selectNodeContents(n);
                        out.push(...[...range.getClientRects()].filter(r => r.width > 0 && r.height > 0));
                    }
                    return out;
                };
                const found = [];
                for (const a of document.querySelectorAll('#project-info .neighbours a')) {
                    if (getComputedStyle(a).position !== 'fixed') continue;
                    const name = a.textContent.trim();
                    const word = a.querySelector('span').getBoundingClientRect();
                    const box = a.getBoundingClientRect();
                    for (const slide of document.querySelectorAll('project-slides .slide')) {
                        if (!slide.getClientRects().length) continue;
                        const caption = slide.querySelector('.caption');
                        if (caption && textRects(caption).some(r => hit(word, r, 2))) found.push(`"${name}" over a caption`);
                        for (const dot of slide.querySelectorAll('.dot')) if (dot.getClientRects().length && hit(word, dot.getBoundingClientRect(), 2)) found.push(`"${name}" over a dot`);
                        for (const svg of slide.querySelectorAll('.arrow svg')) if (svg.getClientRects().length && hit(box, svg.getBoundingClientRect(), 8)) found.push(`"${name}" on a chevron`);
                    }
                    for (const part of document.querySelectorAll('#project-info .facts, #project-info .about')) if (textRects(part).some(r => hit(word, r, 2))) found.push(`"${name}" over the ${part.className === 'facts' ? 'facts' : 'description'}`);
                }
                return [...new Set(found)];
            });
            // Every photo of every project in a window of width × height: each as the design has it
            // (offDesign), nothing of it over anything else (overlapping), and, where the two words are
            // fixed in the corners, neither over a caption, a line of text or a chevron while a set is
            // directly under the header (as the first is when the page opens) or the page is at its end.
            const sweep = async (width, height) => {
                await page.setViewportSize({ width, height });
                const d = pageOf(width);
                const wrong = [];
                const corners = [];
                const idle = [];
                const tally = { photos: 0, upright: 0, lying: 0, alone: 0, bare: 0, long: 0, dotted: 0, wrapped: 0, widest: null, narrowest: null, lone: 0, still: 0 };
                for (const p of published) {
                    const counts = setsOf(p).map(set => set.length);
                    if (!counts.length) continue;
                    await page.goto(`${base}/projects/${p.data.slug}/`);
                    await slidesReady(page);
                    // Below 900px: once it has come to rest the page must still be at its top, the first photo under the header and not behind it, whatever the title's length.
                    if (!d.wide) {
                        await page.evaluate(() => document.fonts.ready.then(() => true));
                        await rest(page);
                        const opened = await lie(page);
                        if (opened.y !== 0 || opened.sets[0].frame.top < opened.head.bottom - 0.5) wrong.push(`${p.data.slug}: the page opens ${opened.y}px down, its photo from ${opened.sets[0].frame.top} under a header that ends at ${opened.head.bottom}`);
                        if (opened.head.bottom > d.head + 1) tally.wrapped++;
                    }
                    const show = (n, i) => page.evaluate(([k, j]) => document.querySelectorAll('project-slides')[k].setState?.({ index: j }), [n, i]);
                    for (let n = 0; n < counts.length; n++) {
                        if (d.wide && n > 0) await page.evaluate(([k, head]) => window.scrollTo({ top: document.querySelectorAll('project-slides')[k].getBoundingClientRect().top + scrollY - head, behavior: 'instant' }), [n, d.head]);
                        for (let i = 0; i < counts[n]; i++) {
                            if (i > 0) await show(n, i);
                            const at = await lie(page);
                            const set = at.sets[n];
                            const off = [set.current === i ? '' : `photo ${set.current + 1} shows`, offDesign(set, at), overlapping(set, at)].filter(Boolean).join('; ');
                            if (off) wrong.push(`${p.data.slug}, set ${n + 1}, photo ${i + 1}: ${off}`);
                            if (d.wide) for (const what of await covered()) corners.push(`${p.data.slug}, set ${n + 1} under the header, photo ${i + 1}: ${what}`);
                            // From 900px, a page with one set: it is as long as what is under the photo (the dots, the caption, whose 8px
                            // under it do not count since round 10, 2 Dec 2026) or the information makes it, and no longer. How far it
                            // scrolls is read from the page and held to that.
                            if (d.wide && counts.length === 1) {
                                const row = Math.max(set.frame.bottom, set.dots?.bottom ?? 0, set.caption ? set.caption.bottom : 0, set.prev?.bottom ?? 0, set.next?.bottom ?? 0);
                                const reach = Math.max(0, Math.max(row, at.info.bottom) + at.y - at.vh);
                                tally.lone++;
                                if (at.max === 0) tally.still++;
                                if (Math.abs(at.max - reach) > 1) idle.push(`${p.data.slug}, photo ${i + 1}: the page scrolls by ${at.max}px, where the row under the photo ends at ${Math.round(row * 100) / 100}px and the information at ${Math.round(at.info.bottom * 100) / 100}px in a window ${at.vh}px tall`);
                            }
                            tally.photos++;
                            if (set.a < 1) tally.upright++; else tally.lying++;
                            if (set.count === 1) tally.alone++;
                            if (!set.caption) tally.bare++;
                            else if (set.caption.height / parseFloat(set.caption.type.split(' / ')[1]) > 3.5) tally.long++;
                            const room = roomOf(at.vw, at.vh);
                            if (set.dots) tally.dotted++;
                            if (!tally.widest || set.a > tally.widest.a) tally.widest = { a: set.a, by: Math.abs(set.frame.width - room.width) <= EXACT ? 'width' : 'height' };
                            if (!tally.narrowest || set.a < tally.narrowest.a) tally.narrowest = { a: set.a, by: Math.abs(set.frame.width - room.width) <= EXACT ? 'width' : 'height' };
                        }
                        if (counts[n] > 1) await show(n, 0);
                    }
                    if (d.wide) {
                        await scrollTo('end');
                        const last = counts.length - 1;
                        for (let i = 0; i < counts[last]; i++) {
                            if (i > 0) { await show(last, i); await scrollTo('end'); }
                            for (const what of await covered()) corners.push(`${p.data.slug}, at the end of the page, photo ${i + 1} of the last set: ${what}`);
                        }
                    }
                }
                return { wrong, corners, idle, tally };
            };
            const told = (t) => `${t.photos} photos: ${t.upright} taller than wide, ${t.lying} wider, ${t.alone} alone in their set, ${t.bare} without a caption, ${t.long} with a caption of four lines or more; the widest, ${t.widest.a} : 1, limited by its ${t.widest.by}, the narrowest, ${t.narrowest.a} : 1, by its ${t.narrowest.by}`;

            // A project that has every part of the information and a neighbour on both sides: the one with the most to read.
            const whole = [...published]
                .filter(p => photos(p).length && factsOf(p).length >= 4 && texts(p.data.tags).length && texts(p.data.role).length && text(p.data.client) && text(p.data.years) && p.content.trim() && listed.indexOf(p.data.slug) > 0 && listed.indexOf(p.data.slug) < listed.length - 1)
                .sort((a, b) => b.content.length - a.content.length)[0];
            // One with details, if the content has one.
            const detailed = published.filter(p => photos(p).length && detailsOf(p).length).sort((a, b) => detailsOf(b).flat().length - detailsOf(a).flat().length)[0];
            // The information, measured: its parts, its lines, its type.
            const measure = () => page.evaluate(() => {
                const box = (el) => { if (!el || !el.getClientRects().length) return null; const b = el.getBoundingClientRect(); return { top: b.top, bottom: b.bottom, left: b.left, right: b.right, width: b.width, height: b.height }; };
                const info = document.querySelector('#project-info');
                const q = (sel) => info.querySelector(sel);
                const all = (sel) => [...info.querySelectorAll(sel)];
                const type = (el) => { if (!el) return ''; const s = getComputedStyle(el); return [s.fontSize, s.lineHeight, s.fontWeight].join(' / '); };
                const lines = all('.facts > p, .facts > .extra > p');
                return {
                    y: scrollY,
                    vw: document.documentElement.clientWidth,
                    vh: innerHeight,
                    wide: document.documentElement.scrollWidth,
                    centre: document.documentElement.clientWidth / 2,
                    info: box(info),
                    position: getComputedStyle(info).position,
                    least: getComputedStyle(info).minHeight,
                    facts: box(q('.facts')),
                    about: box(q('.about')),
                    desc: box(q('.description')),
                    paras: all('.description p').map(box),
                    lines: lines.map(p => ({ ...box(p), text: p.textContent.replace(/\s+/g, ' ').trim(), spaced: p.classList.contains('years') ? Boolean(p.previousElementSibling) : Boolean(p.parentElement.classList.contains('extra') && !p.previousElementSibling && p.parentElement.previousElementSibling) })),
                    types: { facts: type(lines[0]), text: type(q('.description p')) },
                    labels: all('.label').map(l => `${l.textContent} ${getComputedStyle(l).fontWeight}`).join(', '),
                    heavy: all('.facts > p, .description p').filter(p => getComputedStyle(p).fontWeight !== '300').length,
                    colours: [...new Set(all('.facts, .facts *, .about, .about *').map(el => getComputedStyle(el).color))].join(' / '),
                    ink: getComputedStyle(document.body).color,
                    slanted: all('.facts > p, .facts > p *').filter(el => getComputedStyle(el).transform !== 'none').length,
                    titles: all('h1, h2, h3, .row, .title').length,
                    nav: box(q('.neighbours')),
                };
            });
            // The facts' lines: each entry takes whole lines of `step` (one, or more where it wraps), and
            // nothing is between two entries but one empty line before the years and before each block of details.
            const linesOff = (m, step, wanted) => {
                const off = [];
                if (m.lines.map(l => l.text).join(' | ') !== wanted.join(' | ')) off.push(`lines "${m.lines.map(l => l.text).join(' | ')}"`);
                m.lines.forEach((l, i) => {
                    const takes = l.height / step;
                    if (takes < 0.99 || !near(takes, Math.round(takes), 0.02)) off.push(`"${l.text}" takes ${takes.toFixed(3)} lines`);
                    if (i > 0 && !near((l.top - m.lines[i - 1].bottom) / step, l.spaced ? 1 : 0, 0.02)) off.push(`${((l.top - m.lines[i - 1].bottom) / step).toFixed(3)} empty lines before "${l.text}", not ${l.spaced ? 1 : 0}`);
                });
                return off;
            };
            // The header, as both layouts have it: `back` at the left, the title in the middle of the page.
            const headOff = async (at) => {
                const d = pageOf(at.vw);
                const h = await page.evaluate(() => {
                    const type = (el) => { const s = getComputedStyle(el); return [s.fontSize, s.lineHeight, s.fontWeight].join(' / '); };
                    const head = document.querySelector('.project-head');
                    const title = head.querySelector('h1');
                    const back = head.querySelector('.back');
                    const link = back.querySelector('a');
                    const range = document.createRange();
                    range.selectNodeContents(title);
                    const text = range.getBoundingClientRect();
                    return {
                        position: getComputedStyle(head).position, ground: getComputedStyle(head).backgroundColor, image: getComputedStyle(head).backgroundImage, page: getComputedStyle(document.body).backgroundColor,
                        title: type(title), back: type(link), href: title.querySelector('a')?.getAttribute('href') ?? '', home: link.getAttribute('href'), word: link.textContent,
                        middle: (text.left + text.right) / 2, titleTop: title.getBoundingClientRect().top, lines: Math.round(title.getBoundingClientRect().height / parseFloat(getComputedStyle(title).lineHeight)),
                        backLeft: back.getBoundingClientRect().left, backTop: back.getBoundingClientRect().top, lean: getComputedStyle(link).transform, colour: getComputedStyle(link).color,
                    };
                });
                const off = [];
                const padding = d.wide ? { top: 39, side: 34 } : { top: 50, side: 24 };
                if (h.position !== 'sticky' || !near(at.head.top, 0) || !at.headOnTop) off.push(`header ${h.position} at ${at.head.top}, its links ${at.headOnTop ? 'on top' : 'covered'}`);
                if (h.lines === 1 && !near(at.head.height, d.head)) off.push(`header ${at.head.height} tall, not ${d.head}`);
                if (h.ground !== h.page || h.image !== 'none') off.push(`header ground ${h.ground} ${h.image}`);
                if (h.title !== d.title || h.back !== d.back) off.push(`title ${h.title}, back ${h.back}`);
                if (h.href !== '#project-info' || h.home !== '/' || h.word !== 'back') off.push(`title to "${h.href}", "${h.word}" to "${h.home}"`);
                if (!near(h.middle, at.vw / 2, 0.75)) off.push(`title's middle at ${h.middle} in a page ${at.vw} wide`);
                if (!near(h.titleTop, padding.top) || !near(h.backTop, padding.top) || !near(h.backLeft, padding.side)) off.push(`title ${h.titleTop} down, back at ${h.backLeft}, ${h.backTop}, not ${padding.side}, ${padding.top}`);
                if (h.colour !== 'rgb(128, 114, 121)' || !/^matrix\(1, 0, 0\.105\d*, 1, 0, 0\)$/.test(h.lean)) off.push(`back ${h.colour} ${h.lean}`);
                return off.join('; ');
            };
            // A stand-in for a project without photos, if the content has none: one with its sets taken out of the page.
            const bare = published.find(p => !photos(p).length && (factsOf(p).length || p.content.trim()));
            const openBare = async () => {
                const stand = bare ?? longest;
                await page.goto('about:blank');
                await page.goto(`${base}/projects/${stand.data.slug}/`);
                if (!bare) {
                    await slidesReady(page);
                    await page.evaluate(() => { document.querySelector('.sets')?.remove(); window.scrollTo({ top: 0, behavior: 'instant' }); });
                }
                await page.mouse.move(Math.round(page.viewportSize().width / 2), 400);
                await rest(page);
                return lie(page);
            };

            // --- From 900px wide: the sets of photos are the left half of the page, each photo right-aligned to
            // the page's centre; the information stays in place on the right, under the header, while the sets
            // scroll by; nothing snaps; "previous" and "next" are fixed in the window's lower corners.
            await page.setViewportSize({ width: 1366, height: 710 });
            if (oneSet) {
                const at = await open(oneSet);
                const off = [offDesign(at.sets[0], at), await headOff(at)].filter(Boolean).join('; ');
                check(`3. at 1366 × 710 a project page opens with its photo directly under the 71px header, in the left half of the page and right-aligned to its centre, as large as fits, its dots and its caption under it and its chevrons on its edges, drawn in the link colour, fully opaque, with a soft white edge; back at the left of the header, the title in the middle of the page (${oneSet.data.slug})`,
                    at.sets.length === 1 && off === '' && near(at.sets[0].top, 71) && at.y === 0, off || `${at.sets.length} set, its top at ${at.sets[0].top}, the page at ${at.y}`);
            }
            for (const [width, height] of [[1366, 710], [900, 600]]) {
                const { wrong, corners, idle, tally } = await sweep(width, height);
                check(`3. at ${width} × ${height} every photo of every project is as large as fits its half of the page and the window under the header, the side that limits it exactly on its limit, right-aligned to the centre, without a border, the shadow around it, its picture over the whole box, in a set of several photos its dots under it, then its caption between side columns (on a page with "previous" at least ${CLEAR}px from the half's left edge), its chevrons on its edges in the middle of its height, their drawing in the link colour, fully opaque, with a soft white edge and no disc, and nothing over anything else; its sizes attribute gives its width to the pixel (${told(tally)}; ${tally.dotted} with dots)`,
                    wrong.length === 0 && tally.photos === published.reduce((n, p) => n + photos(p).length, 0), wrong.slice(0, 3).join(' | '));
                check(`3. at ${width} × ${height} "previous" and "next", fixed in the window's lower corners, lie over no caption, no dot, no line of the information and no chevron, every photo as large as its room: with each set directly under the header, for every photo of it, and at the end of the page, on every project page`, corners.length === 0, corners.slice(0, 4).join(' | '));
                check(`3. at ${width} × ${height} a project page with one set of photos is only as long as what is under its photo, or its information, makes it: nothing under the caption's row adds to the page, so a page whose photo, dots, caption and information are all in the window has nothing to scroll (how far the page scrolls, read for each of the ${tally.lone} photos on such pages; with ${tally.still} of them it does not scroll at all)`,
                    idle.length === 0 && tally.lone > 0, idle.slice(0, 4).join(' | '));
            }
            await page.setViewportSize({ width: 1366, height: 710 });

            if (!whole) check('3. the information\'s layout: ok (no project in content has tags, a role, a client, years, a description and a neighbour on both sides; its checks were skipped)', true);
            else {
                const slug = whole.data.slug;
                const at = await open(whole);
                const m = await measure();
                const d = pageOf(1366);
                check(`3. at 1366 × 710 the information is the right half of the page, from 8.5px right of the centre: the description, 245px wide, then 20px on the facts, 232px wide; both start 4px under the header, at 75px (${slug})`,
                    near(m.info.left, m.centre + 8.5) && near(m.about.left, m.centre + 8.5) && near(m.about.width, 245) && near(m.facts.left, m.about.right + 20) && near(m.facts.width, 232) && near(m.info.top, 71) && near(m.paras[0].top, 75) && near(m.lines[0].top, 75),
                    `the description from ${m.about.left - m.centre}px right of the centre, ${m.about.width}px wide; the facts ${m.facts.left - m.about.right}px on, ${m.facts.width}px wide; first lines at ${m.paras[0].top} and ${m.lines[0].top}`);
                const lines = linesOff(m, 17.75, factsOf(whole));
                check('3. the facts: "type:", "role:" and "for:" in Bold, colon and all, everything else Light, all of it and the description in the text colour, nothing slanted; 12.5px on a line of 17.75px (1.42), an entry that wraps taking whole lines, the years one empty line under the rest; the description 12.5px / 15.2px, its paragraphs 0.55em apart',
                    m.labels === 'type: 700, role: 700, for: 700' && m.heavy === 0 && m.colours === m.ink && m.slanted === 0 && lines.length === 0 && m.types.facts === d.facts && m.types.text === d.text
                    && m.paras.slice(1).every((para, i) => near(para.top - m.paras[i].bottom, 0.55 * 12.5, 0.05)),
                    `labels ${m.labels}; ${m.heavy} lines not Light; colours ${m.colours} (text ${m.ink}); ${m.slanted} slanted; ${lines.join('; ')}; facts ${m.types.facts}, description ${m.types.text}; paragraphs ${m.paras.slice(1).map((para, i) => (para.top - m.paras[i].bottom).toFixed(2)).join(', ')} apart`);
                check('3. the project\'s title is in the page header only: the information has no heading and no title row', m.titles === 0 && await page.evaluate(() => document.querySelectorAll('h1').length) === 1, `${m.titles} in the information`);

                // The two words in the window's lower corners.
                const placed = (a, side, to) => {
                    const off = [];
                    if (!a) return [`no "${side}"`];
                    if (a.text !== side || a.href !== `/projects/${to}/`) off.push(`"${a.text}" to ${a.href}`);
                    if (a.position !== 'fixed') off.push(`"${side}" is ${a.position}`);
                    if (side === 'previous' ? !near(a.left, 34) : !near(a.right, at.vw - 40)) off.push(`"${side}" from ${a.left} to ${a.right}`);
                    if (!near(a.bottom, at.vh - 26) || !near(a.height, 12 + 15.2 + 12, 0.1)) off.push(`"${side}" ends ${at.vh - a.bottom}px above the window's lower edge and is ${a.height} tall`);
                    if (a.colour !== 'rgb(128, 114, 121)' || a.underline !== 'none' || a.type !== d.text) off.push(`"${side}" ${a.colour}, ${a.underline}, ${a.type}`);
                    if (a.inline !== 'inline-block' || !new RegExp(`^matrix\\(1, 0, ${side === 'previous' ? '' : '-'}0\\.105\\d*, 1, 0, 0\\)$`).test(a.lean)) off.push(`"${side}" leans ${a.lean} (${a.inline})`);
                    return off;
                };
                const index = listed.indexOf(slug);
                const cornerOff = [...placed(at.prev, 'previous', listed[index - 1]), ...placed(at.next, 'next', listed[index + 1])];
                await page.hover('#project-info .neighbours .next');
                const hovered = await page.evaluate(() => getComputedStyle(document.querySelector('#project-info .neighbours .next')).color);
                await page.mouse.move(683, 400);
                check('3. at 1366 × 710 the words "previous" and "next" are fixed in the window\'s lower corners, 34px from its left edge and 40px from its right, 26px above its lower edge with 12px of link above and below the word; in the tag colour, not underlined, "previous" leaning backwards and "next" forwards; the link colour when pointed at',
                    cornerOff.length === 0 && hovered === 'rgb(153, 86, 122)', cornerOff.join('; ') || `pointed at: ${hovered}`);

                // By keyboard: the word shows its focus; Enter follows it; the page it opens points back.
                let tabs = 0;
                while (tabs++ < 60 && !await page.evaluate(() => document.activeElement?.matches('.neighbours .next'))) await page.keyboard.press('Tab');
                const focus = await page.evaluate(() => { const a = document.activeElement; const s = getComputedStyle(a); return { on: a.matches('.neighbours .next:focus-visible'), outline: `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor} ${s.outlineOffset}`, shown: a.getBoundingClientRect().top >= 0 && a.getBoundingClientRect().bottom <= innerHeight, y: scrollY }; });
                await page.keyboard.press('Enter');
                await page.waitForURL(`**/projects/${listed[index + 1]}/`).catch(() => {});
                const went = new URL(page.url()).pathname;
                const backTo = await page.evaluate(() => document.querySelector('#project-info .neighbours .prev')?.getAttribute('href') ?? '');
                await page.click('#project-info .neighbours .prev');
                await page.waitForURL(`**/projects/${slug}/`).catch(() => {});
                const home = new URL(page.url()).pathname;
                check('3. "next" takes keyboard focus where it stands, with the site\'s outline, Enter opens the next project in the Index\'s order, and that page\'s "previous" leads back',
                    focus.on && focus.shown && focus.outline === 'solid 2px rgb(153, 86, 122) 2px' && went === `/projects/${listed[index + 1]}/` && backTo === `/projects/${slug}/` && home === `/projects/${slug}/`,
                    `${JSON.stringify(focus)}; opened ${went}; its "previous" to ${backTo}; then ${home}`);
            }
            if (!detailed) check('3. a project\'s details on its page: ok (no project with photos has details; the layout checks were skipped)', true);
            else {
                const sizesTold = [];
                const wrong = [];
                for (const [width, height, step] of [[1366, 710, 17.75], [390, 844, 23.43]]) {
                    await page.setViewportSize({ width, height });
                    await open(detailed);
                    const m = await measure();
                    wrong.push(...linesOff(m, step, factsOf(detailed)).map(o => `${width} × ${height}: ${o}`));
                    if (m.lines.some(l => l.left < m.facts.left - 0.5 || l.right > m.facts.right + 0.5)) wrong.push(`${width} × ${height}: a line reaches outside the facts`);
                    sizesTold.push(`${m.lines.length} lines on ${Math.round(m.facts.height / step)} of ${step}px at ${width} × ${height}`);
                }
                check(`3. a project's details follow its years in the facts, in the facts' type: every line typed a line of its own, the lines of a block one under the other, one empty line before each block (${detailed.data.slug}: ${detailsOf(detailed).map(b => b.length).join(' + ')} lines; ${sizesTold.join(', ')})`, wrong.length === 0, wrong.slice(0, 4).join('; '));
                await page.setViewportSize({ width: 1366, height: 710 });
            }

            // Nothing snaps, and the information stays where it is while the sets pass.
            {
                const walked = multi ?? many;
                const start = await open(walked);
                const seen = [];
                const moved = [];
                for (const turn of [240, 310, 180]) {
                    const before = await lie(page);
                    await page.mouse.wheel(0, turn);
                    await rest(page);
                    const at = await lie(page);
                    seen.push(at);
                    if (Math.abs(at.y - Math.min(before.y + turn, at.max)) > 1) moved.push(`a turn of ${turn}px from ${before.y} rests at ${at.y}`);
                }
                const end = await scrollTo('end');
                const fits = start.info.height <= start.vh - 71 + 0.5;
                const stays = [...seen, ...(fits ? [end] : [])].filter(at => infoOff(at) || at.head.top !== 0 || !at.headOnTop || !near(at.prev?.left ?? 34, 34) || !near(at.prev?.bottom ?? at.vh - 26, at.vh - 26) || !near(at.next?.right ?? at.vw - 40, at.vw - 40) || !near(at.next?.bottom ?? at.vh - 26, at.vh - 26));
                check(`3. from 900px nothing snaps: a turn of the wheel leaves the page where it stops, and while the sets pass on the left the header, the information under it (its first lines at 75px) and the two words in the corners stay where they are (${walked.data.slug}, ${start.sets.length} set${start.sets.length > 1 ? 's' : ''}, scrolled to ${seen.map(at => Math.round(at.y)).join(', ')} and to the end at ${Math.round(end.y)})`,
                    start.snap === 'none' && start.position === 'sticky' && moved.length === 0 && stays.length === 0 && seen.every(at => near(at.sets[0].top, 71 - at.y, 1)) && (seen.at(-1).y > 100 || !multi),
                    start.snap !== 'none' ? `the page snaps (${start.snap})` : moved.join('; ') || stays.map(at => `at ${at.y}: ${infoOff(at) || `header ${at.head.top}, previous ${at.prev?.left}, ${at.prev?.bottom}, next ${at.next?.right}, ${at.next?.bottom}`}`).join('; ') || `the first set at ${seen.map(at => at.sets[0].top).join(', ')}`);
                // A page opened at #project-info, and the title link: the information is where it always is, so the page does not move.
                await page.goto('about:blank');
                await open(walked, '#project-info');
                await rest(page);
                const landed = await lie(page);
                await scrollTo(Math.min(300, landed.max));
                const from = await lie(page);
                await page.click('.project-head h1 a');
                await rest(page);
                const clicked = await lie(page);
                check('3. from 900px a page opened at #project-info stays at its top, and the title link leaves the page where it is: the information is in place already', landed.y === 0 && infoOff(landed) === '' && clicked.y === from.y && infoOff(clicked) === '' && new URL(page.url()).hash === '#project-info', `opened at ${landed.y}; the link at ${from.y} leaves it at ${clicked.y}; ${infoOff(landed) || infoOff(clicked)}`);
            }

            // An information taller than the window: every line of it can be reached.
            // Alone beside one short set it is what makes the page tall, and scrolls with it like any text;
            // beside sets taller than itself it stays under the header until the end of the sets takes it
            // along, and its last lines are in the window at the end of the page.
            if (longest) {
                const reach = [];
                const cases = [];
                const tallest = async (p, width, height) => {
                    await page.setViewportSize({ width, height });
                    const startAt = await open(p);
                    const m = await measure();
                    const over = Math.round(startAt.info.height - (height - 71));
                    const endAt = await scrollTo('end');
                    const last = await measure();
                    const text = Math.max(last.facts?.bottom ?? 0, last.about?.bottom ?? 0);
                    const off = [];
                    if (!near(m.paras[0].top, 75) || !near(m.lines[0].top, 75)) off.push(`its first lines at ${m.paras[0].top} and ${m.lines[0].top} when the page opens`);
                    if (endAt.y < endAt.max - 1) off.push(`the page stops at ${endAt.y} of ${endAt.max}`);
                    if (text > height - 72 + 0.5 || endAt.info.bottom > height + 0.5) off.push(`at the end of the page its text ends at ${text} and its box at ${endAt.info.bottom} in a window ${height} tall`);
                    if (over > 0 && endAt.max < over - 1) off.push(`it is ${over}px taller than the window allows and the page scrolls only ${endAt.max}px`);
                    cases.push(`${p.data.slug} at ${width} × ${height}: ${over > 0 ? `${over}px taller than its room` : 'not taller than its room'}, beside ${startAt.sets.length} set${startAt.sets.length > 1 ? 's' : ''} ${Math.round(startAt.sets.at(-1).bottom - startAt.sets[0].top)}px tall`);
                    if (off.length) reach.push(`${p.data.slug} at ${width} × ${height}: ${off.join('; ')}`);
                    return over;
                };
                const alone = await tallest(longest, 900, 600);
                let beside = 0;
                if (multi) {
                    // A window in which the information of the project with several sets is some 40px taller than its room.
                    await page.setViewportSize({ width: 900, height: 600 });
                    const tall = (await open(multi)).info.height;
                    const height = Math.max(260, Math.round(tall + 71 - 40));
                    beside = await tallest(multi, 900, height);
                    // Half way down the sets it is still under the header: that is the price, its end shows only at the end of the page.
                    const mid = await scrollTo(200);
                    if (beside > 0 && !near(mid.info.top, 71)) reach.push(`${multi.data.slug}: 200px down, the information's top is at ${mid.info.top}`);
                }
                check(`3. from 900px an information taller than the window can be read to its end: its first lines are at 75px when the page opens, and at the end of the page its last line is in the window, 72px above its lower edge or more (${cases.join('; ')})`,
                    reach.length === 0 && (alone > 0 || beside > 0), reach.join(' | ') || (alone > 0 || beside > 0 ? '' : 'no information was taller than its room: nothing was tested'));
                await page.setViewportSize({ width: 1366, height: 710 });
            }

            // A page with several sets, as it opens: a slideshow for each set, in set order, each directly under the one
            // before, with its own photos, named for its place and showing its first. Returns what is off.
            const setsOff = (start, p) => {
                const want = setsOf(p);
                const title = String(p.data.title).trim();
                const wrong = [];
                if (start.sets.length !== want.length) wrong.push(`${start.sets.length} slideshows for ${want.length} sets`);
                start.sets.forEach((set, i) => {
                    const files = want[i] ?? [];
                    if (set.count !== files.length || set.files.some((f, n) => !f.startsWith(`${stem(files[n] ?? { image: '?' })}.`))) wrong.push(`set ${i + 1} holds ${set.files.join(', ')}`);
                    if (set.shown !== 1 || set.current !== 0) wrong.push(`set ${i + 1} shows ${set.shown} photos, the current one number ${set.current + 1}`);
                    if (set.label !== `Photos of ${title}, set ${i + 1} of ${want.length}`) wrong.push(`set ${i + 1} is named "${set.label}"`);
                    if (i > 0 && !near(set.top, start.sets[i - 1].bottom)) wrong.push(`set ${i + 1} starts ${set.top - start.sets[i - 1].bottom}px after the one before`);
                });
                return wrong;
            };
            // The made-up page with several sets (madePage, above), in the browser: is it a project page like any other?
            // Its slideshows as on any page with several sets; the first photo loaded, so the build's pictures are the ones
            // it shows; and each set's first photo, with the row under it, as the design has it for every photo of every
            // project (offDesign, overlapping), which takes the site's stylesheets, the proportions its generated rules
            // give and the words "previous" and "next" on the page. The two checks that need such a page whatever the
            // content holds stand on this one: the chevron of a later set, after this, and the full view of a later set, above.
            if (madePage.error) check('3. in the browser the made-up page with several sets is a project page like any other', false, `it could not be made: ${madePage.error}`);
            else {
                const start = await open(madePage);
                const wrong = setsOff(start, madePage);
                const loaded = await page.waitForFunction(() => { const img = document.querySelector('project-slides .slide.current img'); return Boolean(img) && img.complete && img.naturalWidth > 0; }, null, { timeout: 10000 }).then(() => true, () => false);
                if (!loaded) wrong.push('its first photo did not load');
                if (!start.prev || !start.next) wrong.push('it has not both words, "previous" and "next"');
                for (let n = 0; n < Math.min(start.sets.length, MADE_SETS.length); n++) {
                    if (n > 0) await page.evaluate(([k, head]) => window.scrollTo({ top: document.querySelectorAll('project-slides')[k].getBoundingClientRect().top + scrollY - head, behavior: 'instant' }), [n, pageOf(1366).head]);
                    const at = await lie(page);
                    const off = [offDesign(at.sets[n], at), overlapping(at.sets[n], at)].filter(Boolean).join('; ');
                    if (off) wrong.push(`set ${n + 1}: ${off}`);
                }
                check(`3. in the browser the made-up page with several sets is a project page like any other: one slideshow per set, in set order, one directly under the other, each with its own photos and showing its first; the first photo loaded; each set's first photo, its caption and its chevrons as the design has them at 1366 × 710, the chevrons in the link colour with their soft white edge (${MADE_SETS.join(' + ')} photos)`, wrong.length === 0, wrong.slice(0, 4).join('; '));
            }
            // The "next" chevron of a later set that has photos to move through: it moves that set on and no other, and
            // focus stays in that set, on a chevron. Tried on the made-up page on every run, and on a project of the
            // content as well when one has such a set (none has since 26 Nov 2026). The page is read once the set has
            // moved on (or after 5s, which the check then fails on).
            {
                const laterNext = async (p) => {
                    const counts = setsOf(p).map(set => set.length);
                    const later = counts.findIndex((n, i) => i > 0 && n > 1);
                    const start = await open(p);
                    if (start.sets.length !== counts.length || later < 0) return { later, ok: false, said: `${p.data.slug}: ${start.sets.length} slideshows on the page, ${counts.join(' + ') || 'no'} photos wanted` };
                    await page.evaluate(i => document.querySelectorAll('project-slides')[i].scrollIntoView({ behavior: 'instant' }), later);
                    await rest(page);
                    await page.focus(`project-slides:nth-of-type(${later + 1}) .current .next`);
                    await page.keyboard.press('Enter');
                    await page.waitForFunction(i => document.querySelectorAll('project-slides')[i].state.index > 0, later, { timeout: 5000 }).catch(() => {});
                    const moved = (await lie(page)).sets.map(set => set.current).join();
                    const focus = await page.evaluate(i => document.activeElement?.closest('project-slides') === document.querySelectorAll('project-slides')[i] && document.activeElement.classList.contains('arrow'), later);
                    return { later, ok: moved === counts.map((_, k) => (k === later ? 1 : 0)).join() && focus, said: `${p.data.slug}: the sets at ${moved}, focus ${focus ? 'on a chevron of that set' : 'not on a chevron of that set'}` };
                };
                const own = multis.find(p => setsOf(p).slice(1).some(set => set.length > 1));
                const tried = madePage.error ? [{ later: -1, ok: false, said: `the made-up page could not be made: ${madePage.error}` }] : [await laterNext(madePage)];
                if (own) tried.push(await laterNext(own));
                check(`3. the "next" chevron of a later set, pressed from the keyboard, moves that set only, and keeps focus on a chevron of that set (set ${tried[0].later + 1} of the made-up page, ${MADE_SETS.join(' + ')} photos; ${own ? `set ${tried[1].later + 1} of ${own.data.slug}, ${setsOf(own).map(set => set.length).join(' + ')}` : 'no project in content has a later set of several photos'})`,
                    tried.every(t => t.ok), tried.map(t => t.said).join('; '));
            }

            // The arrow keys: the set on screen, and no other. Sets are short here, so several are in the window at once.
            if (!multi) check('3. sets: ok (no multi-set project in content; the checks that need two sets were skipped)', true);
            else {
                const want = setsOf(multi);
                const start = await open(multi);
                const wrong = setsOff(start, multi);
                check(`3. one slideshow per set, in set order, one directly under the other, each with its own photos and showing its first (${multi.data.slug}: ${want.map(set => set.length).join(' + ')})`, wrong.length === 0, wrong.slice(0, 4).join('; '));

                const indexes = async () => (await lie(page)).sets.map(set => set.current);
                const only = (i, n) => want.map((_, k) => (k === i ? n : 0)).join();
                // The set the keys are tried on under the header: a later set with photos to move through, if there is one.
                const later = want.findIndex((set, i) => i > 0 && set.length > 1);
                const keyed = later > 0 ? later : 1;
                await open(multi);
                await page.evaluate(i => document.querySelectorAll('project-slides')[i].scrollIntoView({ behavior: 'instant' }), keyed);
                await rest(page);
                await page.keyboard.press('ArrowRight');
                const right = (await indexes()).join();
                await page.keyboard.press('ArrowLeft');
                const left = (await indexes()).join();
                await scrollTo(0);
                await page.keyboard.press('ArrowRight');
                const first = (await indexes()).join();
                await page.keyboard.press('ArrowLeft');
                await scrollTo('end');
                await page.keyboard.press('ArrowRight');
                const last = (await indexes()).join();
                check(`3. at 1366 × 710, where several sets are in the window at once, the arrow keys move the set that has the most of the window and no other: set ${keyed + 1} when it is under the header, the first at the top of the page, the last at its end`,
                    right === only(keyed, Math.min(1, want[keyed].length - 1)) && left === only(-1, 0) && first === only(0, Math.min(1, want[0].length - 1)) && last === only(want.length - 1, Math.min(1, want.at(-1).length - 1)), `${right} then ${left}; at the top ${first}; at the end ${last}`);
            }
            // A set that ends above the middle of the window (a very wide photo) still has the keys.
            {
                const flat = [...readFileSync(join(dist, 'client/slides.css'), 'utf8').matchAll(/#slides-(.+)-1 \.slide:nth-child\((\d+)\)\{--a:([\d.]+)\}/g)]
                    .map(m => ({ slug: m[1], n: Number(m[2]), a: Number(m[3]) })).filter(f => published.some(p => p.data.slug === f.slug && setsOf(p).length === 1 && firstSet(p).length > 1)).sort((x, y) => y.a - x.a)[0];
                if (!flat || flat.a < 2.5) check('3. the keys on a short set: ok (no one-set project has a photo two and a half times as wide as tall; the check was skipped)', true);
                else {
                    await page.goto(`${base}/projects/${flat.slug}/`);
                    await slidesReady(page);
                    await page.evaluate(i => document.querySelector('project-slides').setState({ index: i }), flat.n - 1);
                    const at = await lie(page);
                    const to = flat.n > 1 ? 'ArrowLeft' : 'ArrowRight';
                    await page.keyboard.press(to);
                    const after = (await lie(page)).sets[0].current;
                    check(`3. a set that ends above the middle of the window still answers the arrow keys (${flat.slug}, photo ${flat.n}, ${flat.a} : 1: the set ends at ${Math.round(at.sets[0].bottom)}px in a window 710px tall)`, at.sets[0].bottom < (71 + 710) / 2 && after === flat.n - 1 + (to === 'ArrowLeft' ? -1 : 1), `photo ${after + 1} after ${to}`);
                }
            }

            // A project with no photos: the information where it would be, in the right half; nothing on the left; the page no taller than the window, or than its text.
            if (bare ?? longest) {
                const wrong = [];
                for (const [width, height] of [[1366, 710], [390, 844]]) {
                    await page.setViewportSize({ width, height });
                    const at = await openBare();
                    const d = pageOf(width);
                    const tall = at.max + at.vh;
                    const end = at.y + at.info.bottom;
                    if (at.y !== 0) wrong.push(`${width} × ${height}: the page comes to rest ${at.y}px down`);
                    if (Math.abs(tall - Math.max(at.vh, end)) > 1) wrong.push(`${width} × ${height}: the page is ${tall}px tall, the window ${at.vh}px, and the information ends at ${end}`);
                    if (!near(at.info.top, at.head.bottom)) wrong.push(`${width} × ${height}: the information's top at ${at.info.top}, the header to ${at.head.bottom}`);
                    if (d.wide ? !near(at.info.left, width / 2 + 8.5) || !near(at.info.right, width - 34) : !near(at.info.left, 0) || !near(at.info.right, width)) wrong.push(`${width} × ${height}: the information from ${at.info.left} to ${at.info.right}`);
                    if (d.wide && infoOff(at)) wrong.push(`${width} × ${height}: ${infoOff(at)}`);
                    // In one column it is as tall as its text and no taller: under a header of two lines a
                    // screen's worth of minimum height would be more than the window has left.
                    const least = await page.evaluate(() => getComputedStyle(document.querySelector('#project-info')).minHeight);
                    if (!['0px', 'auto'].includes(least)) wrong.push(`${width} × ${height}: the information is at least ${least} tall, whatever its text`);
                    if (at.wide > width) wrong.push(`${width} × ${height}: the page is ${at.wide}px wide`);
                }
                check(`3. a project with no photos: at 1366 × 710 the information is where it always is, the right half of the page under the header, and the left half is empty; at 390 × 844 it follows the header; either way it is as tall as its text and the page no taller than the window or than that (${bare ? bare.data.slug : `${longest.data.slug}, its sets taken out`})`, wrong.length === 0, wrong.join('; '));
            }

            // --- Below 900px: the page opens on the photo and its caption under the header; each set is as tall
            // as its photo and the row under it, and the information, in one column, follows the last set
            // directly (the owner, 1 Dec 2026: "Project page on mobile description needs to be married up (like,
            // no more snap down, too confusing / not clear there's more text below)"; "text should be displayed
            // below the photo." "no reserved blank."). Nothing snaps.
            await page.setViewportSize({ width: 390, height: 844 });
            // The information's first line, as the page has it: the first line of text in it (the facts' first, or
            // the description's where there are no facts), its top and bottom by its line box.
            const firstLine = () => page.evaluate(() => {
                const el = document.querySelector('#project-info :is(.facts > p, .description p, .links li, .neighbours a)');
                const b = el.getBoundingClientRect();
                return { top: b.top, bottom: b.top + parseFloat(getComputedStyle(el).lineHeight) };
            });
            if (oneSet) {
                const at = await open(oneSet);
                const off = [offDesign(at.sets[0], at), await headOff(at)].filter(Boolean).join('; ');
                const line = await firstLine();
                check(`3. at 390 × 844 a project page opens on its photo and caption under the 95px header: the photo in the middle of the page, 24px from its edges at most, the caption under it between the two chevrons, which are at the page's edges; the set ends with that row, and the information follows it directly, its first line in the window (${oneSet.data.slug})`,
                    at.sets.length === 1 && off === '' && near(at.sets[0].top, 95) && near(at.info.top, at.sets[0].bottom) && line.bottom <= at.vh + 0.5 && at.y === 0, off || `${at.sets.length} set from ${at.sets[0].top} to ${at.sets[0].bottom}; the information from ${at.info.top}, its first line to ${line.bottom}; the page at ${at.y}`);
            }
            // On every project page with photos, at 390 × 844 and 800 × 600: the information's first line is 8px
            // (the section's top padding) under the end of the last set, and the set ends with the row under its
            // photo (the caption and the 8px under it, or the chevrons), so nothing is kept blank between them;
            // at 390 × 844 the first line is in the first window on every page with one set.
            {
                const wrong = [];
                let pages = 0;
                let first = 0;
                for (const [width, height] of [[390, 844], [800, 600]]) {
                    await page.setViewportSize({ width, height });
                    for (const p of published.filter(q => photos(q).length)) {
                        const at = await open(p);
                        const line = await firstLine();
                        const set = at.sets.at(-1);
                        const row = Math.max(set.frame.bottom, set.caption ? set.caption.bottom + 8 : 0, set.prev?.bottom ?? 0, set.next?.bottom ?? 0);
                        const where = `${p.data.slug} at ${width} × ${height}`;
                        pages++;
                        if (!near(set.bottom, row) || !near(at.info.top, set.bottom) || !near(line.top - set.bottom, 8)) wrong.push(`${where}: the row ends at ${row}, the set at ${set.bottom}, the information at ${at.info.top}, its first line at ${line.top}`);
                        if (width === 390 && at.sets.length === 1) {
                            first++;
                            if (at.y !== 0 || line.bottom > at.vh + 0.5) wrong.push(`${where}: the first line ends at ${line.bottom} in a window ${at.vh} tall (the page at ${at.y})`);
                        }
                    }
                }
                check(`3. below 900px the information's first line is 8px under the row that ends the last set, on every project page with photos (${pages / 2} pages at 390 × 844 and 800 × 600), and at 390 × 844 it is in the first window on every page with one set (${first})`, wrong.length === 0 && first > 0, wrong.slice(0, 4).join(' | '));
                await page.setViewportSize({ width: 390, height: 844 });
            }
            // A low window still shows that there is text: below 900px a photo limited by the window's height is less tall by
            // the row under it with a caption of two lines, the information's 8px and two lines of its facts (--cap, 111.86px), so
            // with the page at its top the information's first two lines stand in the window on every page with one set whose
            // first caption takes two lines or fewer. At 667 × 375 and 844 × 390, a phone held sideways (with the 76px kept
            // before 1 Dec 2026 the second line was below the window on every such page).
            {
                const wrong = [];
                let tried = 0;
                let several = 0;
                for (const [width, height] of [[667, 375], [844, 390]]) {
                    await page.setViewportSize({ width, height });
                    for (const p of published.filter(q => setsOf(q).length === 1)) {
                        const at = await open(p);
                        const set = at.sets[0];
                        if (set.caption && set.caption.height > 2 * 17.5 + 0.5) continue;
                        const second = await page.evaluate(() => {
                            const tops = [];
                            const walker = document.createTreeWalker(document.querySelector('#project-info'), NodeFilter.SHOW_TEXT);
                            for (let n = walker.nextNode(); n; n = walker.nextNode()) {
                                if (!n.data.trim()) continue;
                                const range = document.createRange();
                                range.selectNodeContents(n);
                                for (const r of range.getClientRects()) if (r.height > 0 && !tops.some(t => Math.abs(t.top - r.top) < 4)) tops.push({ top: r.top, bottom: r.top + parseFloat(getComputedStyle(n.parentElement).lineHeight) - (parseFloat(getComputedStyle(n.parentElement).lineHeight) - r.height) / 2 });
                            }
                            const sorted = tops.sort((a, b) => a.top - b.top);
                            return sorted[1] ? { ...sorted[1], first: sorted[0].bottom } : null;
                        });
                        tried++;
                        // Under a photo of a set of several the dots take 28px of that room (2 Dec 2026, "photos not 16px shorter":
                        // the photos keep their size), one line's worth: there the second line ends at most 28px lower.
                        const extra = set.count > 1 ? 28 : 0;
                        if (set.count > 1) several++;
                        if (!second || at.y !== 0 || second.bottom > at.vh + extra + 0.5) wrong.push(`${p.data.slug} at ${width} × ${height}: the information's second line ends at ${second?.bottom} in a window ${at.vh} tall${extra ? ', the dots 28px over it' : ''}`);
                    }
                }
                check(`3. below 900px a low window shows that there is text: with the page at its top the information's first two lines are in the window under the photo and a caption of up to two lines, under a set of several photos and its dots at most 28px lower (667 × 375 and 844 × 390, ${tried} pages with one set, ${several} of them with dots)`, wrong.length === 0 && tried > 0, wrong.slice(0, 4).join(' | '));
                await page.setViewportSize({ width: 390, height: 844 });
            }
            for (const [width, height] of [[390, 844], [320, 640], [899, 700]]) {
                const { wrong, tally } = await sweep(width, height);
                check(`3. at ${width} × ${height} every project page opens at its top with its photo under the header, not behind it (${tally.wrapped} with a title of two lines), and every photo of every project is as large as fits the page less 24px on either side and the window under the header less the caption's room, the side that limits it exactly on its limit, in the middle of the page, without a border, the shadow around it, its picture over the whole box; its caption is between the two chevrons at the page's edges, drawn in the link colour with no edge, and nothing lies over anything else or reaches outside the page; its sizes attribute gives its width to the pixel (${told(tally)})`,
                    wrong.length === 0 && tally.photos === published.reduce((n, p) => n + photos(p).length, 0), wrong.slice(0, 3).join(' | '));
            }
            await page.setViewportSize({ width: 390, height: 844 });
            // The chevrons are 26px wide, at the page's edges: a finger has 44px, the rest of it in the page's margin.
            if (many && firstSet(many).length > 2) {
                await open(many);
                await page.keyboard.press('ArrowRight');
                const reach = await page.evaluate(() => [...document.querySelectorAll('project-slides:first-of-type .slide.current .arrow')].map((button) => {
                    const r = button.getBoundingClientRect();
                    const left = button.classList.contains('prev');
                    const zone = getComputedStyle(button, '::before');
                    const at = (x) => button.contains(document.elementFromPoint(x, r.top + r.height / 2));
                    return {
                        side: left ? 'left' : 'right',
                        column: [r.width, r.height],
                        // The room it adds: a box 44px wide over the column's whole height, from the column's inner edge outwards.
                        zone: `${zone.position} ${zone.width} from ${left ? zone.right : zone.left}, ${zone.top} to ${zone.bottom}`,
                        beside: at(left ? r.left - 12 : r.right + 12),
                        beyond: at(left ? r.left - 24 : r.right + 24),
                        inside: at(left ? r.right + 6 : r.left - 6),
                    };
                }));
                check('3. at 390px a chevron can be tapped 44px wide and 44px tall: its 26px column and 18px of the page\'s margin beside it, and no more',
                    reach.length === 2 && reach.every(c => near(c.column[0], 26) && near(c.column[1], 44) && c.zone === 'absolute 44px from 0px, 0px to 0px' && c.beside && !c.beyond && !c.inside), JSON.stringify(reach));
            }

            // Set by set, then the information: what the page does under the wheel, and what the header does meanwhile.
            const walked = multi ?? oneSet;
            if (walked) {
                const start = await open(walked);
                const header = [];
                const frames = [];
                const note = (at) => {
                    if (at.head.top !== 0 || !at.headOnTop) header.push(`at ${at.y}: header top ${at.head.top}, back and title ${at.headOnTop ? 'on top' : 'covered'}`);
                };
                note(start);
                for (let i = 0, last = -1, at = start; i < 20 && at.y !== last; i++) { last = at.y; at = await wheel(); note(at); }
                const end = await lie(page);
                // Each set brought directly under the header: its photo there, as large as fits, in the middle of the page, the
                // caption and the chevrons in the row under it, and the set no taller than that (offDesign: photo and row).
                for (let i = 0; i < start.sets.length; i++) {
                    const at = await page.evaluate(([k, head]) => window.scrollTo({ top: document.querySelectorAll('project-slides')[k].getBoundingClientRect().top + scrollY - head, behavior: 'instant' }), [i, 95]).then(() => lie(page));
                    const off = offDesign(at.sets[i], at);
                    if (off || !(near(at.sets[i].top, 95) || at.y >= at.max - 1)) frames.push(`set ${i + 1} at ${at.sets[i].top}: ${off}`);
                }
                check('3. the header stays at the top of the window while the page scrolls, back and the title on top', header.length === 0 && end.y > 0, header.join('; '));
                check(`3. below 900px each set is its photo and the row under it and no taller: brought under the header, the photo is directly under it, as large as fits, in the middle of the page, the caption and the chevrons in the row under it (390 × 844; ${walked.data.slug}, ${start.sets.length} set${start.sets.length > 1 ? 's' : ''})`, frames.length === 0, frames.join('; '));
                // Nothing snaps (below 900px it did, with a mouse or trackpad, until 1 Dec 2026: the owner, "no more snap down"):
                // with a mouse, a turn of the wheel of a few pixels leaves the page where it stops, at the top of the page, inside
                // a set, at the information and back up, in a window 800 × 600 and 600 × 800, on a page with several photos and on
                // one with one photo.
                const moved = [];
                let mouse = true;
                for (const [width, height] of [[800, 600], [600, 800]]) {
                    await page.setViewportSize({ width, height });
                    for (const p of [walked, single].filter(Boolean)) {
                        const at = await open(p);
                        mouse = mouse && at.mouse;
                        if (at.snap !== 'none') moved.push(`${p.data.slug} at ${width} × ${height}: scroll-snap-type ${at.snap}`);
                        const stops = [0, Math.round(at.sets[0].top + at.sets[0].height / 2 - 95), Math.round(at.info.top + at.y - 200)].filter(y => y >= 0 && y + 60 <= at.max);
                        for (const y of stops) {
                            for (const by of [37, -23]) {
                                await page.evaluate(to => window.scrollTo({ top: to, behavior: 'instant' }), y + (by < 0 ? 40 : 0));
                                const from = await page.evaluate(() => scrollY);
                                await page.mouse.wheel(0, by);
                                const rested = await rest(page);
                                if (Math.abs(rested - (from + by)) > 1) moved.push(`${p.data.slug} at ${width} × ${height}: from ${from}, a turn of ${by}px rests at ${rested}`);
                            }
                        }
                    }
                }
                await page.setViewportSize({ width: 390, height: 844 });
                check(`3. below 900px nothing snaps: with a mouse a turn of the wheel of a few pixels, down or up, leaves the page where it stops, at its top, inside a set and at the information (800 × 600 and 600 × 800; ${[walked, single].filter(Boolean).map(p => p.data.slug).join(', ')})`, mouse && moved.length === 0, mouse ? moved.slice(0, 4).join('; ') : 'this browser has no fine pointer');
                // The header's own links are always in the window: reaching them with the keyboard must not move the
                // page (they lie in the band that html's scroll-padding calls out of view), and the browser's Back
                // after the title link returns to the set the visitor was on.
                await open(walked);
                await page.keyboard.press('End');
                await rest(page);
                const stood = await page.evaluate(() => scrollY);
                const tabbed = [];
                for (let i = 0; i < 2; i++) {
                    await page.keyboard.press('Tab');
                    await rest(page);
                    tabbed.push(await page.evaluate(() => `${document.activeElement?.closest('.project-head') ? 'a header link' : 'elsewhere'} at ${scrollY}`));
                }
                check('3. the keyboard reaching back and the title in the header does not move the page', stood > 0 && tabbed.every(t => t === `a header link at ${stood}`), `at ${stood}; then ${tabbed.join(', ')}`);
                if (start.sets.length > 1) {
                    await open(walked);
                    const second = await wheel();
                    await page.click('.project-head h1 a');
                    await rest(page);
                    const there = await page.evaluate(() => scrollY);
                    await page.goBack();
                    await rest(page);
                    const returned = await page.evaluate(() => scrollY);
                    check('3. the browser\'s Back after the title link returns to the set the visitor was on', there > second.y && Math.abs(returned - second.y) <= 1, `on set 2 at ${second.y}, the title link to ${there}, Back to ${returned}`);
                }
            }
            if (multi) {
                const want = setsOf(multi);
                const indexes = async () => (await lie(page)).sets.map(set => set.current);
                const only = (i, n) => want.map((_, k) => (k === i ? n : 0)).join();
                const later = want.findIndex((set, i) => i > 0 && set.length > 1);
                const keyed = later > 0 ? later : 1;
                await open(multi);
                await page.evaluate(i => document.querySelectorAll('project-slides')[i].scrollIntoView({ behavior: 'instant' }), keyed);
                await rest(page);
                await page.keyboard.press('ArrowRight');
                const right = (await indexes()).join();
                await page.keyboard.press('ArrowLeft');
                const left = (await indexes()).join();
                check(`3. at 390 × 844, with set ${keyed + 1} in the window the arrow keys move that set and no other`, right === only(keyed, Math.min(1, want[keyed].length - 1)) && left === only(-1, 0), `${right} then ${left}`);
                await scrollTo(0);
                await rest(page);
                await page.keyboard.press('ArrowRight');
                const first = (await indexes()).join();
                await page.click('.project-head h1 a');
                await rest(page);
                const there = await lie(page);
                const address = page.url();
                await page.keyboard.press('ArrowRight');
                await page.keyboard.press('ArrowRight');
                await page.keyboard.press('ArrowLeft');
                await page.waitForTimeout(100);
                const after = (await indexes()).join();
                // After the title link the information is at rest under the header, or, where the page is too short to scroll
                // that far (sets only as tall as their photos, since 1 Dec 2026), the page is at its end with the information's
                // top under the header and its first lines in the window.
                const shown = infoOff(there) === '' || (there.y >= there.max - 1 && there.info.top >= there.head.bottom - 0.5 && there.info.top + 8 + 2 * 23.43 <= there.vh);
                check('3. back at the top the keys move the first set; after the title link, with the information in the window, they move nothing and lead nowhere', first === only(0, Math.min(1, want[0].length - 1)) && shown && after === first && page.url() === address, `${first} then ${after}; the information's top at ${there.info.top}, the page at ${there.y} of ${there.max}; ${page.url()}`);
            }
            // The keys where a set is only as tall as its photo and row (below 900px since 1 Dec 2026): the set with the most of
            // itself in the window under the header has them, as from 900px. At 390 × 844: a page with one set of several
            // photos at its top, where the set and the information are both in the window, moves its set; on the made-up page
            // (sets of 3, 3, 3 and 1 photos), with its second set under the header and the next one under it in the window, the
            // second set moves and no other; with its third set under the header, the third.
            {
                const got = [];
                const sets = () => page.evaluate(() => [...document.querySelectorAll('project-slides')].map(el => el.state?.index ?? 0).join());
                if (oneSet && firstSet(oneSet).length > 1) {
                    const at = await open(oneSet);
                    await page.keyboard.press('ArrowRight');
                    got.push({ what: `${oneSet.data.slug} at its top`, ok: (await sets()) === '1' && at.info.top < at.vh, saw: `${await sets()}, the information from ${at.info.top}` });
                }
                for (const k of [1, 2]) {
                    await open(madePage);
                    const at = await page.evaluate(([n, head]) => window.scrollTo({ top: document.querySelectorAll('project-slides')[n].getBoundingClientRect().top + scrollY - head, behavior: 'instant' }), [k, 95]).then(() => lie(page));
                    await page.keyboard.press('ArrowRight');
                    const want = MADE_SETS.map((_, i) => (i === k ? 1 : 0)).join();
                    const both = at.sets[k + 1] && at.sets[k + 1].top < at.vh;
                    got.push({ what: `the made-up page, set ${k + 1} under the header${both ? ' and the next in the window' : ''}`, ok: (await sets()) === want && near(at.sets[k].top, 95), saw: `${await sets()} (set ${k + 1} at ${at.sets[k].top})` });
                }
                check(`3. below 900px the left / right keys move the set with the most of itself in the window and no other: ${got.map(g => g.what).join('; ')} (390 × 844)`, got.length > 0 && got.every(g => g.ok), got.filter(g => !g.ok).map(g => `${g.what}: ${g.saw}`).join('; '));
            }

            // The information in one column.
            if (whole) {
                const slug = whole.data.slug;
                const d = pageOf(390);
                await open(whole);
                await page.click('.project-head h1 a');
                await rest(page);
                const at = await lie(page);
                const m = await measure();
                const lines = linesOff(m, 23.43, factsOf(whole));
                const index = listed.indexOf(slug);
                check(`3. at 390 × 844 the information is one column, 24px from the page's edges: the facts, 24px under them the description, 40px under that the words "previous" at the left and "next" at the right, in the flow of the page; 16.5px type, the description on a 20px line, the facts on one of 23.43px (1.42) (${slug})`,
                    infoOff(at) === '' && near(m.facts.left, 24) && near(m.facts.right, 390 - 24) && near(m.lines[0].top, m.info.top + 8) && near(m.about.left, 24) && m.about.right <= 390 - 24 + 0.5 && near(m.about.top - m.facts.bottom, 24)
                    && at.prev && at.next && at.prev.position === 'static' && at.next.position === 'static' && near(at.prev.top - m.about.bottom, 40) && near(at.prev.top, at.next.top) && near(at.prev.left, 24) && near(at.next.right, 390 - 24) && near(at.prev.height, 12 + 20 + 12)
                    && at.prev.text === 'previous' && at.next.text === 'next' && at.prev.href === `/projects/${listed[index - 1]}/` && at.next.href === `/projects/${listed[index + 1]}/` && at.prev.type === d.text && at.prev.colour === 'rgb(128, 114, 121)'
                    && lines.length === 0 && m.types.facts === d.facts && m.types.text === d.text && m.labels === 'type: 700, role: 700, for: 700' && m.heavy === 0,
                    JSON.stringify({ rest: infoOff(at), facts: [m.facts.left, m.facts.right, m.lines[0].top - m.info.top], about: [m.about.left, m.about.right, m.about.top - m.facts.bottom], prev: at.prev && [at.prev.left, at.prev.top - m.about.bottom, at.prev.height, at.prev.position, at.prev.type], next: at.next && [at.next.right, at.next.top - m.about.bottom], lines, types: m.types, labels: m.labels }));

                // The two layouts meet at 900px; no width has a horizontal scroll, and the two words are inside the page.
                const widths = [];
                const shape = {};
                for (const width of [320, 360, 390, 600, 719, 720, 899, 900, 1024]) {
                    await page.setViewportSize({ width, height: 700 });
                    for (const p of [whole, published.find(q => q.data.slug === listed[0]), published.find(q => q.data.slug === listed.at(-1))]) {
                        await page.goto(`${base}/projects/${p.data.slug}/#project-info`);
                        await page.waitForTimeout(30);
                        const n = { ...await measure(), ...await page.evaluate(() => ({ words: [...document.querySelectorAll('#project-info .neighbours a')].map((a) => { const r = a.getBoundingClientRect(); return [r.left, r.right]; }) })) };
                        if (n.wide > width) widths.push(`${p.data.slug} at ${width}px: ${n.wide}px wide`);
                        if (n.words.some(([from, to]) => from < 0 || to > width)) widths.push(`${p.data.slug} at ${width}px: a word outside the page`);
                        if (p === whole) shape[width] = n;
                    }
                }
                check('3. no horizontal scroll on a project page at 320, 360, 390, 600, 719, 720, 899, 900 or 1024px, "previous" and "next" inside the page (a project with both, the first and the last)', widths.length === 0, widths.slice(0, 4).join('; '));
                const one = (n) => n.about.top >= n.facts.bottom && near(n.about.left, n.facts.left) && near(n.facts.left, 24) && n.position !== 'sticky';
                const two = (n) => near(n.about.left, n.centre + 8.5) && n.facts.left > n.about.right && near(n.about.top, n.facts.top) && n.position === 'sticky';
                check('3. the information is beside the photos from 900px, the description left of the facts, and after them in one column below, where the description is at most 460px wide',
                    two(shape[900]) && two(shape[1024]) && [899, 720, 719, 390, 320].every(w => one(shape[w])) && near(shape[899].about.width, 460) && near(shape[720].about.width, 460) && shape[390].about.width <= 342.5
                    && near(shape[900].about.width, (900 - 85) / 2 / 2 - 10) && near(shape[900].facts.width, (900 - 85) / 2 / 2 - 10) && near(shape[1024].about.width, (1024 - 85) / 2 / 2 - 10),
                    [1024, 900, 899, 720, 390].map(w => `${w}: facts from ${shape[w].facts.left}, description from ${shape[w].about.left}, ${shape[w].about.width} wide, ${shape[w].about.top - shape[w].facts.bottom} under them`).join('; '));
                await page.setViewportSize({ width: 390, height: 844 });
            }

            // A long information section is taller than a small window: all of it can be reached.
            if (longest) {
                await page.setViewportSize({ width: 720, height: 500 });
                await open(longest);
                // Here the page could scroll further than the section's top, so the link has to stop there itself.
                await page.click('.project-head h1 a');
                await rest(page);
                const linked = await lie(page);
                check('3. below 900px the title lands a long information section at rest, its top 9px under the header at 104px (720 × 500)', infoOff(linked) === '' && linked.y > 0, `the information's top at ${linked.info.top}, ${Math.round(linked.max - linked.y)}px left to scroll`);
                await scrollTo(0);
                await rest(page);
                let at = await lie(page);
                for (let i = 0, last = -1; i < 60 && at.y !== last; i++) { last = at.y; at = await wheel(); }
                const taller = at.info.height > at.vh - restAt(at) + 1;
                const reached = at.y >= at.max - 1 && at.info.bottom <= at.vh + 1;
                // Inside a section taller than the window the page scrolls freely: a small turn back stays where it stops.
                let free = true;
                if (taller && at.info.height - (at.vh - restAt(at)) > 90) {
                    await page.mouse.wheel(0, -60);
                    await rest(page);
                    const inside = await lie(page);
                    free = Math.abs(inside.y - (at.y - 60)) <= 1;
                }
                check(`3. the bottom of the longest information section can be reached by wheel at 720 × 500, and it scrolls freely inside (${longest.data.slug}: ${Math.round(at.info.height)}px${taller ? '' : ', not taller than the window'})`, reached && free, `rests at ${at.y} of ${at.max}, the section ends at ${at.info.bottom}`);
                // Page Up from the bottom of a section taller than the window goes back by the browser's own page, press after
                // press, to the top of the page: nothing snaps, so no stop at the section's top holds it there (until 1 Dec 2026
                // the section was a snap stop and Page Up stopped at its top). The browser's page is most of the window under the
                // header (Chromium: 87.5% of it, 354px here, and once 414px, measured): every press but the last moves the page by
                // at least 80% of that room, and none rests where the section's top is at 104px.
                if (taller) {
                    const ys = [at.y];
                    for (let i = 0; i < 40 && ys.at(-1) > 0; i++) { await page.keyboard.press('PageUp'); ys.push(await rest(page)); }
                    const steps = ys.slice(1).map((y, i) => ys[i] - y);
                    const sectionAt = at.y + at.info.top - restAt(at);
                    check(`3. Page Up from the end of a long information section goes back a page at a time to the top of the page, with no stop at the section's top (720 × 500; ${ys.map(Math.round).join(', ')})`,
                        ys.at(-1) === 0 && steps.slice(0, -1).every(d => d >= 0.8 * (at.vh - 95)) && steps.at(-1) > 0 && !ys.slice(1, -1).some(y => Math.abs(y - sectionAt) <= 1), `the section's top at 104px with the page at ${Math.round(sectionAt)}`);
                }

                // A page opened at #project-info (a link from elsewhere, an address): the browser sets off
                // for the information before the sets are defined, the page then gets shorter, and the page's
                // script lands it again. On the project with the most to read, whose information is taller
                // than the window: a scroll that only stopped at the end of the page would leave its first
                // lines under the header.
                const landed = [];
                for (const [width, height] of [[720, 500], [390, 844]]) {
                    await page.setViewportSize({ width, height });
                    await page.goto('about:blank');
                    await page.goto(`${base}/projects/${longest.data.slug}/#project-info`);
                    await slidesReady(page);
                    await rest(page);
                    const here = await lie(page);
                    landed.push({ width, height, off: infoOff(here), over: Math.round(here.info.height - (here.vh - restAt(here))) });
                }
                check(`3. below 900px a project page opened at #project-info comes to rest as after the title link, the information's top at 104px (720 × 500 and 390 × 844; ${longest.data.slug}, its information ${landed.map(l => `${Math.max(0, l.over)}px`).join(' and ')} taller than the window allows)`,
                    landed.every(l => l.off === ''), landed.filter(l => l.off).map(l => `at ${l.width} × ${l.height}: ${l.off}`).join('; '));
            }

            // Where a title wraps (the longest one, at 320px) the header is a line taller, 112px for 95px.
            // The information still rests with its first line clear of it: that is what its 9px are for.
            {
                const wordy = published.filter(p => photos(p).length && factsOf(p).length).sort((a, b) => text(b.data.title).length - text(a.data.title).length)[0];
                if (wordy) {
                    await page.setViewportSize({ width: 320, height: 568 });
                    await page.goto('about:blank');
                    await page.goto(`${base}/projects/${wordy.data.slug}/`);
                    await slidesReady(page);
                    await page.evaluate(() => document.fonts.ready.then(() => true));
                    await page.mouse.move(160, 300);
                    await rest(page);
                    const opened = await lie(page);
                    await page.click('.project-head h1 a');
                    await rest(page);
                    const at = await lie(page);
                    const first = await page.evaluate(() => document.querySelector('#project-info .facts p').getBoundingClientRect().top);
                    check(`3. at 320px the title link leaves the information's first line clear of the header, also where the title takes two lines; and when such a page opens it stays at its top, its photo under the taller header, not behind it, and nothing snaps (${wordy.data.slug}: the header is ${at.head.bottom}px tall, the first line starts at ${first}px)`,
                        infoOff(at) === '' && at.head.bottom > 95 + 1 && first >= at.head.bottom - 0.5 && opened.snap === 'none' && opened.y === 0 && opened.sets[0].frame.top >= opened.head.bottom - 0.5, `${infoOff(at)}; header to ${at.head.bottom}, first line at ${first}; on opening the page rests at ${opened.y} (${opened.snap}), the photo from ${opened.sets[0].frame.top}, the header to ${opened.head.bottom}`);
                }
            }

            // The type, on every project page and on the 404 page, in both layouts: every piece of text that
            // shows is one of the sizes its place has, and nothing is Bold but the title, the facts' labels and **bold** in content.
            // A page is read once its slideshows have rendered, so every run reads the same. A set then shows one photo;
            // the captions of its other photos, which show when their photo's turn comes, are read as well, by the type
            // their rules give them. (Read right after goto(), as it first was, a page was caught before its script or
            // after it as it happened, with every caption showing or one to a set: the check judged between 383 and 609
            // pieces of caption text in the runs of 26 Nov 2026, a different number in almost every run.)
            {
                const wrong = [];
                let pieces = 0;
                let captions = 0;
                let waiting = 0;
                for (const [width, height] of [[390, 844], [800, 700], [1366, 710]]) {
                    await page.setViewportSize({ width, height });
                    const d = pageOf(width);
                    const bare = (t) => t.replace(/ \/ \d+$/, '');
                    for (const path of ['/404.html', ...published.map(p => `/projects/${p.data.slug}/`)]) {
                        await page.goto(base + path);
                        await slidesReady(page);
                        const found = await page.evaluate(() => [...document.querySelectorAll('body *')].filter(el => (el.getClientRects().length || el.closest('project-slides .caption')) && [...el.childNodes].some(n => n.nodeType === 3 && n.data.trim()) && !el.closest('.visually-hidden')).map((el) => {
                            const s = getComputedStyle(el);
                            const kind = el.closest('.caption') ? 'caption' : el.closest('.project-head h1') ? 'title' : el.closest('.back') ? 'back' : el.closest('.facts') ? 'facts' : 'text';
                            const weight = el.closest('.label, strong, .project-head h1') ? '700' : '300';
                            return { type: `${kind} ${s.fontSize} / ${s.lineHeight}${s.fontWeight === weight ? '' : ` in weight ${s.fontWeight}`}`, shown: el.getClientRects().length > 0 };
                        }));
                        const allowed = path === '/404.html' ? [`back ${bare(plainType(width))}`, `text ${bare(plainType(width))}`] : [`title ${bare(d.title)}`, `back ${bare(d.back)}`, `facts ${bare(d.facts)}`, `text ${bare(d.text)}`, `caption ${bare(d.caption)}`];
                        const off = [...new Set(found.map(f => f.type))].filter(t => !allowed.includes(t));
                        pieces += found.length;
                        captions += found.filter(f => f.type.startsWith('caption ')).length;
                        waiting += found.filter(f => !f.shown).length;
                        if (off.length) wrong.push(`${path} at ${width}px: ${off.slice(0, 3).join(', ')}`);
                    }
                }
                const [n, w] = [pageOf(390), pageOf(1366)];
                check(`3. the type on every project page: below 900px the title ${n.title.replace(' / 700', '')} Bold, back the same Light, the description ${n.text.replace(' / 300', '')}, the facts on a line of 1.42 (${n.facts.split(' / ')[1]}), a caption ${n.caption.replace(' / 300', '')}; from 900px ${w.title.replace(' / 700', '')}, ${w.text.replace(' / 300', '')}, ${w.facts.split(' / ')[1]} and ${w.caption.replace(' / 300', '')}; all Light but the title, the facts' labels and bold in content; the 404 page in the body's own type, ${plainType(390).replace(' / 300', '')} below 720px and ${plainType(1366).replace(' / 300', '')} from there (at 390, 800 and 1366px, each page once its slideshows have rendered: ${pieces} pieces of text, ${captions} of them captions, ${waiting} of those under photos not on show)`,
                    wrong.length === 0 && captions > 0, wrong.slice(0, 4).join(' | '));
            }
            // The 404 page keeps its layout: back where the page's padding puts it, the words 55px under it.
            {
                const wrong = [];
                for (const [width, height] of [[390, 844], [1366, 710]]) {
                    await page.setViewportSize({ width, height });
                    await page.goto(`${base}/404.html`);
                    const m = await page.evaluate(() => {
                        const back = document.querySelector('.back');
                        const link = back.querySelector('a');
                        const words = document.querySelector('.not-found h1');
                        return { left: back.getBoundingClientRect().left, top: back.getBoundingClientRect().top, bottom: back.getBoundingClientRect().bottom, word: link.textContent, href: link.getAttribute('href'), colour: getComputedStyle(link).color, lean: getComputedStyle(link).transform, under: words.getBoundingClientRect().top, at: words.getBoundingClientRect().left, text: words.textContent.trim(), wide: document.documentElement.scrollWidth, tall: document.documentElement.scrollHeight };
                    });
                    const side = width >= 720 ? 37 : 16;
                    if (Math.abs(m.left - side) > 0.5 || Math.abs(m.top - 42) > 0.5 || Math.abs(m.at - side) > 0.5 || Math.abs(m.under - m.bottom - 55) > 0.5) wrong.push(`${width}px: back at ${m.left}, ${m.top}; the words at ${m.at}, ${m.under - m.bottom} under it`);
                    if (m.word !== 'back' || m.href !== '/' || m.colour !== 'rgb(128, 114, 121)' || !/^matrix\(1, 0, 0\.105\d*, 1, 0, 0\)$/.test(m.lean) || !m.text) wrong.push(`${width}px: "${m.word}" to ${m.href}, ${m.colour}, ${m.lean}; "${m.text}"`);
                    if (m.wide > width || m.tall > height) wrong.push(`${width}px: the page is ${m.wide} × ${m.tall}`);
                }
                check('the 404 page keeps its layout: back 42px down and 16px in (37px from 720px), in the tag colour, Light, leaning backwards, a link to the home page; the page\'s words 55px under it; nothing to scroll', wrong.length === 0, wrong.join('; '));
            }
            // The font files a page fetches ahead (<link rel="preload"> in shared/pages/base.html) are the ones its text is drawn
            // with, no more and no fewer: a face nothing on the page uses is 115 kB fetched for nothing (the 404 page, whose
            // words are all Light since 26 Nov 2026, preloaded Bold), and one that is used and not preloaded comes late. Read in
            // the page: the files the stylesheet's @font-face rules name (the two faces that take the apostrophe from a system
            // font name none), and which of those faces the browser has loaded once the page's fonts are ready.
            {
                const kinds = [['/', 'the home page'], [`/projects/${(many ?? published[0]).data.slug}/`, 'a project page'], ...(single ? [[`/projects/${single.data.slug}/`, 'a project page with one photo']] : []), ...SHEET_PAGES.map(sh => [`/${sh.name}/`, sh.title]), ['/404.html', 'the 404 page']];
                const wrong = [];
                const told = new Map();
                for (const [width, height] of [[390, 844], [1366, 710]]) {
                    await page.setViewportSize({ width, height });
                    for (const [path, name] of kinds) {
                        await page.goto(base + path);
                        const f = await page.evaluate(async () => {
                            await document.fonts.ready;
                            const file = {};
                            for (const sheet of document.styleSheets) {
                                for (const rule of sheet.cssRules) {
                                    if (!(rule instanceof CSSFontFaceRule)) continue;
                                    const url = rule.style.getPropertyValue('src').match(/url\(["']?([^"')]+\.woff2)["']?\)/);
                                    if (url) file[`${rule.style.getPropertyValue('font-family').replace(/["']/g, '')} ${rule.style.getPropertyValue('font-weight')}`] = new URL(url[1], sheet.href).pathname;
                                }
                            }
                            const name = (face) => `${face.family.replace(/["']/g, '')} ${face.weight}`;
                            return {
                                ahead: [...document.querySelectorAll('link[rel="preload"][as="font"]')].map(l => new URL(l.href).pathname).sort(),
                                // A face with a file of its own covers every character; the apostrophe's two cover three.
                                used: [...new Set([...document.fonts].filter(face => face.status === 'loaded' && face.unicodeRange === 'U+0-10FFFF' && file[name(face)]).map(face => file[name(face)]))].sort(),
                                files: Object.keys(file).length,
                            };
                        });
                        told.set(name, f.ahead.map(a => a.split('/').pop().replace(/^FluxischElse-|\.woff2$/g, '')).join(' and ') || 'none');
                        if (f.files < 2 || f.ahead.join() !== f.used.join()) wrong.push(`${path} at ${width}px preloads ${f.ahead.join(', ') || 'nothing'} and draws its text with ${f.used.join(', ') || 'nothing'}`);
                    }
                }
                check(`a page fetches ahead exactly the font files its text is drawn with, at 390 and 1366px (${[...told].map(([name, files]) => `${name}: ${files}`).join('; ')})`, wrong.length === 0 && told.size === kinds.length, wrong.slice(0, 4).join(' | '));
            }
            // The home page fetches ahead what a project page needs (1 Dec 2026, the owner, of opening a project: "it just feels
            // right now like going from project list to project detail takes awhile"; on the picks put to the owner: "i'd go with
            // your picks"): a <link rel="prefetch"> for each file of the site that a project page loads and the home page does not,
            // and one speculation rule that prefetches a project's page while its link is pointed at or pressed (shared/pages/index.html).
            {
                const home = await (await fetch(`${base}/`)).text();
                // The list is worked out, never written here: the files of the site every project page loads (each page in a context
                // whose cache is off, so that every file it uses is asked for), less those the home page loads with its lines taken
                // out. Pictures and fonts are not on it: photos are not fetched ahead (the owner, 1 Dec 2026), the fonts are the
                // home page's own. A file a later step adds to a project page, or takes from it, makes this fail until the lines follow.
                const loaded = async (path, strip = false) => {
                    const context = await browser.newContext({ viewport: { width: 1366, height: 710 }, deviceScaleFactor: 1 });
                    const p = await context.newPage();
                    const got = new Set();
                    await p.route('**/*', async (route) => {
                        if (strip && new URL(route.request().url()).pathname === path && route.request().isNavigationRequest()) {
                            const r = await route.fetch();
                            return route.fulfill({ response: r, body: (await r.text()).replace(/<link rel="prefetch"[^>]*>\s*/g, '').replace(/<script type="speculationrules">[\s\S]*?<\/script>\s*/g, '') });
                        }
                        return route.continue();
                    });
                    p.on('request', (r) => { const u = new URL(r.url()); if (u.origin === base) got.add(u.pathname); });
                    await p.goto(base + path);
                    await p.waitForLoadState('networkidle');
                    if (path !== '/') await slidesReady(p);
                    await context.close();
                    return [...got].filter(f => f !== path && !f.startsWith('/images/') && !/\.(woff2|jpe?g|png|webp|gif|svg|ico)$/i.test(f));
                };
                const own = await loaded('/', true);
                const needed = new Set();
                const kinds = {};
                for (const p of published) {
                    const files = await loaded(`/projects/${p.data.slug}/`);
                    files.forEach(f => needed.add(f));
                    if (scripted(p)) kinds.scripted = files;
                }
                const want = [...needed].filter(f => !own.includes(f)).sort();
                const ahead = [...home.matchAll(/<link rel="prefetch" href="([^"]*)">/g)].map(m => m[1]);
                const missing = want.filter(f => !ahead.includes(f));
                const extra = ahead.filter(f => !want.includes(f));
                const several = (kinds.scripted ?? []).filter(f => !own.includes(f)).sort();
                check(`the home page fetches ahead (<link rel="prefetch">) exactly the files of the site that a project page loads and the home page does not, each once, worked out in the browser from every project page and the home page without those lines (${ahead.length}: ${ahead.join(', ')}); a page with a set of several photos loads all of them`,
                    want.length > 0 && missing.length === 0 && extra.length === 0 && new Set(ahead).size === ahead.length && several.join() === want.join(),
                    `${missing.length ? `missing ${missing.join(', ')}` : ''}${extra.length ? `; not needed ${extra.join(', ')}` : ''}${several.join() === want.join() ? '' : `; a page with a set of several photos loads ${several.join(', ')}`}`);

                // The lines and the rule are on the home page (both its addresses) and on no other page; the rule is valid JSON and
                // says one thing: prefetch, not prerender, of the pages under /projects/<slug>/ when a link to one is pointed at or
                // pressed (`moderate`). It is the site's one inline block.
                const RULE = { prefetch: [{ where: { href_matches: '/projects/:slug/' }, eagerness: 'moderate' }] };
                const wrong = [];
                for (const route of routes) {
                    const html = await (await fetch(base + route)).text();
                    const lines = [...html.matchAll(/<link rel="prefetch"[^>]*>/g)].length;
                    const blocks = [...html.matchAll(/<script type="speculationrules">([\s\S]*?)<\/script>/g)].map(m => m[1]);
                    const inline = [...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>/g)].length;
                    if (HOME_ROUTES.includes(route)) {
                        let rule = null;
                        try { rule = JSON.parse(blocks[0]); } catch { rule = null; }
                        if (lines !== want.length || blocks.length !== 1 || inline !== 1 || JSON.stringify(rule) !== JSON.stringify(RULE)) wrong.push(`${route}: ${lines} prefetch lines, ${blocks.length} rule blocks (${blocks[0]?.trim()}), ${inline} inline scripts`);
                    } else if (lines || blocks.length || inline || /prefetch|prerender/.test(html)) wrong.push(`${route}: ${lines} prefetch lines, ${blocks.length} rule blocks, ${inline} inline scripts`);
                }
                check(`the home page, at both its addresses, holds the prefetch lines and one <script type="speculationrules"> block, valid JSON with exactly one rule (prefetch of /projects/:slug/, eagerness moderate), its one inline block; no other page holds either (${routes.length} routes)`, wrong.length === 0, wrong.slice(0, 4).join(' | '));

                // In the browser, against dist/ served as GitHub Pages serves it (Cache-Control: max-age=600), every request logged.
                const log = [];
                const pages = await serve(new Map(), { cache: 'max-age=600', log });
                const at = `http://127.0.0.1:${pages.address().port}`;
                const context = await browser.newContext({ viewport: { width: 1366, height: 710 }, deviceScaleFactor: 1 });
                const p = await context.newPage();
                const asked = (path) => log.filter(e => e.path === path);
                const settle = async (path, n) => { for (let i = 0; i < 40 && asked(path).length < n; i++) await p.waitForTimeout(50); };
                await p.goto(at + '/');
                await p.waitForLoadState('networkidle');
                for (const f of ahead) await settle(f, 1);
                const early = ahead.filter(f => asked(f).length !== 1 || asked(f)[0].purpose !== 'prefetch');
                // Pointing at what is not a project's link fetches no page: a tag, each of the intro's links.
                const docs = () => log.filter(e => /^\/(projects\/[^/]+\/|info\/|collaborations\/)?$/.test(e.path) && e.path !== '/').length;
                const quiet = [];
                const pointed = [];
                for (const sel of ['project-index .tag', ...(await p.$$eval('.site-head a', as => as.map((_, i) => `.site-head a >> nth=${i}`)))]) {
                    const before = docs();
                    await p.hover(sel);
                    await p.waitForTimeout(600);
                    pointed.push(sel);
                    if (docs() !== before) quiet.push(`${sel}: ${log.slice(-3).map(e => e.path).join(', ')}`);
                }
                // A row's title, pointed at for longer than the rule's wait (Chromium's `moderate`: 200ms): its page is fetched
                // once, and a click then opens it without a second fetch of the page; the files fetched ahead are not asked for
                // again. The page opened so is a page opened by a link like any other (its navigation type, its referrer).
                const target = published.find(q => scripted(q) && listed.indexOf(q.data.slug) >= 0 && listed.indexOf(q.data.slug) < 20) ?? published.find(scripted);
                const doc = `/projects/${target.data.slug}/`;
                await p.hover(`#row-${target.data.slug} .title`);
                await settle(doc, 1);
                await p.waitForTimeout(300);
                const fetchedAhead = asked(doc).map(e => e.purpose).join();
                await p.click(`#row-${target.data.slug} .title`, { noWaitAfter: true });
                await p.waitForURL(at + doc, { waitUntil: 'load' });
                await slidesReady(p);
                await p.waitForLoadState('networkidle');
                const opened = await p.evaluate(() => { const n = performance.getEntriesByType('navigation')[0]; return { type: n.type, referrer: document.referrer }; });
                const again = ahead.filter(f => asked(f).length !== 1);
                // `back` on a project page fetches nothing ahead: no page but the home page has the rule.
                const beforeBack = log.length;
                await p.hover('.back a');
                await p.waitForTimeout(600);
                const backFetched = log.slice(beforeBack).map(e => e.path);
                await context.close();
                pages.closeAllConnections();
                await new Promise(r => pages.close(r));
                check(`on the home page (1366 × 710, served with GitHub Pages' max-age=600) the files are fetched ahead once each; pointing at a row's title for longer than the rule's wait fetches its project's page once, and the click then opens it without fetching the page again, a page opened by a link (navigation type navigate, the home page its referrer) that takes every file fetched ahead from that fetch; pointing at a tag or the intro's links (${pointed.length - 1}) fetches no page, nor does back on the project page (${target.data.slug})`,
                    early.length === 0 && quiet.length === 0 && fetchedAhead === 'prefetch' && asked(doc).length === 1 && opened.type === 'navigate' && opened.referrer === `${at}/` && again.length === 0 && backFetched.length === 0,
                    JSON.stringify({ early, quiet, page: fetchedAhead, asked: asked(doc).length, opened, again: again.map(f => `${f} ${asked(f).length}x`), back: backFetched }));
            }
            // "back" is a word 28 to 37px wide and 15 to 20px tall: little to aim a finger at. The link answers 12px beyond the
            // word on either side and over a height of 44px, by an unseen box of its own (`.back a::before` in client/site.css), as
            // a chevron does below 900px; the word, its place and its focus ring are what they were. Asked of the page, point by
            // point: which element is there. The link leans (6°), and its box with it: the points are taken with room for that.
            {
                const kinds = [[`/projects/${(many ?? published[0]).data.slug}/`, 'a project page'], ...SHEET_PAGES.slice(0, 1).map(sh => [`/${sh.name}/`, sh.title]), ['/404.html', 'the 404 page']];
                const small = [];
                let asked = 0;
                for (const [width, height] of [[390, 844], [1366, 710]]) {
                    await page.setViewportSize({ width, height });
                    for (const [path, name] of kinds) {
                        await page.goto(base + path);
                        await page.evaluate(() => document.fonts.ready.then(() => true));
                        const m = await page.evaluate(() => {
                            const a = document.querySelector('.back a');
                            const b = a.getBoundingClientRect();
                            const mine = (x, y) => { const el = document.elementFromPoint(x, y); return Boolean(el) && (el === a || a.contains(el)); };
                            const [cx, cy] = [b.left + b.width / 2, b.top + b.height / 2];
                            const area = { left: b.left - 12, right: b.right + 12, top: cy - 22, bottom: cy + 22 };
                            const others = [...document.querySelectorAll('a, button')].filter(el => el !== a && el.getClientRects().length).map(el => el.getBoundingClientRect());
                            const head = document.querySelector('.project-head');
                            return {
                                word: `${Math.round(b.width * 10) / 10} × ${Math.round(b.height * 10) / 10}`,
                                // Inside the area on every side, and outside it on every side.
                                answers: [[b.left - 9, cy], [b.right + 9, cy], [cx, cy - 20], [cx, cy + 20], [cx, cy]].every(([x, y]) => mine(x, y)),
                                beyond: [[b.left - 16, cy], [b.right + 16, cy], [cx, cy - 25], [cx, cy + 25]].some(([x, y]) => mine(x, y)),
                                over: others.filter(o => o.left < area.right && area.left < o.right && o.top < area.bottom && area.top < o.bottom).length,
                                under: head ? area.bottom <= head.getBoundingClientRect().bottom : true,
                                wide: document.documentElement.scrollWidth,
                            };
                        });
                        asked++;
                        if (!m.answers || m.beyond || m.over || !m.under || m.wide > width) small.push(`${name} at ${width}px: "back" (${m.word}) ${m.answers ? 'answers' : 'does not answer'} 9px beside the word and 20px above and below its middle${m.beyond ? ', and still does 16px beside it or 25px above or below' : ''}${m.over ? `; its area lies over ${m.over} other link or button` : ''}${m.under ? '' : '; its area reaches below the header'}${m.wide > width ? `; the page is ${m.wide}px wide` : ''}`);
                    }
                }
                check(`"back" can be aimed at: the link answers 12px beyond the word on either side and over 44px of height, on no other link or button and inside the header, on a project page, a page of text and the 404 page at 390 and 1366px (${asked} places)`, small.length === 0 && asked === 2 * kinds.length, small.slice(0, 4).join(' | '));
            }
            // 3. A project page with one photo whose set's stylesheet (components/project-slides.css) arrives late stays at
            // its top (below 900px, with a mouse). Until 1 Dec 2026 such a page snapped from the first moment, and laid out
            // without that stylesheet its set was an inline box, no place to snap to: the information was then the only one,
            // and when the stylesheet came in Chromium scrolled the page to the information by itself (about one load in
            // fifty did, measured), which client/project.css prevented by making the set a block itself. Nothing snaps now,
            // so nothing can carry the page away, and that rule is gone: the page is laid out each time another stylesheet
            // arrives, the set's own is held back until that has happened with client/project.css there, and 300ms more,
            // and the page must not snap then and rest at its top.
            // The stylesheet waits for the page's word, not for a fixed time: held back for 300ms from its request,
            // as it first was, it came in before client/project.css whenever that one took longer (0 of 10 loads
            // were then laid out without it, with client/project.css 400ms slow), and the check had tried nothing.
            {
                const lone = published.filter(p => photos(p).length === 1).slice(0, 3);
                const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
                const late = await context.newPage();
                let laidOut = false;
                let wake = () => {};
                await late.exposeFunction('__laidOutEarly', () => { laidOut = true; wake(); });
                await late.route('**/components/project-slides.css', async (route) => {
                    // At most 15s, so that a page that never gets there ends the check instead of hanging it.
                    if (!laidOut) await new Promise(r => { const t = setTimeout(r, 15000); wake = () => { clearTimeout(t); r(); }; });
                    await new Promise(r => setTimeout(r, 300));
                    await route.continue();
                });
                await late.addInitScript(() => {
                    window.__early = [];
                    // Reading a box lays the page out with the stylesheets that are there by then.
                    const look = () => {
                        const set = document.querySelector('project-slides');
                        if (!set) return;
                        const waiting = [...document.querySelectorAll('link[rel=stylesheet]')].filter(l => !l.sheet).map(l => l.getAttribute('href').split('/').pop());
                        window.__early.push({ waiting: waiting.join(), set: getComputedStyle(set).display, top: set.getBoundingClientRect().top, snap: getComputedStyle(document.documentElement).scrollSnapType });
                        if (waiting.includes('project-slides.css') && !waiting.includes('project.css')) window.__laidOutEarly();
                    };
                    document.addEventListener('readystatechange', () => {
                        if (document.readyState !== 'interactive') return;
                        look();
                        for (const l of document.querySelectorAll('link[rel=stylesheet]')) if (!l.sheet) l.addEventListener('load', look);
                    });
                });
                const wrong = [];
                let early = 0;
                let mouse = true;
                for (const p of lone) {
                    laidOut = false;
                    await late.goto(`${base}/projects/${p.data.slug}/`);
                    await late.evaluate(() => document.fonts.ready.then(() => true));
                    const y = await rest(late);
                    const seen = (await late.evaluate(() => window.__early)).filter(e => /project-slides\.css/.test(e.waiting) && !/(^|,)project\.css/.test(e.waiting));
                    const snap = await late.evaluate(() => getComputedStyle(document.documentElement).scrollSnapType);
                    mouse = mouse && await late.evaluate(() => matchMedia('(hover: hover) and (pointer: fine)').matches);
                    if (seen.length) early++;
                    if (y !== 0 || snap !== 'none' || seen.some(e => e.snap !== 'none')) wrong.push(`${p.data.slug}: rests at ${y}; scroll-snap-type ${snap}, laid out without the set's stylesheet ${seen.map(e => e.snap).join(', ') || 'never'}`);
                }
                await context.close();
                if (!lone.length) check('3. a one-photo page whose set\'s stylesheet arrives late: ok (no project in content has exactly one photo; the check was skipped)', true);
                else check(`3. a project page with one photo stays at its top when its set's stylesheet arrives late and the page is laid out before it is there: nothing snaps, before the stylesheet or after it, so nothing scrolls the page by itself (390 × 844, with a mouse; ${lone.map(p => p.data.slug).join(', ')}; laid out with client/project.css and without the set's stylesheet in ${early} of ${lone.length} loads)`, mouse && wrong.length === 0 && early === lone.length, (mouse ? '' : 'this browser has no fine pointer; ') + (wrong.join(' | ') || (early === lone.length ? '' : 'the page was not laid out before the stylesheet came in every load: the check tried nothing there')));
            }
            // 3. Until the slideshow's script has run. Where scripting is on, a set that is not yet defined shows its first photo
            // only, and the row under it is as tall as it will be with the chevrons (components/project-slides.css), so the page
            // is laid out as it will be after the script: nothing in the window moves when it arrives (1 Dec 2026, the
            // coordinator's decision for the owner's "no reserved blank": until then the first slide was a window tall while it
            // waited, below 900px always and from 900px for a set of several photos, and the text below rose into view, or a
            // later photo stood in the window and vanished). Every project page with photos, at 390 × 844, 800 × 600 and
            // 1366 × 710, the script held back until the page has been measured without it (a load in which it was there
            // already tried nothing and fails the check): the first photo, its caption, every set's top, the information's
            // first line, "previous" and "next", and the page's length, before and after, within half a pixel; and before it
            // no photo but each set's first shows.
            {
                const waiting = published.filter(q => photos(q).length);
                const flashed = [];
                let held = 0;
                let loads = 0;
                for (const [width, height] of [[390, 844], [800, 600], [1366, 710]]) {
                    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
                    const early = await context.newPage();
                    let let_in = false;
                    let wake = () => {};
                    await early.route('**/client/project.js', async (route) => {
                        if (!let_in) await new Promise(r => { wake = r; });
                        await route.continue();
                    });
                    const look = () => early.evaluate(() => {
                        const box = (el) => { if (!el || !el.getClientRects().length) return null; const b = el.getBoundingClientRect(); return { top: b.top, left: b.left, width: b.width, height: b.height }; };
                        const sets = [...document.querySelectorAll('project-slides')];
                        const first = sets[0]?.querySelector('.slide');
                        return {
                            defined: sets.filter(set => set.matches(':defined')).length,
                            y: scrollY,
                            vh: innerHeight,
                            length: document.documentElement.scrollHeight,
                            parts: {
                                photo: box(first?.querySelector('.frame')),
                                caption: box(first?.querySelector('.caption')),
                                sets: sets.map(set => box(set)),
                                line: box(document.querySelector('#project-info :is(.facts > p, .description p, .links li)')),
                                previous: box(document.querySelector('#project-info .neighbours .prev span')),
                                next: box(document.querySelector('#project-info .neighbours .next span')),
                            },
                            later: sets.flatMap((set, n) => [...set.querySelectorAll('.slide')].map((sl, i) => ({ n, i, shown: sl.getClientRects().length > 0 })).filter(f => f.i > 0 && f.shown)),
                        };
                    });
                    for (const p of waiting) {
                        let_in = !scripted(p);
                        await early.goto(`${base}/projects/${p.data.slug}/`, { waitUntil: 'commit' });
                        // The page as it is before its script: parsed, every stylesheet there, the fonts loaded.
                        await early.waitForFunction(() => document.readyState !== 'loading' && Boolean(document.querySelector('#project-info')) && [...document.querySelectorAll('link[rel=stylesheet]')].every(l => l.sheet), null, { timeout: 15000 });
                        await early.evaluate(() => document.fonts.ready.then(() => true));
                        const before = await look();
                        let_in = true;
                        wake();
                        await slidesReady(early);
                        const after = await look();
                        const where = `${p.data.slug} at ${width} × ${height}`;
                        if (scripted(p)) { loads++; if (before.defined === 0) held++; }
                        if (before.later.length) flashed.push(`${where}: before the script ${before.later.slice(0, 2).map(f => `photo ${f.i + 1} of set ${f.n + 1}`).join(', ')} shows`);
                        const moved = [];
                        const compare = (name, a, b) => {
                            if (!a && !b) return;
                            if (!a || !b || ['top', 'left', 'width', 'height'].some(k => Math.abs(a[k] - b[k]) > 0.5)) moved.push(`${name} ${a ? `${Math.round(a.left)}, ${Math.round(a.top * 100) / 100} (${Math.round(a.width)} × ${Math.round(a.height * 100) / 100})` : 'none'} → ${b ? `${Math.round(b.left)}, ${Math.round(b.top * 100) / 100} (${Math.round(b.width)} × ${Math.round(b.height * 100) / 100})` : 'none'}`);
                        };
                        for (const k of ['photo', 'caption', 'line', 'previous', 'next']) compare(k, before.parts[k], after.parts[k]);
                        before.parts.sets.forEach((b, n) => compare(`set ${n + 1}`, b, after.parts.sets[n]));
                        if (Math.abs(before.length - after.length) > 0.5) moved.push(`the page ${before.length}px long, then ${after.length}px`);
                        if (before.y !== 0 || after.y !== 0) moved.push(`the page at ${before.y}, then ${after.y}`);
                        if (moved.length) flashed.push(`${where}: ${moved.join('; ')}`);
                    }
                    await context.close();
                }
                check(`3. until the slideshow's script has run, a project page is laid out as after it: each set shows its first photo only, and the first photo, its caption, every set, the information's first line, "previous" and "next" and the page's length are where the script leaves them, within half a pixel (390 × 844, 800 × 600 and 1366 × 710; the ${waiting.length} pages with photos; the script held back until the page was measured in ${held} of ${loads} loads of the ${waiting.filter(scripted).length} pages that load it)`,
                    flashed.length === 0 && loads > 0 && held === loads, flashed.slice(0, 4).join(' | ') || (held === loads ? '' : 'the script was there before the page could be measured without it: the check tried nothing in some loads'));
            }
            // 3. Before the slideshow's script, a page asks only for the photos it will show first: each set's first photo,
            // and in the first set the second as well, which is loaded ahead (`eager`), and nothing else (until 1 Dec 2026 a
            // waiting page showed every photo one under the other, and the browser fetched most of them: 11 of 11 on Thesis
            // Design Support at 390 × 844). On the page with the most photos in one set, the page with several sets and one
            // page with one photo, at 390 × 844 and 1366 × 710, the script held back, every request for a file under /images/.
            {
                const tried = [...new Set([many, multi, single].filter(Boolean))];
                const extra = [];
                const counts = [];
                for (const [width, height] of [[390, 844], [1366, 710]]) {
                    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
                    const early = await context.newPage();
                    let asked = [];
                    early.on('request', (r) => { if (new URL(r.url()).pathname.startsWith('/images/')) asked.push(decodeURIComponent(new URL(r.url()).pathname)); });
                    await early.route('**/client/project.js', () => {});
                    for (const p of tried) {
                        asked = [];
                        await early.goto(`${base}/projects/${p.data.slug}/`, { waitUntil: 'commit' });
                        await early.waitForFunction(() => document.readyState !== 'loading' && [...document.querySelectorAll('link[rel=stylesheet]')].every(l => l.sheet), null, { timeout: 15000 });
                        await early.waitForTimeout(1000);
                        // Each file asked for, as the photo (set, place) whose `src` or `srcset` names it.
                        const named = await early.evaluate((files) => {
                            const of = [...document.querySelectorAll('project-slides')].flatMap((set, n) => [...set.querySelectorAll('.slide')].map((sl, i) => ({ n, i, urls: [...sl.querySelectorAll('img, source')].flatMap(e => [e.getAttribute('src'), ...(e.getAttribute('srcset') ?? '').split(',').map(x => x.trim().split(/\s+/)[0])]).filter(Boolean).map(u => decodeURIComponent(new URL(u, location.href).pathname)) })));
                            return files.map(f => of.find(o => o.urls.includes(f)) ?? null).map(o => (o ? `${o.n}:${o.i}` : 'none'));
                        }, asked);
                        const allowed = (k) => { const [n, i] = k.split(':').map(Number); return i === 0 || (n === 0 && i === 1); };
                        counts.push(`${p.data.slug} at ${width}: ${asked.length} of ${photos(p).length}`);
                        const wrong = named.filter(k => k === 'none' || !allowed(k));
                        if (wrong.length || new Set(named).size !== named.length) extra.push(`${p.data.slug} at ${width} × ${height}: ${named.join(', ')}`);
                    }
                    await context.close();
                }
                check(`3. before the slideshow's script a project page asks for no photo but each set's first and the first set's second, each once (${counts.join('; ')})`, extra.length === 0 && counts.length > 0, extra.slice(0, 4).join(' | '));
            }
            // 3. Loading ahead, with the slideshow's script (6 Dec 2026, the owner, of stepping through a set: "currently it feels
            // like there can be quite some delay when you advance to the next image"; until then one photo was loaded ahead, and each
            // step only then asked for the one after). Before any step a page asks for what it asked for before: the first two
            // photos of its first set and no other photo of it; of a later set its first photo at most (which the browser fetches
            // as the set comes near), and once that set has come on screen its second. After one step the two photos after the
            // current one are asked for, and no others; after the next step the one after those; a step back asks for nothing.
            // Every request for a file under /images/ is counted, each as the photo (set, place) whose `src` or `srcset` names it;
            // a photo that is to load at once (`loading="eager"`) is waited for, never a fixed time. On the page with the most
            // photos in one set, at 1366 × 710 and 390 × 844; and once more on the made-up page (madePage), in its first set and in
            // a later one, which is not the set at the top of the page and loads nothing ahead until it has come on screen, and
            // there on a made-up set of six as well, since its own sets of three load all they have after one step.
            {
                const watch = async (width, height, address) => {
                    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
                    const p = await context.newPage();
                    const asked = [];
                    p.on('request', (r) => { const path = new URL(r.url()).pathname; if (path.startsWith('/images/')) asked.push(decodeURIComponent(path)); });
                    await p.goto(address);
                    await slidesReady(p);
                    // Every photo that is to load at once has loaded, and two frames have passed: what the page asks for, it has asked for.
                    const settled = async () => {
                        const ok = await p.waitForFunction(() => document.readyState === 'complete' && [...document.querySelectorAll('project-slides img')].filter(img => img.getAttribute('loading') === 'eager').every(img => img.complete && img.naturalWidth > 0), null, { timeout: 15000 }).then(() => true, () => false);
                        await p.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
                        return ok;
                    };
                    // The photos asked for so far, as 'set:place' (both from 0), in the order asked; and each set's `loading` attributes.
                    const named = () => p.evaluate((files) => {
                        const of = [...document.querySelectorAll('project-slides')].flatMap((set, n) => [...set.querySelectorAll('.slide')].map((sl, i) => ({ n, i, urls: [...sl.querySelectorAll('img, source')].flatMap(e => [e.getAttribute('src'), ...(e.getAttribute('srcset') ?? '').split(',').map(x => x.trim().split(/\s+/)[0])]).filter(Boolean).map(u => decodeURIComponent(new URL(u, location.href).pathname)) })));
                        return files.map(f => of.find(o => o.urls.includes(f)) ?? null).map(o => (o ? `${o.n}:${o.i}` : 'none'));
                    }, asked);
                    const eager = () => p.evaluate(() => [...document.querySelectorAll('project-slides')].map(set => [...set.querySelectorAll('.slide img')].map(img => (img.getAttribute('loading') === 'eager' ? 'e' : 'l')).join('')));
                    const index = (n) => p.evaluate((n) => document.querySelectorAll('project-slides')[n].state.index, n);
                    return { p, context, settled, named, eager, index };
                };
                // What a set of `count` photos is to have ready when it is on photo `at`: the current photo and the next before any step
                // (the server's HTML), the two after the current one once the visitor has stepped; as its `loading` attributes.
                const ready = (count, at, ahead = true) => Array.from({ length: count }, (_, i) => (ahead && i <= at + (at > 0 ? 2 : 1) ? 'e' : 'l')).join('');
                const fresh = (now, before) => now.slice(before.length);
                const ahead = [];
                const told = [];
                if (many && firstSet(many).length > 2) {
                    const counts = setsOf(many).map(set => set.length);
                    const count = counts[0];
                    for (const [width, height] of [[1366, 710], [390, 844]]) {
                        const w = await watch(width, height, addressOf(many));
                        const where = `${many.data.slug} at ${width} × ${height}`;
                        try {
                            const rested = await w.settled();
                            const first = await w.named();
                            // Before any step: the first set's first two photos, each once; of a later set its first photo at most.
                            const later = (k) => { const [n, i] = k.split(':').map(Number); return n > 0 && i === 0; };
                            if (!rested || !first.includes('0:0') || !first.includes('0:1') || first.some(k => k === 'none' || (!later(k) && !['0:0', '0:1'].includes(k))) || new Set(first).size !== first.length) ahead.push(`${where}, before any step: ${first.join(', ')}${rested ? '' : ' (not loaded in time)'}`);
                            if ((await w.eager()).join() !== counts.map((c, n) => ready(c, 0, n === 0)).join()) ahead.push(`${where}, before any step: loading ${(await w.eager()).join()}`);
                            // One step, then another, then two back: what each asks for.
                            let seen = first;
                            const steps = [['ArrowRight', 1], ['ArrowRight', 2], ['ArrowLeft', 1], ['ArrowLeft', 0]].filter(([, to]) => to < count);
                            let reached = 0;
                            for (const [key, to] of steps) {
                                await w.p.keyboard.press(key);
                                const moved = (await w.index(0)) === to;
                                const done = await w.settled();
                                const now = await w.named();
                                const got = fresh(now, seen).filter(k => !later(k)).sort().join(', ');
                                // New with this step: the photos up to two after the current one that were not asked for before.
                                const want = Array.from({ length: count }, (_, i) => i).filter(i => i <= to + 2 && i > reached + (reached > 0 ? 2 : 1)).map(i => `0:${i}`).join(', ');
                                const attrs = (await w.eager())[0];
                                if (!moved || !done || got !== want || attrs !== ready(count, to) || new Set(now).size !== now.length) ahead.push(`${where}, ${key} to photo ${to + 1}: asked for ${got || 'nothing'}, not ${want || 'nothing'}; loading ${attrs}${moved ? '' : '; the set did not move'}${done ? '' : '; not loaded in time'}`);
                                seen = now;
                                reached = Math.max(reached, to);
                            }
                            told.push(`${where}: ${first.filter(k => !later(k)).length} of ${count} before any step, ${seen.filter(k => !later(k)).length} after two steps on and two back`);
                        } catch (e) { ahead.push(`${where} stopped: ${String(e.message).split('\n')[0]}`); }
                        await w.context.close();
                    }
                } else ahead.push('no project has a set of three photos or more');
                check(`3. once the visitor has stepped, two photos load ahead: with its script a project page asks, before any step, for the first two photos of its first set and no other photo of it (and for a later set's first photo at most); after one step for the two photos after the current one and no others, after a second step for the one after those, and for nothing on the way back; each file once, and the photos' loading attributes say the same (${told.join('; ')})`, ahead.length === 0 && told.length === 2, ahead.slice(0, 4).join(' | '));
                // The made-up page: its first set, then a later set of several, which loads nothing ahead until it is on screen.
                {
                    const made = [];
                    if (madePage.error) made.push(`the made-up page could not be made: ${madePage.error}`);
                    else {
                        const b = MADE_SETS.findIndex((c, k) => k > 0 && c > 2);
                        const w = await watch(1366, 710, addressOf(madePage));
                        try {
                            // At each stage: the photos that are to load at once, now or at a stage before, have each been asked for
                            // once, and nothing else has but, at most, a later set's first photo.
                            const due = new Set();
                            const stage = async (what, wantAttrs) => {
                                const rested = await w.settled();
                                const attrs = await w.eager();
                                attrs.forEach((a, n) => [...a].forEach((c, i) => { if (c === 'e') due.add(`${n}:${i}`); }));
                                const got = await w.named();
                                const missing = [...due].filter(k => !got.includes(k));
                                const extra = got.filter(k => !due.has(k) && !/^[1-9]\d*:0$/.test(k));
                                if (!rested || attrs.join() !== wantAttrs.join() || missing.length || extra.length || new Set(got).size !== got.length) made.push(`${what}: loading ${attrs.join()}, not ${wantAttrs.join()}; asked for ${got.join(', ')}${missing.length ? `, not for ${missing.join(', ')}` : ''}${extra.length ? `; ${extra.join(', ')} should not have been` : ''}${rested ? '' : '; not loaded in time'}`);
                            };
                            const at = () => w.p.evaluate(() => [...document.querySelectorAll('project-slides')].map(s => s.state.index));
                            await stage('before any step', MADE_SETS.map((c, n) => ready(c, 0, n === 0)));
                            // One step in the first set: its third photo, the one photo after the next.
                            await w.p.keyboard.press('ArrowRight');
                            if ((await at()).join() !== MADE_SETS.map((_, k) => (k === 0 ? 1 : 0)).join()) made.push(`the right key at the top of the page: the sets at ${(await at()).join()}`);
                            await stage('after a step in set 1', MADE_SETS.map((c, n) => ready(c, n === 0 ? 1 : 0, n === 0)));
                            // The later set comes under the header: its current photo and the next are to load, no step yet; so are those of
                            // any other set that has come into the window with it (worked out from where the sets lie).
                            await w.p.evaluate(([k, head]) => window.scrollTo({ top: document.querySelectorAll('project-slides')[k].getBoundingClientRect().top + scrollY - head, behavior: 'instant' }), [b, pageOf(1366).head]);
                            await rest(w.p);
                            const inWindow = await w.p.evaluate(() => [...document.querySelectorAll('project-slides')].map(s => { const r = s.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }));
                            await w.p.waitForFunction((k) => document.querySelectorAll('project-slides')[k].state.near === true, b, { timeout: 5000 }).catch(() => {});
                            if (!inWindow[b]) made.push(`set ${b + 1} is not in the window after the scroll`);
                            await stage(`with set ${b + 1} under the header`, MADE_SETS.map((c, n) => ready(c, n === 0 ? 1 : 0, n === 0 || inWindow[n])));
                            // One step there (the keys move the set on screen): its third photo.
                            await w.p.keyboard.press('ArrowRight');
                            if ((await at()).join() !== MADE_SETS.map((_, k) => (k === 0 || k === b ? 1 : 0)).join()) made.push(`the right key with set ${b + 1} under the header: the sets at ${(await at()).join()}`);
                            await stage(`after a step in set ${b + 1}`, MADE_SETS.map((c, n) => ready(c, n === 0 || n === b ? 1 : 0, n === 0 || inWindow[n])));
                            const all = await w.named();
                            if (![`0:0`, `0:1`, `0:2`, `${b}:0`, `${b}:1`, `${b}:2`].every(k => all.includes(k)) || MADE_SETS[0] !== 3 || MADE_SETS[b] !== 3) made.push(`in the end ${all.join(', ')}`);
                            // A set of three cannot tell two ahead from one (one step and all three are to load either way), and
                            // the content need not have a longer one. So each of the two sets is given its three photos twice, in
                            // the page (a made-up set of six, as a made-up text is set in a page), and its photos' loading
                            // attributes are read on its first photo, after a step, after another, after a third and back on the
                            // first: the current photo and the next, then the two after the current one as well, and the first
                            // two alone again. (The files are the same six times over, so nothing new is asked for: what a page
                            // asks for by these attributes is the checks' above.)
                            for (const n of [0, b]) {
                                const got = await w.p.evaluate((n) => {
                                    const set = document.querySelectorAll('project-slides')[n];
                                    const read = () => [...set.querySelectorAll('.slide img')].map(img => (img.getAttribute('loading') === 'eager' ? 'e' : 'l')).join('');
                                    const out = [];
                                    set.setState({ images: [...set.state.images, ...set.state.images], index: 0 });
                                    out.push(read());
                                    for (const to of [1, 2, 3, 0]) { set.goTo(to); out.push(`${set.state.index}:${read()}`); }
                                    return out.join(' ');
                                }, n);
                                const six = 2 * MADE_SETS[n];
                                const want = [ready(six, 0), ...[1, 2, 3, 0].map(to => `${to}:${ready(six, to)}`)].join(' ');
                                if (got !== want || want !== 'eellll 1:eeeell 2:eeeeel 3:eeeeee 0:eellll') made.push(`set ${n + 1} with its photos twice: loading ${got}, not ${want}`);
                            }
                        } catch (e) { made.push(`stopped: ${String(e.message).split('\n')[0]}`); }
                        await w.context.close();
                    }
                    check(`3. loading ahead on the made-up page (${MADE_SETS.join(' + ')} photos; 1366 × 710): before any step the first set's first two photos and no other photo but a later set's first; after a step in the first set its third; a later set asks for its second photo only once it has come on screen, and for its third after a step there, each file once; and with each of those two sets given its photos twice in the page, a set of six, the photos that are to load at once are the current one and the next on the first photo, the two after the current one as well after each step, and the first two alone again back on the first`, made.length === 0, made.slice(0, 4).join(' | '));
                }
                // The server's HTML is what it was (the template counts two ahead only once the visitor has stepped, which the server
                // never sees): on every project page of the build, and on the made-up page as rendered, the first set's first two
                // photos are `loading="eager"` and every other photo of every set `lazy`.
                {
                    const wrong = [];
                    let sets = 0;
                    const pagesOf = [...published.filter(q => photos(q).length).map(q => [q.data.slug, readFileSync(join(dist, 'projects', q.data.slug, 'index.html'), 'utf8'), setsOf(q).map(set => set.length)]), ...(madePage.error ? [] : [[`${madePage.data.slug} (made up)`, madePage.held.get(`/projects/${madePage.data.slug}/`) ?? '', MADE_SETS]])];
                    for (const [slug, body, counts] of pagesOf) {
                        const blocks = body.split('<project-slides').slice(1).map(b => b.split('</project-slides>')[0]);
                        const got = blocks.map(b => [...b.matchAll(/<img\b[^>]*?\bloading="(\w+)"/g)].map(m => (m[1] === 'eager' ? 'e' : m[1] === 'lazy' ? 'l' : '?')).join(''));
                        const flagged = blocks.map(b => /^[^>]*\beager\b/.test(b.replace(/="[^"]*"/g, '')));
                        const want = counts.map((c, n) => ready(c, 0, n === 0));
                        sets += blocks.length;
                        if (got.join() !== want.join() || flagged.join() !== counts.map((_, n) => n === 0).join()) wrong.push(`${slug}: ${got.join(' | ')} (eager sets: ${flagged.join()}), not ${want.join(' | ')}`);
                    }
                    check(`3. the server's HTML loads as it did before the two ahead: on every project page, the first set's first two photos at once (loading="eager", its tag marked eager) and every other photo lazy (${pagesOf.length} pages, the made-up one among them; ${sets} sets)`, wrong.length === 0 && sets > 0 && pagesOf.length > published.filter(q => photos(q).length).length, wrong.slice(0, 4).join(' | '));
                }
            }
            // 3. Where scripting is on and the slideshow's script never comes (a failed request: client/project.js or
            // components/project-slides.js blocked), every photo still shows, by CSS alone: the hiding of a waiting set's later
            // photos is an animation of 5s (components/project-slides.css), after which the set is as with JavaScript off, every
            // photo one under the other with its caption. A second after the load only the first photo of each set shows; within
            // ten seconds every one, in order. On the page with the most photos in one set and the page with several sets, at
            // 390 × 844 and 1366 × 710.
            {
                const tried = [...new Set([many, multi].filter(Boolean))];
                const wrong = [];
                let runs = 0;
                for (const blocked of ['client/project.js', 'components/project-slides.js']) {
                    for (const [width, height] of [[390, 844], [1366, 710]]) {
                        const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
                        const early = await context.newPage();
                        await early.route(`**/${blocked}`, route => route.abort());
                        for (const p of tried) {
                            const t0 = Date.now();
                            await early.goto(`${base}/projects/${p.data.slug}/`, { waitUntil: 'commit' });
                            await early.waitForFunction(() => document.readyState !== 'loading' && [...document.querySelectorAll('link[rel=stylesheet]')].every(l => l.sheet), null, { timeout: 15000 });
                            const shown = () => early.evaluate(() => [...document.querySelectorAll('project-slides')].map(set => [...set.querySelectorAll('.slide')].filter(sl => sl.getClientRects().length).length).join());
                            await early.waitForTimeout(Math.max(0, 1000 - (Date.now() - t0)));
                            const soon = Date.now() - t0 < 4000 ? await shown() : 'late';
                            const all = setsOf(p).map(set => set.length).join();
                            const done = await early.waitForFunction(n => [...document.querySelectorAll('project-slides')].map(set => [...set.querySelectorAll('.slide')].filter(sl => sl.getClientRects().length).length).join() === n, all, { timeout: 10000 }).then(() => true, () => false);
                            const order = await early.evaluate(() => { const f = [...document.querySelectorAll('project-slides .slide')].map(sl => [sl.querySelector('.frame').getBoundingClientRect(), sl.querySelector('.caption')?.getBoundingClientRect()]); return f.every(([fr, cap], i) => (!cap || cap.top >= fr.bottom - 0.5) && (i === 0 || fr.top >= (f[i - 1][1] ?? f[i - 1][0]).bottom - 0.5)); });
                            const defined = await early.evaluate(() => document.querySelectorAll('project-slides:defined').length);
                            runs++;
                            if (soon !== setsOf(p).map(() => 1).join() || !done || !order || defined) wrong.push(`${p.data.slug} at ${width} × ${height}, ${blocked} blocked: after a second ${soon} of ${all} show, ${done ? 'then every one' : 'and never every one'}${order ? '' : ', not one under the other'}`);
                        }
                        await context.close();
                    }
                }
                check(`3. where the slideshow's script never comes (client/project.js or components/project-slides.js blocked), a second after the load each set shows its first photo, and within ten seconds every photo shows, one under the other with its caption (${tried.map(p => p.data.slug).join(', ')}; 390 × 844 and 1366 × 710; ${runs} loads)`, wrong.length === 0 && runs > 0, wrong.slice(0, 4).join(' | '));
            }
            // 3. The pages of text with one picture, About and Collaborations (client/sheet.css), on a page of their
            // own that watches the document from the moment the parser is done: before the module script runs.
            {
                const sheetPage = await browser.newPage({ viewport: { width: 1366, height: 710 }, deviceScaleFactor: 1 });
                const said = [];
                sheetPage.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') said.push(`${sheetPage.url()} ${m.type()}: ${m.text()}`); });
                sheetPage.on('pageerror', e => said.push(`${sheetPage.url()} pageerror: ${e.message}`));
                await sheetPage.addInitScript(() => {
                    const records = [];
                    let watch = null;
                    document.addEventListener('readystatechange', () => {
                        if (document.readyState !== 'interactive' || watch) return;
                        watch = new MutationObserver(r => records.push(...r));
                        watch.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true });
                    });
                    window.__changed = () => { if (!watch) return ['the document was not watched']; records.push(...watch.takeRecords()); return records.splice(0).map(m => `${m.type} ${m.target.nodeName}${m.attributeName ? ` [${m.attributeName}]` : ''}`); };
                });
                // A page of text, loaded and at rest: its fonts in, its picture there.
                const settled = async (pg, s) => {
                    await pg.goto(`${base}/${s.name}/`);
                    await pg.evaluate(() => document.fonts.ready.then(() => true));
                    await pg.waitForFunction(() => { const img = document.querySelector('main.sheet img'); return !img || (img.complete && img.naturalWidth > 0); }, null, { timeout: 10000 }).catch(() => {});
                    return sheetLie(pg);
                };
                // On the watched page. (A picture that was open had the whole screen: the window is one again a moment after it closes, and cannot be resized before.)
                const go = async (s, width, height) => {
                    for (let i = 0; i < 20; i++) {
                        if (await sheetPage.setViewportSize({ width, height }).then(() => true, () => false)) break;
                        await sheetPage.waitForTimeout(100);
                    }
                    return settled(sheetPage, s);
                };
                // In a browser of its own, which has no file of the picture yet: the one it takes is the one `sizes` asks for
                // (a browser that already holds a larger file of the same picture shows that one instead).
                const fresh = async (s, width, height) => {
                    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
                    const pg = await context.newPage();
                    pg.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') said.push(`${pg.url()} ${m.type()}: ${m.text()}`); });
                    pg.on('pageerror', e => said.push(`${pg.url()} pageerror: ${e.message}`));
                    const m = await settled(pg, s);
                    await context.close();
                    return m;
                };
                // The layout, in both: from 900px the picture is the left half, right-aligned to the page's centre, as
                // large as fits the half and the window less the header less 76px; the text the right half, at most
                // 292px wide, the footnote under it. Below 900px the text, then the picture the page wide less 24px
                // either side, its caption, then the footnote. The picture is whole, without a border, with the shadow.
                const sizes = [[320, 640], [390, 844], [899, 700], [900, 600], [1024, 768], [1366, 710], [1920, 1080], [900, 500], [1000, 280]];
                const wrong = [];
                const promised = [];
                const taken = [];
                const tally = { pictures: 0, byWidth: 0, byHeight: 0, least: 0, captions: 0, notes: 0, scroll: [] };
                const idle = [];
                const fitted = { all: 0, captioned: 0 };
                for (const s of sheetFronts) {
                    const want = sheetWants(s);
                    for (const [width, height] of sizes) {
                        const m = await fresh(s, width, height);
                        const off = sheetOff(m);
                        if (off) wrong.push(`/${s.name}/ at ${width} × ${height}: ${off}`);
                        if (Boolean(m.figure) !== Boolean(want.image) || Boolean(m.caption) !== Boolean(want.caption) || (m.note?.paras.length ?? 0) !== want.notes.length || m.title?.text !== want.title) wrong.push(`/${s.name}/ at ${width} × ${height}: not the parts its content has (${m.order.join(', ')})`);
                        if (m.picture) {
                            const room = sheetRoom(width, height);
                            tally.pictures++;
                            if (Math.abs(m.picture.width - room.width) <= EXACT) tally.byWidth++; else tally.byHeight++;
                            if (width >= WIDE && height - pageOf(width).head - SHEET_KEEP < SHEET_LEAST) tally.least++;
                            // From 900px the picture is never taller than the window less the header less 76px (where that is at least 160px).
                            if (width >= WIDE && height - pageOf(width).head - SHEET_KEEP >= SHEET_LEAST && m.picture.height > height - pageOf(width).head - SHEET_KEEP + EXACT) wrong.push(`/${s.name}/ at ${width} × ${height}: the picture is ${m.picture.height} tall`);
                            // `sizes` gives the width the picture has, to the pixel, and the browser takes the smallest file that is at least that wide.
                            const px = slideSizesPx(m.img.sizes[0] ?? '', width, height);
                            if (m.img.files.length && (!(Math.abs(px - m.picture.width) <= 1) || (m.img.sizes[1] !== null && m.img.sizes[1] !== m.img.sizes[0]))) promised.push(`/${s.name}/ at ${width} × ${height}: sizes gives ${Number.isNaN(px) ? 'nothing this check can read' : `${Math.round(px * 100) / 100}px`}, the picture is ${Math.round(m.picture.width * 100) / 100}px wide (${m.img.sizes.join(' | ')})`);
                            const fit = m.img.files.filter(([w]) => w >= m.picture.width - 0.01).sort((a, b) => a[0] - b[0])[0] ?? [...m.img.files].sort((a, b) => b[0] - a[0])[0];
                            if (m.img.files.length && (!m.img.loaded || m.img.current !== fit[1])) taken.push(`/${s.name}/ at ${width} × ${height}: the browser took ${m.img.current || 'no file'} for a picture ${Math.round(m.picture.width)}px wide, not ${fit[1]}`);
                        }
                        if (m.caption) tally.captions++;
                        if (m.note) tally.notes++;
                        if (width === 1366) tally.scroll.push(`/${s.name}/ ${m.tall - m.vh}px`);
                        // From 900px: is everything on the page in the window, the text and its footnote with the page's 60px under them?
                        // Then there is nothing to scroll to. (Read from the page: the picture's box, the caption's, the text's and the footnote's.)
                        if (width >= WIDE) {
                            const text = Math.max(m.text?.bottom ?? 0, m.note?.bottom ?? 0);
                            if (Math.max(m.picture?.bottom ?? 0, m.caption?.bottom ?? 0, text + sheetOf(width).end) <= m.vh) {
                                fitted.all++;
                                if (m.caption) fitted.captioned++;
                                if (m.tall > m.vh) idle.push(`/${s.name}/ at ${width} × ${height}: the page scrolls by ${m.tall - m.vh}px; its picture ends at ${Math.round(m.picture?.bottom ?? 0)}px, its caption at ${Math.round(m.caption?.bottom ?? 0)}px, its text at ${Math.round(text)}px`);
                            }
                        }
                    }
                }
                check(`3. the About and Collaborations pages in both layouts (${sizes.map(([w, h]) => `${w} × ${h}`).join(', ')}): the header ${pageOf(390).head}px, ${pageOf(1366).head}px from 900px, its title centred, Bold and not a link; below 900px the text from ${pageOf(390).head + sheetOf(390).first}px, 24px from either edge, paragraphs ${sheetOf(390).apart}px apart, the picture ${sheetOf(390).picture}px under it and the page wide less 24px either side, its caption ${sheetOf(390).under}px under it, the footnote ${sheetOf(390).note}px after that; from 900px the picture directly under the header, right-aligned to the centre less 8.5px, as large as fits its half and the window less the header less ${SHEET_KEEP}px, the text from the centre plus 8.5px and at most ${sheetOf(1366).column}px wide, its first line at ${pageOf(1366).head + sheetOf(1366).first}px, paragraphs ${sheetOf(1366).apart}px apart, the footnote ${sheetOf(1366).note}px under the text in the same column; a caption centred under its picture, at most ${SHEET_CAPTION}px wide; a footnote's first line at the column's edge and the others hung ${sheetOf(390).hang}em (${sheetOf(1366).hang}em from 900px); the picture whole, in its file's proportions, without a border, with the shadow (${tally.pictures} pictures measured: ${tally.byWidth} limited by their width, ${tally.byHeight} by the window's height, ${tally.least} of those in a window so short that the least room of ${SHEET_LEAST}px holds; ${tally.captions} captions, ${tally.notes} footnotes; at 1366 × 710 the pages scroll by ${tally.scroll.join(' and ')})`,
                    wrong.length === 0 && tally.pictures > 0, wrong.slice(0, 4).join(' | '));
                check(`3. from 900px a caption under the picture does not make a page of text longer than what is on it: it stands in the room the picture keeps free under itself, so a page whose picture, caption, text and footnote are all in the window, the text with its ${sheetOf(1366).end}px under it, has nothing to scroll (${fitted.all} such pages and window sizes above, ${fitted.captioned} of them with a caption)`,
                    idle.length === 0 && (fitted.captioned > 0 || !sheetFronts.some(f => sheetWants(f).caption)), idle.slice(0, 4).join(' | ') || (fitted.captioned > 0 || !sheetFronts.some(f => sheetWants(f).caption) ? '' : 'no page with a caption fitted its window: the check tried nothing'));
                check(`3. the picture's sizes attribute on the About and Collaborations pages gives the width it is shown at, to the pixel, in both layouts, the same on its <source> (${tally.pictures} measured)`, promised.length === 0, promised.slice(0, 4).join(' | '));
                check('3. on the About and Collaborations pages the browser takes the smallest file that is at least as wide as the picture (so it reads their sizes attribute as written), at every window size above', taken.length === 0, taken.slice(0, 4).join(' | '));

                // Nothing touches the document when a page loads. One click on its picture opens it in the full view
                // (client/gallery.js), alone on the dark ground: the page's caption stays on the page (6 Dec 2026, the owner: "no
                // captions"; until then it stood under the picture) and only names the dialog where the picture has no description;
                // Escape closes it and leaves nothing behind but the link to PhotoSwipe's stylesheet.
                {
                    const changed = [];
                    const opened = [];
                    const named = [];
                    for (const s of sheetFronts.filter(f => sheetWants(f).image)) {
                        for (const [width, height] of [[1366, 710], [390, 844]]) {
                            const m = await go(s, width, height);
                            await sheetPage.waitForTimeout(250);
                            const onLoad = await sheetPage.evaluate(() => window.__changed());
                            const scripts = await sheetPage.evaluate(() => [...document.scripts].map(sc => sc.src.split('/').pop()).join());
                            if (onLoad.length || scripts !== 'gallery.js') changed.push(`/${s.name}/ at ${width}: ${onLoad.length} changes on load (${onLoad.slice(0, 3).join(', ')}); scripts ${scripts}`);
                            if (width === 1366 && m.picture.cursor !== 'pointer') changed.push(`/${s.name}/: the cursor over the picture is ${m.picture.cursor}`);
                            const y0 = await sheetPage.evaluate(() => { document.querySelector('main.sheet picture').scrollIntoView({ block: 'center', behavior: 'instant' }); return scrollY; });
                            const want = await sheetPage.evaluate(() => {
                                const probe = document.createElement('i');
                                probe.style.cssText = 'position: absolute; color: var(--caption);';
                                document.body.append(probe);
                                const color = getComputedStyle(probe).color;
                                probe.remove();
                                const img = document.querySelector('main.sheet img');
                                return { width: Number(img.getAttribute('width')), height: Number(img.getAttribute('height')), alt: img.alt, caption: document.querySelector('main.sheet figcaption')?.textContent.replace(/\s+/g, ' ').trim() ?? '', count: 1, color };
                            });
                            await sheetPage.click('main.sheet picture');
                            await viewRest(sheetPage);
                            const z = await sheetPage.evaluate(fullView);
                            await sheetPage.keyboard.press('ArrowDown');
                            await sheetPage.keyboard.press('PageDown');
                            await sheetPage.keyboard.press('Tab');
                            await sheetPage.mouse.wheel(0, 400);
                            await rest(sheetPage);
                            const behind = await sheetPage.evaluate(fullView);
                            await sheetPage.keyboard.press('Escape');
                            const gone = await viewGone(sheetPage);
                            await sheetPage.evaluate(() => window.__changed());
                            const after = await sheetPage.evaluate(async () => {
                                const sent = new DOMParser().parseFromString(await (await fetch(location.pathname)).text(), 'text/html');
                                const link = document.head.querySelector('link[href="/lib/vendor/photoswipe.css"]');
                                link?.remove();
                                return { link: Boolean(link), asSent: sent.body.innerHTML === document.body.innerHTML && sent.head.innerHTML === document.head.innerHTML, y: scrollY };
                            });
                            // The dialog is named in the owner's words: the picture's description, or else its caption (as the page
                            // prints it, which the checks of the page's words hold to the content). A picture with neither has no
                            // name: client/gallery.js makes none up (until 26 Nov 2026 the draft of zoom.js said "Image", a word nobody gave).
                            if (width === 1366) named.push(want.alt ? 'its description' : want.caption ? 'its caption' : 'nothing');
                            const off = viewOff(z, want);
                            if (z.open !== 1 || z.parent !== 'body' || z.role !== 'dialog' || z.modal !== 'true' || z.label !== (want.alt || want.caption || null) || z.alt !== want.alt || off || !z.loaded || !z.focusIn || z.dotLike.length || z.captionLike.length || z.text !== '' || z.arrows.some(x => x?.shown) || behind.y !== y0 || !behind.focusIn || behind.open !== 1 || !gone || !after.link || !after.asSent || after.y !== y0) opened.push(`/${s.name}/ at ${width}: ${off} ${JSON.stringify({ open: z.open, role: z.role, modal: z.modal, label: z.label, focus: z.focus, dots: z.dotLike, behind: [behind.y, behind.focusIn], y0, gone, after })}`);
                        }
                    }
                    check('3. nothing changes the document of the About or the Collaborations page when it loads (watched from the end of parsing, before its one script, client/gallery.js, runs); the cursor over the picture is the pointer, as on anything that opens', changed.length === 0, changed.join(' | '));
                    check(`3. one click on the picture of the About or the Collaborations page opens it in the full view (1366 × 710 and 390 × 844): alone on black at 0.8, as large as the window allows and its file has pixels for, in the middle of the window, its close cross in the page's ground colour; no caption (the page's stays on the page; ${sheetFronts.filter(f => sheetWants(f).image && sheetWants(f).caption).length} of the ${sheetFronts.filter(f => sheetWants(f).image).length} pictures have one), no word, no dots and no arrows; a dialog with keyboard focus, named by the picture\'s description, by its caption where none is written, and not named where there is neither: no word but the owner\'s (today by ${named.join(' and ')}); the keys and the wheel do not move the page behind it; Escape closes it, and the document is the server\'s HTML again but for the link to PhotoSwipe\'s stylesheet`, opened.length === 0 && sheetFronts.some(f => sheetWants(f).image), opened.join(' | ').slice(0, 900));
                }

                // The header stays at the top of the window while the page scrolls under it, and what is behind it is
                // brought out when it gets keyboard focus: html { scroll-padding-top } in client/sheet.css is the header's
                // height in both layouts, so a link of the text that lies behind the header comes clear of it when
                // focused (tried wherever the page scrolls far enough to put its first link there), while focus on
                // "back", which is in the header, moves nothing.
                {
                    const stuck = [];
                    let tried = 0;
                    for (const s of sheetFronts) {
                        for (const [width, height] of [[390, 500], [1000, 300]]) {
                            await go(s, width, height);
                            const m = await sheetPage.evaluate(async () => {
                                const head = document.querySelector('.project-head');
                                const link = document.querySelector('main.sheet .text a');
                                const settle = async () => { let last = NaN; for (let i = 0, same = 0; i < 60 && same < 3; i++) { await new Promise(r => setTimeout(r, 50)); same = scrollY === last ? same + 1 : 0; last = scrollY; } };
                                const max = document.documentElement.scrollHeight - innerHeight;
                                // The link's line 30px under the top of the window: behind the header, if the page scrolls that far.
                                window.scrollTo({ top: link ? Math.min(max, link.getBoundingClientRect().top + scrollY - 30) : max, behavior: 'instant' });
                                const down = { y: scrollY, head: head.getBoundingClientRect().top, bottom: head.getBoundingClientRect().bottom, onTop: head.contains(document.elementFromPoint(innerWidth / 2, 10)), link: link ? link.getBoundingClientRect().top : null };
                                document.querySelector('.back a').focus();
                                await settle();
                                const back = scrollY;
                                if (link) { link.focus(); await settle(); }
                                return { max, down, back, link: link ? link.getBoundingClientRect().top : null, bottom: head.getBoundingClientRect().bottom, padding: getComputedStyle(document.documentElement).scrollPaddingTop };
                            });
                            if (m.padding !== `${pageOf(width).head}px` || Math.abs(m.bottom - pageOf(width).head) > 0.5) stuck.push(`/${s.name}/ at ${width} × ${height}: scroll-padding-top is ${m.padding} under a header ${m.bottom}px tall`);
                            if (m.max > 0 && (m.down.head !== 0 || !m.down.onTop || m.back !== m.down.y)) stuck.push(`/${s.name}/ at ${width} × ${height}: ${m.down.y}px down the header is at ${m.down.head}; focus on back leaves the page at ${m.back}`);
                            if (m.down.link !== null && m.down.link < m.down.bottom) {
                                tried++;
                                if (m.link < m.bottom - 0.5) stuck.push(`/${s.name}/ at ${width} × ${height}: a focused link of the text is at ${m.link}, behind a header that ends at ${m.bottom}`);
                            }
                        }
                    }
                    const linked = sheetFronts.some(f => /<a\b/.test(sheetWants(f).body));
                    check(`3. on the About and Collaborations pages the header stays at the top of the window while the page scrolls under it, and the page keeps what gets keyboard focus clear of it (scroll-padding-top is the header's height): a link of the text that is behind the header comes out from under it when focused, and focus on "back" moves nothing (390 × 500 and 1000 × 300; a link was behind the header in ${tried} of the ${2 * sheetFronts.length} cases)`, stuck.length === 0 && (tried > 0 || !linked), stuck.join(' | '));
                }

                // The type, in both layouts and between 720 and 900px, where the body's own type is already the small one:
                // every piece of text that shows is one of the sizes its place has, and nothing is Bold but the title and **bold** in content.
                {
                    const offType = [];
                    let pieces = 0;
                    for (const s of sheetFronts) {
                        for (const [width, height] of [[390, 844], [800, 700], [1366, 710]]) {
                            await go(s, width, height);
                            const h = pageOf(width);
                            const d = sheetOf(width);
                            const bare = (t) => t.replace(/ \/ \d+$/, '');
                            const found = await sheetPage.evaluate(() => [...document.querySelectorAll('body *')].filter(el => el.getClientRects().length && [...el.childNodes].some(n => n.nodeType === 3 && n.data.trim()) && !el.closest('.visually-hidden')).map((el) => {
                                const st = getComputedStyle(el);
                                const kind = el.closest('figcaption') ? 'caption' : el.closest('.project-head h1') ? 'title' : el.closest('.back') ? 'back' : 'text';
                                const weight = el.closest('strong, .project-head h1') ? '700' : '300';
                                return `${kind} ${st.fontSize} / ${st.lineHeight}${st.fontWeight === weight ? '' : ` in weight ${st.fontWeight}`}`;
                            }));
                            const allowed = [`title ${bare(h.title)}`, `back ${bare(h.back)}`, `text ${bare(d.text)}`, `caption ${bare(d.caption)}`];
                            const off = [...new Set(found)].filter(t => !allowed.includes(t));
                            pieces += found.length;
                            if (off.length) offType.push(`/${s.name}/ at ${width}px: ${off.slice(0, 3).join(', ')}`);
                        }
                    }
                    const [n, w] = [sheetOf(390), sheetOf(1366)];
                    check(`3. the type on the About and Collaborations pages: below 900px the title ${pageOf(390).title.replace(' / 700', '')} Bold, back the same Light, the text and the footnote ${n.text.replace(' / 300', '')}, a caption ${n.caption.replace(' / 300', '')}; from 900px ${pageOf(1366).title.replace(' / 700', '')}, ${w.text.replace(' / 300', '')} and ${w.caption.replace(' / 300', '')}; all Light but the title and bold in content (at 390, 800 and 1366px: ${pieces} pieces of text)`, offType.length === 0 && pieces > 0, offType.slice(0, 4).join(' | '));
                }
                check('3. no console errors or warnings on the About and Collaborations pages through all of this', said.length === 0, said.slice(0, 4).join(' | '));
                await sheetPage.close();
            }
            await page.setViewportSize({ width: 1366, height: 710 });
        }

        // 6. the Index's proportions at the design's width (the pointer off the page, and every shadow at rest)
        {
            await page.setViewportSize({ width: 1366, height: 710 });
            await page.mouse.move(1, 1);
            await page.goto(`${base}/`);
            await page.waitForFunction(() => document.querySelector('project-index')?.rendered);
            await shadowsAtRest(page);
            const m = await page.evaluate(({ shadow, exact, fit, line }) => {
                const box = (el) => el.getBoundingClientRect();
                const cells = [...document.querySelectorAll('project-index .cell')];
                const rows = [...document.querySelectorAll('project-index .row')];
                const page = document.documentElement.clientWidth;
                const cell = box(cells[0]);
                // The only lines on the page are the two strips' lower edges: the strip over the grid (generated,
                // `.images::before`) and the one over the list (`.head`), each with a bottom border in the line
                // colour and no other. Nothing else has a border, the pictures' boxes included; a shadow is the
                // pictures' alone.
                const sides = (s) => ['Top', 'Right', 'Bottom', 'Left'].map(k => parseFloat(s[`border${k}Width`]));
                const probe = document.createElement('i');
                probe.style.cssText = `position: absolute; border-bottom: ${line} solid var(--line);`;
                document.body.append(probe);
                const rule = `${getComputedStyle(probe).borderBottomWidth} ${getComputedStyle(probe).borderBottomStyle} ${getComputedStyle(probe).borderBottomColor}`;
                probe.remove();
                window.__mutations?.();
                const strips = [getComputedStyle(document.querySelector('project-index .images'), '::before'), getComputedStyle(document.querySelector('project-index .head'))];
                const ruled = strips.every((s) => { const [top, right, bottom, left] = sides(s); return top + right + left === 0 && bottom > 0 && `${s.borderBottomWidth} ${s.borderBottomStyle} ${s.borderBottomColor}` === rule; });
                const all = [...document.querySelectorAll('.site-head, .site-head *, project-index, project-index *')];
                const bordered = (s) => sides(s).reduce((a, b) => a + b) > 0;
                const lines = all.filter((el) => { const s = getComputedStyle(el); return (bordered(s) && !el.matches('project-index .head')) || (s.boxShadow !== 'none' && !el.classList.contains('box')); }).length
                    + all.flatMap(el => ['::before', '::after'].map(pseudo => ({ el, pseudo, s: getComputedStyle(el, pseudo) })))
                        .filter(({ el, pseudo, s }) => !['none', 'normal'].includes(s.content) && (bordered(s) || s.boxShadow !== 'none') && !(pseudo === '::before' && el.matches('project-index .images'))).length;
                // A thumbnail's box (`.box`, a name from when it had a border) is the picture: as large as fits 88%
                // of the cell's width and 86.5% of its height (49.9733% of its width), one of the two exactly.
                const thumbs = cells.filter(c => c.querySelector('.box')).map((c) => {
                    const a = box(c);
                    const b = box(c.querySelector('.box'));
                    const img = c.querySelector('img');
                    const im = box(img);
                    const s = getComputedStyle(c.querySelector('.box'));
                    const wrong = [];
                    if (b.width > a.width * fit.width + exact || b.height > a.width * fit.height + exact) wrong.push(`larger than fits (${b.width} × ${b.height})`);
                    if (Math.abs(b.width - a.width * fit.width) > exact && Math.abs(b.height - a.width * fit.height) > exact) wrong.push(`neither side on its limit (${b.width} × ${b.height} in ${a.width * fit.width} × ${a.width * fit.height})`);
                    if (Math.abs((b.x + b.width / 2) - (a.x + a.width / 2)) >= 0.5 || Math.abs((b.y + b.height / 2) - (a.y + a.height / 2)) >= 0.5) wrong.push('not centred');
                    if (Math.abs(b.width / b.height - img.getAttribute('width') / img.getAttribute('height')) >= 0.01 || Math.abs(im.width - b.width) > 0.5 || Math.abs(im.height - b.height) > 0.5) wrong.push('cropped, or not filling its box');
                    if (getComputedStyle(img).objectFit !== 'fill') wrong.push(`object-fit: ${getComputedStyle(img).objectFit}`);
                    if (!['Top', 'Right', 'Bottom', 'Left'].every(k => s[`border${k}Width`] === '0px')) wrong.push(`a border (${s.borderTopWidth})`);
                    if (s.boxShadow !== shadow) wrong.push(`shadow ${s.boxShadow}`);
                    return wrong.length ? `${c.dataset.slug}: ${wrong.join(', ')}` : '';
                }).filter(Boolean);
                const body = getComputedStyle(document.body);
                return {
                    page,
                    cell: cell.width,
                    first: cell.x,
                    ratio: Math.abs(cell.width / cell.height - 341.2 / 197.12) < 0.005,
                    row: rows.every(r => Math.abs(box(r).height - 23) < 0.1),
                    columns: Math.abs(box(cells[1]).x - cell.x - cell.width) < 0.5 && Math.abs(box(cells[2]).y - cell.y - cell.height) < 0.5 && Math.abs(box(cells[2]).x - cell.x) < 0.5,
                    count: cells.filter(c => c.querySelector('.box')).length,
                    thumbs,
                    sized: cells.filter(c => c.querySelector('.box')).map(c => ({ name: c.dataset.slug, width: box(c.querySelector('.box')).width, sizes: [c.querySelector('img').getAttribute('sizes'), c.querySelector('source')?.getAttribute('sizes') ?? null] })),
                    vw: innerWidth,
                    vh: innerHeight,
                    scrolls: document.documentElement.scrollHeight <= innerHeight,
                    lines,
                    ruled,
                    rule,
                    body: [body.fontSize, body.lineHeight, body.fontWeight].join(' / '),
                    rows: [...new Set(rows.map(r => [getComputedStyle(r).fontSize, getComputedStyle(r).lineHeight, getComputedStyle(r).fontWeight].join(' / ')))].join(', '),
                };
            }, { shadow: SHADOW, exact: EXACT, fit: HOME_THUMB, line: '0.67px' });
            check(`6. at 1366px a cell is a quarter of what the two columns have (the page less 20px either side and the 29px between them: ${homeCell(1366)}px), two to a row from 20px, and every list row is 23px tall`,
                Math.abs(m.cell - homeCell(m.page)) < 0.5 && Math.abs(m.first - HOME_EDGE) < 0.5 && m.ratio && m.row && m.columns, JSON.stringify({ cell: m.cell, first: m.first, ratio: m.ratio, row: m.row, columns: m.columns }));
            check(`6. every thumbnail is whole, centred, without a border, with the shadow, filling its box edge to edge, and as large as its cell allows: the side that limits it is exactly on its limit (${m.count} thumbnails)`, m.count > 0 && m.thumbs.length === 0, m.thumbs.slice(0, 5).join(' | '));
            {
                const off = sizesOff(m.sized, m.vw, m.vh);
                check(`6. every thumbnail's sizes attribute gives the width it is shown at, to the pixel (${m.sized.length} thumbnails)`, m.sized.length > 0 && off.length === 0, off.slice(0, 3).join(' | '));
            }
            {
                // The width limit, which no cover of the content reaches (the widest is limited by its height):
                // a picture of 3 : 1 is 88% of its cell wide, one of 1 : 3 is 49.9733% of the cell's width tall,
                // and the build's `sizes` for such pictures says those widths.
                const wide = await reshaped(page, 3);
                const tall = await reshaped(page, 0.3333);
                const widest = Math.max(...published.map(p => Number(readFileSync(join(dist, 'client/covers.css'), 'utf8').match(new RegExp(`#cell-${p.data.slug}\\{--a:([\\d.]+)\\}`))?.[1] ?? 0)));
                check(`6. a thumbnail wider than any the content has (3 : 1; the widest is ${widest} : 1) is limited by its cell's width, 88% of it, and one of 1 : 3 by the height, 49.9733% of the cell's width, each centred, and the build's sizes for such pictures gives those widths to the pixel`,
                    Math.abs(wide.width - wide.cell * HOME_THUMB.width) <= EXACT && Math.abs(wide.height - wide.width / 3) <= 0.5 && wide.off < 0.5 && Math.abs(wide.sizes - wide.width) <= 1
                    && Math.abs(tall.height - tall.cell * HOME_THUMB.height) <= EXACT && Math.abs(tall.width - tall.height * 0.3333) <= 0.5 && tall.off < 0.5 && Math.abs(tall.sizes - tall.width) <= 1,
                    JSON.stringify({ wide, tall }));
            }
            check('6. the two columns scroll on their own, and the only lines are the two under the columns\' strips (0.67px in the line colour, as the browser draws it): no other element has a border, and only the pictures have a shadow', m.scrolls && m.lines === 0 && m.ruled, JSON.stringify({ scrolls: m.scrolls, lines: m.lines, ruled: m.ruled, rule: m.rule }));
            check('6. the type is 12.5px on a 15.2px line, Light, in the list\'s rows as on the page', m.body === HOME_BODY.wide && m.rows === HOME_BODY.wide, `body ${m.body}; rows ${m.rows}`);

            // From 720px the page does not scroll. Under the intro, which takes one, two or three lines
            // (34px above it, an 18px line each, 12px under it), the index fills exactly what is left of the
            // window: 20px from either edge of the page, its two columns equal and 29px apart. Each column
            // starts with a 29px strip and scrolls on its own under it, down to the window's lower edge; its
            // scroller ends where its scroll bar is to be (the browser's own, 1 Dec 2026): the list's at the
            // column's right edge, the grid's 8px further, in the gap between the columns (the bars themselves,
            // which this browser hides, are checked in a browser that shows them, further down). The grid's first cell is 12px under
            // its strip, the list's first row 9px, and 24px follow the last row. Also in a window only
            // 400px tall. The line count is read in the page, not expected: where a line breaks is the
            // font's matter (and the system's, at these sizes), and how many lines there are is the owner's:
            // the intro is theirs to edit, it may be one short line at every width, or none. So the page is
            // measured with the intro as it is, whatever it takes, and then, at three of the windows, with a
            // made-up one of exactly one, two, three and five lines set in its place (the header is the
            // server's HTML, outside the component: nothing renders it again).
            {
                const fills = [];
                const counted = new Set();
                const MADE = [1, 2, 3, 5];
                // The page as it lies, with the intro as it is (`made` 0) or with a made-up one of `made` lines: one
                // part of one word, to which words are added until the paragraph takes that many lines.
                const filled = (made) => page.evaluate(async (made) => {
                    const box = (el) => { const b = el.getBoundingClientRect(); return { left: b.left, right: b.right, top: b.top, bottom: b.bottom, width: b.width, height: b.height }; };
                    const q = (sel) => document.querySelector(sel);
                    let p = q('.site-head p');
                    const count = () => {
                        if (!p) return 0;
                        const range = document.createRange();
                        range.selectNodeContents(p);
                        return new Set([...range.getClientRects()].filter(r => r.width > 0).map(r => Math.round((r.top + r.bottom) / 2 / parseFloat(getComputedStyle(p).lineHeight)))).size;
                    };
                    const frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
                    if (made) {
                        if (!p) { p = document.createElement('p'); q('.site-head').append(p); }
                        const part = document.createElement('span');
                        part.className = 'l';
                        part.textContent = 'word';
                        p.replaceChildren(part);
                        for (let n = 0; n < 3000 && count() < made; n++) part.textContent += ' word';
                        await frame();
                    }
                    const lines = count();
                    const grid = q('project-index .scroll');
                    const list = q('project-index .rows');
                    // Each column to its end by itself: the other one and the page stay where they are.
                    grid.scrollTop = grid.scrollHeight;
                    await frame();
                    const afterGrid = { grid: grid.scrollTop, list: list.scrollTop, page: scrollY };
                    list.scrollTop = list.scrollHeight;
                    await frame();
                    const afterList = { grid: grid.scrollTop, list: list.scrollTop, page: scrollY };
                    grid.scrollTop = 0;
                    list.scrollTop = 0;
                    await frame();
                    const rows = [...document.querySelectorAll('project-index .row')];
                    return {
                        page: document.documentElement.clientWidth,
                        window: [innerWidth, innerHeight],
                        doc: [document.documentElement.scrollWidth, document.documentElement.scrollHeight],
                        lines,
                        head: box(q('.site-head')),
                        text: p ? box(p) : null,
                        index: box(q('project-index')),
                        images: box(q('project-index .images')),
                        section: box(q('project-index .index')),
                        strips: [parseFloat(getComputedStyle(q('project-index .images'), '::before').height), box(q('project-index .head')).height],
                        stripTop: box(q('project-index .head')).top,
                        // The two words in the list's strip: each set like the column it names (a main project's title at
                        // rest, a row's types), in a 24px line at the top of the strip.
                        words: (() => {
                            const head = q('project-index .head');
                            const set = (el) => { const s = getComputedStyle(el); return [s.fontWeight, s.fontSize, s.color, s.transform].join(' '); };
                            const middle = (el) => { const r = document.createRange(); r.selectNodeContents(el); const b = r.getBoundingClientRect(); return (b.top + b.bottom) / 2 - head.getBoundingClientRect().top; };
                            const [projects, tags] = [head.querySelector('.title'), head.querySelector('.tags')];
                            return {
                                text: [projects.textContent, tags.textContent].join(' | '),
                                projects: set(projects),
                                titles: set(q('project-index .row:not(.child) .title')),
                                tags: set(tags),
                                types: set(q('project-index .row .tags')),
                                line: getComputedStyle(head).lineHeight,
                                middles: [middle(projects), middle(tags)],
                            };
                        })(),
                        grid: { ...box(grid), over: getComputedStyle(grid).overflowY, more: grid.scrollHeight - grid.clientHeight },
                        list: { ...box(list), over: getComputedStyle(list).overflowY, more: list.scrollHeight - list.clientHeight, all: list.scrollHeight },
                        afterGrid,
                        afterList,
                        cell: box(q('project-index .cell')),
                        row: box(rows[0]),
                        rows: rows.length,
                    };
                }, made);
                for (const [width, height, made] of [[720, 500, []], [800, 600, []], [1024, 768, []], [1366, 710, MADE], [1920, 1080, MADE], [720, 400, MADE]]) {
                    await page.setViewportSize({ width, height });
                    await page.mouse.move(1, 1);
                    await page.goto(`${base}/`);
                    await page.waitForFunction(() => document.querySelector('project-index')?.rendered);
                    await page.evaluate(() => document.fonts.ready.then(() => true));
                    for (const lines of [0, ...made]) {
                        const at = await filled(lines);
                        if (!lines) counted.add(at.lines);
                        const near = (a, b) => Math.abs(a - b) <= 0.5;
                        const half = (at.page - 2 * HOME_EDGE - HOME_GAP) / 2;
                        const under = at.index.top + HOME_STRIP;
                        const off = [];
                        if (lines && at.lines !== lines) off.push(`the made-up intro takes ${at.lines} lines`);
                        if (at.doc[0] > at.window[0] || at.doc[1] > at.window[1]) off.push(`the page is ${at.doc.join(' × ')}`);
                        if (!near(at.head.height, 34 + at.lines * HOME_STEP.wide + 12) || (at.text && (!near(at.text.left, 44) || !near(at.text.right, at.page - 44) || !near(at.text.top, 34)))) off.push(`the intro's ${at.lines} line(s) in a header of ${at.head.height}px${at.text ? `, the text from ${at.text.left} to ${at.text.right}, ${at.text.top} down` : ''}`);
                        if (!near(at.index.top, at.head.bottom) || !near(at.index.bottom, at.window[1])) off.push(`the index from ${at.index.top} to ${at.index.bottom}`);
                        if (!near(at.images.left, HOME_EDGE) || !near(at.images.width, half) || !near(at.section.left, HOME_EDGE + half + HOME_GAP) || !near(at.section.width, half) || !near(at.section.right, at.page - HOME_EDGE)) off.push(`the columns at ${at.images.left} + ${at.images.width} and ${at.section.left} + ${at.section.width}`);
                        if (!at.strips.every(h => near(h, HOME_STRIP)) || !near(at.stripTop, at.index.top)) off.push(`strips ${at.strips.join(' and ')}px tall, the list's at ${at.stripTop}`);
                        if (at.words.text !== 'Projects | tags' || at.words.projects !== at.words.titles || !at.words.projects.startsWith(`700 ${HOME_TYPE.wide} `) || at.words.tags !== at.words.types || !at.words.tags.startsWith(`300 ${HOME_TYPE.wide} `) || at.words.tags.endsWith(' none')
                            || at.words.line !== '24px' || at.words.middles.some(y => Math.abs(y - 12) > 1)) off.push(`the strip's words: ${JSON.stringify(at.words)}`);
                        for (const [name, col] of [['grid', at.grid], ['list', at.list]]) if (!near(col.top, under) || !near(col.bottom, at.window[1]) || col.over !== 'auto') off.push(`the ${name} scrolls (${col.over}) from ${col.top} to ${col.bottom}`);
                        if (!near(at.cell.top, under + 12) || !near(at.row.top, under + 9) || !near(at.list.all, Math.max(at.list.height, 9 + at.rows * 23 + 24))) off.push(`the first cell ${at.cell.top - under}px and the first row ${at.row.top - under}px under the strip; the list is ${at.list.all}px in all, its ${at.rows} rows and the 9px and 24px round them ${9 + at.rows * 23 + 24}px`);
                        if (!near(at.grid.right, at.images.right + 24) || !near(at.list.right, at.section.right)) off.push(`the scrollers end at ${at.grid.right} and ${at.list.right}, for ${at.images.right + 24} and ${at.section.right}`);
                        if (at.grid.more <= 0 || !near(at.afterGrid.grid, at.grid.more) || at.afterGrid.list !== 0 || at.afterGrid.page !== 0 || !near(at.afterList.list, Math.max(0, at.list.more)) || !near(at.afterList.grid, at.grid.more) || at.afterList.page !== 0) off.push(`scrolling one column moved another, or the page: ${JSON.stringify([at.afterGrid.grid, at.afterGrid.list, at.afterGrid.page, at.afterList.grid, at.afterList.list, at.afterList.page])}`);
                        if (off.length) fills.push(`${width} × ${height}${lines ? `, a made-up intro of ${lines} line(s)` : ''}: ${off.join('; ')}`);
                    }
                }
                check(`6. from 720px the page does not scroll and the index fills what the intro leaves of the window, with the intro as it is (${[...counted].sort().join(', ')} line(s)) and with a made-up one of ${MADE.join(', ')} lines in its place: two equal columns 20px from the page's edges and 29px apart, each scrolling on its own under its 29px strip, its scroller ending where its scroll bar goes; in the list's strip "Projects" set like the titles (Bold) and "tags" like the types (the tag colour, slanted), in a 24px line at its top (720 × 500, 800 × 600, 1024 × 768, 1366 × 710, 1920 × 1080, 720 × 400; the made-up intros at the last three)`,
                    fills.length === 0, fills.slice(0, 3).join(' | '));
            }

            // The list from 720px up: three rigid columns, every row one line. The date starts 12px from the
            // list's left edge, in a column as wide as the widest date
            // printed plus 32.2px (5px of air and the 27.2px the hover chevron takes), never more than 40% of
            // the list; what is left before the 16px right padding is the title's column and the type's,
            // 11 : 10, 15px apart. A column cuts its text and fades it out over its last 1em (12.5px); text that
            // ends before the fade is left alone, text that reaches it slides left at 100px a second while its
            // row is pointed at, until its end is clear of the fade, and goes back in 0.2s. The dates are
            // Light and the titles Bold, in the text colour both.
            const FADE = HOME_FADE;
            const show = async (width, height) => {
                await page.setViewportSize({ width, height });
                await page.mouse.move(1, 1);
                await page.goto(`${base}/`);
                await page.waitForFunction(() => document.querySelector('project-index')?.rendered);
                await page.evaluate(() => document.fonts.ready.then(() => true));
            };
            // The list as it lies: every row with its date, its chevron and its columns. A column's `start`
            // is where its text begins against the column's left edge: 0 at rest, negative once it has slid
            // (or been scrolled). The slanted types' box is wider than their layout by the lean on each side.
            const list = () => page.evaluate(() => {
                const px = (v) => parseFloat(v) || 0;
                const index = document.querySelector('project-index .index').getBoundingClientRect();
                return {
                    page: document.documentElement.clientWidth,
                    left: index.left,
                    width: index.width,
                    slot: 23,
                    ground: getComputedStyle(document.body).backgroundColor.match(/\d+/g).slice(0, 3).map(Number),
                    rows: [...document.querySelectorAll('project-index .row')].map((r) => {
                        const b = r.getBoundingClientRect();
                        const years = r.querySelector('.years').getBoundingClientRect();
                        const what = r.querySelector('.what');
                        const before = getComputedStyle(what, '::before');
                        const dateText = document.createRange();
                        dateText.selectNodeContents(r.querySelector('.years'));
                        return {
                            slug: r.dataset.slug,
                            top: b.top,
                            bottom: b.bottom,
                            height: b.height,
                            on: r.classList.contains('on'),
                            date: years.left,
                            type: [r.querySelector('.years'), r.querySelector('.title')].map(el => `${getComputedStyle(el).fontWeight} ${getComputedStyle(el).fontSize} ${getComputedStyle(el).color}`).join(' | '),
                            child: r.classList.contains('child'),
                            dateWidth: dateText.getBoundingClientRect().width,
                            dateLines: years.height / px(getComputedStyle(r).lineHeight),
                            // The chevron's box: from the title column's left edge, and its middle from the row's.
                            chevron: before.content === 'none' ? null : {
                                left: px(before.left),
                                width: px(before.width),
                                height: px(before.height),
                                middle: what.getBoundingClientRect().top + px(before.top) + px(before.height) / 2 - (b.top + b.height / 2),
                                colour: before.backgroundColor,
                            },
                            cells: [...r.querySelectorAll('.clip')].map((c) => {
                                const line = c.querySelector('.line');
                                const cs = getComputedStyle(c);
                                const ls = getComputedStyle(line);
                                const cb = c.getBoundingClientRect();
                                const lb = line.getBoundingClientRect();
                                const text = px(ls.width);
                                const lean = (lb.width - text - px(ls.paddingRight)) / 2;
                                const left = cb.left + px(cs.paddingLeft);
                                return {
                                    left,
                                    room: px(cs.paddingLeft),
                                    right: cb.right,
                                    width: cb.right - left,
                                    text,
                                    start: lb.left + lean - left,
                                    lines: px(ls.height) / px(ls.lineHeight),
                                    middle: lb.top + lb.height / 2 - (b.top + b.height / 2),
                                    cut: cs.overflowX,
                                    mask: cs.maskImage,
                                    colour: ls.color.match(/\d+/g).slice(0, 3).map(Number),
                                    tags: [...c.querySelectorAll('.tag')].map((t) => { const tb = t.getBoundingClientRect(); return { tag: t.dataset.tag, left: tb.left - left, right: tb.right - left, top: tb.top - cb.top, bottom: cb.bottom - tb.bottom }; }),
                                };
                            }),
                        };
                    }),
                };
            });
            const row = async (slug) => (await list()).rows.find(r => r.slug === slug);
            // The pointer on a row (in its date column, so on no link and no tag; a sub-project's date cell is
            // empty and has no height, so the height is the row's), the row brought into its column's window first.
            const spot = (slug) => page.evaluate((slug) => {
                const r = document.querySelector(`#row-${slug}`);
                r.scrollIntoView({ block: 'center', behavior: 'instant' });
                const b = r.querySelector('.years').getBoundingClientRect();
                const whole = r.getBoundingClientRect();
                return { x: b.left + 4, y: whole.top + whole.height / 2 };
            }, slug);
            const pointAt = async (slug) => {
                const at = await spot(slug);
                await page.mouse.move(at.x, at.y);
            };
            // The middle of a tag of a row as it lies now (of what shows of it at rest, for one longer than its column).
            const tagSpot = (slug, n) => page.evaluate(({ slug, n, FADE }) => {
                const r = document.querySelector(`#row-${slug}`);
                r.scrollIntoView({ block: 'center', behavior: 'instant' });
                const tag = r.querySelectorAll('.tag')[n];
                const b = tag.getBoundingClientRect();
                const right = Math.min(b.right, tag.closest('.clip').getBoundingClientRect().right - FADE);
                return { tag: tag.dataset.tag, x: (b.left + right) / 2, y: b.top + b.height / 2 };
            }, { slug, n, FADE });
            // The first project with a title and a type list too long for their columns, by `over` px or a little
            // more: for the widths at which all the content's own texts fit, so that the cut, the fade and the
            // slide are checked there too. Through the component's own state; the title grows by words, the
            // type list by the site's own tags, each once.
            const lengthen = (over) => page.evaluate(({ over, FADE }) => {
                const px = (v) => parseFloat(v) || 0;
                const el = document.querySelector('project-index');
                const all = el.state.projects;
                const spare = [...new Set(all.flatMap(p => p.tags))].filter(t => !all[0].tags.includes(t));
                let { title } = all[0];
                let tags = [...all[0].tags];
                const cut = (i) => {
                    const c = document.querySelectorAll(`#row-${all[0].slug} .clip`)[i];
                    return c ? px(getComputedStyle(c.querySelector('.line')).width) - (c.getBoundingClientRect().width - px(getComputedStyle(c).paddingLeft) - FADE) : -Infinity;
                };
                const set = () => el.setState({ projects: all.map((p, k) => (k === 0 ? { ...p, title, tags } : p)) });
                for (let n = 0; n < 200 && cut(0) < over; n++) { title += ' and on'; set(); }
                while (spare.length && cut(1) < over) { tags = [...tags, spare.shift()]; set(); }
                return { slug: all[0].slug, tags: tags.length, title: cut(0), types: cut(1) };
            }, { over, FADE });
            const filteredBy = (tag) => page.waitForFunction((t) => new URLSearchParams(location.search).get('filter') === t, tag, { timeout: 5000 }).then(() => true, () => false);
            const travelled = (slug, i) => page.evaluate(({ slug, i }) => parseFloat(getComputedStyle(document.querySelectorAll(`#row-${slug} .clip`)[i].querySelector('.line')).getPropertyValue('--index-slid')) || 0, { slug, i });
            // One column of a row, frame by frame from now on: [the page's animation clock, the column's `start`].
            // Until the text has moved and then stood still for 20 frames ('stopped'), or until a text
            // would have travelled `until` px (the registered length that drives the slide); 15s at most.
            const follow = (slug, i, until) => page.evaluate(({ slug, i, until }) => new Promise((resolve) => {
                const px = (v) => parseFloat(v) || 0;
                const cell = document.querySelectorAll(`#row-${slug} .clip`)[i];
                const line = cell.querySelector('.line');
                const samples = [];
                const from = performance.now();
                let still = 0;
                const frame = () => {
                    const ls = getComputedStyle(line);
                    const lb = line.getBoundingClientRect();
                    const lean = (lb.width - px(ls.width) - px(ls.paddingRight)) / 2;
                    const start = lb.left + lean - cell.getBoundingClientRect().left - px(getComputedStyle(cell).paddingLeft);
                    still = samples.length && Math.abs(samples.at(-1)[1] - start) < 0.01 ? still + 1 : 0;
                    samples.push([document.timeline.currentTime, start]);
                    const done = until === 'stopped' ? Math.abs(start) > 0.5 && still >= 20 : px(ls.getPropertyValue('--index-slid')) >= until;
                    if (done || performance.now() - from > 15000) resolve(samples);
                    else requestAnimationFrame(frame);
                };
                requestAnimationFrame(frame);
            }), { slug, i, until });
            // The way back, by its own event: how long the transition that takes the text home ran.
            const home = (slug, i) => page.evaluate(({ slug, i }) => new Promise((resolve) => {
                const line = document.querySelectorAll(`#row-${slug} .clip`)[i].querySelector('.line');
                const give = setTimeout(() => resolve(-1), 10000);
                line.addEventListener('transitionend', (e) => {
                    if (e.target !== line || e.propertyName !== '--index-keep') return;
                    clearTimeout(give);
                    resolve(e.elapsedTime);
                });
            }), { slug, i });
            // One column of a row on tape, frame by frame, until taken off: [the animation clock, `start`, the share
            // of the slide that shows (1 while the row is pointed at, down to 0 on the way home)].
            const tape = (slug, i) => page.evaluate(({ slug, i }) => {
                const px = (v) => parseFloat(v) || 0;
                const cell = document.querySelectorAll(`#row-${slug} .clip`)[i];
                const line = cell.querySelector('.line');
                const samples = [];
                window.__tape = { on: true, samples };
                const frame = () => {
                    if (!window.__tape.on) return;
                    const ls = getComputedStyle(line);
                    const lb = line.getBoundingClientRect();
                    const lean = (lb.width - px(ls.width) - px(ls.paddingRight)) / 2;
                    samples.push([document.timeline.currentTime, lb.left + lean - cell.getBoundingClientRect().left - px(getComputedStyle(cell).paddingLeft), px(ls.getPropertyValue('--index-keep'))]);
                    requestAnimationFrame(frame);
                };
                requestAnimationFrame(frame);
            }, { slug, i });
            const untape = () => page.evaluate(() => { window.__tape.on = false; return window.__tape.samples; });
            // On the way home: resolves once less than three quarters of the slide show (5s at most).
            const partWay = (slug, i) => page.evaluate(({ slug, i }) => new Promise((resolve) => {
                const line = document.querySelectorAll(`#row-${slug} .clip`)[i].querySelector('.line');
                const from = performance.now();
                const frame = () => {
                    const keep = parseFloat(getComputedStyle(line).getPropertyValue('--index-keep'));
                    if (keep < 0.75 || performance.now() - from > 5000) resolve(keep);
                    else requestAnimationFrame(frame);
                };
                requestAnimationFrame(frame);
            }), { slug, i });
            // The ink in three strips of a column of a row at rest, each as the furthest any pixel is from the
            // ground colour (0 to 255): the 17px of text before the fade, the last 5px of the fade (at most
            // 5/12.5 of the ink left there), and the 7px after the column's edge.
            const inkAt = async (r, cell, ground) => {
                const edge = Math.floor(cell.right);
                const clip = { x: edge - 30, y: Math.ceil(r.top), width: 38, height: Math.floor(r.bottom) - Math.ceil(r.top) };
                const { data, info } = await sharp(await page.screenshot({ clip })).raw().toBuffer({ resolveWithObject: true });
                const most = (x0, x1) => {
                    let ink = 0;
                    for (let y = 0; y < info.height; y++) for (let x = x0; x < x1; x++) for (let c = 0; c < 3; c++) ink = Math.max(ink, Math.abs(data[(y * info.width + x) * info.channels + c] - ground[c]));
                    return ink;
                };
                return { text: most(0, 17), fade: most(25, 30), after: most(31, 38) };
            };

            // The mask takes nothing off text that is not cut. Its opaque part starts 1px before the column:
            // a column starts on a fraction of a pixel, and a hard stop on that very edge erased the pixels
            // in which a first letter begins (J, T, W; a bullet, while sub-projects had one; most at 1536px). Every row is in the window; each
            // column, from its ring room to its end (to where its fade begins when its text is cut), is
            // the same picture with the mask and with a mask that hides nothing put in its place for the
            // test. (Not with no mask at all: on some systems a browser smooths text under a mask in another
            // way than text on the plain ground, GitHub's runners among them, and then every letter differs.)
            for (const width of [1366, 1536]) {
                await show(width, 109 + HOME_STRIP + 9 + published.length * 23 + 24 + 20);
                const m = await list();
                const shot = async () => sharp(await page.screenshot()).raw().toBuffer({ resolveWithObject: true });
                const masked = await shot();
                const bared = await page.addStyleTag({ content: 'project-index .clip { -webkit-mask: linear-gradient(#000, #000) !important; mask: linear-gradient(#000, #000) !important; }' });
                const bare = await shot();
                await bared.evaluate(el => el.remove());
                const at = (img, x, y) => [0, 1, 2].map(c => img.data[(y * img.info.width + x) * img.info.channels + c]);
                const apart = (a, b) => Math.max(...a.map((v, c) => Math.abs(v - b[c])));
                let differ = 0;
                let ink = 0;
                const where = new Set();
                for (const r of m.rows) {
                    for (const c of r.cells) {
                        const x0 = Math.floor(c.left - c.room) - 1;
                        const x1 = c.text <= c.width - FADE + 0.01 ? Math.ceil(c.right) : Math.floor(c.right - FADE) - 1;
                        for (let y = Math.ceil(r.top); y < Math.floor(r.bottom); y++) {
                            for (let x = x0; x < x1; x++) {
                                if (apart(at(masked, x, y), at(bare, x, y)) > 2) { differ++; where.add(r.slug); }
                                if (x >= Math.floor(c.left) && x < Math.floor(c.left) + 3 && apart(at(bare, x, y), m.ground) > 24) ink++;
                            }
                        }
                    }
                }
                check(`6. at ${width}px the columns' mask takes nothing off text that is not cut: not a pixel of a first letter on a column's left edge`,
                    m.rows.length === published.length && m.rows.at(-1).bottom <= masked.info.height && ink > 0 && differ === 0, `${differ} pixels differ in ${[...where].slice(0, 5).join(', ')}; ${ink} inked pixels on the columns' first 3px`);
            }

            // The date column, at every width, the phone's one column included: as wide as the widest date
            // the list prints plus 32.2px (5px of air, then the 27.2px the hover chevron takes), the same in
            // every row. The width comes from a text the build writes (--dates, every date a line) and each
            // row prints unseen after its own date, so it follows the content with no script and does not
            // depend on the rows a filter leaves.
            const dateCells = () => page.evaluate(() => {
                const px = (v) => parseFloat(v) || 0;
                const index = document.querySelector('project-index .index').getBoundingClientRect();
                const scroller = document.querySelector('project-index .rows');
                return {
                    page: document.documentElement.clientWidth,
                    left: index.left,
                    width: index.width,
                    sizer: getComputedStyle(document.querySelector('project-index .row .years'), '::after').content,
                    // What the list scrolls over, against its rows and its own padding (side by side); the page's end against the list's (below 720px).
                    scrolls: scroller.scrollHeight - Math.max(scroller.clientHeight, [...scroller.children].reduce((sum, r) => sum + r.getBoundingClientRect().height, px(getComputedStyle(scroller).paddingTop) + px(getComputedStyle(scroller).paddingBottom))),
                    // The two words over the list's columns (from 720px): where "Projects" and "tags" start, and the
                    // date cell before them. The slanted word's box is wider than its layout by the lean on each side.
                    head: (() => {
                        const head = document.querySelector('project-index .head');
                        if (!head || head.getClientRects().length === 0) return null;
                        const tags = head.querySelector('.tags');
                        const tb = tags.getBoundingClientRect();
                        return { date: head.querySelector('.years').getBoundingClientRect().left, title: head.querySelector('.title').getBoundingClientRect().left, tags: tb.left + (tb.width - px(getComputedStyle(tags).width)) / 2 };
                    })(),
                    under: document.documentElement.scrollHeight - (document.querySelector('project-index .index').getBoundingClientRect().bottom + scrollY),
                    sideways: document.documentElement.scrollWidth - document.documentElement.clientWidth,
                    rows: [...document.querySelectorAll('project-index .row')].map((r) => {
                        const years = r.querySelector('.years');
                        const box = years.getBoundingClientRect();
                        const text = document.createRange();
                        text.selectNodeContents(years);
                        const tb = text.getBoundingClientRect();
                        const after = getComputedStyle(years, '::after');
                        const what = r.querySelector('.what');
                        const before = getComputedStyle(what, '::before');
                        return {
                            slug: r.dataset.slug,
                            height: r.getBoundingClientRect().height,
                            date: box.left,
                            boxRight: box.right,
                            boxLines: box.height / px(getComputedStyle(years).lineHeight),
                            text: tb.width,
                            textRight: tb.right,
                            textLines: new Set([...text.getClientRects()].map(c => Math.round(c.top))).size,
                            // How far the date's line is under the first line of its title: they are one line.
                            level: tb.height ? tb.top - r.querySelector('.title').getClientRects()[0].top : 0,
                            title: what.getBoundingClientRect().left,
                            // The left edges of the titles' column and of the types' (from 720px, where each is a box): where its text starts.
                            columns: [...r.querySelectorAll('.clip')].map(c => c.getBoundingClientRect().left + px(getComputedStyle(c).paddingLeft)),
                            chevron: before.content === 'none' ? null : what.getBoundingClientRect().left + px(before.left),
                            tags: [...r.querySelectorAll('.tag')].map(t => t.dataset.tag),
                            // The unseen text: generated, so no node; no height; hidden, so not read out.
                            unseen: `${after.height} ${after.visibility} ${after.whiteSpace}`,
                            nodes: years.childNodes.length === 0 ? '' : years.childNodes.length === 1 && years.firstChild.nodeType === 3 ? years.textContent : `${years.childNodes.length} nodes`,
                            read: years.innerText,
                        };
                    }),
                };
            });
            // A row's date starts 12px from the list's left edge from 720px; below that a row has no side padding (the list has the page's 16px).
            const inset = (m) => (m.page >= 720 ? 12 : 0);
            // The two words over the list: "Projects" starts on the left edge of the titles' column and "tags" on that
            // of the types' column, in every row, and the strip's date cell where the rows' dates start. Layout
            // against layout, to a tenth of a pixel (the design asks for half a pixel). Below 720px they do not show.
            // Returns what is off, or ''.
            const headsOff = (m) => {
                if (m.page < 720) return m.head ? 'the two words show below 720px' : '';
                if (!m.head) return 'the two words do not show';
                const titles = m.rows.map(r => r.columns[0]);
                const types = m.rows.filter(r => r.columns.length > 1).map(r => r.columns[1]);
                const off = [];
                if (!titles.length || titles.some(v => Math.abs(v - m.head.title) > 0.1)) off.push(`"Projects" at ${m.head.title}, the titles' column at ${titles.find(v => Math.abs(v - m.head.title) > 0.1)}`);
                if (!types.length || types.some(v => Math.abs(v - m.head.tags) > 0.1)) off.push(`"tags" at ${m.head.tags}, the types' column at ${types.find(v => Math.abs(v - m.head.tags) > 0.1)}`);
                if (m.rows.some(r => Math.abs(r.date - m.head.date) > 0.1)) off.push(`the strip's date cell at ${m.head.date}, the rows' at ${m.rows[0].date}`);
                return off.join('; ');
            };
            // The rows whose title's column is not `column` px after the date, or whose date is not at the row's inset.
            const strays = (m, column) => m.rows.filter(r => Math.abs(r.title - r.date - column) > 0.5 || Math.abs(r.date - (m.left + inset(m))) > 0.5);
            const say = (rows) => rows.slice(0, 3).map(r => `${r.slug}: date at ${r.date}, title ${(r.title - r.date).toFixed(2)}px after it`).join('; ');
            // Every project's date as the list prints it: short, and white space one space (a date typed with two
            // spaces between its years prints with one, and --dates carries it with one); none for a sub-project.
            const printedDates = Object.fromEntries(published.map(p => [p.data.slug, spaced(listDate(p))]));
            // The made-up rule of the escaping check again, now read by the browser: put in the page in place
            // of the built one, the unseen text of a date cell is the made-up dates as they were given, and
            // the rule written after it still holds (the string ended where it should).
            {
                await show(1366, 710);
                const style = await page.addStyleTag({ content: `${madeUpCss}project-index{--after:ok}` });
                const read = await page.evaluate(() => ({
                    content: getComputedStyle(document.querySelector('project-index .row .years'), '::after').content,
                    after: getComputedStyle(document.querySelector('project-index')).getPropertyValue('--after').trim(),
                }));
                await style.evaluate(el => el.remove());
                const lines = cssText(read.content).split('\n');
                check('6. the browser reads that rule as the dates it was made from (the double quote, the backslash, the line break as a space, the text that would end a rule), and the rule after it still holds',
                    JSON.stringify(lines) === JSON.stringify(madeUpDates) && read.after === 'ok', `${read.content} reads as ${JSON.stringify(lines)}; the rule after it: ${read.after || 'lost'}`);
            }
            const ax = await page.context().newCDPSession(page);
            for (const [width, height] of [[390, 844], [720, 800], [1024, 768], [1366, 710], [1920, 1080]]) {
                await show(width, height);
                const m = await dateCells();
                // The two words over the list's columns, in every state this loop puts the list in.
                const heads = [['at rest', headsOff(m)]];
                const widest = Math.max(...m.rows.map(r => r.text));
                const column = widest + 32.2;
                const off = strays(m, column);
                // Printed: a sub-project's row prints no date, so its years (today's longest among them) do not
                // count; its empty cell has the column's width like every other.
                const blank = m.rows.filter(r => subs.has(r.slug) && (r.text !== 0 || r.nodes !== ''));
                check(`6. at ${width}px every row's date column is the widest date printed (${widest.toFixed(2)}px, ${m.rows.find(r => r.text === widest)?.slug}) plus 32.2px: the date at ${(m.left + inset(m)).toFixed(1)}, the title's column ${column.toFixed(2)}px after it, in all ${m.rows.length} rows, the ${subs.size} sub-projects' with their empty date cell among them`,
                    m.rows.length === published.length && widest > 0 && off.length === 0 && blank.length === 0, `${say(off)} ${blank.slice(0, 3).map(r => `${r.slug}: a date cell with "${r.nodes}"`).join('; ')}`);

                // The text that sizes the column: every date the list prints, each once; it takes no height (a
                // date cell is one line tall, its date on the first line of its title as ever, and nothing is
                // added to what the list or the page scrolls over),
                // it is no node of the page (a date cell holds its own date and nothing else), and it is not
                // read out: the accessibility tree has each row's date once and the sizing text nowhere.
                const lines = cssText(m.sizer).split('\n');
                const want = [...new Set(m.rows.map(r => printedDates[r.slug]).filter(Boolean))];
                // (A sub-project's date cell is empty: it has the column's width and no line of its own.)
                const high = m.rows.filter(r => r.unseen !== '0px hidden pre' || (printedDates[r.slug] ? Math.abs(r.boxLines - 1) > 0.01 : r.boxLines > 1.01) || Math.abs(r.level) > 1 || (width >= 720 && Math.abs(r.height - 23) > 0.05));
                const overflow = width >= 720 ? m.scrolls : m.under;
                check(`6. at ${width}px the text that sizes the date column is every date the list prints (${want.length}; no sub-project's), a date to a line, and takes no height: a date cell is one line tall, its date level with its title, and neither the list nor the page scrolls over more than its rows`,
                    JSON.stringify(lines) === JSON.stringify(want) && high.length === 0 && Math.abs(overflow) <= 1 && m.sideways <= 0,
                    `${JSON.stringify(lines)}; ${high.slice(0, 3).map(r => `${r.slug}: ${r.unseen}, ${r.boxLines} lines, the date ${r.level}px under its title's line, row ${r.height}px`).join('; ')}; ${overflow}px more to scroll over, ${m.sideways}px sideways`);
                const inDom = m.rows.filter(r => spaced(r.nodes) !== printedDates[r.slug] || spaced(r.read) !== printedDates[r.slug]);
                const { nodes } = await ax.send('Accessibility.getFullAXTree');
                const said = nodes.filter(n => !n.ignored && n.role?.value === 'StaticText').map(n => spaced(n.name?.value ?? ''));
                const count = (list, d) => list.filter(t => t === d).length;
                const headSaid = ['Projects', 'tags'].map(word => count(said, word));
                const dates = m.rows.map(r => printedDates[r.slug]).filter(Boolean);
                const extra = want.filter(d => count(said, d) !== count(dates, d)).map(d => `${d}: ${count(said, d)} times for ${count(dates, d)} rows`);
                const whole = nodes.filter(n => !n.ignored && want.length > 1 && spaced(n.name?.value ?? '').includes(spaced(lines.join(' ')))).length;
                check(`6. at ${width}px that text is not in the DOM (every date cell holds its own date, one text node, and reads as it) and is not read out: the accessibility tree has each date once per row that prints it and the sizing text nowhere`,
                    inDom.length === 0 && said.length > dates.length && extra.length === 0 && whole === 0,
                    `${inDom.slice(0, 3).map(r => `${r.slug}: ${r.nodes} / ${r.read}`).join('; ')} ${extra.slice(0, 4).join('; ')}; the whole text in ${whole} nodes`);

                // Pointed at, the row with the widest date: its chevron starts 5px after the date's end, 27.2px
                // (its 14px box, then 13.2px) before the title's column.
                const longest = m.rows.find(r => r.text === widest);
                await pointAt(longest.slug);
                await page.waitForFunction((slug) => getComputedStyle(document.querySelector(`#row-${slug} .what`), '::before').content !== 'none', longest.slug, { timeout: 5000 }).catch(() => {});
                const pointed = (await dateCells()).rows.find(r => r.slug === longest.slug);
                check(`6. at ${width}px the chevron of the row with the widest date is 5px clear of that date and 14px before the title's column (${longest.slug})`,
                    pointed.chevron !== null && Math.abs(pointed.chevron - pointed.textRight - 5) <= 0.5 && Math.abs(pointed.title - pointed.chevron - 27.2) <= 0.01,
                    `the date ends at ${pointed.textRight}, the chevron's box starts at ${pointed.chevron}, the title's column at ${pointed.title}`);
                await page.mouse.move(1, 1);

                // A filter that hides every row with the widest date: the rows it leaves keep their columns.
                const narrow = (t) => m.rows.filter(r => r.tags.includes(t)).every(r => r.text < widest - 1);
                const hiding = [...counts].sort((a, b) => b[1] - a[1]).map(([t]) => t).find(narrow);
                if (!hiding) check(`6. at ${width}px: ok (every tag has a row with the widest date; the check of a filter that hides it was skipped)`, true);
                else {
                    await page.evaluate((t) => document.querySelector(`project-index .tag[data-tag="${CSS.escape(t)}"]`).click(), hiding);
                    const applied = await filteredBy(hiding);
                    const left = await dateCells();
                    const was = new Map(m.rows.map(r => [r.slug, r]));
                    const moved = left.rows.filter(r => Math.abs(r.date - was.get(r.slug).date) > 0.01 || Math.abs(r.title - was.get(r.slug).title) > 0.01);
                    const now = Math.max(...left.rows.map(r => r.text));
                    heads.push([`with the filter "${hiding}", which hides the widest date`, headsOff(left)]);
                    check(`6. at ${width}px the columns do not move when a filter hides every row with the widest date (${hiding}: ${left.rows.length} of ${m.rows.length} rows left, their widest date ${now.toFixed(2)}px): the column is still ${column.toFixed(2)}px`,
                        applied && left.rows.length > 0 && left.rows.length < m.rows.length && now < widest - 1 && moved.length === 0 && strays(left, column).length === 0, `${say(moved)} ${say(strays(left, column))}`);
                    await show(width, height);
                }

                // A longer date, as the next build would have it: the first row prints it (through the
                // component's own state) and --dates carries it (set in the page for the test). Every row's
                // column is then that date's width plus 32.2px; with both taken back, it is as it was.
                // (Two years in full: longer than any date the list prints, and still short of the 40% of
                // the list at which the column stops, which the next check is for. Three years, as this
                // check had until 26 Nov 2026, reach that limit in the redesign's narrower list at 720px
                // and in its larger type at 390px.)
                const withDate = async (date) => {
                    const style = await page.addStyleTag({ content: `project-index { --dates: "${date}"; }` });
                    await page.evaluate((date) => {
                        const el = document.querySelector('project-index');
                        window.__projects = el.state.projects;
                        el.setState({ projects: el.state.projects.map((p, k) => (k === 0 ? { ...p, listYears: date } : p)) });
                    }, date);
                    return async () => {
                        await style.evaluate(el => el.remove());
                        await page.evaluate(() => document.querySelector('project-index').setState({ projects: window.__projects }));
                    };
                };
                // Any other filter: the most used tag, or the next one if that was the filter just tried.
                {
                    const other = hiding === tagA ? tagB : tagA;
                    await page.evaluate((t) => document.querySelector(`project-index .tag[data-tag="${CSS.escape(t)}"]`).click(), other);
                    const applied = await filteredBy(other);
                    const some = await dateCells();
                    heads.push([`with the filter "${other}"`, applied && some.rows.length > 0 && some.rows.length < m.rows.length ? headsOff(some) : 'the filter was not applied']);
                    await show(width, height);
                }
                const takeBack = await withDate('2019, 2020');
                const longer = await dateCells();
                heads.push(['with a longer date', headsOff(longer)]);
                const wide = longer.rows[0].text;
                check(`6. at ${width}px a longer date (${wide.toFixed(2)}px for ${widest.toFixed(2)}px) makes the date column wider in every row: the title's column ${(wide + 32.2).toFixed(2)}px after the date`,
                    wide > widest + 5 && strays(longer, wide + 32.2).length === 0 && longer.rows[0].textLines === 1 && longer.sideways <= 0, say(strays(longer, wide + 32.2)));
                await takeBack();
                const again = await dateCells();
                check(`6. at ${width}px with that date gone the column is ${column.toFixed(2)}px again`, strays(again, column).length === 0, say(strays(again, column)));

                // A date typed as a whole sentence: the date column stops at 40% of the list in every row. Side by
                // side the date is cut at its cell's edge (the cell ends where the chevron's 27.2px begin), on
                // one line, in a row as tall as the others, and nothing of it is printed between its cell and
                // the title's column (that strip is the ground colour and nothing else); below 720px, where a
                // row wraps, it wraps inside its cell.
                const sentence = 'from the spring of 2019 until some day and perhaps still going on today, as far as anyone can tell, or longer';
                const undo = await withDate(sentence);
                const most = await dateCells();
                heads.push(['with a date that stops its column at 40% of the list', headsOff(most)]);
                const first = most.rows[0];
                const limit = most.width * 0.4;
                const capped = strays(most, limit);
                let said2 = '';
                let held;
                if (width >= 720) {
                    await page.evaluate(() => document.querySelector('project-index .row').scrollIntoView({ block: 'center', behavior: 'instant' }));
                    const r = await page.evaluate(() => { const b = document.querySelector('project-index .row').getBoundingClientRect(); return { top: b.top, bottom: b.bottom }; });
                    // The strip stops 2px before the title's column: a first letter may begin a pixel before its column.
                    const clip = { x: Math.ceil(first.boxRight), y: Math.ceil(r.top), width: Math.floor(first.title) - 2 - Math.ceil(first.boxRight), height: Math.floor(r.bottom) - Math.ceil(r.top) };
                    const ground = (await list()).ground;
                    // No strip to look at (the column was not stopped, and the title's column is off the page): that is a failure, not a crash.
                    let ink = 255;
                    if (clip.width > 0 && clip.height > 0 && clip.x + clip.width <= width) {
                        const { data, info } = await sharp(await page.screenshot({ clip })).raw().toBuffer({ resolveWithObject: true });
                        ink = 0;
                        for (let i = 0; i < info.width * info.height; i++) for (let c = 0; c < 3; c++) ink = Math.max(ink, Math.abs(data[i * info.channels + c] - ground[c]));
                    }
                    held = first.text > limit && first.textRight > first.boxRight + 20 && first.textLines === 1 && most.rows.every(row => Math.abs(row.height - 23) < 0.05) && clip.width >= 23 && ink <= 2;
                    said2 = `the date's text ends ${(first.textRight - first.boxRight).toFixed(1)}px after its cell, ${first.textLines} line(s); the ${clip.width}px before the title's column are at most ${ink} from the ground colour`;
                } else {
                    held = first.textLines > 1 && first.textRight <= first.boxRight - 5 + 0.5;
                    said2 = `the date takes ${first.textLines} lines and ends ${(first.boxRight - 5 - first.textRight).toFixed(1)}px before its cell's 5px of air`;
                }
                check(`6. at ${width}px a date as long as a sentence stops the date column at 40% of the list (${limit.toFixed(1)}px) in every row, and is ${width >= 720 ? 'cut at its cell\'s edge, 27.2px before the title\'s column: one line, nothing of it printed after the cell, no row taller' : 'wrapped inside its cell'}`,
                    capped.length === 0 && Math.abs(first.title - first.boxRight - 27.2) <= 0.5 && held && most.sideways <= 0, `${say(capped)} ${said2}`);
                await undo();

                // The two words over the list. From 720px each starts on the left edge of the column it names,
                // whatever the date column's width is and whichever rows a filter leaves, and each is real
                // text, read out once. Below 720px they do not show and are not read out.
                const headWrong = heads.filter(([, wrong]) => wrong).map(([state, wrong]) => `${state}: ${wrong}`);
                if (width >= 720) {
                    check(`6. at ${width}px the words "Projects" and "tags" start on the left edge of the titles' column and of the types' column in every row, to a tenth of a pixel (${heads.map(([state]) => state).join('; ')}), and each is read out once`,
                        headWrong.length === 0 && headSaid.join() === '1,1', `${headWrong.slice(0, 3).join(' | ')}; read out ${headSaid.join(' and ')} times`);
                } else {
                    check(`6. at ${width}px the words "Projects" and "tags" do not show and are not read out`, headWrong.length === 0 && headSaid.join() === '0,0', `${headWrong.slice(0, 3).join(' | ')}; read out ${headSaid.join(' and ')} times`);
                }
            }
            await ax.detach();

            // The sub-projects' rows (20 Nov 2026; the indent of 26 Nov 2026), at every width, the phone's one
            // column included: no bullet (nothing stands before the title in its column, in the HTML or drawn
            // by the stylesheet), an empty date cell, and the title in Fluxisch Else Light, 20px in from the
            // start of the title's column (the redesign's measure; it was five word spaces of the title's own
            // type until then, 1.39em). A main project's row: its date, and its title Bold on the column's start. Colour and
            // underline are the same for both. Every row is read at rest, with the pointer off the list.
            const rowsAsSet = () => page.evaluate(() => {
                const px = (v) => parseFloat(v) || 0;
                const rows = [...document.querySelectorAll('project-index .row')].map((r) => {
                    const what = r.querySelector('.what');
                    const title = r.querySelector('.title');
                    const years = r.querySelector('.years');
                    const line = title.parentElement;
                    const ts = getComputedStyle(title);
                    const first = title.getClientRects()[0];
                    const whole = title.getBoundingClientRect();
                    const before = getComputedStyle(what, '::before');
                    const column = what.getBoundingClientRect().left;
                    const b = r.getBoundingClientRect();
                    return {
                        slug: r.dataset.slug,
                        child: r.classList.contains('child'),
                        on: r.classList.contains('on'),
                        // Anything that could be a bullet: an element of that name, a node before the title, generated content.
                        bullets: r.querySelectorAll('.bullet').length + (line.firstChild === title ? 0 : 1)
                            + [getComputedStyle(line, '::before'), getComputedStyle(title, '::before'), getComputedStyle(r, '::marker')].filter(g => !['none', 'normal', ''].includes(g.content)).length
                            + (getComputedStyle(r).listStyleType === 'none' ? 0 : 1),
                        date: years.textContent,
                        dateNodes: years.childNodes.length,
                        type: `${ts.fontWeight} ${ts.fontSize}`,
                        face: ts.fontFamily,
                        colour: ts.color,
                        line: ts.textDecorationLine,
                        indent: first.left - column,
                        titleLeft: whole.left - column,
                        titleRight: whole.right - column,
                        titleWidth: whole.width,
                        chevron: before.content === 'none' ? null : { left: px(before.left), width: px(before.width), colour: before.backgroundColor },
                        // A place in the row that is on no link and no tag: its left padding, in its middle.
                        x: b.left + 4,
                        y: b.top + b.height / 2,
                    };
                });
                // The faces that are loaded, each once: the two files of Fluxisch Else. (The stylesheet has two more
                // faces of that name and those weights, a system font for the apostrophe; whether one of them counts
                // as loaded is the machine's matter, not the page's.)
                return { rows, faces: [...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => `${f.family.replace(/["']/g, '')} ${f.weight}`))].sort() };
            });
            for (const [width, height] of [[390, 844], [720, 800], [800, 600], [1024, 768], [1366, 710], [1920, 1080]]) {
                await show(width, height);
                const as = await rowsAsSet();
                const kids = as.rows.filter(r => subs.has(r.slug));
                const mains = as.rows.filter(r => !subs.has(r.slug));
                const size = width >= 720 ? HOME_TYPE.wide : HOME_TYPE.narrow;
                const ink = mains[0]?.colour ?? as.rows[0].colour;
                const wrong = [];
                for (const r of kids) {
                    const why = [];
                    if (!r.child) why.push('not marked as a sub-project');
                    if (r.bullets) why.push('a bullet, or something else before its title');
                    if (r.date !== '' || r.dateNodes !== 0) why.push(`a date cell with "${r.date}"`);
                    if (r.type !== `300 ${size}`) why.push(`its title ${r.type}`);
                    if (Math.abs(r.indent - HOME_INDENT) > 0.1) why.push(`its title ${r.indent.toFixed(3)}px in, not ${HOME_INDENT}px`);
                    if (r.colour !== ink || r.line !== 'none' || !/Fluxisch Else/.test(r.face)) why.push(`its title ${r.colour}, ${r.line}, ${r.face}`);
                    if (why.length) wrong.push(`${r.slug}: ${why.join(', ')}`);
                }
                for (const r of mains) {
                    const why = [];
                    if (r.child) why.push('marked as a sub-project');
                    if (r.bullets) why.push('a bullet, or something else before its title');
                    if (spaced(r.date) !== printedDates[r.slug]) why.push(`its date "${r.date}", not "${printedDates[r.slug]}"`);
                    if (r.type !== `700 ${size}`) why.push(`its title ${r.type}`);
                    if (Math.abs(r.indent) > 0.05) why.push(`its title ${r.indent.toFixed(3)}px in`);
                    if (r.colour !== ink || r.line !== 'none' || !/Fluxisch Else/.test(r.face)) why.push(`its title ${r.colour}, ${r.line}, ${r.face}`);
                    if (why.length) wrong.push(`${r.slug}: ${why.join(', ')}`);
                }
                const faces = as.faces.join(', ');
                if (!kids.length) check(`6. at ${width}px: ok (no sub-project in content; the checks of a sub-project's row were skipped)`, true);
check(`6. at ${width}px every sub-project's row (${kids.length}) has no bullet, an empty date cell and a Light title (300, ${size}), ${HOME_INDENT}px in from the start of the title's column; every main project's row (${mains.length}) has its date and a Bold title (700, ${size}) on the column's start; both faces of Fluxisch Else are loaded`,
                    as.rows.length === published.length && wrong.length === 0 && faces === 'Fluxisch Else 300, Fluxisch Else 700', `${wrong.slice(0, 4).join(' | ')}${faces === 'Fluxisch Else 300, Fluxisch Else 700' ? '' : ` faces loaded: ${faces || 'none'}`}`);
                if (!kids.length) continue;

                // Pointed at, a sub-project's row is highlighted like any other: its title the link colour (the
                // chevron's), still Light and still indented, the chevron 14px left of the title's column (not
                // of the indented title), and still no date. Rather one whose title fits its column, so nothing
                // slides and the title must still be 20px in; where every sub-project's title is cut,
                // the first of them, and where its title is then is the next checks' matter.
                const widths = width >= 720 ? Object.fromEntries((await list()).rows.map(r => [r.slug, r.cells[0]])) : {};
                const calm = kids.find(r => width < 720 || widths[r.slug].text <= widths[r.slug].width - FADE + 0.01);
                {
                    const { slug } = calm ?? kids[0];
                    await page.evaluate((slug) => document.querySelector(`#row-${slug}`).scrollIntoView({ block: 'center', behavior: 'instant' }), slug);
                    const at = (await rowsAsSet()).rows.find(r => r.slug === slug);
                    await page.mouse.move(at.x, at.y);
                    await page.waitForFunction((slug) => document.querySelector(`#row-${slug}`).classList.contains('on') && getComputedStyle(document.querySelector(`#row-${slug} .what`), '::before').content !== 'none', slug, { timeout: 5000 }).catch(() => {});
                    const pointed = (await rowsAsSet()).rows.find(r => r.slug === slug);
                    check(`6. at ${width}px a sub-project's row pointed at is highlighted like any other: its title the link colour, still Light${calm ? ` and ${HOME_INDENT}px in` : ''}, the chevron 14px left of the title's column, no date (${slug}${calm ? '' : ', whose title is cut and slides, as is every sub-project\'s at this width'})`,
                        pointed.on && pointed.chevron !== null && Math.abs(pointed.chevron.left + 27.2) <= 0.01 && pointed.chevron.width === 14 && pointed.colour === pointed.chevron.colour && pointed.colour !== at.colour
                        && pointed.type === `300 ${size}` && (!calm || Math.abs(pointed.indent - HOME_INDENT) <= 0.1) && pointed.date === '' && pointed.bullets === 0,
                        JSON.stringify({ on: pointed.on, chevron: pointed.chevron, title: pointed.colour, rest: at.colour, type: pointed.type, indent: pointed.indent, date: pointed.date }));
                    await page.mouse.move(1, 1);
                    // Home again before anything else is read: the highlight off, and a title that slid back at its start.
                    await page.waitForFunction((slug) => {
                        const r = document.querySelector(`#row-${slug}`);
                        const line = r.querySelector('.line');
                        return !r.classList.contains('on') && Math.abs(line.getBoundingClientRect().left - r.querySelector('.what').getBoundingClientRect().left) < 0.01;
                    }, slug, { timeout: 5000 }).catch(() => {});
                }
                if (width < 720) continue;

                // A sub-project's title that is too long for its column: the indent is part of the text that is
                // cut (the line is the indent and the title), it fades before the column's edge like any other,
                // and pointed at it slides until the END OF THE TITLE is where the fade begins, the indent
                // gone with it, then is home in 0.2s. The one that is cut the most; a title cut by less than
                // 2px has too short a way to follow.
                const m = await list();
                const worst = m.rows.filter(r => subs.has(r.slug)).map(r => ({ r, slug: r.slug, over: r.cells[0].text - (r.cells[0].width - FADE) })).sort((a, b) => b.over - a.over)[0];
                if (worst.over < 2) { check(`6. at ${width}px: ok (no sub-project's title is cut by 2px or more; the checks of a cut sub-project title were skipped)`, true); continue; }
                const { slug } = worst;
                await page.evaluate((slug) => document.querySelector(`#row-${slug}`).scrollIntoView({ block: 'center', behavior: 'instant' }), slug);
                const rest = await row(slug);
                const cell = rest.cells[0];
                const lies = (await rowsAsSet()).rows.find(r => r.slug === slug);
                const inked = await inkAt(rest, cell, m.ground);
                const full = Math.max(...cell.colour.map((v, c) => Math.abs(v - m.ground[c])));
                check(`6. at ${width}px a sub-project's title too long for its column (by ${worst.over.toFixed(1)}px, the indent counted: the line is the ${HOME_INDENT}px of the indent and the title's ${lies.titleWidth.toFixed(1)}px) starts ${HOME_INDENT}px in, is cut at the column's edge and faded before it (${slug})`,
                    Math.abs(lies.indent - HOME_INDENT) <= 0.1 && Math.abs(cell.text - (HOME_INDENT + lies.titleWidth)) <= 0.2 && Math.abs(cell.start) < 0.01 && lies.titleRight > cell.width - FADE
                    && inked.text > full * 0.6 && inked.after <= 6 && inked.fade <= full * 0.5,
                    `the line ${cell.text}px for ${(HOME_INDENT + lies.titleWidth).toFixed(2)}; the title from ${lies.titleLeft.toFixed(2)} to ${lies.titleRight.toFixed(2)} in a column of ${cell.width.toFixed(2)}; ink ${JSON.stringify(inked)} of ${full}`);
                const watch = follow(slug, 0, 'stopped');
                await pointAt(slug);
                await watch;
                const slid = await row(slug);
                const moved = (await rowsAsSet()).rows.find(r => r.slug === slug);
                check(`6. at ${width}px pointing at its row slides that title left, indent and all, until the end of the title is where the fade begins, and it stays there (${slug})`,
                    slid.on && Math.abs(slid.cells[0].start + worst.over) <= 1 && Math.abs(moved.titleRight - (cell.width - FADE)) <= 1 && Math.abs(moved.titleLeft - (HOME_INDENT - worst.over)) <= 1,
                    `the line starts ${slid.cells[0].start.toFixed(2)}px left of its column (wanted ${(-worst.over).toFixed(2)}); the title from ${moved.titleLeft.toFixed(2)} to ${moved.titleRight.toFixed(2)}, the fade begins at ${(cell.width - FADE).toFixed(2)}`);
                const gone = home(slug, 0);
                await page.mouse.move(1, 1);
                const took = await gone;
                const back = await row(slug);
                const again = (await rowsAsSet()).rows.find(r => r.slug === slug);
                check(`6. at ${width}px when the pointer leaves, that title is back in 0.2s, ${HOME_INDENT}px in from its column's start`, Math.abs(took - 0.2) < 0.005 && Math.abs(back.cells[0].start) < 0.01 && !back.on && Math.abs(again.indent - HOME_INDENT) <= 0.1, `${took}s, the line at ${back.cells[0].start}, the title ${again.indent.toFixed(3)}px in`);
            }

            // A sub-project's own page is as it was: its years in its information, its title in the header Bold.
            {
                const kid = published.filter(p => subs.has(p.data.slug) && text(p.data.years)).sort((a, b) => text(b.data.years).length - text(a.data.years).length)[0];
                if (!kid) check('3. a sub-project\'s own page: ok (no sub-project in content has years; the check was skipped)', true);
                else {
                    await page.setViewportSize({ width: 1366, height: 710 });
                    await page.goto(`${base}/projects/${kid.data.slug}/`);
                    await page.evaluate(() => document.fonts.ready.then(() => true));
                    const own = await page.evaluate(() => {
                        const years = document.querySelector('#project-info .facts .years');
                        const title = document.querySelector('.project-head h1');
                        return { years: years?.textContent ?? null, shown: Boolean(years) && years.getClientRects().length > 0 && getComputedStyle(years).visibility === 'visible', title: getComputedStyle(title).fontWeight };
                    });
                    const want = spaced(shortYears(text(kid.data.years)));
                    check(`3. a sub-project's own page still shows its years in its information (${want}), and its title in the header is Bold (${kid.data.slug})`, spaced(own.years ?? '') === want && own.shown && own.title === '700', JSON.stringify(own));
                }
            }

            for (const [width, height] of [[720, 800], [800, 600], [1024, 768], [1366, 710], [1920, 1080]]) {
                await show(width, height);
                const first = await page.evaluate(() => window.__mutations());
                check(`6. zero mutations on first render at ${width}px: /`, first.length === 0, first.slice(0, 5).join('; '));
                let m = await list();
                // A row's date starts 12px from the list's left edge.
                const padding = 12;
                // The date column: the widest date printed, 5px of air and the 27.2px the hover chevron takes.
                const widest = Math.max(...m.rows.map(r => r.dateWidth));
                const dates = widest + 32.2;
                const shared = m.width - padding - dates - 16 - 15;
                const want = { date: m.left + padding, title: m.left + padding + dates, titleWidth: shared * 11 / 21, type: m.left + padding + dates + shared * 11 / 21 + 15, typeWidth: shared * 10 / 21 };
                const near = (a, b) => Math.abs(a - b) <= 0.5;
                const fits = (c) => c.text <= c.width - FADE + 0.01;

                const tall = m.rows.filter(r => Math.abs(r.height - m.slot) > 0.05 || (printedDates[r.slug] ? Math.abs(r.dateLines - 1) > 0.01 : r.dateLines > 1.01) || r.cells.some(c => Math.abs(c.lines - 1) > 0.01 || Math.abs(c.middle) > 0.5));
                const span = m.rows.at(-1).bottom - m.rows[0].top;
                check(`6. at ${width}px every row of the list is one line, in the middle of a row ${m.slot}px tall, the same at every width`, m.rows.length === published.length && tall.length === 0 && Math.abs(span - m.rows.length * m.slot) <= 0.02 * m.rows.length + 0.05, `${tall.slice(0, 5).map(r => `${r.slug} ${r.height}px`).join(', ')}; ${m.rows.length} rows in ${span}px`);

                const off = m.rows.filter(r => !near(r.date, want.date) || !near(r.cells[0].left, want.title) || !near(r.cells[0].width, want.titleWidth) || (r.cells[1] && (!near(r.cells[1].left, want.type) || !near(r.cells[1].width, want.typeWidth))));
                const types = m.rows.filter(r => r.cells[1]).map(r => r.cells[1].left);
                check(`6. at ${width}px the list's three columns are where the design puts them in every row: the date at ${want.date.toFixed(1)}, the title at ${want.title.toFixed(1)} (the widest date, ${widest.toFixed(1)}px, and 32.2px after the date's start), ${want.titleWidth.toFixed(1)} wide, the type at ${want.type.toFixed(1)}, ${want.typeWidth.toFixed(1)} wide, lined up`,
                    off.length === 0 && (types.length === 0 || Math.max(...types) - Math.min(...types) < 0.01),
                    off.slice(0, 3).map(r => `${r.slug}: date ${r.date}, title ${r.cells[0].left} + ${r.cells[0].width}, type ${r.cells[1]?.left} + ${r.cells[1]?.width}`).join('; '));

                // The dates are Fluxisch Else Light and the titles Bold, a sub-project's title Light (20 Nov 2026),
                // all at the body's 12.5px, in the text colour.
                const set = `${HOME_TYPE.wide} rgb(${m.rows[0].cells[0].colour.join(', ')})`;
                const weights = m.rows.filter(r => r.type !== `300 ${set} | ${subs.has(r.slug) ? 300 : 700} ${set}` || r.child !== subs.has(r.slug));
                check(`6. at ${width}px every row's date is Light (300) and its title Bold (700), a sub-project's title Light (300; ${subs.size} of the ${m.rows.length} rows), all ${HOME_TYPE.wide} in the text colour`,
                    m.rows.length === published.length && weights.length === 0, weights.slice(0, 3).map(r => `${r.slug}: ${r.type}`).join(' ; '));

                // Every column is a box that cuts (not a scroller: nothing to drag with a mouse), with the fade over its
                // last 1em (12.5px), and at rest its text starts at its left edge.
                const fade = new RegExp(`^linear-gradient\\(to right, .*rgb\\(0, 0, 0\\) calc\\(100% - ${FADE}px\\), rgba\\(0, 0, 0, 0\\)\\)$`);
                const loose = m.rows.flatMap(r => r.cells.filter(c => c.cut !== 'clip' || !fade.test(c.mask) || Math.abs(c.start) > 0.01).map(c => `${r.slug}: ${c.cut}, start ${c.start}, ${c.mask}`));
                const cellsOf = (lies) => lies.rows.flatMap(r => r.cells.map((c, i) => ({ slug: r.slug, i, over: c.text - (c.width - FADE), r, c })));
                let cells = cellsOf(m);
                let long = cells.filter(x => !fits(x.c));
                check(`6. at ${width}px every column cuts its text at its right edge, fades it out over the last ${FADE}px and shows it from its start (${long.length} of ${cells.length} texts reach the fade)`, loose.length === 0, loose.slice(0, 3).join('; '));

                // A row whose texts both fit, the one that ends closest to a fade: nothing of it is under the
                // fade, and it does not move while it is pointed at for as long as a text takes to travel 60px.
                const whole = m.rows.filter(r => r.cells.every(fits)).sort((a, b) => Math.min(...a.cells.map(c => c.width - FADE - c.text)) - Math.min(...b.cells.map(c => c.width - FADE - c.text)))[0];
                if (!whole) check(`6. at ${width}px: ok (no row whose title and types both fit; that check was skipped)`, true);
                else {
                    const spare = Math.min(...whole.cells.map(c => c.width - FADE - c.text));
                    const tight = whole.cells.findIndex(c => c.width - FADE - c.text === spare);
                    const watch = follow(whole.slug, tight, 60);
                    await pointAt(whole.slug);
                    const samples = await watch;
                    const pointed = await row(whole.slug);
                    const moved = Math.max(...samples.map(([, start]) => Math.abs(start)), ...pointed.cells.map(c => Math.abs(c.start)));
                    const arrow = pointed.chevron;
                    check(`6. at ${width}px a row whose texts fit is not faded (its longest ends ${spare.toFixed(1)}px before the fade) and does not move when pointed at; the chevron is 14px left of the title's column, in the row's middle (${whole.slug})`,
                        spare >= -0.01 && pointed.on && samples.length > 3 && moved < 0.01
                        && Boolean(arrow) && near(arrow.left, -27.2) && arrow.width === 14 && arrow.height === 16 && near(arrow.middle, 0) && near(pointed.cells[0].left, want.title) && near(pointed.date, want.date),
                        `on=${pointed.on}, ${samples.length} frames, moved ${moved}px, chevron ${JSON.stringify(arrow)}`);
                    await page.mouse.move(1, 1);
                }

                // Where every text fits its column (the content's own all do from about 1270px up), the checks of a
                // text that is cut are made on a made-up one: the first project is given a title and a type list
                // 120px too long for their columns, through the component's own state, as a build with such a
                // project would render it. A page loaded again is given them again.
                let made = null;
                if (!long.length) {
                    made = await lengthen(120);
                    m = await list();
                    cells = cellsOf(m);
                    long = cells.filter(x => !fits(x.c));
                }
                const reshow = async () => { await show(width, height); if (made) await lengthen(120); };
                const madeUp = made ? `; made up for this width, at which every text of the content fits: ${made.slug} with a longer title and ${made.tags} types` : '';
                if (!long.length) { check(`6. at ${width}px: no text is cut, not even one made too long for its column`, false, JSON.stringify(made)); continue; }
                // The title that is cut the most and the type list that is cut the most.
                for (const i of [0, 1]) {
                    const worst = long.filter(x => x.i === i).sort((a, b) => b.over - a.over)[0];
                    const what = i === 0 ? 'title' : 'type list';
                    if (!worst) { check(`6. at ${width}px: ok (no ${what} is cut; its checks were skipped)`, true); continue; }
                    const { slug } = worst;
                    await page.evaluate((slug) => document.querySelector(`#row-${slug}`).scrollIntoView({ block: 'center', behavior: 'instant' }), slug);
                    const rest = await row(slug);
                    const cell = rest.cells[i];
                    const ink = await inkAt(rest, cell, m.ground);
                    const full = Math.max(...cell.colour.map((v, c) => Math.abs(v - m.ground[c])));
                    check(`6. at ${width}px a ${what} too long for its column (by ${worst.over.toFixed(1)}px) is cut at the column's edge and faded before it: nothing after the edge, less than half the ink left in the fade's last 5px (${slug}${madeUp})`,
                        ink.text > full * 0.6 && ink.after <= 6 && ink.fade <= full * 0.5, `${JSON.stringify(ink)} of ${full}`);

                    // Pointed at: it slides left at 100px a second until its end is at the fade's start, and stays there.
                    const watch = follow(slug, i, 'stopped');
                    await pointAt(slug);
                    const samples = await watch;
                    const slid = await row(slug);
                    const end = slid.cells[i].start + cell.text;
                    // The frames on the way, clear of both ends: after the first 0.2s (20px), in which the text sets
                    // off from up to 5px behind the straight line and is level with it at the end, and before the
                    // stop. A way too short to hold three of them is not timed. No frame is a jump: the text is
                    // never faster than at the end of that start (200px a second).
                    const moving = samples.filter(([, start]) => start < -23 && start > -worst.over + 3);
                    const fastest = Math.max(0, ...samples.slice(1).map(([t, start], k) => (samples[k][1] - start) / Math.max(t - samples[k][0], 1) * 1000));
                    const speed = moving.length >= 3 ? (moving[0][1] - moving.at(-1)[1]) / (moving.at(-1)[0] - moving[0][0]) * 1000 : NaN;
                    const drift = moving.length >= 3 ? Math.max(...moving.map(([t, start]) => Math.abs(start - (moving[0][1] - speed * (t - moving[0][0]) / 1000)))) : 0;
                    // The lean of the slanted types puts the top of their last letter up to 1px further right.
                    check(`6. at ${width}px pointing at its row slides the ${what} left until its end is inside the column and clear of the fade, and it stays there`,
                        slid.on && Math.abs(slid.cells[i].start + worst.over) <= 1 && end <= cell.width - FADE + 1 && end > cell.width - FADE - 1, `starts ${slid.cells[i].start}px left of its column, ends ${(cell.width - end).toFixed(2)}px before the edge`);
                    check(`6. at ${width}px the ${what} slides at a steady 100px a second after a 0.2s start (${Number.isNaN(speed) ? 'too short a way to time' : `${speed.toFixed(1)}px/s over ${moving.length} frames, never more than ${drift.toFixed(2)}px off the line`}; no frame faster than ${fastest.toFixed(0)}px/s)`,
                        (Number.isNaN(speed) ? worst.over < 60 : Math.abs(speed - 100) <= 10 && drift <= 1.5) && fastest <= 260, `${samples.length} frames`);
                    const arrow = slid.chevron;
                    check(`6. at ${width}px the slide moves nothing else: the date, both columns and the chevron (14px left of the title's column) are where they were`,
                        near(slid.date, rest.date) && slid.cells.every((c, k) => Math.abs(c.left - rest.cells[k].left) < 0.01 && Math.abs(c.right - rest.cells[k].right) < 0.01)
                        && Boolean(arrow) && near(arrow.left, -27.2) && arrow.width === 14 && arrow.height === 16 && near(arrow.middle, 0) && Math.abs(slid.height - rest.height) < 0.01,
                        `date ${rest.date} → ${slid.date}, chevron ${JSON.stringify(arrow)}`);
                    const gone = home(slug, i);
                    await page.mouse.move(1, 1);
                    const took = await gone;
                    const back = await row(slug);
                    check(`6. at ${width}px when the pointer leaves the ${what} is back at its start in 0.2s`, Math.abs(took - 0.2) < 0.005 && Math.abs(back.cells[i].start) < 0.01 && !back.on, `${took}s, start ${back.cells[i].start}`);

                    // The same from the grid: the pointer on the project's thumbnail.
                    await page.evaluate((slug) => document.querySelector(`#cell-${slug}`).scrollIntoView({ block: 'center', behavior: 'instant' }), slug);
                    const fromGrid = follow(slug, i, 'stopped');
                    await page.hover(`#cell-${slug}`);
                    await fromGrid;
                    const byThumb = await row(slug);
                    const leaving = home(slug, i);
                    await page.mouse.move(1, 1);
                    const left = await leaving;
                    const after = await row(slug);
                    check(`6. at ${width}px pointing at the project's thumbnail slides the ${what} the same way, and it goes back when the pointer leaves`,
                        byThumb.on && Math.abs(byThumb.cells[i].start + worst.over) <= 1 && Math.abs(left - 0.2) < 0.005 && Math.abs(after.cells[i].start) < 0.01, `start ${byThumb.cells[i].start}, wanted ${-worst.over}; back in ${left}s to ${after.cells[i].start}`);

                    // A pointer that leaves and is back before the 0.2s are over (it wobbles between two rows): the
                    // text turns round and glides to where the slide stands, no faster than it was going home
                    // (its way in 0.2s) plus the slide's own speed; it does not jump there in one frame. A way
                    // too short to tell a glide from a jump is not tried.
                    if (worst.over < 40) { check(`6. at ${width}px: ok (the ${what} is cut by too little to time a pointer that comes back; skipped)`, true); continue; }
                    const at = await spot(slug);
                    const there = follow(slug, i, 'stopped');
                    await page.mouse.move(at.x, at.y);
                    await there;
                    await tape(slug, i);
                    const turning = partWay(slug, i);
                    await page.mouse.move(1, 1);
                    await turning;
                    const again = follow(slug, i, 'stopped');
                    await page.mouse.move(at.x, at.y);
                    await again;
                    const taped = await untape();
                    const low = taped.reduce((a, b) => (b[2] < a[2] ? b : a));
                    const rush = Math.max(0, ...taped.slice(1).map(([t, start], k) => (taped[k][1] - start) / Math.max(t - taped[k][0], 1) * 1000));
                    const limit = worst.over / 0.2 * 1.3 + 150;
                    const ended = await row(slug);
                    // Home before the pointer was back (a machine too busy to be back in 0.2s): nothing to judge.
                    if (low[2] < 0.02) check(`6. at ${width}px: ok (the pointer was not back on the ${what}'s row within 0.2s; the check of a pointer that comes back was skipped)`, true);
                    else check(`6. at ${width}px a pointer back on the row before the ${what} is home (${Math.round(low[2] * 100)}% of its slide still showing) sees it glide back to its end, not jump (${rush.toFixed(0)}px/s at most; a jump is over ${limit.toFixed(0)})`,
                        rush <= limit && Math.abs(ended.cells[i].start + worst.over) <= 1 && ended.on, `${taped.length} frames, turned at ${low[1].toFixed(1)}px, ends at ${ended.cells[i].start}`);
                    const settle = home(slug, i);
                    await page.mouse.move(1, 1);
                    await settle;
                }

                // The mouse on a type list that is cut. The list stands still while the pointer is on it, or a
                // tag would slide away from under the pointer before the click. (1) The pointer comes down
                // onto the list's first tag and waits there as long as the slide would have needed to carry
                // that tag out of sight (the title of the same row, which does slide, is the clock): the list
                // has not moved, and the click filters by that tag. (2) The row is pointed at on its date
                // until the list is at its end, then the pointer goes to the last tag: the list stays at its
                // end, and the click filters by that tag. (3) Leaving from there, the list is home in 0.2s and
                // its travel is back at 0, so the next slide starts at the start.
                const reach = long.filter(x => x.i === 1).sort((a, b) => b.over - a.over)[0];
                if (!reach) check(`6. at ${width}px: ok (no type list is cut; the checks of a click with the mouse were skipped)`, true);
                else {
                    const { slug } = reach;
                    const lastTag = reach.c.tags.length - 1;
                    const first = await tagSpot(slug, 0);
                    const clock = follow(slug, 0, Math.max(reach.c.tags[0].right, 0) + 30);
                    await page.mouse.move(first.x, first.y - 2 * m.slot);
                    await page.mouse.move(first.x, first.y, { steps: 3 });
                    await clock;
                    const held = await row(slug);
                    await page.mouse.down();
                    await page.mouse.up();
                    const byFirst = await filteredBy(first.tag);
                    check(`6. at ${width}px the types stand still under the pointer: the mouse on the first tag of the type list that is cut the most, a click once a slide would have carried it away, filters by that tag (${slug}: ${first.tag})`,
                        held.on && Math.abs(held.cells[1].start) < 0.01 && byFirst, `on=${held.on}, the list at ${held.cells[1].start}, ${await page.evaluate(() => decodeURIComponent(location.search))}`);

                    await reshow();
                    let slid = follow(slug, 1, 'stopped');
                    await pointAt(slug);
                    await slid;
                    const atEnd = await row(slug);
                    const last = await tagSpot(slug, lastTag);
                    const more = follow(slug, 0, await travelled(slug, 0) + 60);
                    await page.mouse.move(last.x, last.y);
                    await more;
                    const stayed = await row(slug);
                    await page.mouse.down();
                    await page.mouse.up();
                    const byLast = await filteredBy(last.tag);
                    check(`6. at ${width}px once the row's slide has brought the last tag into the column, the pointer on that tag keeps the list at its end and a click filters by it (${slug}: ${last.tag})`,
                        Math.abs(atEnd.cells[1].start + reach.over) <= 1 && stayed.on && Math.abs(stayed.cells[1].start - atEnd.cells[1].start) < 0.01 && byLast, `the list at ${atEnd.cells[1].start} → ${stayed.cells[1].start}, wanted ${-reach.over}; ${await page.evaluate(() => decodeURIComponent(location.search))}`);

                    await reshow();
                    slid = follow(slug, 1, 'stopped');
                    await pointAt(slug);
                    await slid;
                    const end = await tagSpot(slug, lastTag);
                    const pause = follow(slug, 0, await travelled(slug, 0) + 30);
                    await page.mouse.move(end.x, end.y);
                    await pause;
                    const leaving = home(slug, 1);
                    await page.mouse.move(1, 1);
                    const took = await leaving;
                    const reset = await page.waitForFunction((slug) => getComputedStyle(document.querySelectorAll(`#row-${slug} .clip`)[1].querySelector('.line')).getPropertyValue('--index-slid') === '0px', slug, { timeout: 3000 }).then(() => true, () => false);
                    const gone = await row(slug);
                    check(`6. at ${width}px leaving the row from a tag sends the list home in 0.2s, and its next slide starts at the start`,
                        Math.abs(took - 0.2) < 0.005 && reset && Math.abs(gone.cells[1].start) < 0.01 && !gone.on, `${took}s, travel reset: ${reset}, the list at ${gone.cells[1].start}`);
                    await reshow();
                }

                // The keyboard: a tag that is cut at rest is reached with Tab, is then whole inside its column
                // before the fade with room for its focus ring, stays there while the row is pointed at as
                // well, and filters on Enter. When focus leaves, the column shows its start again. Rather a
                // tag of which 32px or more show at rest: Chromium does not scroll to such a one by itself.
                const showing = (x) => x.width - x.t.left;
                const hidden = long.filter(x => x.i === 1).flatMap(x => x.c.tags.map((t, n) => ({ slug: x.slug, n, t, width: x.c.width, text: x.c.text })))
                    .filter(x => x.t.right > x.width - FADE && x.t.right - x.t.left <= x.width - FADE - 5)
                    .sort((a, b) => (showing(b) >= 32) - (showing(a) >= 32) || b.t.left - a.t.left)[0];
                if (!hidden) { check(`6. at ${width}px: ok (no tag is cut at rest that would fit its column whole; the keyboard check was skipped)`, true); continue; }
                const { slug, n } = hidden;
                await page.evaluate((slug) => document.querySelector(`#row-${slug} .title`).focus(), slug);
                for (let k = 0; k <= n; k++) await page.keyboard.press('Tab');
                const focused = () => page.evaluate(({ slug, n }) => {
                    const tag = document.querySelectorAll(`#row-${slug} .tag`)[n];
                    return document.activeElement === tag && tag.matches(':focus-visible');
                }, { slug, n });
                const inside = (r) => { const t = r.cells[1].tags[n]; return t.left >= -1 && t.right <= r.cells[1].width - FADE + 1; };
                await page.waitForFunction(({ slug, n, FADE }) => {
                    const cell = document.querySelectorAll(`#row-${slug} .clip`)[1];
                    const tag = cell.querySelectorAll('.tag')[n].getBoundingClientRect();
                    return tag.right <= cell.getBoundingClientRect().right - FADE + 1;
                }, { slug, n, FADE }, { timeout: 5000 }).catch(() => {});
                const onTag = await focused();
                const seen = await row(slug);
                const tag = seen.cells[1].tags[n];
                // The ring is 2px, 2px from the tag: 4px on every side must be inside the column's box and before the fade.
                const ring = tag.left - 4 >= -seen.cells[1].room - 1 && tag.top >= 4 && tag.bottom >= 4 && tag.right + 4 <= seen.cells[1].width - FADE + 1;
                check(`6. at ${width}px a tag cut at rest (${Math.max(0, showing(hidden)).toFixed(1)}px of its ${(hidden.t.right - hidden.t.left).toFixed(1)}px inside a ${hidden.width.toFixed(1)}px column) is reached with Tab and is then whole inside its column, clear of the fade, its focus ring uncut (${slug}: ${hidden.t.tag})`,
                    onTag && inside(seen) && ring, `focused=${onTag}, tag ${tag.left.toFixed(2)} to ${tag.right.toFixed(2)} of ${seen.cells[1].width.toFixed(2)}, ${tag.top} / ${tag.bottom} above and below`);
                // The row is pointed at as well (focus has already highlighted it): once its title would have travelled 60px, the tag has not moved.
                const meanwhile = follow(slug, 0, 60);
                await pointAt(slug);
                await meanwhile;
                const both = await row(slug);
                check(`6. at ${width}px pointing at the row of the focused tag does not move the tag`, await focused() && Math.abs(both.cells[1].tags[n].left - tag.left) < 0.01 && Math.abs(both.cells[1].start - seen.cells[1].start) < 0.01, `${tag.left} → ${both.cells[1].tags[n].left}`);
                await page.mouse.move(1, 1);
                await page.keyboard.press('Enter');
                const filtered = await page.waitForFunction((t) => new URLSearchParams(location.search).get('filter') === t && [...document.querySelectorAll('project-index .row')].every(r => r.querySelector(`.tag[data-tag="${CSS.escape(t)}"]`)), hidden.t.tag, { timeout: 5000 }).then(() => true, () => false);
                const kept = await focused();
                const shown = await row(slug);
                check(`6. at ${width}px Enter on that tag filters by it, and it keeps focus, still whole inside its column`, filtered && kept && inside(shown), `${await page.evaluate(() => location.search)} focused=${kept}`);
                await page.evaluate(() => document.activeElement.blur());
                await page.waitForFunction((slug) => !document.querySelector(`#row-${slug}`).classList.contains('on'), slug, { timeout: 5000 }).catch(() => {});
                const released = await row(slug);
                check(`6. at ${width}px when focus has left, the type column shows its start again`, !released.on && Math.abs(released.cells[1].start) < 0.01 && released.cells[1].cut === 'clip', `start ${released.cells[1].start}, ${released.cells[1].cut}`);
            }
        }

        // 7. the Index on a phone: one column of thumbnails, each with its title under it
        {
            const titles = Object.fromEntries(published.map(p => [p.data.slug, String(p.data.title).trim()]));
            // The pointer rests on the header, before the page loads and after: below 720px a cell is as wide
            // as the page, so a pointer left anywhere over the grid would highlight a row.
            // The pointer off the page, and every thumbnail's shadow at rest: the stronger shadow of a thumbnail whose
            // row or cell was pointed at fades back in 0.2s, which is waited for, not timed.
            const away = async () => {
                await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
                await page.mouse.move(1, 1);
                await page.waitForTimeout(50);
                await shadowsAtRest(page);
            };
            // A page loaded, its fonts in, and every thumbnail's shadow at rest: a stylesheet that arrives after the first
            // paint starts the shadow's 0.2s fade from none, which a read must not catch half way.
            const open = async (width, height) => {
                await page.setViewportSize({ width, height });
                await page.mouse.move(1, 1);
                await page.goto(`${base}/`);
                await page.waitForFunction(() => document.querySelector('project-index')?.rendered);
                await page.evaluate(() => document.fonts.ready.then(() => true));
                await shadowsAtRest(page);
            };

            // From 720px up nothing shows of the titles, and every cell keeps its fixed proportion.
            const fixed = () => page.evaluate(({ edge, gap }) => {
                const names = [...document.querySelectorAll('project-index .name')];
                const cells = [...document.querySelectorAll('project-index .cell')];
                const quarter = (document.documentElement.clientWidth - 2 * edge - gap) / 4;
                return {
                    names: names.length,
                    shown: names.filter(n => n.getClientRects().length > 0 || getComputedStyle(n).display !== 'none').length,
                    off: cells.filter((c) => {
                        const r = c.getBoundingClientRect();
                        return Math.abs(r.width - quarter) > 0.5 || Math.abs(r.width / r.height - 341.2 / 197.12) > 0.005;
                    }).length,
                    pair: cells.length < 2 || Math.abs(cells[0].getBoundingClientRect().top - cells[1].getBoundingClientRect().top) < 0.5,
                    sized: cells.filter(c => c.querySelector('.box')).map(c => ({ name: c.dataset.slug, width: c.querySelector('.box').getBoundingClientRect().width, sizes: [c.querySelector('img').getAttribute('sizes'), c.querySelector('source')?.getAttribute('sizes') ?? null] })),
                    vw: innerWidth,
                    vh: innerHeight,
                };
            }, { edge: HOME_EDGE, gap: HOME_GAP });
            for (const [width, height] of [[1920, 1080], [1366, 710], [720, 800]]) {
                await open(width, height);
                const { sized, vw, vh, ...m } = await fixed();
                check(`7. at ${width}×${height} the titles under the thumbnails are not displayed and take no space: a cell is a quarter of what the two columns have (${homeCell(width)}px) at 341.2 : 197.12, two to a row`, m.names === published.length && m.shown === 0 && m.off === 0 && m.pair, JSON.stringify(m));
                // The same attribute serves every width: also at the narrowest and at a wide side-by-side window.
                const off = sizesOff(sized, vw, vh);
                check(`7. at ${width}×${height} every thumbnail's sizes attribute gives the width it is shown at, to the pixel (${sized.length} thumbnails)`, sized.length > 0 && off.length === 0, off.slice(0, 3).join(' | '));
            }

            // Below 720px: what is wrong with each cell, by slug, and the list's frame under the grid.
            const phone = () => page.evaluate(({ titles, shadow, exact, fit, line }) => {
                const page = document.documentElement.clientWidth;
                const box = (el) => el.getBoundingClientRect();
                const cells = [...document.querySelectorAll('project-index .cell')];
                const rows = [...document.querySelectorAll('project-index .row')];
                const bad = { rows: [], titles: [], thumbs: [], sized: [] };
                // A colour of the stylesheet as the browser gives it back, and the thin line as it draws it.
                const probe = document.createElement('i');
                probe.style.cssText = `position: absolute; color: var(--caption); border-top: ${line} solid var(--line);`;
                document.body.append(probe);
                const caption = getComputedStyle(probe).color;
                const rule = `${getComputedStyle(probe).borderTopWidth} ${getComputedStyle(probe).borderTopStyle} ${getComputedStyle(probe).borderTopColor}`;
                probe.remove();
                window.__mutations?.();
                cells.forEach((c, i) => {
                    const slug = c.dataset.slug;
                    const a = box(c);
                    const frame = c.querySelector('.box');
                    const name = c.querySelector('.name');
                    const next = cells[i + 1];
                    const f = frame ? box(frame) : null;

                    // one cell to a row, as wide as the page
                    if (Math.abs(a.left) > 0.5 || Math.abs(a.width - page) > 0.5 || (i > 0 && a.top < box(cells[i - 1]).bottom - 0.5)) bad.rows.push(slug);

                    // the title: shown, the project's own, 16px under its picture and 44px before the next one
                    // (22px under it in its own cell, 22px over the next picture in the next), so nearer to its own
                    const n = name ? box(name) : null;
                    const first = next ? next.querySelector('.box') ?? next.querySelector('.name') : null;
                    const after = first ? box(first).top - n?.bottom : null;
                    const under = f ? n?.top - f.bottom : null;
                    const why = [];
                    if (!name || name.getClientRects().length === 0 || getComputedStyle(name).visibility !== 'visible' || n.height < 18) why.push('not shown');
                    else {
                        if (name.textContent !== titles[slug]) why.push(`reads "${name.textContent}"`);
                        if (n.top < a.top - 0.5 || n.bottom > a.bottom + 0.5) why.push('outside its cell');
                        if (under !== null && !(under > 0 && Math.abs(under - fit.under) < 0.5)) why.push(`${under.toFixed(2)}px under its picture, not ${fit.under}`);
                        if (after !== null && !(after > 0 && Math.abs(after - 2 * fit.pad) < 0.5)) why.push(`${after.toFixed(2)}px before the next, not ${2 * fit.pad}`);
                        if (Math.abs(a.bottom - n.bottom - fit.pad) > 0.5) why.push(`${(a.bottom - n.bottom).toFixed(2)}px over its cell's end, not ${fit.pad}`);
                        if (under !== null && after !== null && !(under < after)) why.push('nearer to the next picture than to its own');
                        if (n.width > page * fit.name + 0.5 || Math.abs((n.left + n.right) / 2 - page / 2) > 0.5) why.push(`not centred within ${fit.name * 100}% of the page`);
                        if (getComputedStyle(name).color !== caption) why.push(`${getComputedStyle(name).color}, not the caption colour`);
                    }
                    if (why.length) bad.titles.push(`${slug}: ${why.join(', ')}`);

                    // the thumbnail: whole, centred, without a border, with the shadow, as large as fits the page's
                    // width less 124px and 132% of that width in height: one of the two exactly; 22px under its cell's top
                    if (frame) {
                        const s = getComputedStyle(frame);
                        const img = frame.querySelector('img');
                        const im = box(img);
                        const limit = { width: page - fit.side, height: page * fit.height };
                        const wrong = [];
                        if (Math.abs(f.width / f.height - img.getAttribute('width') / img.getAttribute('height')) > 0.01
                            || Math.abs(im.width - f.width) > 0.5 || Math.abs(im.height - f.height) > 0.5) wrong.push('cropped, or not filling its box');
                        if (getComputedStyle(img).objectFit !== 'fill') wrong.push(`object-fit: ${getComputedStyle(img).objectFit}`);
                        bad.sized.push({ name: slug, width: f.width, sizes: [img.getAttribute('sizes'), frame.querySelector('source')?.getAttribute('sizes') ?? null] });
                        if (!['Top', 'Right', 'Bottom', 'Left'].every(k => s[`border${k}Width`] === '0px')) wrong.push(`a border (${s.borderTopWidth})`);
                        if (s.boxShadow !== shadow) wrong.push(`shadow ${s.boxShadow}`);
                        if (Math.abs((f.left + f.right) / 2 - page / 2) > 0.5) wrong.push('not centred');
                        if (f.width > limit.width + exact || f.height > limit.height + exact) wrong.push('too large');
                        if (Math.abs(f.width - limit.width) > exact && Math.abs(f.height - limit.height) > exact) wrong.push(`neither side on its limit (${f.width} × ${f.height} in ${limit.width} × ${limit.height})`);
                        if (Math.abs(f.top - a.top - fit.pad) > 0.5 || f.bottom > a.bottom + 0.5) wrong.push(`${(f.top - a.top).toFixed(2)}px under its cell's top, not ${fit.pad}`);
                        if (wrong.length) bad.thumbs.push(`${slug}: ${wrong.join(', ')}`);
                    }
                });
                const index = document.querySelector('project-index .index');
                const list = box(index);
                const ls = getComputedStyle(index);
                const last = cells.length ? box(cells[cells.length - 1]) : null;
                const head = document.querySelector('project-index .head');
                return {
                    ...bad,
                    cells: cells.map(c => c.dataset.slug),
                    list: rows.map(r => r.dataset.slug),
                    under: !last || list.top >= last.bottom - 0.5,
                    scroll: document.documentElement.scrollWidth - page,
                    vw: innerWidth,
                    vh: innerHeight,
                    page,
                    // the list's frame: 32px under the grid, 16px from either edge of the page, a thin line over it and
                    // no other border, its first row 20px under the line, 48px after its last row, where the page ends;
                    // a row as wide as the list (no side padding) and at least 28px tall
                    frame: {
                        left: list.left,
                        right: list.right,
                        gap: last ? list.top - last.bottom : null,
                        rule: `${ls.borderTopWidth} ${ls.borderTopStyle} ${ls.borderTopColor}`,
                        wanted: rule,
                        others: [ls.borderRightWidth, ls.borderBottomWidth, ls.borderLeftWidth].join(' '),
                        first: rows.length ? box(rows[0]).top - list.top - parseFloat(ls.borderTopWidth) : null,
                        after: rows.length ? list.bottom - box(rows.at(-1)).bottom : null,
                        end: document.documentElement.scrollHeight - (list.bottom + scrollY),
                        rows: rows.filter((r) => { const b = box(r); return Math.abs(b.left - list.left) > 0.5 || Math.abs(b.right - list.right) > 0.5 || b.height < 28 - 0.05 || parseFloat(getComputedStyle(r).paddingLeft) + parseFloat(getComputedStyle(r).paddingRight) > 0; }).map(r => r.dataset.slug),
                        shortest: Math.min(...rows.map(r => box(r).height)),
                        words: Boolean(head) && head.getClientRects().length === 0 && getComputedStyle(document.querySelector('project-index .images'), '::before').content === 'none',
                    },
                    // every row's date and title, the titles under the thumbnails, and the page's own type
                    type: rows.map(r => ({ slug: r.dataset.slug, set: [r.querySelector('.years'), r.querySelector('.title')].map(el => `${getComputedStyle(el).fontWeight} ${getComputedStyle(el).fontSize}`).join(' | ') })),
                    names: [...new Set(cells.map(c => `${getComputedStyle(c.querySelector('.name')).fontWeight} ${getComputedStyle(c.querySelector('.name')).fontSize}`))],
                    body: [getComputedStyle(document.body).fontSize, getComputedStyle(document.body).lineHeight, getComputedStyle(document.body).fontWeight].join(' / '),
                };
            }, { titles, shadow: SHADOW, exact: EXACT, fit: HOME_PHONE, line: '0.67px' });
            // What is off in the list's frame, or ''.
            const frameOff = (m) => {
                const f = m.frame;
                const near = (a, b) => a !== null && Math.abs(a - b) <= 0.5;
                const off = [];
                if (!near(f.left, 16) || !near(f.right, m.page - 16)) off.push(`the list from ${f.left} to ${f.right}`);
                if (!near(f.gap, 32)) off.push(`${f.gap}px under the grid, not 32`);
                if (f.rule !== f.wanted || f.others !== '0px 0px 0px') off.push(`its line ${f.rule} (wanted ${f.wanted}), other borders ${f.others}`);
                if (!near(f.first, 20) || !near(f.after, 48) || !near(f.end, 0)) off.push(`the first row ${f.first}px under the line, ${f.after}px after the last, the page ${f.end}px longer`);
                if (f.rows.length || !near(f.shortest, 28)) off.push(`${f.rows.length} rows not as wide as the list or under 28px (${f.rows.slice(0, 3).join(', ')}); the shortest ${f.shortest}px`);
                if (!f.words) off.push('the columns\' strips or their words show');
                return off.join('; ');
            };
            // The first project with a title made longer, a word at a time, until it takes three lines under its
            // thumbnail (through the component's own state, as a title typed in the CMS would arrive): the
            // title's box and its lines; then the state as it was, and whether the cell is as it was.
            const longName = () => page.evaluate(() => {
                const el = document.querySelector('project-index');
                const all = el.state.projects;
                const name = () => document.querySelector(`#cell-${all[0].slug} .name`);
                const cell = () => { const b = document.querySelector(`#cell-${all[0].slug}`).getBoundingClientRect(); return [b.width, b.height, name().textContent].join(' / '); };
                const linesOf = (node) => {
                    const range = document.createRange();
                    range.selectNodeContents(node);
                    const rows = new Map();
                    for (const r of [...range.getClientRects()].filter(r => r.width > 0)) {
                        const key = Math.round((r.top + r.bottom) / 2);
                        const row = [...rows.keys()].find(k => Math.abs(k - key) <= 3) ?? key;
                        const at = rows.get(row) ?? { left: Infinity, right: -Infinity };
                        rows.set(row, { left: Math.min(at.left, r.left), right: Math.max(at.right, r.right) });
                    }
                    return [...rows].sort((a, b) => a[0] - b[0]).map(([, ends]) => ends);
                };
                const before = cell();
                let { title } = all[0];
                let added = 0;
                for (; added < 400 && linesOf(name()).length < 3; added++) {
                    title += ' and on';
                    el.setState({ projects: all.map((p, k) => (k === 0 ? { ...p, title } : p)) });
                }
                const b = name().getBoundingClientRect();
                const got = { slug: all[0].slug, added, page: document.documentElement.clientWidth, width: b.width, left: b.left, right: b.right, height: b.height, lines: linesOf(name()) };
                el.setState({ projects: all });
                return { ...got, back: cell() === before };
            });
            const want = JSON.stringify(published.map(p => p.data.slug).sort());
            for (const [width, height] of [[390, 844], [360, 740], [719, 900]]) {
                await open(width, height);
                if (width === 390) {
                    const first = await page.evaluate(() => window.__mutations());
                    check('7. zero mutations on first render at 390px: /', first.length === 0, first.slice(0, 5).join('; '));
                    const forced = await page.evaluate(() => { document.querySelector('project-index').render(); return window.__mutations(); });
                    check('7. zero mutations on el.render() at 390px: /', forced.length === 0, forced.slice(0, 5).join('; '));
                }
                const m = await phone();
                const at = `at ${width}×${height}`;
                check(`7. ${at} one cell to a row, each as wide as the page, the list under the grid, no horizontal scroll`, m.rows.length === 0 && m.under && m.scroll <= 0 && JSON.stringify([...m.cells].sort()) === want, `${m.rows.slice(0, 5).join(', ')} under=${m.under} scroll=${m.scroll} cells=${m.cells.length}`);
                check(`7. ${at} every project's title shows under its thumbnail, in the caption colour, centred within 88% of the page: 16px under its own picture, 44px before the next`, m.titles.length === 0 && m.cells.length === published.length, m.titles.slice(0, 5).join(' | '));
                check(`7. ${at} every thumbnail is whole, centred, without a border, with the shadow, filling its box edge to edge, and as large as fits the page's width less 124px and 132% of that width in height: the side that limits it is exactly on its limit`, m.thumbs.length === 0, m.thumbs.slice(0, 5).join(' | '));
                {
                    const off = sizesOff(m.sized, m.vw, m.vh);
                    check(`7. ${at} every thumbnail's sizes attribute gives the width it is shown at, to the pixel`, m.sized.length > 0 && off.length === 0, off.slice(0, 3).join(' | '));
                }
                {
                    // Both limits, whatever the covers of the content are: a picture of 3 : 1 is the page less 124px
                    // wide, one of 1 : 3 is 132% of the page's width tall, and the build's `sizes` says those widths.
                    const wide = await reshaped(page, 3);
                    const tall = await reshaped(page, 0.3333);
                    check(`7. ${at} a thumbnail of 3 : 1 is limited by the page's width less 124px and one of 1 : 3 by its height, 132% of the page's width, each centred, and the build's sizes for such pictures gives those widths to the pixel`,
                        Math.abs(wide.width - (wide.page - HOME_PHONE.side)) <= EXACT && Math.abs(wide.height - wide.width / 3) <= 0.5 && wide.off < 0.5 && Math.abs(wide.sizes - wide.width) <= 1
                        && Math.abs(tall.height - tall.page * HOME_PHONE.height) <= EXACT && Math.abs(tall.width - tall.height * 0.3333) <= 0.5 && tall.off < 0.5 && Math.abs(tall.sizes - tall.width) <= 1,
                        JSON.stringify({ wide, tall }));
                }
                check(`7. ${at} the list lies 32px under the grid, 16px from either edge of the page, under a thin line (0.67px in the line colour, as the browser draws it) and no other: its first row 20px under the line, every row as wide as the list and at least 28px tall, 48px after the last row; the columns' strips and their two words do not show`,
                    frameOff(m) === '', frameOff(m));
                {
                    const off = m.type.filter(r => r.set !== `300 ${HOME_TYPE.narrow} | ${subs.has(r.slug) ? 300 : 700} ${HOME_TYPE.narrow}`);
                    check(`7. ${at} the type is 14.5px on an 18px line, Light; in the list every date is Light (300), every title Bold (700) and a sub-project's title Light (300); under the thumbnails every title is Light`,
                        m.body === HOME_BODY.narrow && m.type.length === published.length && off.length === 0 && m.names.length === 1 && m.names[0] === `300 ${HOME_TYPE.narrow}`, `body ${m.body}; rows ${off.slice(0, 3).map(r => `${r.slug}: ${r.set}`).join(' ; ')}; under the thumbnails ${m.names.join(', ')}`);
                }
                {
                    // The limit of a title under its thumbnail, 88% of the page: at these widths no title of the
                    // content is that long (the widest is under 300px), so the limit is tried on a made-up one, the
                    // first project's own with words added until it takes three lines, through the component's
                    // own state (and the state is put back). Its box is then exactly as wide as it may be, centred,
                    // its lines inside it, 18px each.
                    const long = await longName();
                    const limit = long.page * HOME_PHONE.name;
                    check(`7. ${at} a title too long for one line under its thumbnail (made up: the first project's with "and on" added ${long.added} times, ${long.lines.length} lines) is as wide as 88% of the page and no wider, centred, its lines inside that and 18px each; with its own title back, the cell is as it was`,
                        long.lines.length >= 3 && Math.abs(long.width - limit) <= 0.5 && Math.abs((long.left + long.right) / 2 - long.page / 2) <= 0.5 && Math.abs(long.height - long.lines.length * 18) <= 0.5
                        && long.lines.every(l => l.left >= long.left - 0.5 && l.right <= long.right + 0.5 && Math.abs((l.left + l.right) / 2 - long.page / 2) <= 1) && long.back,
                        `${long.slug}: ${long.width}px wide in a page of ${long.page}px (88% is ${limit}px), from ${long.left} to ${long.right}, ${long.height}px tall; lines ${long.lines.map(l => `${l.left.toFixed(1)} to ${l.right.toFixed(1)}`).join(', ')}; put back: ${long.back}`);
                }
            }

            // The title under a thumbnail is in the page's own type (Light, the list's size and line), in the caption
            // colour, where a main project's title in the list is Bold in the text colour; pointing at the thumbnail
            // or focusing it turns both the link colour.
            // The first cell: it is on screen, so neither pointing at it nor focusing it scrolls the page under the pointer.
            await open(390, 844);
            const slug = await page.evaluate(() => document.querySelector('project-index .cell').dataset.slug);
            const type = await page.evaluate((slug) => {
                const pick = (el) => { const s = getComputedStyle(el); return [s.fontFamily, s.fontWeight, s.fontSize, s.lineHeight, s.color].join(' / '); };
                const cell = document.querySelector(`#cell-${slug}`);
                const probe = document.createElement('i');
                probe.style.cssText = 'position: absolute; color: var(--caption);';
                document.body.append(probe);
                const caption = pick(probe);
                probe.style.color = 'var(--link)';
                const link = getComputedStyle(probe).color;
                probe.remove();
                window.__mutations?.();
                return {
                    name: pick(cell.querySelector('.name')),
                    caption,
                    link,
                    title: pick(document.querySelector(`#row-${slug} .title`)),
                    body: pick(document.body),
                    align: getComputedStyle(cell.querySelector('.name')).textAlign,
                    wrap: getComputedStyle(cell.querySelector('.name')).textWrapStyle ?? getComputedStyle(cell.querySelector('.name')).textWrap,
                    line: getComputedStyle(cell).textDecorationLine,
                };
            }, slug);
            check('7. the title under a thumbnail is in the page\'s type (Fluxisch Else Light, 14.5px on an 18px line) in the caption colour, centred, its lines balanced, not underlined; the list\'s title is Bold in the text colour',
                type.name === type.caption && type.name.split(' / ').slice(0, 4).join() === type.body.split(' / ').slice(0, 4).join() && type.name.includes(` / 300 / ${HOME_TYPE.narrow} / 18px / `) && /Fluxisch Else/.test(type.name)
                && type.title === type.body.replace(' / 300 / ', ' / 700 / ') && type.align === 'center' && /balance/.test(type.wrap) && type.line === 'none', JSON.stringify(type));
            const colours = () => page.evaluate((slug) => ({
                name: getComputedStyle(document.querySelector(`#cell-${slug} .name`)).color,
                title: getComputedStyle(document.querySelector(`#row-${slug} .title`)).color,
                on: [...document.querySelectorAll('project-index .row.on')].map(r => r.dataset.slug).join(','),
                cells: [...document.querySelectorAll('project-index .cell.on')].map(r => r.dataset.slug).join(','),
                muts: window.__mutations(),
            }), slug);
            const rest = await colours();
            await page.hover(`#cell-${slug}`);
            await page.waitForTimeout(50);
            const pointed = await colours();
            await away();
            const left = await colours();
            await page.evaluate((slug) => document.querySelector(`#cell-${slug}`).focus({ preventScroll: true }), slug);
            await page.waitForTimeout(50);
            const focused = await colours();
            // The owner, 2 Dec 2026: "why are some frame boxes darker than others?" A thumbnail that keeps focus (it was
            // clicked, or the page came back to it) while another is pointed at is no longer the highlighted one: its title
            // is back in the caption colour and its shadow the usual one, and only the one pointed at shows the highlight.
            const second = await page.evaluate(() => document.querySelectorAll('project-index .cell')[1]?.dataset.slug);
            await page.hover(`#cell-${second}`);
            await page.waitForFunction(([slug, on]) => getComputedStyle(document.querySelector(`#cell-${slug} .box`)).boxShadow === on, [second, SHADOW_ON], { timeout: 3000 }).catch(() => {});
            await page.waitForFunction(([slug, rest]) => getComputedStyle(document.querySelector(`#cell-${slug} .box`)).boxShadow === rest, [slug, SHADOW], { timeout: 3000 }).catch(() => {});
            const stale = await page.evaluate(([slug, second]) => {
                const cells = [...document.querySelectorAll('project-index .cell')];
                const linkish = getComputedStyle(document.querySelector(`#cell-${second} .name`)).color;
                return {
                    focus: document.activeElement?.id === `cell-${slug}`,
                    name: getComputedStyle(document.querySelector(`#cell-${slug} .name`)).color,
                    shadow: getComputedStyle(document.querySelector(`#cell-${slug} .box`)).boxShadow,
                    other: linkish,
                    otherShadow: getComputedStyle(document.querySelector(`#cell-${second} .box`)).boxShadow,
                    named: cells.filter(c => getComputedStyle(c.querySelector('.name')).color === linkish).map(c => c.dataset.slug).join(','),
                    strong: cells.filter(c => getComputedStyle(c.querySelector('.box') ?? c).boxShadow.includes('8px 2px')).map(c => c.dataset.slug).join(','),
                    cells: cells.filter(c => c.classList.contains('on')).map(c => c.dataset.slug).join(','),
                };
            }, [slug, second]);
            await page.evaluate(() => document.activeElement.blur());
            await away();
            check('7. a thumbnail that keeps focus while another is pointed at is not highlighted: its title is back in the caption colour and its shadow the usual one; only the thumbnail pointed at has the link colour and the stronger shadow',
                stale.focus && stale.name === type.caption.split(' / ').at(-1) && stale.shadow === SHADOW && stale.other === type.link && stale.otherShadow === SHADOW_ON
                && stale.named === second && stale.strong === second && stale.cells === second, JSON.stringify({ ...stale, slug, second }));
            check('7. pointing at a thumbnail or focusing it turns its title the link colour, highlights its row and its own cell, and touches nothing else',
                rest.name !== rest.title && rest.on === '' && rest.cells === ''
                && pointed.name === type.link && pointed.name === pointed.title && pointed.on === slug && pointed.cells === slug
                && left.name === rest.name && left.title === rest.title && left.on === '' && left.cells === ''
                && focused.name === pointed.name && focused.on === slug && focused.cells === slug
                && [pointed.muts, left.muts].every(muts => muts.includes('attributes LI [class]') && muts.includes('attributes A [class]'))
                && [...pointed.muts, ...left.muts, ...focused.muts].every(m => m === 'attributes LI [class]' || m === 'attributes A [class]'),
                JSON.stringify({ rest: [rest.name, rest.title], pointed: [pointed.name, pointed.title], left: left.name, focused: focused.name, on: [pointed.on, focused.on], cells: [pointed.cells, focused.cells], link: type.link, muts: [...pointed.muts, ...left.muts, ...focused.muts].slice(0, 6) }));

            // A tag clicked on a phone: the grid and the list show the same projects, and the survivors are the same nodes.
            await open(390, 844);
            await page.evaluate(() => {
                window.__before = new Map([...document.querySelectorAll('project-index .row, project-index .cell')].map(e => [e.id, e]));
                window.__mutations();
            });
            await page.click(`project-index .tag[data-tag=${JSON.stringify(tagA)}]`);
            await page.waitForTimeout(50);
            const kept = await page.evaluate(() => {
                const all = [...document.querySelectorAll('project-index .row, project-index .cell')];
                const muts = window.__mutations();
                return {
                    url: location.search,
                    same: all.every(e => window.__before.get(e.id) === e),
                    other: muts.filter(m => !m.startsWith('childList') && !/\[(class|aria-pressed)\]$/.test(m)),
                };
            });
            await away();
            const some = await phone();
            const tag = JSON.stringify(tagged(tagA));
            check(`7. at 390px clicking a tag filters the grid and the list alike (${tagA}), and the morph only removes`,
                kept.url === `?filter=${encodeURIComponent(tagA)}` && JSON.stringify([...some.cells].sort()) === tag && JSON.stringify([...some.list].sort()) === tag && kept.same && kept.other.length === 0,
                `${kept.url} cells=${some.cells.length} rows=${some.list.length} want=${tagged(tagA).length} ${kept.other.slice(0, 5).join('; ')}`);
            check('7. at 390px the filtered grid keeps its layout: one cell to a row, titles under their thumbnails, the list in its frame under them', some.rows.length === 0 && some.titles.length === 0 && some.thumbs.length === 0 && some.under && some.scroll <= 0 && frameOff(some) === '', [...some.rows, ...some.titles, ...some.thumbs, frameOff(some)].slice(0, 5).join(' | '));
            await page.click('project-index .tag.on');
            await page.waitForTimeout(50);
            const again = await page.evaluate(() => ({ url: location.search, cells: document.querySelectorAll('project-index .cell').length, rows: document.querySelectorAll('project-index .row').length }));
            check('7. at 390px clicking the tag again brings every thumbnail and row back', again.url === '' && again.cells === published.length && again.rows === published.length, JSON.stringify(again));

            // Below 720px the grid is above the list, so a filter turned off puts thousands of pixels back above
            // the tag that was tapped: the page follows, and the tag is still where the finger is.
            const stay = await page.evaluate((t) => {
                const tag = [...document.querySelectorAll('project-index .tag')].find(x => x.dataset.tag === t);
                tag.scrollIntoView({ block: 'center', behavior: 'instant' });
                const start = tag.getBoundingClientRect().top;
                tag.click();
                const on = tag.getBoundingClientRect().top;
                tag.click();
                const off = tag.getBoundingClientRect().top;
                return { start: Math.round(start), on: Math.round(on), off: Math.round(off), window: innerHeight, page: document.documentElement.scrollHeight, filter: location.search };
            }, tagA);
            check('7. at 390px a tag tapped on and then off again is still where it was tapped, not a grid\'s height away',
                stay.filter === '' && stay.on >= 0 && stay.on < stay.window && stay.off >= 0 && stay.off < stay.window && (Math.abs(stay.off - stay.on) <= 1 || Math.abs(stay.off - stay.start) <= 1), JSON.stringify(stay));

            // Below 720px the list is as it was before it had columns: a row's title and types are one flow
            // that wraps, the types 15px after the title (or 15px in on a line of their own); the two
            // columns make no box, so nothing is cut or faded, and nothing moves when a row is pointed at.
            // A sub-project's row (20 Nov 2026) is the same flow 20px further in: its types on
            // a line of their own start 15px in from where its title starts, like a main project's (not 15px
            // in from the column's start, 3px left of the title above them), and a second line of a title
            // starts under its first. 320px is here because that is where most types have a line of their own.
            for (const [width, height] of [[320, 568], [390, 844], [719, 900]]) {
                await open(width, height);
                const flow = () => page.evaluate(() => {
                    const px = (v) => parseFloat(v) || 0;
                    return [...document.querySelectorAll('project-index .row')].map((r) => {
                        const titleLines = [...r.querySelector('.title').getClientRects()];
                        const first = titleLines[0];
                        const last = titleLines.at(-1);
                        const tags = r.querySelector('.tags');
                        const tb = tags?.getBoundingClientRect();
                        const ts = tags ? getComputedStyle(tags) : null;
                        // The slanted types' box is wider than their layout by the lean on each side.
                        const lean = tags ? (tb.width - px(ts.width)) / 2 : 0;
                        const beside = tags && tb.top < last.bottom - 1 && tb.bottom > last.top + 1 && tb.left > last.left;
                        const what = r.querySelector('.what');
                        const chevron = getComputedStyle(what, '::before');
                        return {
                            slug: r.dataset.slug,
                            on: r.classList.contains('on'),
                            height: r.getBoundingClientRect().height,
                            boxes: [...r.querySelectorAll('.clip')].filter(c => getComputedStyle(c).display !== 'contents').length,
                            lines: [...r.querySelectorAll('.line')].map(l => { const s = getComputedStyle(l); return `${s.display} ${s.translate} ${px(s.paddingRight)}`; }).join(', '),
                            gap: tags ? tb.left + lean - (beside ? last.right : first.left) : 15,
                            beside,
                            own: Boolean(tags) && !beside,
                            ragged: Math.max(...titleLines.map(l => Math.abs(l.left - first.left))),
                            // The chevron of a row pointed at: how far its middle is under the middle of the title's first line, and its left edge from the title column's.
                            chevron: chevron.content === 'none' ? null : { level: what.getBoundingClientRect().top + px(chevron.top) + px(chevron.height) / 2 - (first.top + first.bottom) / 2, left: px(chevron.left) },
                            tags: tags ? [tb.left, tb.top, tb.width, tb.height].join(' ') : '',
                        };
                    });
                });
                const rows = await flow();
                const boxed = rows.filter(r => r.boxes > 0 || !/^inline none 0(, inline-block none 0)?$/.test(r.lines) || Math.abs(r.gap - 15) > 0.5 || r.ragged > 0.05);
                const wrapped = rows.filter(r => r.height > 28.5).length;
                const alone = rows.filter(r => r.own);
                const aloneKids = alone.filter(r => subs.has(r.slug)).length;
                // Rather a row that takes more than one line: its chevron belongs on the first, where its date and its title are.
                const pointed = rows.find(r => r.tags && r.height > 28.5) ?? rows.find(r => r.tags) ?? rows[0];
                await page.evaluate((slug) => document.querySelector(`#row-${slug}`).scrollIntoView({ block: 'center', behavior: 'instant' }), pointed.slug);
                const before = (await flow()).find(r => r.slug === pointed.slug);
                await page.hover(`#row-${pointed.slug} .years`);
                await page.waitForFunction((slug) => document.querySelector(`#row-${slug}`).classList.contains('on'), pointed.slug, { timeout: 5000 }).catch(() => {});
                await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
                const during = (await flow()).find(r => r.slug === pointed.slug);
                await away();
                check(`7. at ${width}×${height} the list has no columns: a row's types follow its title in the same flow, 15px after it, or on a line of their own 15px in from where the title starts (${alone.length} rows, ${aloneKids} of them sub-projects', whose title starts 20px in), and every line of a title starts under its first; all wrap as they need (${wrapped} of ${rows.length} rows take more than one line); nothing is cut, and nothing moves when a row is pointed at, whose chevron is on the first line of its title, 14px left of the title's column (${pointed.slug}, ${Math.round((pointed.height - 10) / 18)} line${pointed.height > 28.5 ? 's' : ''})`,
                    rows.length === published.length && boxed.length === 0 && during.on && during.tags === before.tags && before.chevron === null && during.chevron !== null && Math.abs(during.chevron.level) <= 1 && Math.abs(during.chevron.left + 27.2) <= 0.01,
                    `chevron ${JSON.stringify(during.chevron)}; ${boxed.slice(0, 3).map(r => `${r.slug}: ${r.boxes} boxes, ${r.lines}, gap ${r.gap.toFixed(2)}${r.own ? ' on a line of their own' : ''}, title lines ${r.ragged.toFixed(2)}px apart`).join('; ')} pointed: ${before.tags} → ${during.tags}`);
            }
        }

        // 4. 390px, and on the way through every route: the type, and the pictures' boxes (the grid's `.box`,
        // a project page's `.frame`; every one in the HTML, shown or not): no border, the shadow.
        await page.setViewportSize({ width: 390, height: 844 });
        const wide = [];
        const type = [];
        const boxes = [];
        const homeType = [];
        let pictures = 0;
        let captions = 0;
        let judged = 0;
        // The sizes of text (font-size / line-height) a page of each kind may show at 390px, a caption's apart, from the measures
        // each kind is held to in its own checks: a project page (pageOf: the title and "back", the description and the two
        // words, the facts on their 1.42 line), a page of text (the same header, sheetOf), the 404 page (the body's own type).
        // The home page's two routes have their own branch below. Nothing for a route of any other kind.
        const typeAt390 = (path) => {
            const bare = (t) => t.replace(/ \/ \d+$/, '');
            const h = pageOf(390);
            if (/^\/projects\/[^/]+\/$/.test(path)) return { text: [h.title, h.back, h.text, h.facts].map(bare), caption: [bare(h.caption)] };
            if (SHEET_PAGES.some(sh => path === `/${sh.name}/`)) return { text: [h.title, h.back, sheetOf(390).text].map(bare), caption: [bare(sheetOf(390).caption)] };
            if (path === '/404.html') return { text: [bare(plainType(390))], caption: [] };
            return null;
        };
        for (const path of routes) {
            await page.goto(base + path);
            await page.waitForTimeout(30);
            await shadowsAtRest(page);
            const w = await page.evaluate(() => document.documentElement.scrollWidth);
            if (w > 390) wide.push(`${path} (${w}px)`);
            const look = await page.evaluate((shadow) => {
                const set = (el) => { const s = getComputedStyle(el); return [s.fontSize, s.lineHeight, s.fontWeight].join(' / '); };
                const all = [...document.querySelectorAll('picture, project-index .box, project-slides .frame')];
                return {
                    body: set(document.body),
                    // Every size of text that shows, a caption's apart (a photo's, or the one under the picture of a page of
                    // text): a caption is no other size than its own, and one that followed the text's size is as wrong as
                    // text that is not its own.
                    sizes: [...new Set([...document.querySelectorAll('body *')].filter(el => el.getClientRects().length && [...el.childNodes].some(n => n.nodeType === 3 && n.data.trim()) && !el.closest('.visually-hidden'))
                        .map(el => `${el.matches('.caption, .caption *, figcaption, figcaption *') ? 'caption' : 'text'} ${getComputedStyle(el).fontSize} / ${getComputedStyle(el).lineHeight}`))],
                    captions: [...document.querySelectorAll('.caption, figcaption')].filter(el => el.getClientRects().length && el.textContent.trim()).length,
                    count: new Set(all).size,
                    wrong: [...new Set(all)].map((el) => {
                        const s = getComputedStyle(el);
                        const border = ['Top', 'Right', 'Bottom', 'Left'].map(k => s[`border${k}Width`]).join(' ');
                        // A box has its picture's proportions, and the picture is stretched over all of it (`fill`): a resized
                        // file is a fraction of a pixel off those proportions, and `contain` then left a line of the ground
                        // colour between the picture and its shadow. Only a picture whose size the build could not read
                        // (no `width`; none today) is `contain` in a 3 : 2 box.
                        const img = el.querySelector('img');
                        const fit = img ? getComputedStyle(img).objectFit : '';
                        return border !== '0px 0px 0px 0px' ? `a border (${border})` : s.boxShadow !== shadow ? `shadow ${s.boxShadow}`
                            : fit !== (img?.getAttribute('width') ? 'fill' : 'contain') ? `object-fit: ${fit}` : '';
                    }).filter(Boolean),
                };
            }, SHADOW);
            if (HOME_ROUTES.includes(path)) {
                // The home page has its own sizes (the redesign of 26 Nov 2026): every text that shows at 390px is the
                // body's 14.5px on an 18px line, the intro too since the owner asked for it at the page's size (it
                // was 17.5px on a 21px line; it is there to be measured unless the field is empty).
                const sizes = await page.evaluate(() => [...new Set([...document.querySelectorAll('body *')].filter(el => el.getClientRects().length && [...el.childNodes].some(n => n.nodeType === 3 && n.data.trim()) && !el.closest('.visually-hidden'))
                    .map(el => `${el.closest('.site-head') ? 'intro' : el.localName} ${getComputedStyle(el).fontSize} / ${getComputedStyle(el).lineHeight}`))]);
                const strange = sizes.filter(t => (t.startsWith('intro ') ? t !== `intro ${HOME_INTRO.narrow.split(' / ').slice(0, 2).join(' / ')}` : !t.endsWith(` ${HOME_BODY.narrow.split(' / ').slice(0, 2).join(' / ')}`)));
                if (look.body !== HOME_BODY.narrow || strange.length || (homeIntro.length > 0 && !sizes.some(t => t.startsWith('intro ')))) homeType.push(`${path}: body ${look.body}${strange.length ? `; ${strange.slice(0, 3).join(', ')}` : ''}`);
            } else {
                // Every other route: its kind of page has its own sizes (typeAt390 below), and a route of a kind that has none is reported.
                const own = typeAt390(path);
                const strange = own ? look.sizes.filter((t) => { const [kind, ...size] = t.split(' '); return !own[kind].includes(size.join(' ')); }) : [];
                if (own) judged++;
                if (!own) type.push(`${path}: a kind of page this check knows no type for`);
                else if (look.body !== plainType(390) || strange.length) type.push(`${path}: body ${look.body}${strange.length ? `; ${strange.slice(0, 3).join(', ')}` : ''}`);
            }
            pictures += look.count;
            captions += look.captions;
            if (look.wrong.length) boxes.push(`${path}: ${look.wrong.length} of ${look.count}, ${look.wrong[0]}`);
        }
        // (Until the redesign of 26 Nov 2026 one type held on every route, 13px on a 16px line, and one check said so. Each kind
        // of page has had its own sizes since, and that check, with every route taken out of it one track at a time, judged
        // none and still reported "ok" for the old sizes. It now holds every route to its own kind's sizes; the checks of each
        // kind say which element has which, at every width.)
        check('4. no horizontal scroll at 390px on any route', wide.length === 0, wide.join(', '));
        check('the type on the home page at 390px is 14.5px on an 18px line, Light, the intro like the rest, and nothing is any other size (/ and /projects/)', homeType.length === 0, homeType.join(' | '));
        {
            const [h, t] = [pageOf(390), sheetOf(390)];
            const bare = (v) => v.replace(/ \/ \d+$/, '');
            check(`the type on every other route at 390px is its kind of page's own and nothing else: on a project page ${bare(h.text)} (the facts on a ${h.facts.split(' / ')[1]} line) and captions ${bare(h.caption)}; on a page of text ${bare(t.text)} and captions ${bare(t.caption)}; on the 404 page ${bare(plainType(390))} (${judged} routes, ${captions} captions on screen)`,
                type.length === 0 && captions > 0 && judged === routes.length - HOME_ROUTES.length, type.slice(0, 4).join(' | ') || (!captions ? 'no caption on screen on any route' : judged === routes.length - HOME_ROUTES.length ? '' : `${judged} of ${routes.length - HOME_ROUTES.length} routes were judged`));
        }
        check(`no picture on any route has a border, every one has the shadow and is stretched over its whole box (object-fit: fill): the ${pictures} thumbnails and project photos`, pictures > 0 && boxes.length === 0, boxes.slice(0, 4).join(' | '));

        // 6. the intro (the redesign of 26 Nov 2026; Fluxisch Else Light by the owner's word of that day). In
        // the link colour, its links in the text colour, underlined 1px thick 3px under the text, not Bold,
        // the link colour when pointed at. From 720px: one running paragraph, the body's 12.5px on an 18px line, set left,
        // from 44px to at most 44px before the page's right edge, 34px under the top; the header is that, the
        // paragraph's lines and 12px (82px with two lines). Below 720px: the body's 14.5px on an 18px line, every line of
        // the field a block of its own, 12px apart, its lines centred in the page between 30px margins,
        // 52px under the top and 30px over the grid. The lines are counted in the page: where one breaks is
        // the font's matter. At both addresses of the home page.
        // What the text is, is the owner's: how many parts it has, how many lines they take at a width and
        // whether there is a link in it are read from the field and from the page, never expected, and with
        // the field empty the header is its padding. So that every rule is tried all the same, the page is
        // then measured again with a made-up text in the intro's place (HOME_MADE_INTRO: four parts, two
        // links), made as long as each case asks: from 720px in one to four lines, below with a part of
        // two or three lines.
        const intro = [];
        const introSeen = { lines: new Set(), wide: new Set(), narrow: new Set() };
        const ownLinks = homeParts.flatMap(homePartLinks).length;
        const madeLinks = HOME_MADE_INTRO.join('').split('<a ').length - 1;
        // The made-up text in place of the page's own, its second part made longer a word at a time until the
        // paragraph (from 720px, where the parts run on) or that part (below, where it is a block of its own)
        // takes `lines` lines; the lines it then takes.
        const stage = (lines) => page.evaluate(({ parts, lines }) => {
            const head = document.querySelector('.site-head');
            let p = head.querySelector('p');
            if (!p) { p = document.createElement('p'); head.append(p); }
            p.innerHTML = parts.map(h => `<span class="l">${h}</span>`).join(' ');
            const grown = p.querySelectorAll('.l')[1];
            const count = (el) => { const range = document.createRange(); range.selectNodeContents(el); return new Set([...range.getClientRects()].filter(r => r.width > 0).map(r => Math.round((r.top + r.bottom) / 2 / parseFloat(getComputedStyle(el).lineHeight)))).size; };
            const taken = () => count(getComputedStyle(grown).display === 'block' ? grown : p);
            for (let n = 0; n < 3000 && taken() < lines; n++) grown.textContent += ' more';
            return taken();
        }, { parts: HOME_MADE_INTRO, lines });
        const read = () => page.evaluate(() => {
            const box = (el) => { const b = el.getBoundingClientRect(); return { left: b.left, right: b.right, top: b.top, bottom: b.bottom, height: b.height }; };
            const head = document.querySelector('.site-head');
            const p = head.querySelector('p');
            const hs = getComputedStyle(head);
            const ps = getComputedStyle(p ?? head);
            const parts = p ? [...p.querySelectorAll('.l')] : [];
            // The boxes of a piece of text (a text node, or a part of one), one to a line it is on, as the layout
            // has them. Slanted text (a *title* typed in the field: an inline-block with a skew, as everywhere on
            // the site) leans over its own ends by half its height times the skew, and the browser gives its
            // box with that lean (0.79px either side at 15px); it is taken back here, so that a line which
            // starts or ends with a slanted word is measured where it stands, to the same half pixel as any other.
            const boxesOf = (node, from = 0, to = node.data.length) => {
                let skew = 0;
                for (let up = node.parentElement; up && up !== head; up = up.parentElement) {
                    const t = getComputedStyle(up).transform;
                    if (t && t !== 'none') skew += Math.abs(new DOMMatrixReadOnly(t).c);
                }
                const range = document.createRange();
                range.setStart(node, from);
                range.setEnd(node, to);
                return [...range.getClientRects()].filter(r => r.width > 0).map(r => ({ left: r.left + skew * r.height / 2, right: r.right - skew * r.height / 2, middle: (r.top + r.bottom) / 2 }));
            };
            // The lines of some text: each as its left and right ends and its middle, top to bottom.
            const linesOf = (el) => {
                const rows = new Map();
                const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
                for (let node = walker.nextNode(); node; node = walker.nextNode()) {
                    for (const r of boxesOf(node)) {
                        const key = Math.round(r.middle);
                        const row = [...rows.keys()].find(k => Math.abs(k - key) <= 3) ?? key;
                        const at = rows.get(row) ?? { left: Infinity, right: -Infinity };
                        rows.set(row, { left: Math.min(at.left, r.left), right: Math.max(at.right, r.right) });
                    }
                }
                return [...rows].sort((a, b) => a[0] - b[0]).map(([middle, ends]) => ({ middle, ...ends }));
            };
            const lines = p ? linesOf(p) : [];
            // The words of the paragraph in reading order: a word is what stands between two white spaces,
            // whatever elements it runs through (a link and the full stop after it are one word), since a line
            // can only end at a space. Each with its part, the line it starts on and the one it ends on (a
            // word the browser broke in itself, at a hyphen, is on two), its ends on the first of them and
            // its right end on the last.
            const words = [];
            if (p) {
                const lineAt = (middle) => lines.findIndex(l => Math.abs(l.middle - middle) <= 3);
                const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
                let open = null;
                for (let node = walker.nextNode(); node; node = walker.nextNode()) {
                    for (const m of node.data.matchAll(/[^ \t\n\r\f]+|[ \t\n\r\f]+/g)) {
                        if (/^[ \t\n\r\f]/.test(m[0])) { open = null; continue; }
                        const rects = boxesOf(node, m.index, m.index + m[0].length).map(r => ({ left: r.left, right: r.right, line: lineAt(r.middle) }));
                        if (!rects.length) continue;
                        if (!open) { open = { text: '', part: parts.indexOf(node.parentElement.closest('.l')), rects: [] }; words.push(open); }
                        open.text += m[0];
                        open.rects.push(...rects);
                    }
                }
            }
            // The link colour as the browser gives it back, and a space of the intro's type.
            const probe = document.createElement('i');
            probe.style.cssText = 'position: absolute; visibility: hidden; white-space: pre; color: var(--link);';
            probe.textContent = ' ';
            head.append(probe);
            const link = getComputedStyle(probe).color;
            const space = probe.getBoundingClientRect().width;
            probe.remove();
            const a = head.querySelector('a');
            return {
                page: document.documentElement.clientWidth,
                head: box(head),
                main: document.querySelector('main').getBoundingClientRect().top,
                type: [hs.fontSize, hs.lineHeight, hs.fontWeight].join(' / '),
                face: hs.fontFamily,
                colour: hs.color,
                link,
                ink: getComputedStyle(document.body).color,
                align: hs.textAlign,
                wrap: ps.textWrapStyle ?? ps.textWrap,
                padding: [hs.paddingTop, hs.paddingRight, hs.paddingBottom, hs.paddingLeft].join(' '),
                paragraphs: head.querySelectorAll('p').length,
                lines,
                space,
                words: words.map((w) => {
                    const [from, to] = [w.rects[0].line, w.rects.at(-1).line];
                    const on = (line) => w.rects.filter(r => r.line === line);
                    return { text: w.text, part: w.part, line: from, end: to, left: Math.min(...on(from).map(r => r.left)), right: Math.max(...on(from).map(r => r.right)), endRight: Math.max(...on(to).map(r => r.right)) };
                }),
                parts: parts.map(l => ({ display: getComputedStyle(l).display, wrap: getComputedStyle(l).textWrapStyle ?? getComputedStyle(l).textWrap, ...box(l), lines: linesOf(l) })),
                // A link's own look. Its weight is the text's, Light: the link adds none (until 26 Nov 2026 it made the
                // name Bold). One typed inside **bold** is Bold by that, which is the owner's doing and not the link's.
                links: [...head.querySelectorAll('a')].map((el) => { const s = getComputedStyle(el); return [s.color, el.closest('strong, b') ? 'in bold' : s.fontWeight, s.textDecorationLine, s.textDecorationThickness, s.textUnderlineOffset].join(' '); }),
                hover: a ? getComputedStyle(a).color : '',
                loaded: [...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/["']/g, '')))].sort().join(', '),
            };
        });
        const INTRO_AT = [[320, '/'], [390, '/'], [390, '/projects/'], [719, '/'], [720, '/'], [807, '/'], [1024, '/'], [1366, '/'], [1366, '/projects/'], [1920, '/']];
        // [width, lines]: from 720px the lines of the whole made-up paragraph, below the lines of its second part.
        const INTRO_MADE = [[320, 3], [390, 3], [719, 2], [720, 1], [720, 3], [1024, 2], [1366, 1], [1366, 4], [1920, 2]];
        for (const [width, path, made] of [...INTRO_AT.map(c => [...c, 0]), ...INTRO_MADE.map(([w, n]) => [w, '/', n])]) {
            await page.setViewportSize({ width, height: 800 });
            await page.mouse.move(1, 700);
            await page.goto(base + path);
            await page.evaluate(() => document.fonts.ready.then(() => true));
            const staged = made ? await stage(made) : 0;
            const m = await read();
            const near = (a, b) => Math.abs(a - b) <= 0.5;
            const off = [];
            const wide = width >= 720;
            const want = made ? { parts: HOME_MADE_INTRO.length, links: madeLinks } : { parts: homeIntro.length, links: ownLinks };
            if (made) (wide ? introSeen.wide : introSeen.narrow).add(staged);
            if (made && staged !== made) off.push(`the made-up text takes ${staged} lines, not ${made}`);
            if (m.parts.length !== want.parts || m.links.length !== want.links || m.paragraphs !== (want.parts ? 1 : 0)) off.push(`${m.paragraphs} paragraph(s) of ${m.parts.length} parts with ${m.links.length} links, not ${want.parts} parts with ${want.links}`);
            if (m.type !== (wide ? HOME_INTRO.wide : HOME_INTRO.narrow) || !/^"?Fluxisch Else/.test(m.face) || m.loaded !== 'Fluxisch Else') off.push(`set ${m.type} in ${m.face} (loaded: ${m.loaded})`);
            if (m.colour !== m.link || m.colour === m.ink) off.push(`colour ${m.colour}`);
            if (m.links.some(l => l !== `${m.ink} 300 underline 1px 3px` && l !== `${m.ink} in bold underline 1px 3px`)) off.push(`links ${[...new Set(m.links)].join(' | ')}`);
            if (m.padding !== (wide ? '34px 44px 12px 44px' : '52px 30px 30px 30px')) off.push(`padding ${m.padding}`);
            if (!near(m.head.bottom, m.main) || !near(m.head.top, 0)) off.push(`the header ends at ${m.head.bottom}, the index starts at ${m.main}`);
            if (wide) {
                if (!made) introSeen.lines.add(m.lines.length);
                // One running paragraph that wraps as plain text does (`text-wrap: wrap`; the `balance` of the
                // phone's blocks would leave every line short of the margin).
                if (!['left', 'start'].includes(m.align) || !/^(auto|wrap)$/.test(m.wrap) || m.parts.some(l => l.display !== 'inline')) off.push(`aligned ${m.align}, text-wrap ${m.wrap}, parts ${m.parts.map(l => l.display).join(' ')}`);
                if (!near(m.head.height, 34 + m.lines.length * HOME_STEP.wide + 12)) off.push(`a header of ${m.head.height}px for ${m.lines.length} line(s)`);
                if (m.lines.some(l => !near(l.left, 44) || l.right > m.page - 44 + 0.5)) off.push(`lines from ${m.lines.map(l => `${l.left} to ${l.right}`).join(', ')}`);
                // And as it lies: a line ends only where the next word has no room left before the right margin,
                // whether that word goes on with the same part or begins the next one. So a part starts in the
                // line the part before it ends in, unless its first word does not fit there. Measured word by
                // word in the page (a word's width and a space's are the layout's own, whatever the system's
                // glyph advances); 2px of room are let pass. A word that is itself broken over two lines is
                // the browser's own break and is not judged.
                m.words.forEach((b, k) => {
                    const a = m.words[k - 1];
                    if (!a || b.line <= a.end || b.line !== b.end) return;
                    const room = m.page - 44 - a.endRight;
                    const need = m.space + b.right - b.left;
                    if (need + 2 <= room) off.push(`${b.part !== a.part ? `part ${b.part + 1} does not go on where part ${a.part + 1} ends: line ${a.end + 1}` : `line ${a.end + 1}`} ends ${room.toFixed(1)}px before the margin, where "${b.text}" (${need.toFixed(1)}px with its space) has room`);
                });
            } else {
                if (m.align !== 'center' || m.parts.some(l => l.display !== 'block' || !/balance/.test(l.wrap))) off.push(`aligned ${m.align}, parts ${m.parts.map(l => `${l.display} ${l.wrap}`).join(', ')}`);
                if (!m.parts.length && !near(m.head.height, 52 + 30)) off.push(`an empty header of ${m.head.height}px`);
                if (m.parts.length && (!near(m.parts[0].top, 52) || !near(m.head.bottom - m.parts.at(-1).bottom, 30))) off.push(`the first part ${m.parts[0].top}px down, the last ${m.head.bottom - m.parts.at(-1).bottom}px over the header's end`);
                m.parts.forEach((l, i) => {
                    if (i > 0 && !near(l.top - m.parts[i - 1].bottom, 12)) off.push(`part ${i + 1} is ${l.top - m.parts[i - 1].bottom}px under part ${i}`);
                    if (!near(l.height, l.lines.length * HOME_STEP.narrow)) off.push(`part ${i + 1}: ${l.lines.length} line(s) in ${l.height}px`);
                    if (l.lines.some(r => Math.abs((r.left + r.right) / 2 - m.page / 2) > 1 || r.left < 30 - 0.5 || r.right > m.page - 30 + 0.5)) off.push(`part ${i + 1} is not centred between the 30px margins: ${l.lines.map(r => `${r.left.toFixed(1)} to ${r.right.toFixed(1)}`).join(', ')}`);
                });
            }
            // Pointed at, a link is the link colour (and the text round it already is). An intro without a link has none to point at.
            if (m.links.length) {
                await page.hover('.site-head a');
                const pointed = (await read()).hover;
                if (pointed !== m.link) off.push(`a link pointed at is ${pointed}`);
            }
            if (off.length) intro.push(`${width}px ${path}${made ? `, the made-up text in ${made} lines` : ''}: ${off.join('; ')}`);
        }
        check(`6. the intro: Fluxisch Else Light in the link colour, its links underlined in the text colour; from 720px one running paragraph at the page's own type size on a more open line (12.5px / 18px) across the page between 44px margins, wrapped as plain text is: a line full before the next begins, a part going on in the line the one before it ends in (as typed: ${[...introSeen.lines].sort().join(', ')} line(s) at 720 to 1920px), the header as tall as its lines; below 720px the page's type there (14.5px / 18px), each of its parts (as typed: ${homeIntro.length}, with ${ownLinks} link(s)) a block of its own, 12px apart, centred and balanced between 30px margins (/ and /projects/); and the same of a made-up text of ${HOME_MADE_INTRO.length} parts with ${madeLinks} links set in its place, in ${[...introSeen.wide].sort().join(', ')} lines from 720px and with a part of ${[...introSeen.narrow].sort().join(', ')} lines below`,
            intro.length === 0, intro.slice(0, 3).join(' | '));

        // console errors on every route
        await page.setViewportSize({ width: 1328, height: 900 });
        for (const path of routes) { await page.goto(base + path); await page.waitForTimeout(30); }
        const real = errorsOn.filter(e => !e.includes('/404.html') || !e.includes('404'));
        check('no console errors or warnings with JavaScript on', real.length === 0, real.slice(0, 5).join(' | '));
        await page.close();
    }

    // JS off
    {
        const context = await browser.newContext({ javaScriptEnabled: false });
        const page = await context.newPage();
        const errs = [];
        page.on('console', m => { if (m.type() === 'error') errs.push(`${page.url()}: ${m.text()}`); });
        page.on('pageerror', e => errs.push(`${page.url()}: ${e.message}`));
        let rowsShown = 0;
        let photosShown = -1;
        let setsShown = [];
        const snaps = {};
        // The photos that show, set by set, and whether each lies under the one before.
        const stacked = () => page.evaluate(() => [...document.querySelectorAll('project-slides')].map((el) => {
            const frames = [...el.querySelectorAll('.slide')].filter(sl => sl.getClientRects().length).map(sl => sl.querySelector('.frame').getBoundingClientRect());
            return { shown: frames.length, under: frames.every((f, i) => i === 0 || f.top >= frames[i - 1].bottom), top: frames[0]?.top ?? 0, bottom: frames.at(-1)?.bottom ?? 0 };
        }));
        for (const path of routes) {
            await page.goto(base + path);
            if (path === '/') rowsShown = await page.evaluate(() => document.querySelectorAll('project-index .row').length);
            if (many && path === `/projects/${many.data.slug}/`) photosShown = await page.evaluate(() => [...document.querySelectorAll('project-slides .slide')].filter(s => s.getClientRects().length).length);
            if (multi && path === `/projects/${multi.data.slug}/`) setsShown = await stacked();
        }
        // The project pages' two layouts without a script (the loop above ran in a window 1280px wide): every photo of
        // every set is on the page, one under the other in set order, each with its caption under it and no chevron;
        // the first is exactly where the script shows it; the information is beside the photos from 900px and after
        // them below. Nothing snaps at any width (since 1 Dec 2026; until then a page whose sets hold one photo each
        // snapped below 900px with a mouse, without a script as with one).
        const plain = [];
        for (const [width, height] of [[390, 844], [1366, 710]]) {
            await page.setViewportSize({ width, height });
            const d = pageOf(width);
            for (const p of [...new Set([many, multi, single, captioned].filter(Boolean))]) {
                await page.goto(`${base}/projects/${p.data.slug}/`);
                const at = await lie(page);
                const sets = await page.evaluate(() => [...document.querySelectorAll('project-slides')].map(el => [...el.querySelectorAll('.slide')].map((sl) => {
                    const r = (x) => { if (!x || !x.getClientRects().length) return null; const b = x.getBoundingClientRect(); return { top: b.top, bottom: b.bottom, left: b.left, right: b.right }; };
                    return { frame: r(sl.querySelector('.frame')), caption: r(sl.querySelector('.caption')), text: sl.querySelector('.caption')?.textContent.replace(/\s+/g, ' ').trim() ?? '', arrows: [...sl.querySelectorAll('.arrow')].filter(a => a.getClientRects().length).length, dots: [...sl.querySelectorAll('.dot')].filter(a => a.getClientRects().length).length };
                })));
                const where = `${p.data.slug} at ${width} × ${height}`;
                const want = setsOf(p);
                if (sets.map(set => set.length).join() !== want.map(set => set.length).join() || sets.flat().some(sl => !sl.frame)) plain.push(`${where}: ${sets.map(set => set.filter(sl => sl.frame).length).join(' + ')} photos show, of ${want.map(set => set.length).join(' + ')}`);
                const flat = sets.flat().filter(sl => sl.frame);
                if (flat.some((sl, i) => i > 0 && sl.frame.top < (flat[i - 1].caption ?? flat[i - 1].frame).bottom - 0.5)) plain.push(`${where}: a photo is not under the one before and its caption`);
                if (flat.some(sl => sl.arrows)) plain.push(`${where}: a chevron shows`);
                if (flat.some(sl => sl.dots)) plain.push(`${where}: a dot shows`);
                want.flat().forEach((im, i) => { if (flat[i] && (flat[i].text !== (im.caption ? words(im.caption) : '') || (flat[i].caption && (flat[i].caption.top < flat[i].frame.bottom - 0.5 || flat[i].caption.left < flat[i].frame.left - 0.5 - (d.wide ? 0 : width) || flat[i].caption.right > flat[i].frame.right + 0.5 + (d.wide ? 0 : width))))) plain.push(`${where}: photo ${i + 1} has the caption "${flat[i].text.slice(0, 30)}" at ${JSON.stringify(flat[i].caption)}`); });
                const first = at.sets[0];
                const wide = photoWidth(first.a, at.vw, at.vh);
                if (Math.abs(first.frame.width - wide) > 0.5 || Math.abs(first.frame.top - d.head) > 0.5 || Math.abs(d.wide ? first.frame.right - (width / 2 - 8.5) : first.frame.left - (width - wide) / 2) > 0.5) plain.push(`${where}: the first photo is ${first.frame.width} wide from ${first.frame.left}, ${first.frame.top}, not where the script shows it (${wide} wide)`);
                if (d.wide ? Math.abs(at.info.left - (width / 2 + 8.5)) > 0.5 || Math.abs(at.info.top - d.head) > 0.5 : at.info.top < at.sets.at(-1).bottom - 0.5 || Math.abs(at.info.left) > 0.5) plain.push(`${where}: the information at ${at.info.left}, ${at.info.top}`);
                if (at.wide > width) plain.push(`${where}: the page is ${at.wide}px wide`);
                snaps[`${p === single ? 'single' : firstSet(p).length > 1 ? 'stacked' : 'other'} ${width}`] = at.snap;
            }
        }
        // From 900px, where the words "previous" and "next" are fixed in the window's lower corners: with the photos one under the
        // other the left column is long, and at the end of the page its last photo, or the caption under it, lay under "previous"
        // (on 7 of the 29 pages at 900 × 600 and 3 at 1366 × 710, measured). While its photos are one under the other, the last set
        // of a page with that word therefore ends 52px later (client/project.css), as the last of several sets always does: the
        // row under the last photo then ends 72px above the window's lower edge, above the word. Every project page, at its end.
        const cornered = [];
        let ended = 0;
        for (const [width, height] of [[1366, 710], [900, 600]]) {
            await page.setViewportSize({ width, height });
            for (const p of published.filter(q => photos(q).length)) {
                await page.goto(`${base}/projects/${p.data.slug}/`);
                const m = await page.evaluate(() => {
                    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
                    const hit = (a, b, air) => a.left < b.right + air && b.left < a.right + air && a.top < b.bottom + air && b.top < a.bottom + air;
                    const textRects = (el) => {
                        const out = [];
                        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
                        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
                            if (!n.data.trim()) continue;
                            const range = document.createRange();
                            range.selectNodeContents(n);
                            out.push(...[...range.getClientRects()].filter(r => r.width > 0 && r.height > 0));
                        }
                        return out;
                    };
                    const found = [];
                    let fixed = 0;
                    for (const a of document.querySelectorAll('#project-info .neighbours a')) {
                        if (getComputedStyle(a).position !== 'fixed') continue;
                        fixed++;
                        const name = a.textContent.trim();
                        const box = a.getBoundingClientRect();
                        const word = a.querySelector('span').getBoundingClientRect();
                        if ([...document.querySelectorAll('project-slides .frame')].some(f => f.getClientRects().length && hit(box, f.getBoundingClientRect(), 0))) found.push(`"${name}" on a photo`);
                        if ([...document.querySelectorAll('project-slides .caption')].some(c => c.getClientRects().length && textRects(c).some(r => hit(word, r, 2)))) found.push(`"${name}" over a caption`);
                    }
                    return { found, fixed, end: Math.abs(scrollY - (document.documentElement.scrollHeight - innerHeight)) <= 1, script: matchMedia('(scripting: enabled)').matches };
                });
                if (m.end && m.fixed && !m.script) ended++;
                if (m.found.length || !m.end) cornered.push(`${p.data.slug} at ${width} × ${height}: ${m.found.join(', ') || 'the page is not at its end'}`);
            }
        }
        check(`3. with JavaScript off, from 900px, "previous" and "next" lie on no photo and over no caption at the end of a project page, where its photos, one under the other, come to rest (1366 × 710 and 900 × 600, every project page with a photo: ${ended} ends)`, cornered.length === 0 && ended > 0, cornered.slice(0, 4).join(' | '));
        // The pages of text with one picture need no script: with JavaScript off each is whole in both layouts, as it is
        // with JavaScript on (the same measures), its picture loaded; only the cursor over the picture no longer says it
        // can be enlarged, since nothing would answer the double click.
        const sheetsPlain = [];
        for (const s of sheetFronts) {
            for (const [width, height] of [[390, 844], [1366, 710]]) {
                await page.setViewportSize({ width, height });
                await page.goto(`${base}/${s.name}/`);
                await page.waitForFunction(() => { const img = document.querySelector('main.sheet img'); return !img || (img.complete && img.naturalWidth > 0); }, null, { timeout: 10000 }).catch(() => {});
                const m = await sheetLie(page);
                const off = sheetOff(m);
                if (off) sheetsPlain.push(`/${s.name}/ at ${width} × ${height}: ${off}`);
                if (m.img && !m.img.loaded) sheetsPlain.push(`/${s.name}/ at ${width} × ${height}: the picture did not load`);
                if (m.picture && ['pointer', 'zoom-in', 'zoom-out'].includes(m.picture.cursor)) sheetsPlain.push(`/${s.name}/ at ${width} × ${height}: the cursor promises a larger picture`);
            }
        }
        check('3. with JavaScript off the About and Collaborations pages are whole in both layouts (390 × 844 and 1366 × 710): the same measures as with it, the picture loaded, and no cursor over the picture that promises to enlarge it', sheetsPlain.length === 0, sheetsPlain.slice(0, 4).join(' | '));
        check('no console errors with JavaScript off', errs.length === 0, errs.slice(0, 5).join(' | '));
        check('1. with JavaScript off the index shows every row', rowsShown === published.length);
        if (many) check('1. with JavaScript off a project page shows every photo', photosShown === photos(many).length, `${photosShown}/${photos(many).length}`);
        if (many && firstSet(many).length > 1) check('3. with JavaScript off a page whose photos are one under the other does not snap (390px)', snaps['stacked 390'] === 'none', snaps['stacked 390']);
        if (single) check('3. below 900px a page with one photo does not snap without a script, as it does not with one (390px; until 1 Dec 2026 it snapped)', snaps['single 390'] === 'none', snaps['single 390']);
        check('3. from 900px no project page snaps, with or without a script (1366px)', Object.entries(snaps).filter(([k]) => k.endsWith(' 1366')).every(([, v]) => v === 'none') && Object.keys(snaps).some(k => k.endsWith(' 1366')), JSON.stringify(snaps));
        if (multi) {
            const want = setsOf(multi).map(set => set.length);
            const inOrder = setsShown.every((set, i) => set.under && (i === 0 || set.top >= setsShown[i - 1].bottom));
            check('1. with JavaScript off every photo of every set shows, one under the other, in set order', setsShown.map(set => set.shown).join() === want.join() && inOrder, `${setsShown.map(set => set.shown).join(' + ')} of ${want.join(' + ')}`);
        }
        check(`3. with JavaScript off a project page is whole in both layouts (390 × 844 and 1366 × 710): every photo of every set, one under the other in set order, each with its own caption under it and no chevron and no dot, the first where the script shows it; the information beside the photos from 900px, after them below (${[...new Set([many, multi, single, captioned].filter(Boolean))].map(p => p.data.slug).join(', ')})`, plain.length === 0, plain.slice(0, 4).join(' | '));
        await context.close();
    }

    // 6. The two columns' scroll bars are the browser's own (1 Dec 2026; the owner, asking for a bar that behaves like a
    // browser's: "drag thumb, page up, down, home, end, arrow up, down, click on bar to jump", and on hearing how the
    // drawn thumbs came about: "ok the current scrollbar sounds like it was just a jank mistake"). This browser hides
    // scroll bars, as Playwright launches it; these checks take a second one that shows them. In it, at 1366 × 710 and
    // 800 × 600: each column's bar is 8px wide, from under its strip to the window's lower edge, the list's at its
    // column's right edge and the grid's directly right of its column, in the gap; its thumb (read from the pixels, in
    // the thumb colour) is at the top of the bar at rest, at its bottom with the column at its end, and as long as the
    // browser makes it for what shows of the column; a press on the thumb dragged down scrolls the column in proportion;
    // a click on the bar below the thumb moves the column about a page and opens nothing; a column that a filter leaves
    // with nothing to scroll has no bar. And at 720, 1024, 1366 and 1920px every cell, the list's three columns and the
    // two words over them are where they are with the bars hidden, to the hundredth of a pixel.
    {
        const shown = await chromium.launch({ ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}), ignoreDefaultArgs: ['--hide-scrollbars'] });
        const thumbRgb = [0xcc, 0xab, 0xbd];
        // The bars answer over more than they draw (2 Dec 2026, the owner: "is it possible to make the hit area of the scroll
        // bar "trough" or gutter or whatever it's called a bit wider? when i'm trying to click in the trough i end up going to a
        // project detail by accidentally clicking on a thumbnail", and "maybe just some more neutral non-active padding around
        // the scrollbar"): the grid's is 24px wide, its thumb drawn 8px wide from 8px to 16px into the gap; the list's is the
        // 16px its rows leave free, its thumb drawn in the last 8px. Where the thumb is drawn, from the bar's left edge.
        const BAR = [{ width: 24, from: 8 }, { width: 16, from: 8 }];
        const DRAWN = 8;
        const open = async (b, width, height) => {
            const page = await b.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
            await page.goto(`${base}/`);
            await page.waitForFunction(() => document.querySelector('project-index')?.rendered);
            await page.evaluate(() => document.fonts.ready.then(() => true));
            await page.mouse.move(1, 1);
            return page;
        };
        // Each scroller: where its bar is (its border box less its client width, on the right), and how far it scrolls.
        const bars = (page) => page.evaluate(() => {
            const q = (sel) => document.querySelector(sel);
            return {
                strip: q('project-index .images').getBoundingClientRect().top + 29,
                columns: [q('project-index .images'), q('project-index .index')].map(c => c.getBoundingClientRect().right),
                window: innerHeight,
                url: location.href,
                bars: [q('project-index .scroll'), q('project-index .rows')].map((s) => {
                    const r = s.getBoundingClientRect();
                    return { width: s.offsetWidth - s.clientWidth, left: r.left + s.clientLeft + s.clientWidth, right: r.right, top: r.top, bottom: r.bottom, at: s.scrollTop, max: s.scrollHeight - s.clientHeight, client: s.clientHeight, all: s.scrollHeight };
                }),
                gapEnd: q('project-index .index').getBoundingClientRect().left,
            };
        });
        // The thumb: the rows of pixels down the middle of a bar that are in the thumb colour, as [first, after the last].
        const thumbOf = async (page, bar) => {
            const clip = { x: Math.round(bar.left), y: Math.round(bar.top), width: Math.max(1, Math.round(bar.right - bar.left)), height: Math.round(bar.bottom - bar.top) };
            const { data, info } = await sharp(await page.screenshot({ clip })).raw().toBuffer({ resolveWithObject: true });
            const ys = [];
            const mid = Math.max(0, Math.min(info.width - 1, Math.floor((bar.mid ?? (bar.left + bar.right) / 2) - clip.x)));
            for (let y = 0; y < info.height; y++) {
                const i = (y * info.width + mid) * info.channels;
                if (thumbRgb.every((c, k) => Math.abs(data[i + k] - c) <= 6)) ys.push(y);
            }
            return ys.length ? { top: ys[0], bottom: ys.at(-1) + 1, length: ys.length } : null;
        };
        const off = [];
        const lengths = [];
        const near = (a, b, d = 0.5) => Math.abs(a - b) <= d;
        // The bars' width and place at every window size the page's fill is checked at: 8px wide wherever the column has
        // more to scroll (none where it has not), from under the strip to the window's lower edge, the grid's starting at
        // its column's right edge and the list's ending at its column's.
        for (const [width, height] of [[720, 500], [800, 600], [1024, 768], [1366, 710], [1920, 1080], [720, 400]]) {
            const page = await open(shown, width, height);
            const at = await bars(page);
            at.bars.forEach((bar, k) => {
                const name = ['grid', 'list'][k];
                if (bar.max <= 0) { if (bar.width !== 0) off.push(`${width} × ${height}: the ${name} has nothing to scroll and a ${bar.width}px bar`); return; }
                if (bar.width !== BAR[k].width || !near(bar.right - bar.left, BAR[k].width) || !near(bar.top, at.strip) || !near(bar.bottom, at.window)) off.push(`${width} × ${height}: the ${name}'s bar ${bar.width}px, from ${bar.left} to ${bar.right}, ${bar.top} to ${bar.bottom}`);
                if (!near(k === 0 ? bar.left : bar.right, at.columns[k])) off.push(`${width} × ${height}: the ${name}'s bar at ${bar.left} to ${bar.right}, for ${k === 0 ? 'starting' : 'ending'} at ${at.columns[k]}`);
            });
            await page.close();
        }
        for (const [width, height] of [[1366, 710], [800, 600]]) {
            const page = await open(shown, width, height);
            const at = await bars(page);
            // The middle of the drawn thumb, from where each column's edge puts the bar (the grid's starts at its column's right
            // edge, the list's ends at its column's), so that a bar in another place reads no thumb.
            at.bars.forEach((bar, k) => { bar.drawn = k === 0 ? at.columns[0] + BAR[0].from : at.columns[1] - BAR[1].width + BAR[1].from; bar.mid = bar.drawn + DRAWN / 2; });
            const rest = await Promise.all(at.bars.map(bar => thumbOf(page, bar)));
            // The drawn thumb is 8px wide and in the thumb colour: the pixels of a row across the bar at the thumb's middle.
            for (const [k, bar] of at.bars.entries()) {
                if (bar.max <= 0 || !rest[k]) continue;
                const y = Math.round(bar.top + (rest[k].top + rest[k].bottom) / 2);
                const clip = { x: Math.floor(bar.drawn) - 24, y, width: DRAWN + 48, height: 1 };
                const { data, info } = await sharp(await page.screenshot({ clip })).raw().toBuffer({ resolveWithObject: true });
                const xs = [];
                for (let x = 0; x < info.width; x++) if (thumbRgb.every((c, j) => Math.abs(data[x * info.channels + j] - c) <= 6)) xs.push(clip.x + x);
                // Where the thumb is drawn, as read: the clicks beside it below are aimed from there.
                bar.seen = xs.length ? xs[0] : bar.drawn;
                if (xs.length !== DRAWN || !near(xs[0], bar.drawn, 1)) off.push(`${width} × ${height}: the ${['grid', 'list'][k]}'s drawn thumb ${xs.length}px wide from ${xs[0]}, for ${DRAWN}px from ${bar.drawn}`);
            }
            await page.evaluate(() => { for (const s of document.querySelectorAll('project-index :is(.scroll, .rows)')) s.scrollTop = s.scrollHeight; });
            await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
            const end = await Promise.all(at.bars.map(bar => thumbOf(page, bar)));
            at.bars.forEach((bar, k) => {
                const name = ['grid', 'list'][k];
                const track = bar.bottom - bar.top;
                const want = track * bar.client / bar.all;
                if (bar.max <= 0) { if (rest[k]) off.push(`${width}: the ${name} does not scroll and its bar has a thumb`); return; }
                if (!rest[k] || rest[k].top > 1 || !near(rest[k].length, want, 2)) off.push(`${width}: the ${name}'s thumb at rest ${JSON.stringify(rest[k])}, for ${want.toFixed(1)}px from the top`);
                if (!end[k] || end[k].bottom < track - 1) off.push(`${width}: the ${name}'s thumb at the end ${JSON.stringify(end[k])}, for the bottom of a ${track}px bar`);
                lengths.push(`${name} ${width} × ${height}: ${rest[k]?.length}px`);
            });
            await page.evaluate(() => { for (const s of document.querySelectorAll('project-index :is(.scroll, .rows)')) s.scrollTop = 0; });
            if (width === 1366) {
                // Drag the grid's thumb 100px down: the column follows, in proportion (what it scrolls over the bar's free length).
                const bar = at.bars[0];
                const t = rest[0];
                if (!t) off.push('the grid has no thumb to drag');
                else {
                    const x = (bar.left + bar.right) / 2;
                    const y = bar.top + (t.top + t.bottom) / 2;
                    await page.mouse.move(x, y);
                    await page.mouse.down();
                    await page.mouse.move(x, y + 100, { steps: 5 });
                    await page.mouse.up();
                    await page.waitForTimeout(300);
                    const dragged = (await bars(page)).bars[0].at;
                    const wanted = 100 * bar.max / (bar.bottom - bar.top - t.length);
                    if (!near(dragged, wanted, wanted * 0.05)) off.push(`dragging the grid's thumb 100px scrolled it by ${dragged}px, for ${wanted.toFixed(0)}`);
                }
                // A click on each bar below its thumb: about a page down (or, for a column that scrolls less than that,
                // until the thumb reaches the pointer, a few pixels short of the end), and no project opened.
                for (const [k, name] of [[0, 'grid'], [1, 'list']]) {
                    await page.evaluate(() => { for (const s of document.querySelectorAll('project-index :is(.scroll, .rows)')) s.scrollTop = 0; });
                    const b = at.bars[k];
                    if (b.max <= 0) continue;
                    await page.mouse.click((b.left + b.right) / 2, b.bottom - 4);
                    // The bar's click scrolls smoothly (about 200ms): wait until the column has moved and has kept one place for
                    // 150ms. The predicate is synchronous and keeps its last reading on the page: Playwright takes a predicate's
                    // returned Promise as an answer at once, whatever it resolves to (review of step 2, C-F2: this wait, written so,
                    // read the column some 150ms after the click, mid-scroll, and once read 79px of a page's scroll).
                    await page.evaluate(() => { window.__still = null; });
                    await page.waitForFunction(i => {
                        const top = document.querySelectorAll('project-index :is(.scroll, .rows)')[i].scrollTop;
                        const now = performance.now();
                        const w = window.__still;
                        if (!w || w.top !== top) { window.__still = { top, since: now }; return false; }
                        return top > 0 && now - w.since >= 150;
                    }, k, { timeout: 5000, polling: 16 }).catch(() => {});
                    const after = await bars(page);
                    const moved = after.bars[k].at;
                    if (after.url !== `${base}/` || !(moved >= Math.min(b.max - 15, b.client * 0.5) && moved <= Math.min(b.max, b.client) + 1)) off.push(`a click on the ${name}'s bar moved it ${moved}px (a page is ${b.client}px) and left ${after.url}`);
                }
                // Clicks beside the drawn thumbs, below them: 7px left of the grid's drawn thumb (1px inside its bar's left edge,
                // directly against the right-hand cells) and 7px right of it each page the grid and open nothing; 7px left of the
                // list's drawn thumb pages the list; in the 5px of the gap before the list nothing happens at all.
                const seen = (k) => at.bars[k].seen ?? at.bars[k].drawn;
                const besides = [[0, seen(0) - 7, 'page', '7px left of the grid\'s drawn thumb'], [0, at.columns[0] + 1, 'page', '1px inside the grid\'s bar'], [0, seen(0) + DRAWN + 7, 'page', '7px right of the grid\'s drawn thumb'], [1, seen(1) - 7, 'page', '7px left of the list\'s drawn thumb'], [0, (at.columns[0] + BAR[0].width + at.gapEnd) / 2, 'none', 'in the gap before the list']];
                for (const [k, x, want, what] of besides) {
                    await page.evaluate(() => { for (const s of document.querySelectorAll('project-index :is(.scroll, .rows)')) s.scrollTop = 0; });
                    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
                    await page.mouse.click(x, at.bars[k].bottom - 4);
                    await page.waitForTimeout(50);
                    await page.waitForLoadState('load').catch(() => {});
                    if (page.url() !== `${base}/`) {
                        off.push(`a click ${what} (${x.toFixed(1)}px): left for ${page.url()}`);
                        await page.goto(`${base}/`);
                        await page.waitForFunction(() => document.querySelector('project-index')?.rendered);
                        continue;
                    }
                    await page.evaluate(() => { window.__still = null; }).catch(() => {});
                    await page.waitForFunction(([i, w]) => {
                        const tops = [...document.querySelectorAll('project-index :is(.scroll, .rows)')].map(e => e.scrollTop);
                        const now = performance.now();
                        const v = window.__still;
                        if (!v || v.tops.join() !== tops.join()) { window.__still = { tops, since: now }; return false; }
                        return now - v.since >= (w === 'page' && tops[i] === 0 ? 1e9 : 300);
                    }, [k, want], { timeout: 3000, polling: 16 }).catch(() => {});
                    const after = await bars(page);
                    const tops = after.bars.map(b => b.at);
                    const ok = after.url === `${base}/` && (want === 'none' ? tops.every(t => t === 0) : tops[k] >= Math.min(at.bars[k].max - 15, at.bars[k].client * 0.5) && tops[1 - k] === 0);
                    if (!ok) off.push(`a click ${what} (${x.toFixed(1)}px): ${after.url === `${base}/` ? `the columns at ${tops.join(' and ')}` : `left for ${after.url}`}`);
                    if (after.url !== `${base}/`) { await page.goto(`${base}/`); await page.waitForFunction(() => document.querySelector('project-index')?.rendered); }
                }
                // A tag that few projects have: the filtered grid and list have nothing to scroll, and no bar.
                const rare = [...counts].filter(([, n]) => n <= 2).map(([t]) => t)[0];
                if (rare) {
                    await page.evaluate((t) => document.querySelector(`project-index .tag[data-tag="${CSS.escape(t)}"]`).click(), rare);
                    await page.waitForFunction(() => location.search !== '');
                    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
                    const few = await bars(page);
                    const left = await Promise.all(few.bars.map(bar => thumbOf(page, { ...bar, left: bar.right - 8 })));
                    if (few.bars.some(b => b.width !== 0 || b.max > 0) || left.some(Boolean)) off.push(`filtered by ${rare}: bars ${few.bars.map(b => b.width).join(', ')}px, ${left.filter(Boolean).length} thumb(s) drawn`);
                } else off.push('no tag is rare enough to leave the columns with nothing to scroll');
            }
            await page.close();
        }
        check(`6. each column of the home page has the browser's own scroll bar, the grid's 24px wide from its column's right edge into the gap and the list's 16px at its column's right edge, each with its thumb drawn 8px wide in the thumb colour (the grid's 8px to 16px into the gap, the list's in its last 8px), from under its strip to the window's edge (at 720 × 500, 800 × 600, 1024 × 768, 1366 × 710, 1920 × 1080 and 720 × 400), its thumb at the top at rest, at the bottom at the column's end and as long as what shows of the column (${lengths.join('; ')}); the grid's thumb can be dragged, a click on a bar moves its column a page and opens nothing, also 7px either side of the grid's drawn thumb, 1px inside its bar and 7px left of the list's, a click in the 5px before the list does nothing, and a column with nothing to scroll has no bar (1366 × 710, 800 × 600)`,
            off.length === 0, off.slice(0, 4).join(' | '));

        // Room for the stronger shadow: from 720px the grid clips its thumbnails' shadows at its own sides (`overflow-x: clip`)
        // and its scroller at the top and the bottom of what it scrolls over. The stronger shadow (its blur and spread) reaches 9px left, 11px right,
        // 8px up and 12px down; each must fit in at every thumbnail, the last row's with the grid scrolled to its end (the 6px of
        // padding under the grid, 1 Dec 2026; without them 6.1px at 720px wide). Measured with the bars shown: the grid's bar
        // takes 24px of its scroller (2 Dec 2026; 8px until then), and only the scroller's `margin-right: -24px` keeps that off
        // the grid's own width.
        const room = [];
        for (const width of [720, 800, 1024, 1366, 1920]) {
            const page = await open(shown, width, 710);
            const r = await page.evaluate(() => {
                const scroll = document.querySelector('project-index .scroll');
                const grid = document.querySelector('project-index .grid').getBoundingClientRect();
                const boxes = () => [...document.querySelectorAll('project-index .box')].map(b => b.getBoundingClientRect());
                scroll.scrollTop = 0;
                const sc = scroll.getBoundingClientRect();
                const first = boxes().slice(0, 2);
                const top = Math.min(...first.map(b => b.top - sc.top));
                scroll.scrollTop = scroll.scrollHeight;
                const all = boxes();
                const bottom = Math.min(...all.slice(-2).map(b => sc.bottom - b.bottom));
                const end = Math.abs(scroll.scrollTop - (scroll.scrollHeight - scroll.clientHeight)) < 1;
                scroll.scrollTop = 0;
                return { left: Math.min(...all.map(b => b.left - grid.left)), right: Math.min(...all.map(b => grid.right - b.right)), top, bottom, end };
            });
            const short = Object.entries(SHADOW_ON_REACH).filter(([k, v]) => !(r[k] >= v - 0.01)).map(([k, v]) => `${k} ${r[k].toFixed(2)}px for ${v}`);
            if (!r.end || short.length) room.push(`${width}px: ${short.join(', ')}${r.end ? '' : ', the grid not at its end'}`);
            await page.close();
        }
        check(`6. with the scroll bars shown, the stronger shadow of every thumbnail is whole inside the grid, the last row's too with the grid scrolled to its end (${Object.entries(SHADOW_ON_REACH).map(([k, v]) => `${v}px ${k}`).join(', ')}; at 720, 800, 1024, 1366 and 1920px)`, room.length === 0, room.join(' | '));

        // Whatever the width of a column's vertical bar, no column gets a horizontal one: a bar of 17px (wider than the 16px a
        // row leaves free at the list's right edge), set in the page, at 720 and 1366px. The grid has nothing to scroll
        // sideways; the list's rows then reach 1px past its client width, which `overflow-x: hidden` keeps from being a
        // scroll bar or a way to scroll.
        const sideways = [];
        for (const width of [720, 1366]) {
            const page = await open(shown, width, 710);
            await page.addStyleTag({ content: 'project-index :is(.scroll, .rows)::-webkit-scrollbar { width: 17px; }' });
            await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
            const got = await page.evaluate(() => [document.querySelector('project-index .scroll'), document.querySelector('project-index .rows')].map(s => ({ bar: s.offsetWidth - s.clientWidth, under: s.offsetHeight - s.clientHeight, wide: s.scrollWidth - s.clientWidth, x: getComputedStyle(s).overflowX })));
            got.forEach((g, k) => { if (g.bar !== 17 || g.under !== 0 || (k === 0 ? g.wide > 0 : g.x !== 'hidden')) sideways.push(`${width}px, the ${['grid', 'list'][k]}: a ${g.bar}px bar, ${g.under}px of bar under it, ${g.wide}px wider than it shows, overflow-x ${g.x}`); });
            await page.close();
        }
        check('6. with a vertical scroll bar of 17px neither column has a scroll bar under it or can be scrolled sideways (720 and 1366px)', sideways.length === 0, sideways.join(' | '));

        // Nothing moved for the bars: the same page with the bars shown and hidden.
        const place = (page) => page.evaluate(() => {
            const r = (el) => el.getBoundingClientRect();
            const row = [...document.querySelectorAll('project-index .row')];
            return {
                cells: [...document.querySelectorAll('project-index .cell')].map(c => [r(c).left, r(c).width, r(c).height]),
                boxes: [...document.querySelectorAll('project-index .box')].map(b => [r(b).left, r(b).width]),
                columns: row.map(x => [r(x.querySelector('.years')).left, ...[...x.querySelectorAll('.clip')].map(c => [r(c).left, r(c).right])].flat()),
                words: [r(document.querySelector('project-index .head .title')).left, r(document.querySelector('project-index .head .tags')).left],
            };
        });
        const moved = [];
        for (const width of [720, 800, 1024, 1366, 1920]) {
            const [a, b] = [await open(shown, width, 710), await open(browser, width, 710)];
            const [x, y] = [await place(a), await place(b)];
            const flat = (v) => JSON.stringify(v, (k, n) => typeof n === 'number' ? Math.round(n * 100) / 100 : n);
            for (const k of Object.keys(x)) if (flat(x[k]) !== flat(y[k])) moved.push(`${width}px: the ${k}`);
            await a.close();
            await b.close();
        }
        // Firefox draws nothing with ::-webkit-scrollbar and takes the standard pair (scrollbar-width, scrollbar-color)
        // for the two columns. 5 Dec 2026, the owner: "without breaking how scroll bars work / appear in chrome, is it
        // possible to improve them in Mullvad browser and Firefox (make them a uniform thickness/ color, make sure the
        // background stays the same)". The pair stood under "@supports not selector(::-webkit-scrollbar)" alone; Firefox
        // 153, 154 and the long-term release 153 (Mullvad Browser 16) count that selector as supported, so there the
        // columns kept Firefox's default bar beside the page's own thin one. It now stands where that test holds or
        // where -moz-appearance is known, which is every Firefox and no other engine. Read from the built stylesheet,
        // since no Firefox runs here: the pair is set once, on the two scrollers, in the thumb colour on a clear
        // track, under exactly that condition, and after the rule that sets both properties back to auto. The reading
        // is tried on made-up stylesheets too (the old condition, the pair under no condition, the pair before the
        // reset). And in this browser neither half of the condition holds, both properties compute to auto on both
        // scrollers, so its ::-webkit-scrollbar bars are the ones drawn (the checks above measure them).
        {
            const GATE = '(not selector(::-webkit-scrollbar)) or (-moz-appearance: none)';
            const flat = (s) => s.replace(/\s+/g, ' ').trim();
            const firefoxPair = (css) => {
                const why = [];
                const pairs = [...css.matchAll(/scrollbar-width:\s*thin/g)];
                if (pairs.length !== 1) return [`scrollbar-width: thin is set ${pairs.length} times in the stylesheet, not once`];
                const at = pairs[0].index;
                const open = css.lastIndexOf('{', at);
                const selector = flat(css.slice(Math.max(css.lastIndexOf('{', open - 1), css.lastIndexOf('}', open - 1)) + 1, open));
                if (selector !== 'project-index :is(.scroll, .rows)') why.push(`the pair is set on "${selector}"`);
                const rule = flat(css.slice(open + 1, css.indexOf('}', at)));
                if (rule !== 'scrollbar-width: thin; scrollbar-color: var(--thumb) transparent;') why.push(`the rule holds "${rule}"`);
                const supports = css.lastIndexOf('@supports', open);
                const condition = supports < 0 ? '' : flat(css.slice(supports + '@supports'.length, css.indexOf('{', supports)));
                const inside = supports >= 0 && css.indexOf('{', supports) === css.lastIndexOf('{', open - 1);
                if (!inside) why.push('the pair is not directly inside an @supports block');
                else if (condition !== GATE) why.push(`the pair stands under "@supports ${condition}"`);
                const reset = css.search(/scrollbar-width:\s*auto;\s*scrollbar-color:\s*auto;/);
                if (reset < 0) why.push('no rule sets both properties back to auto');
                else if (reset > at) why.push('the pair comes before the rule that sets both properties back to auto, which then wins');
                return why;
            };
            const builtCss = readFileSync(join(dist, 'components/project-index.css'), 'utf8');
            const reset = 'project-index :is(.scroll, .rows) { overflow-y: auto; scrollbar-width: auto; scrollbar-color: auto; }';
            const pair = 'project-index :is(.scroll, .rows) { scrollbar-width: thin; scrollbar-color: var(--thumb) transparent; }';
            const made = [
                ['the rule as built', `@media (min-width: 720px) { ${reset} @supports ${GATE} { ${pair} } }`, true],
                ['the old condition', `@media (min-width: 720px) { ${reset} @supports not selector(::-webkit-scrollbar) { ${pair} } }`, false],
                ['the pair under no condition', `@media (min-width: 720px) { ${reset} ${pair} }`, false],
                ['the pair before the reset', `@media (min-width: 720px) { @supports ${GATE} { ${pair} } ${reset} }`, false],
                ['the pair set twice', `@media (min-width: 720px) { ${reset} @supports ${GATE} { ${pair} } } html { scrollbar-width: thin; }`, false],
                ['another colour', `@media (min-width: 720px) { ${reset} @supports ${GATE} { ${pair.replace('transparent', 'var(--ground)')} } }`, false],
            ].filter(([, css, good]) => (firefoxPair(css).length === 0) !== good).map(([name]) => `the reading gets a made-up stylesheet wrong: ${name}`);
            const page = await open(shown, 1366, 710);
            const here = await page.evaluate((gate) => ({
                gate: CSS.supports(gate),
                moz: CSS.supports('(-moz-appearance: none)'),
                webkit: CSS.supports('selector(::-webkit-scrollbar)'),
                scrollers: [...document.querySelectorAll('project-index .scroll, project-index .rows')].map(s => `${getComputedStyle(s).scrollbarWidth} / ${getComputedStyle(s).scrollbarColor}`),
            }), GATE);
            await page.close();
            const wrong = [...firefoxPair(builtCss), ...made];
            if (here.gate || here.moz || !here.webkit) wrong.push(`in this browser the condition is ${here.gate} (-moz-appearance ${here.moz}, selector(::-webkit-scrollbar) ${here.webkit})`);
            if (here.scrollers.length !== 2 || here.scrollers.some(s => s !== 'auto / auto')) wrong.push(`in this browser the two scrollers compute to ${here.scrollers.join(' and ')}`);
            check('6. every Firefox gets the two columns\' thin bar in the thumb colour on a clear track: the standard pair stands under "@supports (not selector(::-webkit-scrollbar)) or (-moz-appearance: none)", once, after the rule that sets both properties back to auto (Firefox 153, 154 and the long-term release 153, so Mullvad Browser 16, count the selector as supported and draw nothing with it); in this browser neither half holds and both properties stay auto, so its own bars are drawn', wrong.length === 0, wrong.slice(0, 5).join('; '));
        }
        check('6. with the scroll bars shown, every cell, every thumbnail, the list\'s three columns in every row and the words "Projects" and "tags" are where they are with the bars hidden, to the hundredth of a pixel (720, 800, 1024, 1366 and 1920px)', moved.length === 0, moved.join(', '));
        await shown.close();
    }

    // 6. The page's own keys from 720px (1 Dec 2026). The page does not scroll there, so Page Down and the rest, pressed with
    // nothing focused, give focus to the column under the pointer and the browser scrolls it: over the grid, the grid; over the
    // list, the list; over neither (the pointer on the intro), the grid. Page Down, Page Up, End, Home, the two arrows and the
    // space bar, and Shift with the space bar (up), each move the column as the browser does, over the grid and over the list, each pressed with nothing focused
    // (a column that a key is to move up or home is first scrolled halfway by the page itself, which focuses nothing); with
    // ctrl, alt, the command key or shift (but for Shift with the space bar) the keys move no focus and scroll nothing (at 1366 × 710). The column that takes focus shows no ring, and no column is a
    // tab stop: the tab order is the page's links and buttons, as before. A key meant for a focused link or button is left to it:
    // with focus on a title, Page Down leaves focus there and the grid where it was; with focus on a tag, the space bar presses
    // the tag (it filters) and scrolls neither column. Below 720px a key leaves focus where it was and the page scrolls.
    {
        const context = await browser.newContext({ viewport: { width: 1366, height: 710 }, deviceScaleFactor: 1 });
        const page = await context.newPage();
        const home = async () => {
            await page.goto(`${base}/`);
            await page.waitForFunction(() => document.querySelector('project-index')?.rendered);
            await page.evaluate(() => document.fonts.ready.then(() => true));
        };
        const state = () => page.evaluate(() => {
            const [grid, list] = [document.querySelector('project-index .scroll'), document.querySelector('project-index .rows')];
            const a = document.activeElement;
            return {
                grid: grid.scrollTop,
                list: list.scrollTop,
                gridMax: grid.scrollHeight - grid.clientHeight,
                listMax: list.scrollHeight - list.clientHeight,
                focus: a === grid ? 'grid' : a === list ? 'list' : a === document.body ? 'body' : a.className,
                ring: a === grid || a === list ? getComputedStyle(a).outlineStyle : '',
                url: location.search,
            };
        });
        // The column at rest after a key: its scroll position has stopped changing.
        const settled = () => page.waitForFunction(() => {
            const els = [...document.querySelectorAll('project-index :is(.scroll, .rows)')];
            const before = els.map(e => e.scrollTop);
            return new Promise(r => setTimeout(() => r(els.every((e, i) => e.scrollTop === before[i])), 200));
        }, null, { timeout: 5000 }).catch(() => {});
        const UP = ['PageUp', 'Home', 'ArrowUp', 'Shift+Space'];
        const press = async (key, x, y, column) => {
            await home();
            await page.evaluate(() => { window.__lastScroll = 0; window.__keyed = []; addEventListener('scroll', (e) => { window.__lastScroll = performance.now(); const c = e.target.classList?.contains('scroll') ? 'grid' : e.target.classList?.contains('rows') ? 'list' : ''; if (c) window.__keyed.push([c, window.__lastScroll]); }, true); });
            await page.mouse.move(x, y);
            // The pointer resting on a row (or a thumbnail) glides the other column to its project after INDEX_REST ms: let that
            // happen first (the project's thumbnail, or row, wholly in view in the other column, then no scroll for 300ms), so
            // that what the key moves is told from what the rest moved.
            await page.waitForFunction(([px, py]) => {
                const at = document.elementFromPoint(px, py)?.closest('[data-slug]');
                if (!at) return true;
                const row = at.classList.contains('row');
                const sc = document.querySelector(row ? 'project-index .scroll' : 'project-index .rows');
                const el = row ? document.querySelector(`#cell-${CSS.escape(at.dataset.slug)} .box`) : document.getElementById(`row-${at.dataset.slug}`);
                if (!el) return true;
                const v = sc.getBoundingClientRect();
                const b = el.getBoundingClientRect();
                return b.top >= v.top - 0.5 && b.bottom <= v.top + sc.clientHeight + 0.5;
            }, [x, y], { timeout: 5000 }).catch(() => {});
            await page.waitForFunction(() => performance.now() - window.__lastScroll > 300, null, { timeout: 5000 }).catch(() => {});
            if (UP.includes(key)) {
                await page.evaluate((c) => { const s = document.querySelector(c === 'list' ? 'project-index .rows' : 'project-index .scroll'); s.scrollTop = Math.round((s.scrollHeight - s.clientHeight) / 2); }, column);
                await settled();
            }
            const from = await state();
            await page.evaluate(() => { window.__keyed.length = 0; });
            await page.keyboard.press(key);
            await settled();
            // Since 2 Dec 2026 a column that comes to rest under the pointer is a rest on the project there ("Row highlight"): the
            // other column may then glide once to it. So the key's column moves; the other does not move until the key's column
            // has been still for INDEX_REST ms; and then the project under the pointer, if any, is wholly in the other's view.
            // (Until then the other column was held where it was before the key.)
            await page.waitForFunction((q) => performance.now() - window.__lastScroll > q, 2 * siteConfig.INDEX_REST + 300, { timeout: 8000 }).catch(() => {});
            const other = column === 'grid' ? 'list' : 'grid';
            const follow = await page.evaluate(([px, py, c, rest]) => {
                const ev = window.__keyed;
                const lastOwn = Math.max(0, ...ev.filter(e => e[0] === c).map(e => e[1]));
                const early = ev.filter(e => e[0] !== c && e[1] < lastOwn + rest * 0.9).length;
                const at = document.elementFromPoint(px, py)?.closest('[data-slug]');
                if (!at) return { early, shown: true, under: '' };
                const row = at.classList.contains('row');
                const sc = document.querySelector(row ? 'project-index .scroll' : 'project-index .rows');
                const el = row ? document.querySelector(`#cell-${CSS.escape(at.dataset.slug)} .box`) : document.getElementById(`row-${at.dataset.slug}`);
                const v = sc.getBoundingClientRect();
                const b = el?.getBoundingClientRect();
                return { early, under: at.dataset.slug, shown: !b || (b.top >= v.top - 0.5 && b.bottom <= v.top + sc.clientHeight + 0.5) };
            }, [x, y, column, siteConfig.INDEX_REST]);
            return { ...(await state()), from: from[column], otherFrom: from[other], focusBefore: from.focus, follow };
        };
        const geo = await (async () => { await home(); return page.evaluate(() => {
            const c = (el) => { const r = el.getBoundingClientRect(); return { x: (r.left + r.right) / 2, y: (r.top + r.bottom) / 2 }; };
            return { grid: c(document.querySelector('project-index .scroll')), list: c(document.querySelector('project-index .rows')), intro: { x: 200, y: 10 } };
        }); })();
        const got = {};
        const KEYS = ['PageDown', 'PageUp', 'End', 'Home', 'ArrowDown', 'ArrowUp', ' ', 'Shift+Space'];
        for (const where of ['grid', 'list']) for (const key of KEYS) got[`${where} ${key}`] = await press(key, geo[where].x, geo[where].y, where);
        got['intro PageDown'] = await press('PageDown', geo.intro.x, geo.intro.y, 'grid');
        const wrong = [];
        for (const [name, at] of Object.entries(got)) {
            const [where, key] = name.split(' ');
            const column = where === 'list' ? 'list' : 'grid';
            const other = column === 'grid' ? 'list' : 'grid';
            const end = at[`${column}Max`];
            const moved = key === 'Home' ? at[column] === 0 : key === 'End' ? Math.abs(at[column] - end) <= 1 : UP.includes(key) ? at[column] < at.from : at[column] > at.from;
            if (at.focusBefore !== 'body' || at.focus !== column || !moved || at.follow.early > 0 || !at.follow.shown || at.ring !== 'none') wrong.push(`${name}: ${JSON.stringify(at)}`);
        }
        // With a modifier the keys are not the columns': nothing takes focus and nothing scrolls. Shift too, but for the space
        // bar: Shift with the space bar pages up, as the browser's own does in a column that has focus.
        for (const mod of ['Control', 'Alt', 'Meta', 'Shift']) {
            for (const key of ['End', 'PageDown']) {
                await home();
                await page.mouse.move(geo.grid.x, geo.grid.y);
                await page.keyboard.press(`${mod}+${key}`);
                await settled();
                const at = await state();
                if (at.focus !== 'body' || at.grid !== 0 || at.list !== 0 || new URL(page.url()).pathname !== '/') wrong.push(`${mod}+${key}: ${JSON.stringify(at)} at ${page.url()}`);
            }
        }
        check(`6. from 720px with nothing focused, Page Down, Page Up, End, Home, the two arrows, the space bar and Shift with the space bar (up) scroll the column under the pointer, the other not moving while it moves and then showing the project under the pointer (over the grid, over the list; over the intro, the grid), which takes focus without a ring; with ctrl, alt, the command key or shift, End and Page Down move no focus and scroll nothing (1366 × 710: ${Object.keys(got).length + 8} presses)`, wrong.length === 0, wrong.slice(0, 3).join(' | '));

        // A focused title keeps the key; a focused tag takes the space bar and filters, and neither column moves.
        await home();
        await page.mouse.move(geo.grid.x, geo.grid.y);
        await page.focus('project-index .row .title');
        await page.keyboard.press('PageDown');
        await settled();
        const title = await state();
        await home();
        await page.mouse.move(geo.grid.x, geo.grid.y);
        const tag = await page.evaluate(() => document.querySelector('project-index .row .tag').dataset.tag);
        await page.focus('project-index .row .tag');
        await page.keyboard.press(' ');
        await page.waitForFunction(() => location.search !== '', null, { timeout: 5000 }).catch(() => {});
        await settled();
        const pressed = await state();
        check('6. a key meant for a focused link or button is left to it: with focus on a title, Page Down leaves focus there and the grid where it was; with focus on a tag, the space bar filters by it and scrolls neither column',
            title.focus === 'title' && title.grid === 0 && pressed.url === `?filter=${encodeURIComponent(tag)}` && pressed.grid === 0 && pressed.list === 0 && /\btag\b/.test(pressed.focus), JSON.stringify({ title, pressed }));

        // The tab order: from the top of the page, Tab goes through the page's links and buttons and never stops on a column.
        await home();
        const stops = [];
        for (let i = 0; i < 12; i++) {
            await page.keyboard.press('Tab');
            stops.push(await page.evaluate(() => { const a = document.activeElement; return `${a.localName}.${a.className}`; }));
        }
        const served = await (await fetch(`${base}/`)).text();
        check('6. the two columns are no tab stop (tabindex="-1" in the server\'s HTML): Tab from the top of the page goes from link to link and button to button',
            /<div class="scroll" tabindex="-1">/.test(served) && /<ul class="rows" tabindex="-1">/.test(served) && stops.every(s => /^(a|button)\./.test(s)), stops.join(', '));

        // Below 720px the page scrolls, and the keys are the browser's.
        await page.setViewportSize({ width: 390, height: 844 });
        await home();
        await page.mouse.move(195, 600);
        await page.keyboard.press('PageDown');
        await page.waitForFunction(() => scrollY > 0, null, { timeout: 5000 }).catch(() => {});
        const narrow = await page.evaluate(() => ({ focus: document.activeElement === document.body, y: scrollY }));
        check('6. below 720px Page Down with nothing focused scrolls the page and focuses nothing', narrow.focus && narrow.y > 0, JSON.stringify(narrow));
        await context.close();
    }

    // 6. a touch screen 820px wide (it cannot hover, and the list still has its columns): nothing
    // slides; a column whose text is cut is dragged sideways, by exactly what is cut, so that its end
    // stops where the fade begins, and shows no scrollbar; a column whose text fits cannot be dragged
    // at all (the slanted types lean 0.84px over their own end, which a scroller counts and rounds up,
    // so their way is up to 2px longer and one that just fits may give 1px); a tap on a tag filters.
    // The fade is the last 1em of a column, 12.5px: a list dragged to its end has its last tag clear of it.
    {
        const context = await browser.newContext({ viewport: { width: 820, height: 1180 }, deviceScaleFactor: 1, hasTouch: true });
        const page = await context.newPage();
        await page.goto(`${base}/`);
        await page.waitForFunction(() => document.querySelector('project-index')?.rendered);
        await page.evaluate(() => document.fonts.ready.then(() => true));
        if (!await page.evaluate(() => matchMedia('(hover: none)').matches)) check('6. on a touch screen at 820px: ok (this browser says it can hover; the check was skipped)', true);
        else {
            const cells = await page.evaluate((fade) => [...document.querySelectorAll('project-index .clip')].map((c, k) => {
                const px = (v) => parseFloat(v) || 0;
                const line = c.querySelector('.line');
                const cs = getComputedStyle(c);
                const ls = getComputedStyle(line);
                c.scrollLeft = 10000;
                const tag = [...c.querySelectorAll('.tag')].at(-1)?.getBoundingClientRect();
                const at = { k, slug: c.closest('.row').dataset.slug, over: px(ls.width) - (c.getBoundingClientRect().width - px(cs.paddingLeft) - fade), drag: c.scrollLeft, cut: cs.overflowX, bar: c.offsetHeight - c.clientHeight, moved: ls.translate, tags: Boolean(tag), last: tag ? c.getBoundingClientRect().right - tag.right : fade };
                c.scrollLeft = 0;
                return at;
            }), HOME_FADE);
            const wrong = cells.filter(c => c.cut !== 'auto' || c.bar !== 0 || c.moved !== 'none' || (c.over <= 0.01 ? c.drag > 1 : c.drag < c.over - 1 || c.drag > c.over + 2.5 || c.last < HOME_FADE - 1.5));
            const most = cells.filter(c => c.over > 0.01 && c.tags).sort((a, b) => b.over - a.over)[0];
            let tapped = 'no type list is cut';
            if (most) {
                const spot = await page.evaluate((k) => {
                    const c = document.querySelectorAll('project-index .clip')[k];
                    c.scrollIntoView({ block: 'center', behavior: 'instant' });
                    c.scrollLeft = 10000;
                    const tag = [...c.querySelectorAll('.tag')].at(-1);
                    const b = tag.getBoundingClientRect();
                    return { tag: tag.dataset.tag, x: b.left + b.width / 2, y: b.top + b.height / 2 };
                }, most.k);
                await page.touchscreen.tap(spot.x, spot.y);
                tapped = await page.waitForFunction((t) => new URLSearchParams(location.search).get('filter') === t, spot.tag, { timeout: 5000 }).then(() => spot.tag, () => '');
            }
            check(`6. on a touch screen at 820px nothing slides: the ${cells.filter(c => c.over > 0.01).length} columns whose text is cut are dragged sideways to their end and no further, the ${cells.filter(c => c.over <= 0.01).length} whose text fits cannot be dragged, none shows a scrollbar, and a tap on a tag dragged into view filters (${tapped})`,
                cells.length > 0 && wrong.length === 0 && Boolean(tapped), wrong.slice(0, 4).map(c => `${c.slug}: ${c.cut}, cut by ${c.over.toFixed(1)}, drags ${c.drag}, last tag ${c.last.toFixed(1)} before the edge, ${c.moved}, bar ${c.bar}`).join('; '));
            // A device that cannot hover never shows the stronger shadow: a tap leaves the thumbnail as it was, whether the
            // pointer is still over it (as a tap leaves it) or focus is in its row.
            await page.goto(`${base}/`);
            await page.waitForFunction(() => document.querySelector('project-index')?.rendered);
            const slug = await page.evaluate(() => [...document.querySelectorAll('project-index .cell')].find(c => c.querySelector('.box'))?.dataset.slug);
            const strong = [];
            if (slug) {
                await page.hover(`#cell-${slug}`);
                await shadowsAtRest(page);
                strong.push(await page.evaluate(s => getComputedStyle(document.querySelector(`#cell-${s} .box`)).boxShadow, slug));
                await page.focus(`#row-${slug} .title`);
                await shadowsAtRest(page);
                strong.push(await page.evaluate(s => `${document.querySelector(`#cell-${s}`).classList.contains('on')} ${getComputedStyle(document.querySelector(`#cell-${s} .box`)).boxShadow}`, slug));
            }
            check('6. on a touch screen (it cannot hover) a thumbnail keeps its usual shadow when it is pointed at or its row has focus', strong.length === 2 && strong[0] === SHADOW && strong[1] === `true ${SHADOW}`, JSON.stringify({ slug, strong }));
        }
        await context.close();
    }

    // The whole row opens its project on a phone (1 Dec 2026), at 390 × 844 on a touch screen: a tap on a row's date and
    // one at the right end of its first line open the row's project; a tap on a tag filters; a click on the comma
    // between two tags (sent as a mouse click: a tap there is the browser's to move onto the nearer tag) opens nothing.
    {
        const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
        const page = await context.newPage();
        const home = async () => {
            await page.goto(`${base}/`);
            await page.waitForFunction(() => document.querySelector('project-index')?.rendered);
            await page.evaluate(() => document.fonts.ready.then(() => true));
        };
        const spots = () => page.evaluate(() => {
            const r = [...document.querySelectorAll('project-index .row:not(.child)')].find((r) => {
                const t = r.querySelectorAll('.tag');
                return t.length > 1 && t[0].getBoundingClientRect().top === t[1].getBoundingClientRect().top;
            });
            if (!r) return null;
            r.scrollIntoView({ block: 'center', behavior: 'instant' });
            const b = r.getBoundingClientRect();
            const years = r.querySelector('.years').getBoundingClientRect();
            const tags = [...r.querySelectorAll('.tag')].map(t => t.getBoundingClientRect());
            const y = years.top + 9;
            return {
                slug: r.dataset.slug,
                href: r.querySelector('.title').getAttribute('href'),
                tag: r.querySelector('.tag').dataset.tag,
                date: { x: years.left + 2, y },
                end: { x: b.right - 2, y },
                onTag: { x: (tags[0].left + tags[0].right) / 2, y: (tags[0].top + tags[0].bottom) / 2 },
                comma: { x: (tags[0].right + tags[1].left) / 2, y: (tags[0].top + tags[0].bottom) / 2 },
                endIsRoom: (() => { const el = document.elementFromPoint(b.right - 2, y); return el.closest('.row') === r && !el.closest('a, button, .tags'); })(),
            };
        });
        await home();
        const first = await spots();
        const got = {};
        if (first) {
            for (const name of ['date', 'end']) {
                await home();
                const at = await spots();
                await page.touchscreen.tap(at[name].x, at[name].y);
                got[name] = await page.waitForURL(`**${first.href}`, { timeout: 5000 }).then(() => true, () => page.url());
            }
            await home();
            let at = await spots();
            await page.touchscreen.tap(at.onTag.x, at.onTag.y);
            got.tag = await page.waitForFunction((t) => new URLSearchParams(location.search).get('filter') === t, first.tag, { timeout: 5000 }).then(() => true, () => page.url());
            await home();
            at = await spots();
            await page.mouse.click(at.comma.x, at.comma.y);
            await page.waitForTimeout(300);
            got.comma = page.url() === `${base}/` ? true : page.url();
        }
        check(`7. at 390px on a touch screen a tap on a row's date or at the right end of its line opens the row's project, a tap on a tag filters, and a click on the comma between two tags opens nothing (${first?.slug})`,
            Boolean(first) && first.endIsRoom && Object.values(got).every(v => v === true) && Object.keys(got).length === 4, JSON.stringify({ got, endIsRoom: first?.endIsRoom }));
        await context.close();
    }

    // Without JavaScript nothing but the title answers a click in a row, so no part of the row may show the pointer that
    // promises one (the site's rule, as for a picture that opens on a double click): with scripting off the row's date, its
    // empty title column and the row itself show the ordinary cursor, at 1366 × 710 and 390 × 844, and a click on the date
    // stays on the page; with scripting on they show the pointer (the title is a link either way).
    {
        const cursors = async (scripts, width, height) => {
            const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, javaScriptEnabled: scripts });
            const page = await context.newPage();
            await page.goto(`${base}/`);
            if (scripts) await page.waitForFunction(() => document.querySelector('project-index')?.rendered);
            const at = await page.evaluate(() => {
                const r = document.querySelector('project-index .row:not(.child)');
                r.scrollIntoView({ block: 'center', behavior: 'instant' });
                const c = (el) => getComputedStyle(el).cursor;
                const y = r.querySelector('.years').getBoundingClientRect();
                return { cursors: [c(r), c(r.querySelector('.years')), c(r.querySelector('.what')), c(r.querySelector('.clip')), c(r.querySelector('.line'))], title: c(r.querySelector('.title')), x: y.left + 2, y: y.top + y.height / 2 };
            });
            await page.mouse.click(at.x, at.y);
            await page.waitForTimeout(300);
            at.url = new URL(page.url()).pathname;
            await context.close();
            return at;
        };
        const off = [];
        for (const [width, height] of [[1366, 710], [390, 844]]) {
            const [no, yes] = [await cursors(false, width, height), await cursors(true, width, height)];
            if (no.cursors.some(c => c === 'pointer') || no.title !== 'pointer' || no.url !== '/') off.push(`${width}px, scripting off: ${JSON.stringify(no)}`);
            if (yes.cursors[0] !== 'pointer' || yes.cursors[1] !== 'pointer' || yes.title !== 'pointer') off.push(`${width}px, scripting on: ${JSON.stringify(yes.cursors)}`);
        }
        check('6. with JavaScript off no part of a row but its title shows the pointer, and a click on its date stays on the page; with JavaScript on the row and its date show it (1366 × 710, 390 × 844)', off.length === 0, off.join(' | '));
    }

    // 4. a touch screen, 390px wide: a project page scrolls freely (no snapping), its sets one
    // under the other, and no photo shows through the header it passes under; a tap on a photo's middle opens it.
    {
        const shownOn = multi ?? oneSet ?? many;
        const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
        const page = await context.newPage();
        if (shownOn) {
            await page.goto(`${base}/projects/${shownOn.data.slug}/`);
            await slidesReady(page);
            await page.waitForFunction(() => { const img = document.querySelector('project-slides .slide.current img'); return img.complete && img.naturalWidth > 0; });
            await page.evaluate(() => document.fonts.ready);
            const start = await lie(page);
            // The header as it is with nothing under it: its ground colour covers all of it.
            const clip = { x: 0, y: 0, width: 390, height: Math.round(start.head.bottom) };
            const pixels = async () => sharp(await page.screenshot({ clip })).raw().toBuffer();
            const clear = await pixels();
            // A place between two stops, with the first photo half under the header.
            const y = Math.round(start.sets[0].frame.top + start.sets[0].frame.height / 2 - start.head.bottom / 2);
            await page.evaluate(to => scrollTo({ top: to, behavior: 'instant' }), y);
            await rest(page);
            const at = await lie(page);
            const under = at.sets[0].frame.top < 0 && at.sets[0].frame.bottom > at.head.bottom;
            const covered = await pixels();
            let differ = 0;
            for (let i = 0; i < clear.length; i++) if (clear[i] !== covered[i]) differ++;
            const stack = at.sets.every((set, i) => i === 0 || set.top >= at.sets[i - 1].bottom - 0.5);
            check(`4. on a touch screen at 390px a project page scrolls freely, its sets one under the other, with no horizontal scroll (${shownOn.data.slug})`, !at.mouse && at.snap === 'none' && Math.abs(at.y - y) <= 1 && stack && at.wide <= 390, `asked for ${y}, rests at ${at.y}; snap ${at.snap}; ${at.wide}px wide`);
            check('3. the header keeps its place and nothing of a photo passing under it shows through', under && at.head.top === 0 && at.headOnTop && differ === 0, under ? `${differ} of ${clear.length} colour values changed` : 'no photo was under the header');
            // A tap on the middle of a photo opens it in the full view (a tap on its left or right third steps: the thirds' own check).
            await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
            await rest(page);
            const box = await page.evaluate(() => { const r = document.querySelector('project-slides .slide.current .frame').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
            await page.touchscreen.tap(box.x, box.y);
            await viewRest(page);
            const tapped = await page.evaluate(fullView);
            const shownAlt = await page.evaluate(() => document.querySelector('project-slides .slide.current img').alt);
            if (tapped.open) await page.touchscreen.tap(...(await page.evaluate(() => { const r = document.querySelector('.pswp__button--close').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })));
            const closed = await viewGone(page);
            check('3. on a touch screen a tap on the middle of a photo opens it in the full view, and a tap on "Close" closes it', tapped.open === 1 && tapped.index === 0 && tapped.alt === shownAlt && closed, JSON.stringify({ open: tapped.open, index: tapped.index, alt: tapped.alt, closed }));
        }
        // In the full view a horizontal swipe follows the finger and goes on to the next photo; the page's set follows. On a
        // page whose first set has photos to move to.
        if (many && firstSet(many).length > 1) {
            await page.goto(`${base}/projects/${many.data.slug}/`);
            await slidesReady(page);
            const box = await page.evaluate(() => { const r = document.querySelector('project-slides .slide.current .frame').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
            await page.touchscreen.tap(box.x, box.y);
            await viewRest(page);
            const cdp = await context.newCDPSession(page);
            const from = { x: 300, y: 422 };
            await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [from] });
            const follows = [];
            for (let k = 1; k <= 8; k++) {
                await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: from.x - 25 * k, y: from.y }] });
                if (k === 4) follows.push(await page.evaluate(() => document.querySelector('.pswp__container')?.style.transform ?? ''));
            }
            await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
            await viewRest(page);
            const swiped = await page.evaluate(fullView);
            await page.keyboard.press('Escape');
            await viewGone(page);
            const x = parseFloat(follows[0]?.match(/translate3d\((-?[\d.]+)px/)?.[1] ?? 'NaN');
            check(`3. on a touch screen a horizontal swipe in the full view follows the finger and goes on to the next photo, and the page's set follows (${many.data.slug})`, x < 0 && swiped.open === 1 && swiped.index === 1 && swiped.page === 1, JSON.stringify({ midway: follows[0], index: swiped.index, page: swiped.page }));
            // A tap on the picture toggles the controls (PhotoSwipe's own tap): shown, a tap hides them; hidden, a tap shows them.
            {
                await page.touchscreen.tap(box.x, box.y);
                await viewRest(page);
                const state = () => page.evaluate(() => document.querySelector('.pswp')?.classList.contains('pswp--ui-visible'));
                const was = await state();
                const spot = await page.evaluate(() => { const r = [...document.querySelectorAll('.pswp__item[aria-hidden="false"] img.pswp__img')].pop().getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 3 }; });
                await page.touchscreen.tap(spot.x, spot.y);
                const hid = await page.waitForFunction(() => !document.querySelector('.pswp').classList.contains('pswp--ui-visible'), null, { timeout: 3000 }).then(() => true, () => false);
                await page.waitForTimeout(400);
                await page.touchscreen.tap(spot.x, spot.y);
                const back = await page.waitForFunction(() => document.querySelector('.pswp').classList.contains('pswp--ui-visible'), null, { timeout: 3000 }).then(() => true, () => false);
                await page.keyboard.press('Escape');
                await viewGone(page);
                check('3. on a touch screen a tap on the picture in the full view hides the controls when they show and shows them when they are hidden', was === true && hid && back, JSON.stringify({ was, hid, back }));
            }
            // No second level of zoom (2 Dec 2026, the owner: "we can remove the 2nd level of zoom"), but on a touch screen two
            // fingers still pinch the picture larger, the one way to look closer on a phone; a double tap zooms nothing. Nothing
            // stands under the picture, at rest or while it is larger (6 Dec 2026, the owner: "no dots", "no captions"; until
            // then the caption and the dots were hidden while it was larger), and on a phone no arrow shows either way.
            {
                await page.touchscreen.tap(box.x, box.y);
                await viewRest(page);
                const cdp2 = await context.newCDPSession(page);
                const read = () => page.evaluate(() => {
                    const img = [...document.querySelectorAll('.pswp__item[aria-hidden="false"] img.pswp__img')].pop();
                    const under = document.querySelectorAll('.pswp .dot, .pswp .dots, .gallery-under, .gallery-caption, .gallery-measure').length;
                    const arrows = [...document.querySelectorAll('.pswp__button--arrow')].filter(a => a.getClientRects().length && getComputedStyle(a).visibility === 'visible' && !a.disabled).length;
                    return { open: document.querySelectorAll('.pswp').length, width: img ? img.getBoundingClientRect().width : 0, under, arrows, text: document.querySelector('.pswp')?.innerText.trim() ?? '', larger: document.querySelector('.pswp')?.classList.contains('gallery--larger') ?? null, cursor: img ? getComputedStyle(img).cursor : '' };
                });
                const atRest = await read();
                const file = await page.evaluate(() => Number(document.querySelector('project-slides .slide.current img').getAttribute('width')));
                const c = { x: 195, y: 422 };
                for (let k = 0; k < 2; k++) {
                    await cdp2.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [c] });
                    await cdp2.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
                    await page.waitForTimeout(80);
                }
                await page.waitForTimeout(700);
                const doubled = await read();
                await cdp2.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: c.x - 20, y: c.y, id: 1 }, { x: c.x + 20, y: c.y, id: 2 }] });
                for (let k = 1; k <= 17; k++) await cdp2.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: c.x - 20 - 10 * k, y: c.y, id: 1 }, { x: c.x + 20 + 10 * k, y: c.y, id: 2 }] });
                await cdp2.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
                await page.waitForTimeout(700);
                const pinched = await read();
                await page.keyboard.press('Escape');
                await viewGone(page);
                const bare = (v) => v.under === 0 && v.arrows === 0 && v.text === '';
                check(`3. on a touch screen in the full view a double tap zooms nothing, and two fingers pinch the picture larger, up to its file's own size and no further (${file}px wide; gallery--larger, the grab cursor); at rest, after the double tap and while it is larger nothing stands under the picture (no caption, no dots, no word) and no arrow shows`, atRest.open === 1 && bare(atRest) && atRest.larger === false && doubled.open === 1 && Math.abs(doubled.width - atRest.width) <= 1 && doubled.larger === false && bare(doubled) && pinched.open === 1 && pinched.width > atRest.width * 1.5 && pinched.width <= file + 1 && bare(pinched) && pinched.larger === true && pinched.cursor === 'grab', JSON.stringify({ atRest, doubled, pinched, file }));
            }
            // From 900px on a touch screen the arrows at the window's edges show with the other controls and are hidden while a pinch has
            // the picture larger (the mouse can no longer make it larger since 3 Dec 2026, so a pinch is the one way to try it).
            {
                const wctx = await browser.newContext({ viewport: { width: 1366, height: 710 }, hasTouch: true });
                const wp = await wctx.newPage();
                const wrong = [];
                try {
                    await wp.goto(`${base}/projects/${many.data.slug}/`);
                    await slidesReady(wp);
                    const f = await wp.evaluate((sel) => { const r = document.querySelector(sel).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, 'project-slides:first-of-type .current .frame');
                    await wp.touchscreen.tap(f.x, f.y);
                    await viewRest(wp);
                    const arrow = () => wp.evaluate(() => { const a = document.querySelector('.pswp__button--arrow--next'); const img = [...document.querySelectorAll('.pswp__item[aria-hidden="false"] img.pswp__img')].pop(); const r = img.getBoundingClientRect(); return { vis: a ? getComputedStyle(a).visibility : '', larger: document.querySelector('.pswp').classList.contains('gallery--larger'), width: r.width, cx: r.left + r.width / 2, cy: r.top + r.height / 2 }; });
                    const before = await arrow();
                    const cdp3 = await wctx.newCDPSession(wp);
                    const c = { x: before.cx, y: before.cy };
                    await cdp3.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: c.x - 20, y: c.y, id: 1 }, { x: c.x + 20, y: c.y, id: 2 }] });
                    for (let k = 1; k <= 17; k++) await cdp3.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: c.x - 20 - 10 * k, y: c.y, id: 1 }, { x: c.x + 20 + 10 * k, y: c.y, id: 2 }] });
                    await cdp3.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
                    await wp.waitForTimeout(700);
                    const after = await arrow();
                    if (before.vis !== 'visible' || before.larger || after.vis !== 'hidden' || !after.larger || !(after.width > before.width * 1.2)) wrong.push(JSON.stringify({ before, after }));
                } catch (e) { wrong.push(`stopped: ${String(e.message).split('\n')[0]}`); }
                await wctx.close();
                check(`3. from 900px on a touch screen the full view's arrows at the window's edges show, and are hidden while two fingers have pinched the picture larger (${many.data.slug}, 1366 × 710)`, wrong.length === 0, wrong.join(' | '));
            }
        }
        // A swipe on the page's photo (2 Dec 2026): sideways it steps to the next photo when the finger lifts, and back; the page
        // does not scroll for it; up or down it scrolls the page as ever and steps nothing; a tap still opens the full view.
        if (many && firstSet(many).length > 2) {
            await page.goto(`${base}/projects/${many.data.slug}/`);
            await slidesReady(page);
            await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
            await rest(page);
            const cdp = await context.newCDPSession(page);
            const at = await page.evaluate(() => { const r = document.querySelector('project-slides .slide.current .frame').getBoundingClientRect(); return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) }; });
            const drag = async (dx, dy) => {
                await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [at] });
                for (let k = 1; k <= 8; k++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: at.x + (dx * k) / 8, y: at.y + (dy * k) / 8 }] });
                await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
                await rest(page);
                return page.evaluate(() => ({ index: document.querySelector('project-slides').state.index, y: scrollY, open: document.querySelectorAll('.pswp').length, touch: getComputedStyle(document.querySelector('project-slides .slide.current .frame')).touchAction }));
            };
            const left = await drag(-120, 6);
            const right = await drag(120, -4);
            const up = await drag(4, -200);
            check(`3. on a touch screen a sideways swipe on the page's photo steps to the next photo when the finger lifts and a swipe the other way back, without scrolling the page or opening the full view; a swipe up scrolls the page and steps nothing (touch-action pan-y pinch-zoom; ${many.data.slug})`,
                left.index === 1 && left.y === 0 && left.open === 0 && right.index === 0 && right.open === 0 && up.index === 0 && up.y > 50 && up.open === 0 && left.touch === 'pan-y pinch-zoom', JSON.stringify({ left, right, up }));
        }
        // From 900px on a screen that cannot hover the chevrons on the photo are always shown.
        if (many && firstSet(many).length > 1) {
            const tablet = await browser.newContext({ viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true });
            const t = await tablet.newPage();
            await t.goto(`${base}/projects/${many.data.slug}/`);
            await slidesReady(t);
            const seen = await t.evaluate(() => ({ hover: matchMedia('(hover: hover)').matches, wide: document.documentElement.clientWidth, opacity: [...document.querySelectorAll('project-slides:first-of-type .slide.current .arrow')].map(a => getComputedStyle(a).opacity).join() }));
            await tablet.close();
            check('3. from 900px on a screen that cannot hover the chevrons on the photo are shown without pointing at the set (1024 × 768, touch)', !seen.hover && seen.wide >= 900 && seen.opacity !== '' && seen.opacity.split(',').every(o => o === '1'), JSON.stringify(seen));
        }
        // The same on a page of text with one picture: a tap on the picture opens it, a tap on "Close" closes it.
        {
            const s = sheetFronts.find(f => sheetWants(f).image);
            if (s) {
                await page.goto(`${base}/${s.name}/`);
                await page.waitForFunction(() => { const img = document.querySelector('main.sheet img'); return img.complete && img.naturalWidth > 0; });
                const one = await page.evaluate(() => { const el = document.querySelector('main.sheet picture'); el.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
                await page.touchscreen.tap(one.x, one.y);
                await viewRest(page);
                const tapped = await page.evaluate(fullView);
                const touch = await page.evaluate(() => getComputedStyle(document.querySelector('main.sheet picture')).touchAction);
                if (tapped.open) await page.touchscreen.tap(...(await page.evaluate(() => { const r = document.querySelector('.pswp__button--close').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })));
                const closed = await viewGone(page);
                check(`3. on a touch screen a tap on the picture of a page of text opens it in the full view (touch-action manipulation: no double-tap zoom of the browser's on the page), and a tap on "Close" closes it (/${s.name}/)`, tapped.open === 1 && touch === 'manipulation' && closed, JSON.stringify({ open: tapped.open, touch, closed }));
            }
        }
        await context.close();
    }

    // 5. CMS fields
    {
        const config = matter(`---\n${readFileSync(join(root, '.pages.yml'), 'utf8')}\n---\n`, {}).data;
        const collection = (config.content ?? []).find(c => c.name === 'projects');
        const fields = new Map((collection?.fields ?? []).map(f => [f.name, f]));
        const keys = new Set(fronts.flatMap(f => Object.keys(f.data)));
        const unknown = [...keys].filter(k => !fields.has(k));
        check('5. every project front-matter key is a field in .pages.yml', unknown.length === 0, unknown.join(', '));
        const vocab = new Set((fields.get('tags')?.options?.values ?? []).map(v => (typeof v === 'object' ? v.value ?? v.name : v)));
        const used = [...new Set(fronts.flatMap(f => f.data.tags ?? []))].filter(t => !vocab.has(t));
        check('5. every tag in use is in the tags select', used.length === 0, used.join(', '));
        const photoFields = new Map((fields.get('images')?.fields ?? []).map(f => [f.name, f]));
        const photoKeys = [...new Set(fronts.flatMap(f => photos(f).flatMap(im => Object.keys(im))))].filter(k => !photoFields.has(k));
        check('5. every key of a project photo (image, alt, caption, set) is a field in .pages.yml', photoKeys.length === 0, photoKeys.join(', '));
        const set = photoFields.get('set');
        check('5. a photo\'s set is a number field in .pages.yml, whole numbers from 1', set?.type === 'number' && set?.options?.min === 1 && set?.options?.step === 1, JSON.stringify(set ?? null));
        // The home page's text: every key of content/site/index.md is a field of its entry; the intro is a
        // text of several lines whose help says how lines and links are written, the description a field of its own.
        {
            const home = (config.content ?? []).find(c => c.path === 'content/site/index.md');
            const homeFields = new Map((home?.fields ?? []).map(f => [f.name, f]));
            const homeKeys = Object.keys(matter(readFileSync(join(root, 'content/site/index.md'), 'utf8'), {}).data).filter(k => !homeFields.has(k));
            const help = String(homeFields.get('intro')?.description ?? '');
            check('5. the home page\'s intro and description are fields of its entry in .pages.yml: the intro a text of several lines, with help on lines and on how a link is written; every key of content/site/index.md is a field',
                home?.type === 'file' && homeKeys.length === 0 && homeFields.get('intro')?.type === 'text' && /line/i.test(help) && /\[[^\]]+\]\([^)]+\)/.test(help) && ['string', 'text'].includes(homeFields.get('description')?.type) && Boolean(homeFields.get('description')?.description),
                `keys without a field: ${homeKeys.join(', ') || 'none'}; intro: ${homeFields.get('intro')?.type}; description: ${homeFields.get('description')?.type}`);
        }
        const files = (config.content ?? []).filter(c => c.type === 'file').map(c => c.path).sort();
        check('5. the three text pages are editable: the home page\'s intro, About and Collaborations', JSON.stringify(files) === JSON.stringify(['content/site/collaborations.md', 'content/site/index.md', 'content/site/info.md']), files.join(', '));
        // The two pages of text with one picture: an entry each, with the same fields under the names the data layer reads
        // (title, fixed; the text; the picture, its description, its caption; the footnote), and every key of the
        // page's content file is one of them. Neither can be created, renamed or deleted: the site needs both files.
        {
            const media = (config.media?.extensions ?? []).join();
            const wrong = [];
            const shapes = [];
            for (const s of sheetFronts) {
                const entry = (config.content ?? []).find(c => c.path === `content/site/${s.name}.md`);
                const fields = new Map((entry?.fields ?? []).map(f => [f.name, f]));
                const f = (name) => fields.get(name) ?? {};
                const off = [];
                if (!entry || entry.type !== 'file' || entry.format !== 'yaml-frontmatter' || entry.operations?.create !== false || entry.operations?.rename !== false || entry.operations?.delete !== false) off.push('not a single file that stays where it is');
                if ([...fields.keys()].join() !== 'title,body,image,alt,caption,note') off.push(`fields ${[...fields.keys()].join(', ')}`);
                if (f('title').type !== 'string' || f('title').readonly !== true) off.push('the title can be changed');
                if (f('body').type !== 'rich-text' || f('body').options?.format !== 'markdown') off.push('the text is not Markdown');
                if (f('image').type !== 'image' || f('image').options?.path !== `images/${s.name}` || (f('image').options?.extensions ?? []).join() !== media) off.push(`the picture: ${JSON.stringify(f('image').options ?? null)}`);
                if (f('alt').type !== 'string' || !/can't see/.test(f('alt').description ?? '') || f('alt').required) off.push('the picture\'s description');
                if (f('caption').type !== 'string' || f('caption').required) off.push('the caption');
                if (f('note').type !== 'text' || f('note').required) off.push('the footnote is not plain text of several lines');
                const unknown = Object.keys(s.data).filter(k => !fields.has(k));
                if (unknown.length) off.push(`keys of the content file that are no field: ${unknown.join(', ')}`);
                if (off.length) wrong.push(`${s.name}: ${off.join('; ')}`);
                shapes.push(JSON.stringify((entry?.fields ?? []).map(({ name, label, type, readonly, description, options }) => ({ name, label, type, readonly, description: String(description ?? '').replaceAll(`images/${s.name}`, 'images/…'), options: { ...options, path: undefined } }))));
            }
            check('5. the About and the Collaborations page are each an entry in .pages.yml with the same fields, named as the data layer reads them: the title (fixed), the text, the picture (in the page\'s own folder under images/, every kind of file the media library takes), its description for people who can\'t see it, its caption and the footnote, none of them required; every key of the two content files is one of them', wrong.length === 0 && new Set(shapes).size === 1, wrong.join(' | ') || (new Set(shapes).size === 1 ? '' : 'the two entries differ in more than their folder'));
        }
        const details = fields.get('details');
        check('5. a project\'s "More details" is a field of plain text of several lines in .pages.yml, optional, with words on how to write it', details?.type === 'text' && details?.label === 'More details' && !details?.required && /empty line/.test(details?.description ?? '') && /\]\(/.test(details?.description ?? ''), JSON.stringify(details ?? null));
    }
} finally {
    await browser.close();
    server.close();
    madeServer.close();
}

const failed = results.filter(r => !r.ok);
console.log(`\nverify: ${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length ? 1 : 0);
