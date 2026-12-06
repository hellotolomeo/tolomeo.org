# CMS build plan: a hosted editor with preview

Written 6 Dec 2026, from the owner's questions of 4 to 6 Dec 2026. **A plan, not yet approved to
build.** Nothing here is built, and nothing in `CLAUDE.md` changes until a step is built and the
owner has seen it. Where a line says "proposed", the owner has not decided it.

Two people are named: **Tolomeo**, who edits the site's content, and **the owner**, who decides on
the build (as in `CLAUDE.md`). Figures were measured on 4 to 6 Dec 2026 in one cloud container
("Measurements" at the end); what could not be checked is under "Not verified".

## The plan in one screen

```
admin.tolomeo.org            private repository         public repository          tolomeo.org
the editor, on a host   -->  content/ and images/  -->  code, the Action      -->  GitHub Pages
forms + the real site        branch draft: unpublished  checks out the content     static, as now
beside them (preview)        branch main: published     at build time, deploys
```

- Tolomeo edits in a browser at `admin.tolomeo.org`: forms on the left, the real site beside
  them. Every change is saved at once and shows in the preview. Nothing is live.
- **Publish** makes it live: the content goes to the private repository's `main`, which starts
  the public repository's build and deploy, the same one as today.
- The site itself does not change: static, pre-rendered, on GitHub Pages, checked by
  `npm run verify`.
- The editor is a **file editor**: it changes the same Markdown files the site is built from.
  No database.

## Why

How content gets in today, and what is wrong with it:

- Tolomeo edits in Pages CMS, which commits Markdown and photos straight to `main` of the public
  repository. Every commit runs the Action (convert and shrink new photos, commit them back, build,
  deploy): 1 to 2 minutes, one run per photo upload.
- **No preview.** A save is live. A mistake typed in the CMS goes live unchecked (`CLAUDE.md`,
  "Commands").
