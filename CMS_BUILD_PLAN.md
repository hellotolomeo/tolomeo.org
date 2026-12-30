# CMS build plan: a database-backed admin that publishes a static site

Second version, 30 Dec 2026. It replaces the plan of 6 Dec 2026 (an editor of files, with a
private repository for content), which the owner dropped on 30 Dec; that text is in this file's
history. **A plan, not yet approved to build.** Nothing here is built, and nothing in `CLAUDE.md`
changes until a step is built and the owner has seen it. Where a line says "proposed", the owner
has not decided it.

Two people are named: **Tolomeo**, who edits the site's content, and **the owner**, who decides on
the build (as in `CLAUDE.md`). Figures were measured on 4 to 6 Dec 2026 in one cloud container
("Measurements"); what could not be checked is under "Not verified".

## The plan in one screen

```
admin.tolomeo.org  (one host)                storage bucket           static host, a CDN
  the admin: forms, built with Zeldman  -->  every photo         
  Postgres: all content, unpublished too     each published pack  
  preview: the real site, drawn from         nightly database dumps
           what is in the database
  Publish: export, build, upload  -------------------------------->  tolomeo.org
```

- Tolomeo works at `admin.tolomeo.org`: forms on the left, the real site beside them. Adding,
  editing and reordering are saved to the database at once and show in the preview. Nothing is
  live.
- **Publish** exports the content, builds the same static site as today on the admin's host and
  uploads it to a static host. No GitHub Action runs, and nothing is committed.
- The public site stays what it is: static, pre-rendered, complete before JavaScript. Only where
  it is hosted changes.
- GitHub keeps the code and runs the checks. It no longer holds content or photos, and no longer
  hosts the site.

## Why, and what changed from the first plan

