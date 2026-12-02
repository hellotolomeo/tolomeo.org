/**
 * The data layer: content/ → flat, sorted, template-ready data. build.js and
 * server.js both call loadContent(), so the dev server and the built site
 * render from the same shapes. Templates never reach into raw front matter.
 *
 * Pages CMS drops keys that are null, empty or [] when it saves, so every
 * field is defaulted here. Image values may be a full public path
 * (/images/projects/x/a.jpg, what the CMS writes), a path under images/, or a
 * bare file name (resolved under images/projects/<slug>/). `images` entries
 * may be { image, alt, caption, set } objects or bare strings; a caption is one
 * line of Markdown; `set` is the number of the group the photo is shown in (1
 * when it is left out), and a project page shows its sets one under the other.
 * The pages of text with one picture (About, Collaborations: content/site/) have
 * `image`, `alt`, `caption` and `note` (a footnote) beside their text.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import { markdown, markdownInline, markdownText } from './markdown.js';
import { markdownLines } from './markdown.js';

// Grid cells offer every size of the cover and say how wide the thumbnail is (coverSizes), so the
// browser takes the smallest file that is sharp enough; a project page shows each set of photos one
// photo at a time, as large as fits (components/project-slides.css).

/**
 * @param {{ root: string, images: Map<string, object>, config: object, log?: Function }} options
 */
export function loadContent({ root, images, config, log = () => {} }) {
    const warn = (msg) => log(`content: ${msg}`);
    const index = readFront(join(root, 'content/site/index.md'));
    const sheets = SHEETS.map(page => sheet(page, readFront(join(root, 'content/site', `${page.name}.md`)), { images, warn }));

    const seen = new Set();
    const raw = readdirSync(join(root, 'content/projects'))
        .filter(name => name.endsWith('.md') && !name.startsWith('.'))
        .sort()
        .map(name => normalize(readFront(join(root, 'content/projects', name)), name, warn))
        .filter(p => {
            if (seen.has(p.slug)) { warn(`${p.slug}: another file already uses this slug; ignoring the later file`); return false; }
            seen.add(p.slug);
            return true;
        });

    const projects = order(raw.filter(p => p.published), warn)
        .map(p => shape(p, { images, warn }));
    // The projects either side of each one, in the order the Index lists them (sub-items in
    // their place): what the words "previous" and "next" of a project page lead to. The first
    // has no previous and the last no next; the fields are then ''.
    projects.forEach((p, i) => {
        const before = projects[i - 1];
        const after = projects[i + 1];
        p.prevSlug = before?.slug ?? '';
        p.prevTitle = before?.title ?? '';
        p.prevHref = before?.href ?? '';
        p.nextSlug = after?.slug ?? '';
        p.nextTitle = after?.title ?? '';
        p.nextHref = after?.href ?? '';
        // How wide a photo is shown depends on whether the page has a "previous" in its corner
        // (slideSizes), so every photo's `sizes` is written now that this is known.
        for (const set of p.sets) for (const s of set.slides) s.sizes = slideSizes(s, set.slides.length > 1 && Boolean(before));
    });

    const tags = [...new Set(projects.flatMap(p => p.tags))].sort((a, b) => a.localeCompare(b));
    return {
        site: homeText(index.data),
        sheets,
        projects,
        // What the index component needs, and nothing more (but see lean()): it rides on the page as JSON.
        indexProjects: projects.map(lean),
        tags,
        coversCss: coversCss(projects, config),
        slidesCss: slidesCss(projects),
        figuresCss: figuresCss(sheets),
    };
}

// The home page's text, from the front matter of content/site/index.md (exported for
// scripts/verify.js). `intro` is one field of several lines: each line that is not empty is a
// line of Markdown, and the page prints it as a part of its own (a block below 720px; from 720px
// the parts run on as one paragraph). `description` is the meta description of the home page,
// About and Collaborations: plain text; left empty, it is the words of the intro.
export function homeText(data) {
    const lines = str(data?.intro).split(/\r\n?|\n/).map(line => line.trim()).filter(Boolean);
    return {
        intro: lines.map(markdownInline).filter(Boolean),
        description: str(data?.description).replace(/\s+/g, ' ') || markdownText(lines.join(' ')),
    };
}

function readFront(path) {
    // gray-matter caches by input string unless options are passed; {} keeps edits live in dev.
    return matter(readFileSync(path, 'utf8'), {});
}