- **Everything is public.** The repository is public, and on a free account Pages requires that.
  Every draft and every old version can be read there, and so can the text and photos of the two
  unpublished projects; their photos are also uploaded with the site (`CLAUDE.md`, "With the
  owner").
- **Photos are in git for good.** 71.2 MB of the history's 80.6 MB are photos: the 165 current
  ones (57 MB) and 57 older versions. A camera original is committed before CI shrinks it, so it
  stays in the history.
- **The editing screen is generic.** A project's place in the list is a number typed by hand
  (`2.1` under project 2), a photo's set is a number, and "File has changed since you last loaded
  it" appears when CI has converted a photo in the meantime.

Not a problem: the text (248 KB in 34 files), the static site, the build (2 s for all 34 pages
once the photos are processed; a cold build is 31 s, nearly all of it photo resizing).

## Decisions so far

| Date | Decision | The owner's words |
| --- | --- | --- |
| 4 Dec | The goal is an admin for Tolomeo with preview before publishing. | "building some kind of admin panel for tolomeo to manage projects/descriptions/images/captions/orders/etc … ideally having preview ability before publishing" |
| 4 Dec | Save and publish are separate things. | "Separate "save" from "publish". the point is we want preview before it goes live" |
| 4 Dec | The editor's screen is built with Zeldman. | "ideally using zeldman / not another thing like lit or whatever" |
| 4 Dec | No spreadsheet as the source of content. | "that honestly seems like another management hassle" |
| 4 Dec | The starting point is the content editor the owner built for flora. | "i already built a static markdown editor / previewer … maybe something like that could be useful here" |
| 6 Dec | A file editor, not a database. | "we're saying the editor will still be a static file editor with preview / publish" |
| 6 Dec | The shape: a hosted editor, a public repository for code and Pages, a private one for content. | "admin.tolomeo.org = hosted editor -> tolomeo.org publish with a public repo for code/pages and a private repo for content that the public repo somehow ingests" |
| 6 Dec | The public repository's history may be rewritten to drop the photos. | "we can rewrite history so the code checkout isn't unnecessarily large" |

The host for a first try is exe.dev (the owner, 4 Dec: "one idea is we could host the editor on
exe.dev and stick with github pages"). It is only the host: the editor is a Node process on two
checkouts and can move without anything else changing.

## What stays as it is

- The public site: static, on GitHub Pages, every page complete HTML before JavaScript.
- The build (`node build.js`), the data layer (`server/content.js`), the templates, the "Design"
  section of `CLAUDE.md`, and `npm run verify`.
- The content's format: Markdown with YAML front matter, the same field names in the content, the
  templates and `.pages.yml`.
- The two photo steps, as steps. **Shrink** (once per upload: HEIC and TIFF to JPEG, anything over
  2000px on its long edge down to 2000px) and **sizes** (at build: up to three widths, 600, 1200
  and 2000, each as JPEG and WebP, in `dist/` only). Neither is about a GitHub limit, which is
  100 MB a file. Only where the shrink runs changes (below).
- Pages CMS, as the fallback editor (below).

## The pieces

### Two repositories

- **Public** (`hellotolomeo/tolomeo.org`, as now): code, templates, checks, the Action, Pages.
  `content/` and `images/` leave it and are ignored there.
- **Private** (name to be chosen, in the same account): `content/` and `images/` with their
  history, `.pages.yml` (Pages CMS reads it from the repository it edits), and one small workflow.
  Branch `main` is what is published; branch `draft` holds what Tolomeo has saved and not yet
  published.

### How the public repository takes the content in

- Before `npm run build`, the public Action does a second checkout, of the private repository's
  `main`, so that `content/` and `images/` are where the build already looks
  (`server/content.js`, `loadContent()`; `server/images.js` walks `images/`). It reads with a
  read-only deploy key kept as a secret. No submodule: that would put a pointer commit in the
  code repository on every publish.
- A push to the private `main` runs the private repository's workflow, which does what today's
  first steps do (shrink any photo that needs it and commit it back, for uploads that came through
  Pages CMS) and then starts the public deploy, which already accepts manual starts
  (`workflow_dispatch` in `.github/workflows/deploy.yml`). So anything that pushes content
  publishes: the editor, or Pages CMS.
- Branch builds of the public repository check the content out the same way, so
  `npm run verify` runs on the live content as it does today. Code sessions need read access to
  the private repository for the build, the checks and the owner's preview page.
- **The build must stop shipping what is not published**, or the private repository hides
  nothing: today `server/images.js` processes every folder under `images/`, and
  `dist/images/manifest.json`, which is uploaded, lists every photo. The image step takes only
  the pictures of published projects and pages. This is on the owner's list in `CLAUDE.md`
  ("Photos of unpublished projects"), so it needs the owner's yes; the build's log, which is
  public, must not name unpublished projects either.

### The editor

A page at `/_editor` of the site's own dev server (`server.js`), which already renders every page
per request from the same templates and data layer as the build. The forms change the content
files; the frame beside them is the site, loaded again after each save.

- Code in `editor/` at the root of the public repository. `build.js` copies only `components/`,
  `client/`, `lib/`, `fonts/` and `public/`, so nothing of it reaches `dist/`; a check in
  `npm run verify` holds that. The server loads it only when a flag is set (proposed:
  `CONTENT_EDITOR=1`, as in flora), and `/_editor` is a 404 otherwise.
- `CLAUDE.md`'s rule about words ("no text may appear on the site … that neither the owner's
  content nor the approved design gives") is about the site. The editor's labels are its own and
  never on the site. The rule's other half binds the editor fully: it **never writes anything the
  person did not type**: no default values, no made-up descriptions, an empty field stays empty.

### Drafts, preview and publish

Two different things must not be confused:

- **Unpublished changes**: what was saved in the editor since the last Publish. In git: the
  `draft` branch ahead of `main`. The preview shows them; the site does not.
- **A hidden project**: the existing switch (`published: false`): not on the site even after a
  Publish. The editor's preview shows hidden projects too, marked as hidden, so a new project can
  be built up and looked at before its switch is turned on. (The data layer gets an option for
  that, used by the editor alone.)

The buttons:

- **Save** does not exist as a button: a field is saved 300 ms after the last keystroke, as in
  the flora editor, and the preview follows. Saved work is committed to `draft` and pushed, so the
  host can be lost without losing work (proposed: after each pause of a minute, and before every
  Publish).
- **Publish** takes `main` of the private repository, merges `draft` into it and pushes. If
  `main` changed in the meantime in a way that does not merge (a save in Pages CMS, a code
  session's change to the same lines), nothing is published and the screen says so in plain
  words. Everything in the draft is published together (proposed; publishing one project and not
  another is not in the first version, because a reordering touches several files).
- **Discard** puts the files back to what is published, after a confirmation.
- **Changes** shows what Publish would publish, in plain words (which projects, which fields,
  which photos), with the diff behind a fold.

### Photos

- Upload in the editor: several at once, into `images/projects/<slug>/`, under a safe file name,
  never over an existing file.
- The **shrink** step runs on the host at upload, before anything is committed, so only the web
  copy ever enters git. `sharp` is already a dependency; HEIC needs `heif-convert` on the host, as
  CI has it today.
- The **sizes** step is unchanged: the dev server makes them for the preview, the build for the
  site.
- Photos stay in git (the private repository) for now. If that grows too large: the files in a
  bucket and a small manifest (sizes and file names) in git. Later, and only if needed.

### The host and the address

- A VM with both checkouts, Node, `heif-convert`, and the dev server running with the editor on.
- `admin.tolomeo.org` is a CNAME record to the VM; the host's proxy gives it a certificate and
  asks for a login. The VM stays private and is shared with Tolomeo by name.
- **The host holds one key: write access to the private content repository.** It cannot change
  the site's code. The token that starts the public deploy is a secret of the private
  repository's workflow, not on the host.
- The host follows the code: it pulls the public repository's `main` when it starts and before
  every Publish, and runs `npm ci` when the lockfile changed, so the preview is drawn by the
  templates the build will use.
- The editor has no login of its own in the first version (the flora editor has none by design).
  Its own check stays: a write is taken only from the editor's own page (`Origin` equal to
  `Host`, and a JSON content type), so another website cannot write through Tolomeo's browser.

### Pages CMS as the fallback

Pages CMS keeps working, on the private repository, on the same files. If the host or the editor
is down, Tolomeo edits there as today (without preview) and a save publishes. This is why the
content stays in files with the field names of `.pages.yml`: the day the editor breaks, nothing
has to be migrated back.

## The editor in detail

### What carries over from the flora editor

From branch `eswedberg/shelley-static-editor` of flora (a private repository). `BaseComponent.js`
is byte-identical in flora, upstream Zeldman and this repository, so its components run here
unchanged.

| Part | What it is |
| --- | --- |
| `content-editor` (the shell) | Tabs, the frame, following the frame's address, reloading it after a save with its scroll kept. |
| `lib/form.js` | The draft of each field: a field shows its draft where it has one, so an answer from the server never changes what is being typed. Saving after 300 ms. "Saving…" and "Saved". |
| `lib/api.js` | Writes leave one at a time, each naming the version of the file it was made from. |
| The "changed on disk" refusal | A write over a file that changed since the screen read it is refused (412), and the screen shows the file as it is. |
| The writer's guarantees | Written whole or not at all (a file beside the target, renamed over it). Every path stays inside the content folder. The new text is read by the site's own loader first, and refused if it would add a warning. |
| Source and Changes tabs | The file as it is on disk; `git status` and `git diff`. |
| "A button acts once" | A double click is one press; a button's write takes no other until it is answered. |

### What does not carry over

- The Nav and Site tabs and the gitCMS loader (flora's menu and `_site.md`).
- Fastify and bun: this site's server is plain `node:http`.
- The writer's use of the `yaml` package to change one setting in place, byte for byte. Flora's
  files are edited by hand; this site's are written by machines. Proposed: rewrite a file's front
  matter whole with `gray-matter`, which is already a dependency, and accept one reformatting
  diff per file the first time it is saved.
- The 1 MB limit on an uploaded image.
- Its tests are vitest. Proposed here: `node --test` for the writer (no new dependency) and
  Playwright checks for the screen, as `scripts/verify.js` does.

### What is new

- **Projects**: the list in the Index's order. Moving a project up, down, under another and out
  again writes `order` and `parent`; nobody types `2.1`. The hidden switch. A new project (its
  slug made from its title, never one in use). `order()` in `server/content.js` stays the one
  rule for what is a sub-project.
- **A project's form**: title, years (and the two sorting years), tags, role, client, More
  details, description, links to more photos. The fields and their help lines are those of
  `.pages.yml`; the tags are its closed list, read from that file so there is one list.
  Markdown fields are plain text boxes; no rich-text editor.
- **A project's photos**: upload, order, and per photo its description, caption and set; which
  one is the thumbnail.
- **The pages of text**: the home page's intro and description; About and Collaborations (text,
  picture, description, caption, footnote).
- **Publish, Discard, Changes** as above. The flora editor never writes with git; this one does.

## Build order

Each step is shown to the owner before the next. Steps 1 to 3 run locally and change nothing
that is live. The owner's preview page is a static copy and cannot run the editor: it is looked
at on the owner's own machine or on the host.

| Step | What | Done when |
| --- | --- | --- |
| 1 | The shell, the Projects list (read and reorder), a project's text fields, the live preview. Content still in this repository. | A field typed in the form shows in the frame; a file changed by hand is not written over; `dist/` holds nothing of the editor. |
| 2 | Photos: upload, shrink, order, description, caption, set, thumbnail. The pages of text. | A phone photo uploaded in the form appears in the preview as a web copy of at most 2000px. |
| 3 | Publish, Discard, Changes, against a test repository. | A publish from the form reaches the test repository's `main`; a conflict is refused in plain words. |
| 4 | The split: the private repository, the second checkout, the private workflow, the image step that skips what is not published, Pages CMS pointed at the private repository, sessions' access. | The site deploys from the two repositories and is the same, file for file, as before; nothing unpublished is in `dist/`. |
| 5 | The host: the VM, both checkouts, the key, the address, sharing with Tolomeo, following the code. | Tolomeo opens `admin.tolomeo.org`, logs in, edits, previews and publishes. |
| 6 | Tolomeo uses it. Pages CMS stays as the fallback. `EDITING.md` is rewritten for the editor. | The owner says it has replaced Pages CMS for everyday editing. |
| 7 | The history rewrite of the public repository (below). | A fresh clone is under 10 MB. |

Before any step goes to `main`: `npm run verify`, and `CLAUDE.md` brought in line (its "Stack",
"Commands" and "Rules" say "No server in production" and "Anything Tolomeo edits must be
editable alone in Pages CMS"; both are reworded when step 5 is live, not before).

## The history rewrite

Last, and only on the owner's explicit word at that moment: it ends in a forced push to `main`.

- With `git filter-repo`, on fresh clones: one pass keeps only `content/` and `images/` and
  becomes the private repository, history intact; the other removes them and becomes the public
  history. A full mirror of the old repository is kept first.
- What it buys: the history is 80.6 MB (159 commits on 6 Dec 2026). Without `images/` and
  `content/` about 9 MB are left; without `design/` too (6.9 MB of superseded mock-ups and
  reference pictures, still in the tree and still named by `BRIEF.md`) under 3 MB.
- What it costs: every commit hash changes. Clones and branches made before it cannot be pulled
  forward; they are cloned again or made again. On 6 Dec 2026 that was cheap: four branches, no
  tags, no forks, no open pull requests. It needs a moment when no session has unmerged work.
- `CLAUDE.md` cites four commits by hash (2841252, 8655739, a2c939a, 25820e2). They are replaced
  from the old-to-new map the tool writes, so "look it up in the commits" keeps working.
- GitHub keeps the old objects for some time. A fresh clone is small at once; making the old
  unpublished material unreachable as well takes a request to GitHub Support.

## Workshops

Tolomeo's request, passed on by the owner on 6 Dec 2026: "workshops (like more past workshops
that I produced, and more importantly, upcoming ones where ppl can register), tho maybe that can
just be a link to an external site for upcoming".

It does not change the plan. It is three things:

- **Past workshops** are projects. Three carry the tag `workshop` today, and the home page's
  filter lists them. More of them are more projects.
- **Upcoming workshops, listed on the site** are content with a date and a link. A static site
  does not know today's date, so a daily rebuild would be needed for "upcoming" to become
  "past". No design exists for such a list (a workshops section was in the first plan and was
  dropped: `BUILD-PLAN-RESPONSE.md`, §9.3 and finding E), so this needs a design first. Today the
  home page's intro links "upcoming workshops" to an external page.
- **Registration** is not content. It is names and addresses that visitors write, with places,
  confirmation mail, spam and data-protection duties. Proposed: an external registration service,
  linked from the site, which is Tolomeo's own fallback. It never goes in a repository.

The rule: what Tolomeo writes is documents, in files. What visitors write goes to a database or
to someone else's service.

## Risks and guards

| Risk | Guard |
| --- | --- |
| The host is one VM on one person's subscription. | Drafts are pushed to `draft`; the host can be rebuilt from the two repositories. Pages CMS is the fallback. The host can be replaced by any machine that runs Node. |
| The editor has no login of its own. | The VM is never shared publicly. A login of its own before the host is ever exposed any other way. |
| A key on the host. | It writes to the content repository only. |
| Git shows through: a publish that does not merge. | Publish refuses and says so; it never forces. Code sessions leave `content/` alone unless asked. |
| The preview and the build disagree. | The host pulls the code before every Publish; the build is still the one that makes the site. |
| A slow or sleeping host. | Not verified for exe.dev; see below. |
| The editor grows without end. | Fields and their help lines come from `.pages.yml`; nothing is added that Pages CMS does not also have, unless the owner asks. |

## Considered and dropped

- **A database-backed admin that publishes to the static site** (the first recommendation of
  4 Dec, withdrawn the same day). It makes a second source of truth: history, undo, backup and
  restore have to be built and run; code sessions and `npm run verify` lose the content; Pages CMS
  stops being a fallback; and it still needs a host. Its one gain, photos out of git, can be had
  with files (a bucket and a manifest). **It becomes right if** several people edit at once,
  hundreds of entries need searching, or registration is built in-house and wanted in the same
  admin. Then: SQLite with continuous backup to a bucket, or a managed Postgres, on a proper host,
  with the same publish to static.
- **One live server** that renders the public site per request. Instant publishing, but the site
  is down when the server is, and it leaves GitHub Pages.
- **Serverless** (Workers, D1, R2). Nothing to keep alive, but `sharp` does not run there and
  Nunjucks cannot compile templates there, so the image and render steps would be rebuilt.
- **A hosted CMS.** Another product to depend on; flora moved from one back to files.
- **A spreadsheet.** Photos, captions and sets do not fit in rows, and the photos would still
  need a home.
- **GitHub Pages hosting the editor.** It serves static files only: no Node, no database.

## Open questions for the owner

1. **The image step skipping what is not published**: yes? (Needed for step 4.)
2. **The rewrite**: `images/` only, or `content/` too (recommended: both, their history moves to
   the private repository), and `design/` as well?
3. **exe.dev**: does a VM stay awake, may it be shared with someone outside the owner's team,
   and is the subscription the right place for Tolomeo's editor in the long run?
4. **The private repository**: its name, and that it is in Tolomeo's account.
5. **Workshops**: a list on the site (then a design, a date field, a daily rebuild), or the link
   that is there today?
6. **Publishing everything together** in the first version: enough?
7. **This file names flora's branch and a few of its file names**, and flora is private while
   this repository is public: keep, or take out?

## Measurements

In one cloud container, headless, 4 to 6 Dec 2026.

| What | Figure |
| --- | --- |
| Content text | 248 KB: 31 project files (29 published) and 3 pages |
| Photos in the tree | 165 files, 57 MB; none over 2000px |
| Built site | 99 MB; `dist/images` 97 MB in 859 files; HTML 0.71 MB in 36 files |
| Build | 31 s cold (165 photos processed); 2.1 s with the photos cached |
| Dev server, one page, warm | 0.13 to 0.18 s (the first request 0.39 s) |
| History, 159 commits | 80.6 MB packed: `images/` 71.2 MB in 222 blobs, `design/` 6.9 MB, everything else about 1.5 MB (`content/` 0.1 MB) |
| On the remote | 4 branches, no tags, no forks, no open pull requests |
| `BaseComponent.js` | identical (312 lines) in flora's editor branch, upstream Zeldman and this repository |
| The flora editor's parts that carry over | `lib/form.js` 295 lines, `lib/api.js` 82, the shell's class 160, `write.js` 536 (in part) |

## Not verified

- Anything about exe.dev beyond what a search returned of its documentation: custom domains by
  CNAME with their own certificate, a proxy that is private until shared, sharing with named
  people. Whether a VM sleeps, and what the owner's plan allows, were not checked.
- Whether Pages CMS can store media outside the repository, or has any preview: its site could
  not be reached from the container. The plan depends on neither.
- That a session may force-push `main`: not tried.
- GitHub's limits are as its documentation gave them on 4 to 6 Dec 2026: Pages serves static
  files only; a site and a repository of about 1 GB; Pages from a private repository needs a paid
  plan; 100 MB a file.
- Nothing was run outside headless Chromium and Node in the container.

## Sources

- GitHub Pages limits: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- GitHub's plans: https://docs.github.com/en/get-started/learning-about-github/githubs-plans
- exe.dev, custom domains: https://exe.dev/docs/cnames
- exe.dev, the proxy: https://exe.dev/docs/proxy