What is wrong today has not changed: no preview (a save in Pages CMS is live), everything public
(drafts, old versions, and the text and photos of the two unpublished projects), photos in git for
good (71.2 MB of the history's 80.6 MB), and a generic editing screen in which a project's place
is a number typed by hand.

The first plan answered that with files in a second, private repository. The owner, 30 Dec:
"we're still putting images in repos. that feels wrong." and "my inclination would be database
backed, content managed separate from code." Two things made that the better plan and not only a
preference:

- No feature of GitHub rewards keeping photos in a repository. The second repository was a
  workaround for one rule (free GitHub Pages needs a public repository).
- The admin needs a host in either plan, so a database adds no machine. Once the photos leave
  git, a content repository would hold 248 KB of text, which does not earn a second repository,
  a deploy key and a draft branch.

Content in a database with a static site published from it is one of the two usual shapes for a
site like this (a "headless CMS" in front of a static site generator); the other is content as
files in git, which is what the site has now.

## Decisions so far

| Date | Decision | The owner's words |
| --- | --- | --- |
| 4 Dec | An admin for Tolomeo, with preview before publishing. | "building some kind of admin panel for tolomeo to manage projects/descriptions/images/captions/orders/etc … ideally having preview ability before publishing" |
| 4 Dec | Save and publish are separate things. | "Separate "save" from "publish". the point is we want preview before it goes live" |
| 4 Dec | The admin's screen is built with Zeldman. | "ideally using zeldman / not another thing like lit or whatever" |
| 4 Dec | No spreadsheet as the source of content. | "that honestly seems like another management hassle" |
| 4 Dec | The owner's content editor for flora is the model for the screen. | "i already built a static markdown editor / previewer … maybe something like that could be useful here" |
| 30 Dec | No second repository; probably no GitHub Pages. | "i want to scrap the two repos plan and probably github pages" |
| 30 Dec | A database, a static site published from it, files on a CDN. | "database-backed with publish-to-static, files hosted on CDN somewhere" |
| 30 Dec | Zeldman and Postgres. | "can keep it mostly zeldman and postgres." |
| 30 Dec | Preview covers adding, editing and reordering. | "we'll need preview when we're adding/editing/reordering content" |

Superseded: "a static file editor" and the two repositories (both 6 Dec). Still standing from
6 Dec: the public repository's history may be rewritten so that a checkout is small ("we can
rewrite history so the code checkout isn't unnecessarily large").

## What stays as it is

- The public site, to the pixel: the templates, the components, the "Design" section of
  `CLAUDE.md`, every page complete HTML before JavaScript.
- The build (`node build.js`), the data layer (`server/content.js`), the image step
  (`server/images.js`) and `npm run verify`. See "The content pack": they keep reading what they
  read today.
- The fields. A project, a photo and a page of text have the fields they have now, with the same
  names and the same meaning (Markdown where it is Markdown today, plain text where it is plain).
- The two photo steps: **shrink** once at upload (HEIC and TIFF to JPEG, the long edge to 2000px
  at most) and **sizes** at build (up to three widths, as JPEG and WebP).
- The code's home: this repository, public, with its checks on branches.

## The pieces

### The database

Postgres holds everything Tolomeo can edit, published or not. Proposed tables:

| Table | Holds |
| --- | --- |
| `projects` | A project's fields; `position` and `parent_id` for its place in the list; `published` (the hidden switch); its thumbnail. |
| `photos` | One row per photo: its file in the bucket, width and height, description, caption, set, position. A project's photos and the pictures of the pages of text. |
| `links` | A project's links to more photos: label, address, position. |
| `pages` | The home page's intro and description; About and Collaborations (text, picture, caption, footnote). |
| `tags` | The closed list of types (the 28 of today's `.pages.yml`). |
| `snapshots` | One row per Publish: the whole content at that moment, who, when, and the code commit the site was built with. |

- Order is a `position` per level and a `parent_id`, changed in one transaction when a project is
  moved. Nobody types `2.1`.
- The schema is plain SQL files applied in order at start. No ORM.
- The database is reached through one address (`DATABASE_URL`), so it can move from the admin's
  host to a managed Postgres without a change in the code.

### The content pack: what the build reads

The build never talks to the database. It reads a **pack**: an export of the content as the tree
it reads today, `content/site/*.md`, `content/projects/<slug>.md` and `images/…`, written by the
admin's export and committed nowhere (both folders become git-ignored).

Why this format: `loadContent()` turns each Markdown file into a record and everything after
that works on records; `processImages()` walks `images/`; and `scripts/verify.js` (8,592 lines)
reads `content/` and `images/` directly to know what the site should contain. With the pack in
that shape, none of the three changes, and the 500-odd checks keep their meaning. The one change
is that `build.js` and `server.js` take the content's folder as a setting. One JSON file in place
of the tree would be tidier and can come later without anyone noticing; it is not worth rewriting
the checks for.

There are two packs:

- **The working pack**, on the admin's host: everything in the database, hidden projects
  included, rewritten after each save (the file that changed). The preview is drawn from it.
- **The published pack**: what a Publish exported. Only published projects and the pages, and
  only their photos, so nothing unpublished reaches the build. Kept in the bucket; the newest is
  what the site shows.

The export writes `order` and `parent` from the positions, so `order()` in `server/content.js`
stays the one rule for what is a sub-project.

### The admin and its preview

The admin is served by the site's own server on the admin's host: the forms at `/_admin`, and at
every other address the site itself, drawn per request from the working pack by the same
templates and data layer as the build (0.13 to 0.18 s a page, measured). The preview is a frame
of that site beside the forms.

- **Editing**: a field is saved 300 ms after the last keystroke, and the frame loads its page
  again with its scroll kept. No Save button.
- **Adding**: a new project starts hidden. The preview shows hidden projects as they would look
  if published, so a project can be built up and looked at before its switch is turned on. A
  second view shows exactly what Publish would publish, without them (proposed).
- **Reordering**: moving a project up, down, under another or out again shows at once in the
  frame's Index, and `previous` / `next` on the project pages follow. The same for a project's
  photos and their sets.
- The frame can be set to a phone's width and a desktop's (proposed): the site has two layouts
  on each kind of page.
- The draft site is also open at the host's address in an ordinary tab, behind the login, so it
  can be checked on a real phone.
- Nothing is added inside the previewed pages: no "draft" label, no marker. What is hidden is
  marked in the admin's own list.

The admin's code is in `admin/` at the root of this repository. `build.js` copies only
`components/`, `client/`, `lib/`, `fonts/` and `public/`, so nothing of it reaches `dist/`; a
check in `npm run verify` holds that. `/_admin` is a 404 unless the server is started as the
admin.

### Drafts, hidden projects and Publish

Two things that must not be confused:

- **Unpublished changes**: everything saved since the last Publish. The preview shows them, the
  site does not.
- **A hidden project** (`published` off): not on the site even after a Publish.

The buttons:

- **Publish**: records a snapshot, exports the published pack, builds, checks that every address
  a page points at exists (the part of `npm run verify` that needs no browser, seconds), and
  uploads. A build or a check that fails publishes nothing and says why in plain words: a link
  typed to a page that does not exist no longer goes live. Everything saved is published together
  (proposed; one project at a time is not in the first version, because a reordering touches
  several projects).
- **Changes**: what Publish would publish, in plain words (which projects, which fields, which
  photos), with the text differences behind a fold.
- **Discard**: back to the last snapshot, after a confirmation that lists what would be lost.
- **History**: the snapshots, newest first. An older one can be brought back as unpublished
  changes, looked at in the preview, and published.

### Photos

- Upload in the admin, several at once. The shrink step runs on the host before anything is
  stored, so only the web copy is ever kept. HEIC needs `heif-convert` on the host, as CI has it
  today.
- The file goes to the **bucket** under a key that is never reused (a photo is replaced by a new
  key, never overwritten), and to the host's disk as a cache. The bucket is private.
- The sizes step is unchanged, at build. Its output is in `dist/` under content-hashed names and
  is uploaded with the site, so **the photos a visitor loads come from the static host, on the
  site's own address**, as today. No address in the markup changes, and the checks of which file
  a browser takes still read `dist/`.
- Serving photos from an address of their own (`media.…`), sized at upload, would make a publish
  smaller and lift the static host's file limit. Not now: it changes every picture's address and
  the checks with them. The limit is far off (below).

### The static site's host

GitHub Pages can only be filled by a commit or by a GitHub Action, so a host that builds the
site itself cannot upload to it. The site moves to a static host that takes a folder from a
command line.

Proposed: **Cloudflare**, for the site (Workers static assets, which Cloudflare now recommends
over Pages for new projects) and for the bucket (R2), in one account.

- Free at this size by its published limits: 20,000 files a site and 25 MiB a file (the build is
  about 900 files and 99 MB; at today's five files a photo that is room for about 3,800 photos);
  10 GB of storage with no charge for downloads (the photos are 57 MB).
- **It needs the domain's DNS at Cloudflare** for `tolomeo.org` itself. Whoever holds the domain
  moves its name servers, and every existing record, mail included, has to be carried over.
- The host must answer as GitHub Pages does where the site depends on it: `404.html` for an
  unknown address, `/projects/<slug>/` with its slash, and the cache lifetimes the site was
  measured with (`CLAUDE.md`, "Fetched ahead": files reusable for ten minutes without asking;
  the hashed picture files can be kept far longer). Settled on a test address before the domain
  moves.
- `public/CNAME` is GitHub Pages' file and goes at the cutover.

Any static host with an upload command would do (Netlify, Bunny, a bucket behind a CDN). A way
to stay on GitHub Pages exists too: a thin Action that fetches a finished `dist/` from the bucket
and deploys it. It keeps the DNS where it is and costs a minute a publish.

### How a code change goes live

One machine builds the site: the admin's host. It follows this repository's `main` (proposed: it
looks every few minutes, since a private host cannot be called from outside). When `main` has
moved it pulls, installs if the lockfile changed, restarts the admin, rebuilds from the newest
published pack and uploads. A build that fails uploads nothing and the last upload stays.

Before every Publish the host checks that it is on `main` as it is on GitHub, so the preview and
the published site are drawn by the same templates. Each snapshot records the commit it was
built with.

Alternative, if the owner would rather the host held no key to the static host: GitHub's Action
builds and uploads, started by a push to `main` and by Publish. A publish then takes one to two
minutes.

### Checks, sessions and a local machine

Anything that builds the site away from the host first fetches the newest published pack:
`npm run content` (new) fills `content/` and `images/` from the bucket, with a read-only key.
Then `npm run build`, `npm run dev` and `npm run verify` work as today. This is what CI does on a
branch, and what a code session does before it builds.

### Backups

- Every Publish: a snapshot row, and the published pack in the bucket.
- Every night: a dump of the database to the bucket, the last 30 kept (proposed).
- Photos are in the bucket from the moment they are uploaded.

So the host is replaceable: this repository, last night's dump and the bucket rebuild it. That
is rehearsed once before Tolomeo relies on it (build order, step 5).

### The admin's host

A machine with Node, Postgres, `heif-convert`, git and the static host's upload tool.

- Proposed for a first try: **a VM at exe.dev**, with Postgres on the same VM. Its proxy gives
  `admin.tolomeo.org` a certificate and a login, and the VM is shared with Tolomeo by e-mail
  address; it is never made public.
- The admin has no login of its own while it sits behind such a proxy. A login of its own is
  built before it ever runs anywhere without one.
- Its own check stays in every case: a write is taken only from the admin's own page (`Origin`
  equal to `Host`, and a JSON content type), so another website cannot write through Tolomeo's
  browser.
- Keys on the host: the database's, the bucket's (read and write) and the static host's (upload
  to this one site). None of them can change this repository.
- Moving later (a small paid server, or a platform with a managed Postgres) changes settings,
  not code.

## The admin in detail

### What carries over from the flora editor

`BaseComponent.js` is byte-identical in flora, upstream Zeldman and this repository, so its
components run here unchanged.

- The shell: tabs, the frame, following the frame's address, reloading it after a save with its
  scroll kept.
- The draft of each field: a field shows its draft where it has one, so an answer from the
  server never changes what is being typed. "Saving…" and "Saved".
- Writes leave one at a time, each naming the version of what it was made from; a write over
  something that changed in the meantime (a second tab) is refused, and the screen shows it as
  it is now.
- A button acts once: a double click is one press.

### What does not carry over

Its writer of files, its Source tab and its git-based Changes tab (there are no files to show),
its Nav and Site tabs, Fastify and bun.

### What is new

- **Projects**: the list in the Index's order, with moving, the hidden switch, and a new project
  (its slug made from its title, never one in use).
- **A project's form**: title, years (and the two sorting years), types, role, for, More details,
  description, links to more photos. The help lines are those of today's `.pages.yml`. Markdown
  fields are plain text boxes; no rich-text editor.
- **A project's photos**: upload, order, and per photo its description, caption and set; which
  one is the thumbnail.
- **The pages of text**: the home page's intro and description; About and Collaborations.
- **Publish, Changes, Discard, History.**
- **The one-off import** of today's `content/` and `images/`.

### Rules the admin keeps

- **It never writes anything the person did not type**: no default text, no generated
  descriptions; an empty field stays empty (`CLAUDE.md`, "Never invent content"). The admin's own
  labels are never on the site.
- Types come from the closed list. A slug is lower-case words joined by hyphens. A set is a whole
  number from 1.
- The footnote of a page of text stays plain text: read as rich text it loses its asterisk
  (`CLAUDE.md`, "The pages of text").
- Dependencies: the site's stay the four it has. The admin's (`pg` for Postgres, a client for the
  bucket, the static host's upload tool) are in a package of its own in `admin/`, installed on
  the host only (proposed; it is a change to the rule in `CLAUDE.md` and needs the owner's yes).

## Build order

Each step is shown to the owner before the next. Steps 1 to 4 change nothing that is live. The
admin cannot run inside the owner's preview page, which is a static copy: it is looked at on the
owner's machine until step 5, then on the host.

| Step | What | Done when |
| --- | --- | --- |
| 1 | The schema, the import, the export. The build's content folder as a setting. | Today's content imported and exported again builds a `dist/` that is the same, file for file, as the build from today's files. `npm run verify` passes on it. |
| 2 | The admin: the shell, Projects (list, add, move, hide), a project's text fields, the pages of text, the live preview. | A field typed, a project added and a project moved each show in the frame; a second tab cannot write over the first; `dist/` holds nothing of the admin. |
| 3 | Photos: upload, shrink, order, description, caption, set, thumbnail; the bucket. | A phone photo uploaded in the form is in the preview as a web copy of at most 2000px, and in the bucket. |
| 4 | Publish, Changes, Discard, History; the upload to the static host, at a test address. | A Publish from the form is on the test address in under a minute; a broken link is refused; an older snapshot can be brought back. The test address answers like today's site (404, slashes, cache lifetimes). |
| 5 | The host: the VM, Postgres, the keys, `admin.tolomeo.org`, sharing with Tolomeo, following `main`, the nightly dump. `npm run content` and CI on the pack. | Tolomeo logs in, edits, previews and publishes to the test address. The host is rebuilt once on a fresh machine from the repository, a dump and the bucket. |
| 6 | The cutover (below). | `tolomeo.org` is served by the static host and published from the admin; GitHub Pages and Pages CMS are off. |
| 7 | The history rewrite of this repository (below). | A fresh clone is under 10 MB. |

Before any step goes to `main`: `npm run verify`, and `CLAUDE.md` brought in line. Its "Stack",
"Commands" and "Rules" say that content is Markdown in `content/`, that Pages CMS edits it, that
GitHub Actions deploys, and that "Anything Tolomeo edits must be editable alone in Pages CMS";
they are reworded at step 6, not before. "No server in production" stays true of the public
site.

## The cutover

1. Tolomeo stops editing in Pages CMS. The import runs once more on the content as it then is.
2. A Publish from the admin; the test address is compared with the live site, page for page.
3. The domain's DNS is pointed at the static host (and moved to its provider first, if that is
   Cloudflare: every record carried, mail checked).
4. GitHub Pages is turned off. The Action keeps its checks on branches and loses its deploy and
   its image steps.
5. `content/`, `images/` and `.pages.yml` leave this repository (they are in the database, the
   bucket and every published pack). The checks of `.pages.yml` are replaced by checks of the
   admin's fields, as strict. `EDITING.md` is rewritten for the admin.

Until step 3 everything can be undone by doing nothing: the old site keeps running from `main`.

## The history rewrite

Last, and only on the owner's explicit word at that moment: it ends in a forced push to `main`.

- With `git filter-repo` on a fresh clone, after a full mirror of the old repository has been
  kept (it holds the content's whole history, which the database does not).
- What it buys: the history is 80.6 MB (159 commits on 6 Dec 2026). Without `images/` and
  `content/` about 9 MB are left; without `design/` too (6.9 MB of superseded mock-ups, still
  named by `BRIEF.md`) under 3 MB.
- What it costs: every commit hash changes; clones and branches made before it are made again.
  `CLAUDE.md` cites commits by hash, which are replaced from the old-to-new map the tool writes.
- GitHub keeps the old objects for some time; making them unreachable takes a request to GitHub
  Support.

## Workshops

Tolomeo's request, passed on by the owner on 6 Dec 2026: "workshops (like more past workshops
that I produced, and more importantly, upcoming ones where ppl can register), tho maybe that can
just be a link to an external site for upcoming".

- **Past workshops** are projects, as now (three carry the type `workshop`).
- **Upcoming workshops listed on the site** become easy to store (a table with a date) and to
  keep current (the host has a clock and can publish each night). They still need a design: none
  exists, and a workshops section was dropped from the first build (`BUILD-PLAN-RESPONSE.md`,
  §9 question 3 and finding E).
- **Registration** is still a different thing: names and addresses written by visitors, through
  a door open to the whole internet, with confirmation mail, spam and data-protection duties. A
  database makes it possible later; proposed is an external service, linked from the site.

## Risks and guards

| Risk | Guard |
| --- | --- |
| The host holds the only copy of unpublished work. | Nightly dumps and every snapshot in the bucket; the rebuild rehearsed (step 5). |
| No second way to edit once Pages CMS is off. | The site stays up without the host. The host can be rebuilt in about an hour. An emergency fix is possible by hand: a published pack is ordinary files that build with `npm run build`. |
| The host is one VM on one person's subscription. | Nothing on it is the only copy for more than a day. Settings, not code, tie it to its provider. |
| A broken `main` reaches the site through the host. | As today: checks run on branches before a merge. A build that fails uploads nothing. |
| Keys on the host. | Each limited to one thing: this database, this bucket, uploads to this site. |
| Moving the domain's DNS breaks mail. | Every record carried over and checked before the name servers change; the owner of the domain does it, not a session. |
| The preview and the published site differ. | One builder, one checkout, the same data layer for both; the host is on `main` before every Publish. |
| "Our own WordPress": it grows without end. | One kind of user, today's fields, no themes, plug-ins or rich text. A new field is the owner's decision. |

## Considered and dropped

- **Content as files in a second, private repository** (the plan of 6 Dec). Dropped by the
  owner on 30 Dec; see "Why".
- **A hosted or ready-made headless CMS.** A database behind someone else's admin: no Zeldman, a
  generic editing screen again, and the preview of the real site still to be built.
- **SQLite in place of Postgres.** One file and nothing to run, enough for one editor. The owner
  chose Postgres; the cost is one service to keep up and dump, and it leaves the door open to a
  managed database.
- **One live server** that renders the public site per request. The site would be down whenever
  the server is.
- **Serverless** for the admin. `sharp` does not run there and Nunjucks cannot compile templates
  there.
- **A spreadsheet.** The owner, 4 Dec.

## Open questions for the owner

1. **The static host.** Cloudflare, with the domain's DNS moved there? Who holds the domain, and
   does mail run on it? Or a host that leaves the DNS alone, or the thin Action onto GitHub Pages?
2. **The admin's host.** The exe.dev VM with Postgres on it for the first try?
3. **Whose accounts** the static host and the bucket are in: the owner's or Tolomeo's.
4. **Who builds on Publish**: the host (seconds, it holds an upload key) or GitHub's Action (a
   minute or two, no key on the host)?
5. **The admin's own dependencies** in a package of its own: yes?
6. **No fallback editor** once Pages CMS is off: accepted?
7. **The history rewrite**: still wanted, and `design/` with it?
8. **Workshops**: a list on the site (then a design first), or the link that is there today?

## Measurements

In one cloud container, headless, 4 to 6 Dec 2026.

| What | Figure |
| --- | --- |
| Content text | 248 KB: 31 project files (29 published) and 3 pages |
| Photos | 165 files, 57 MB; none over 2000px |
| Built site | 99 MB; `dist/images` 97 MB in 859 files (about five a photo); 34 pages, 0.71 MB of HTML |
| Build | 31 s cold (165 photos processed); 2.1 s with the photos cached |
| Dev server, one page, warm | 0.13 to 0.18 s (the first request 0.39 s) |
| History, 159 commits | 80.6 MB packed: `images/` 71.2 MB, `design/` 6.9 MB, everything else about 1.5 MB |
| `scripts/verify.js` | 8,592 lines (30 Dec); reads `content/` and `images/` directly in about ten places |
| `BaseComponent.js` | identical (312 lines) in flora's editor, upstream Zeldman and this repository |

## Not verified

- Every figure about a provider is from search-result summaries of its documentation on 30 Dec
  2026; the pages themselves could not be opened from the container. Cloudflare: the limits, the
  free storage, that an apex domain needs its DNS there, that Workers static assets is the
  recommended product. exe.dev: that a site is private until shared, that sharing by e-mail
  invites someone without an account, custom domains by CNAME. To be read first-hand before
  step 4 and step 5.
- Not found at all: whether an exe.dev VM is ever stopped when idle, what the owner's plan costs
  and includes, whether its proxy tells the admin who is logged in (needed for "who published"),
  and whether the static host's upload sends only the files that changed (it decides how long a
  Publish with no new photos takes).
- That Postgres, the import and the export behave as described: nothing of this plan has been
  run.
- That a session may force-push `main`: not tried.

## Sources

- Cloudflare, limits of static assets and Pages: https://developers.cloudflare.com/workers/platform/limits and https://developers.cloudflare.com/pages/platform/limits
- Cloudflare, Workers static assets and moving from Pages: https://developers.cloudflare.com/workers/static-assets and https://developers.cloudflare.com/workers/static-assets/migrate-from-pages/
- Cloudflare, custom domains on Pages: https://developers.cloudflare.com/pages/platform/custom-domains/
- Cloudflare R2, pricing: https://developers.cloudflare.com/r2/pricing
- Neon, plans (a managed Postgres with a free plan): https://neon.com/docs/introduction/plans
- exe.dev, sharing: https://exe.dev/docs/sharing
- exe.dev, billing: https://exe.dev/docs/billing/overview
- GitHub Pages limits: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