// js-yaml reads date-like text (2024-05-01) as a Date; the site wants the text as written.
const str = (v) => (v === null || v === undefined ? '' : v instanceof Date ? v.toISOString().slice(0, 10) : String(v)).trim();
const list = (v) => (Array.isArray(v) ? v : v === null || v === undefined || v === '' ? [] : [v]);
const num = (v, fallback) => (Number.isFinite(Number(v)) && v !== '' && v !== null ? Number(v) : fallback);
// A whole number from 1 (a photo's set), or null for anything else.
const whole = (v) => (Number.isInteger(num(v, null)) && num(v, null) >= 1 ? num(v, null) : null);

// The dates as the site prints them (the owner's format of 19 Nov 2026): a year loses its century
// and the first one takes an apostrophe, a range is an en dash with no spaces round it.
// 2026 → ’26, 2023 - 2026 → ’23–26, 2025, 2026 → ’25, 26, 2023 – → ’23–. The content keeps the
// years as typed, in full; text without a four-digit year (one typed short already) is printed as it is.
export function shortYears(value) {
    const typed = str(value);
    let first = true;
    return typed
        .replace(/(\b(?:19|20)\d\d\b)\s*[-–—]\s*/g, '$1–')
        .replace(/\s*[-–—]\s*(\b(?:19|20)\d\d\b)/g, '–$1')
        .replace(/\b(?:19|20)(\d\d)\b/g, (_, yy) => {
            const out = first ? `’${yy}` : yy;
            first = false;
            return out;
        });
}

// Front matter with every field present and typed.
function normalize({ data, content }, file, warn) {
    const slug = str(data.slug) || file.replace(/\.md$/, '');
    return {
        slug,
        title: str(data.title) || slug,
        order: num(data.order, Infinity),
        years: str(data.years),
        yearStart: num(data.year_start, null),
        yearEnd: num(data.year_end, null),
        tags: list(data.tags).map(str).filter(Boolean),
        role: list(data.role).map(str).filter(Boolean),
        client: str(data.client),
        // "More details": plain text of several lines, in blocks with an empty line between two
        // of them, each line one line of Markdown (details() below makes the page's HTML of it).
        // A list of lines (typed as YAML by hand) is read as those lines.
        details: Array.isArray(data.details) ? data.details.map(str).join('\n') : str(data.details),
        parent: str(data.parent) || null,
        published: data.published === true,
        cover: str(data.cover),
        images: list(data.images).map((entry) => {
            if (typeof entry === 'string') return { image: str(entry), alt: '', caption: '', set: 1 };
            // Left out (the CMS drops an empty field), a photo is in set 1.
            const set = whole(entry?.set);
            if (set === null && str(entry?.set) !== '') warn(`${slug}: photo set "${str(entry?.set)}" is not a whole number from 1; shown in set 1`);
            return { image: str(entry?.image), alt: str(entry?.alt), caption: str(entry?.caption), set: set ?? 1 };
        }).filter(e => e.image),
        photoLinks: list(data.photo_links)
            .map(l => ({ label: str(l?.label) || str(l?.url), url: str(l?.url) }))
            .filter(l => /^https?:\/\//i.test(l.url)),
        body: content ?? '',
    };
}

// Top-level projects by `order`; each followed directly by its children, by `order`.
// A child whose parent is missing or unpublished stands on its own, with a warning.
// (Exported for scripts/verify.js, which checks the cases below.)
export function order(published, warn) {
    const bySlug = new Map(published.map(p => [p.slug, p]));
    const byOrder = (a, b) => a.order - b.order || a.title.localeCompare(b.title);
    const children = new Map();
    const top = [];
    // Only one level of nesting: a child's parent must itself be top-level. A grandchild,
    // a project that is its own parent and every member of a cycle stand on their own.
    // Decided from the parents as typed: the loop below clears the parent of a project it lists
    // on its own, and read from there the second of two projects that name each other found the
    // first one top-level and became its sub-project.
    const typed = new Map(published.map(p => [p.slug, p.parent]));
    const topLevel = (q) => !typed.get(q.slug) || !bySlug.has(typed.get(q.slug)) || typed.get(q.slug) === q.slug;
    for (const p of published) {
        const parent = p.parent ? bySlug.get(p.parent) : null;
        if (parent && parent !== p && topLevel(parent)) {
            if (!children.has(p.parent)) children.set(p.parent, []);
            children.get(p.parent).push(p);
        } else {
            if (p.parent) warn(`${p.slug}: parent "${p.parent}" is not a published top-level project; listed on its own`);
            p.parent = null;
            top.push(p);
        }
    }
    const out = [];
    for (const p of top.sort(byOrder)) {
        out.push(p);
        for (const c of (children.get(p.slug) ?? []).sort(byOrder)) out.push(c);
    }
    return out;
}

function shape(p, { images, warn }) {
    const pic = (value, alt = '', placeholder = false) => picture(value, p.slug, alt, images, warn, placeholder);
    // Only the grid needs an image where one is missing; elsewhere a missing photo is left out.
    const cover = pic(p.cover, '', true);
    const photos = p.images
        .map(({ image, alt, caption, set }) => ({ pic: pic(image, alt || p.title), caption: markdownInline(caption), set }))
        .filter(s => s.pic);
    // The sets in ascending number order (the numbers need not be consecutive, nor the list
    // grouped); inside a set the photos keep their order in the list. A set is one
    // <project-slides>: its id is what client/slides.css hangs each photo's proportions on.
    const numbers = [...new Set(photos.map(s => s.set))].sort((a, b) => a - b);
    const sets = numbers.map((n, i) => ({
        id: `slides-${p.slug}-${i + 1}`,
        label: numbers.length > 1 ? `Photos of ${p.title}, set ${i + 1} of ${numbers.length}` : `Photos of ${p.title}`,
        slides: photos.filter(s => s.set === n).map(s => slide(s.pic, s.caption)),
    }));
    return {
        slug: p.slug,
        title: p.title,
        years: shortYears(p.years),
        // The date its row prints in the Index list: a sub-project's row prints none (20 Nov 2026;
        // its own page still prints `years`), so this is '' there.
        listYears: p.parent ? '' : shortYears(p.years),
        tags: p.tags,
        role: p.role.join(', '),
        client: p.client,
        details: details(p.details),
        child: Boolean(p.parent),
        parent: p.parent,
        href: `/projects/${p.slug}/`,
        body: markdown(p.body),
        cover,
        sets,
        // The page loads its scripts only if some set has a photo to move to.
        scripted: sets.some(s => s.slides.length > 1),
        photoLinks: p.photoLinks,
    };
}

// The fields the index component reads; the cover at grid sizes. `years` is the one it does not
// read: the template printed it in the date cell until 20 Nov 2026 and prints `listYears` since.
// It stays in the data for the browser that still has that template in its cache when the new
// page arrives: without it every row of that visitor's list lost its date until the cache expired.
function lean(p) {
    const c = p.cover;
    return {
        slug: p.slug,
        title: p.title,
        years: p.years,
        listYears: p.listYears,
        tags: p.tags,
        child: p.child,
        href: p.href,
        cover: c ? { src: c.small, srcset: c.srcset, webp: c.webp || c.smallWebp, sizes: coverSizes(c), width: c.width, height: c.height } : null,
    };
}

// A thumbnail's width, as its `sizes` (components/project-index.css; the picture itself, which has
// no border). From 720px a cell is a quarter of what the page has left after the 20px either side
// of the index and the 29px between its two columns, (100vw - 69px) / 4, and the thumbnail as large
// as fits 88% of that width and 49.9733% of it in height (86.5% of a 341.2 : 197.12 cell). Below
// 720px, where the grid is one column, a cell is the page wide and the thumbnail as large as fits
// that width less 124px and 132% of it in height. (Exported for scripts/verify.js, which also
// checks it for proportions no cover has today.)
export function coverSizes(c) {
    const a = aspect(c) ?? 1.5;
    return `(max-width: 719.98px) min(calc(100vw - 124px), calc(132vw * ${a})), min(calc(22vw - 15.18px), calc((12.4933vw - 8.6204px) * ${a}))`;
}

// One photo of a project page, as the project-slides component prints it; `caption` is HTML.
// Its `sizes` is filled in by loadContent() once the project's place in the Index is known.
function slide(g, caption) {
    return { src: g.src, srcset: g.srcset, webp: g.webp, sizes: '', width: g.width, height: g.height, alt: g.alt, caption };
}

// An image value → { key, src, srcset, webp, small, smallWebp, width, height, alt }, or null.
function picture(value, slug, alt, images, warn, placeholder) {
    if (!value) return null;
    const rel = relPath(value, slug);
    let info = images.get(rel);
    if (!info) {
        warn(`${slug}: image not found: ${value}`);
        info = placeholder ? images.get('placeholder.png') : null;
        if (!info) return null;
    }
    if (info.type !== 'raster' || !info.variants?.length) {
        const src = encodeURI(info.src);
        return { key: rel, src, srcset: '', webp: '', small: src, smallWebp: '', width: info.width ?? '', height: info.height ?? '', alt };
    }
    // Encoded, so a file name with a space or a comma can't break a srcset.
    const v = info.variants.map(x => ({ width: x.width, jpg: encodeURI(x.jpg), webp: encodeURI(x.webp) }));
    const smallest = v[0];
    return {
        key: rel,
        src: v[v.length - 1].jpg,
        srcset: v.map(x => `${x.jpg} ${x.width}w`).join(', '),
        webp: v.map(x => `${x.webp} ${x.width}w`).join(', '),
        small: smallest.jpg,
        smallWebp: smallest.webp,
        width: info.width,
        height: info.height,
        alt,
    };
}

/** An image value as written in content → its path under images/ (the four spellings above). */
export function relPath(value, slug) {
    let v = value.trim().replace(/\\/g, '/');
    try { v = decodeURIComponent(v); } catch { /* not encoded */ }
    if (v.startsWith('/images/')) return v.slice('/images/'.length);
    if (v.startsWith('images/')) return v.slice('images/'.length);
    if (!v.includes('/')) return `projects/${slug}/${v}`;
    return v.replace(/^\/+/, '');
}

const aspect = (pic) => (pic?.width && pic?.height ? Math.round((pic.width / pic.height) * 10000) / 10000 : null);

// A photo is as large as fits its room (components/project-slides.css), and `sizes` says that width
// before any stylesheet is read. Below 900px: the page less 24px on either side, and the window's
// height less the 95px header and the 111.86px kept under the photo: a row with a caption of two
// lines and the first two lines of the project's information after it (CLAUDE.md, "A set's
// measures"), so that even a low window shows that there is text. From 900px the photos are the
// left half of the page: the page less its 34px paddings and the 17px between the halves, halved
// (50vw - 42.5px), and the height less the 71px header and the caption's 70px. There a photo that
// may have a chevron at its lower left corner (it has others in its set) on a page that has the
// word "previous" in the window's lower left corner (every project but the first) keeps clear of
// that word (`cornered`): it either ends 60px before the half's left edge or is 48px less tall,
// whichever leaves it larger.
function slideSizes(g, cornered) {
    const a = aspect(g) ?? 1.5;
    const narrow = `min(calc(100vw - 48px), calc((100vh - 206.86px) * ${a}))`;
    const tall = `calc((100vh - 141px) * ${a})`;
    const wide = cornered
        ? `min(calc(50vw - 42.5px), max(min(${tall}, calc(50vw - 102.5px)), calc((100vh - 189px) * ${a})))`
        : `min(calc(50vw - 42.5px), ${tall})`;
    return `(max-width: 899px) ${narrow}, ${wide}`;
}

// A project's "More details" → the HTML its page prints under the years: a block of the text is
// a <div class="extra">, each of its lines a <p> (client/project.css puts one empty line before a block).
function details(text) {
    return markdownLines(text).map(lines => `<div class="extra">\n${lines.map(line => `<p>${line}</p>`).join('\n')}\n</div>`).join('\n');
}

// --- The pages of text with one picture (shared/pages/sheet.html, client/sheet.css).
// `name` is the content file (content/site/<name>.md), the page's address (/<name>/) and the
// folder a bare file name is looked for in (images/<name>/); `title` stands in for a title that
// is left empty. The first is the About page, at the address it has always had.
const SHEETS = [{ name: 'info', title: 'About' }, { name: 'collaborations', title: 'Collaborations' }];

// One such page, every field present (the CMS drops what is empty): the text, the picture with its
// description (`alt`, '' when none is written: the picture is then passed over by a screen
// reader), the caption (one line of Markdown) and the footnote. A page without a picture has no
// caption either: a caption is the picture's.
// (Exported for scripts/verify.js, which checks made-up pages.)
export function sheet({ name, title }, { data, content }, { images, warn }) {
    const value = str(data.image);
    // The CMS writes the full public path; a bare file name is looked for in the page's own folder.
    const g = picture(value && !/[\\/]/.test(value) ? `${name}/${value}` : value, name, str(data.alt), images, warn, false);
    return {
        name,
        href: `/${name}/`,
        title: str(data.title) || title,
        body: markdown(content ?? ''),
        // What client/figures.css hangs the picture's proportions on.
        id: `figure-${name}`,
        picture: g ? { src: g.src, srcset: g.srcset, webp: g.webp, sizes: sheetSizes(g), width: g.width, height: g.height, alt: g.alt } : null,
        caption: g ? markdownInline(str(data.caption)) : '',
        note: note(data.note),
    };
}

// A footnote → its paragraphs: an empty line starts a new one, and each is one line of Markdown,
// so the mark it starts with ("* By …") stays a mark: read as a block, that line would be a list
// item and lose it.
function note(value) {
    const typed = Array.isArray(value) ? value.map(str).join('\n\n') : str(value);
    return typed.split(/(?:\r\n?|\n)[\t ]*(?:\r\n?|\n)\s*/).map(block => markdownInline(block.replace(/\s+/g, ' ').trim())).filter(Boolean).map(html => `<p>${html}</p>`).join('\n');
}

// The picture of such a page is as large as fits its room (client/sheet.css), and `sizes` says that
// width before any stylesheet is read. Below 900px: the page less 24px on either side. From 900px
// the picture is in the left half of the page (the page less its 34px paddings and the 17px
// between the halves, halved: 50vw - 42.5px) and no taller than what the window has left under the
// 71px header, less 76px (or than 160px, where less than that is left).
function sheetSizes(g) {
    const a = aspect(g) ?? 1.5;
    return `(max-width: 899px) calc(100vw - 48px), min(calc(50vw - 42.5px), calc(max(160px, 100vh - 147px) * ${a}))`;
}

// --- Generated stylesheets: proportions never go inline. Each picture's box (`.box` in the grid,
// `.frame` on a project page: names from when it had a border) takes its image's own proportions
// (--a), so no photo is ever cropped and the box, with its shadow, is exactly the picture.

// Text as a CSS string. Letters, digits, spaces and , . - stand as they are; every other character
// is a hex escape with the space that ends it (\22 for a double quote, \5c for a backslash, \a for
// a line break, \2019 for the apostrophe), so nothing typed in the CMS can end the string or the
// rule, and the file is plain ASCII whatever charset it is served with.
const cssString = (text) => `"${[...text].map(ch => (/[A-Za-z0-9 ,.-]/.test(ch) ? ch : `\\${ch.codePointAt(0).toString(16)} `)).join('')}"`;

// Every distinct date the Index list prints (`listYears` as shaped: short, and none for a
// sub-project, whose row prints no date), in list order, one to a line. White space is one space,
// as the browser prints it in the row: a line break typed inside a date must not make two short
// lines of it here.
const dateLines = (projects) => [...new Set(projects.map(p => String(p.listYears ?? '').replace(/[\t\n\f\r ]+/g, ' ').trim()).filter(Boolean))].join('\n');

/**
 * client/covers.css, the home page's generated rules (components/project-index.css): the tag
 * colour; --dates, the text that makes the list's date column as wide as the widest date a row
 * prints (every row prints it, unseen, in its date cell); and one rule per grid cell.
 */
export function coversCss(projects, config) {
    const rules = [`:root{--tag:${config.TAG_COLOR}}`];
    const dates = dateLines(projects);
    if (dates) rules.push(`project-index{--dates:${cssString(dates)}}`);
    for (const p of projects) {
        const a = aspect(p.cover);
        if (a) rules.push(`project-index #cell-${p.slug}{--a:${a}}`);
    }
    return rules.join('\n') + '\n';
}

/** client/slides.css: one rule per project photo, by its set's element and its place in the set (components/project-slides.css). */
export function slidesCss(projects) {
    const rules = [];
    for (const p of projects) {
        for (const set of p.sets) {
            set.slides.forEach((s, i) => {
                const a = aspect(s);
                if (a) rules.push(`#${set.id} .slide:nth-child(${i + 1}){--a:${a}}`);
            });
        }
    }
    return rules.join('\n') + '\n';
}

/** client/figures.css: one rule per page of text with a picture, by its figure's id (client/sheet.css). */
export function figuresCss(sheets) {
    const rules = [];
    for (const page of sheets) {
        const a = aspect(page.picture);
        if (a) rules.push(`#${page.id}{--a:${a}}`);
    }
    return rules.join('\n') + (rules.length ? '\n' : '');
}
