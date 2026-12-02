/**
 * Every page the site has: { path, page, context }. build.js writes each to
 * dist/<path>index.html (or the named file); server.js serves the same.
 */
export function routes(data, config) {
    const index = {
        page: 'shared/pages/index.html',
        context: {
            // The home page's tab title is the name alone.
            title: 'Tolomeo',
            description: data.site.description,
            site: data.site,
            projects: data.indexProjects,
            match: config.FILTER_MATCH,
            rest: config.INDEX_REST,
        },
    };
    const list = [
        { path: '/', ...index },
        // The old address of the index: the same page, pointing search engines at /.
        { path: '/projects/', ...index, context: { ...index.context, canonical: `${config.SITE_URL}/` } },
        // The pages of text with one picture: About (at /info/) and Collaborations.
        ...data.sheets.map(sheet => ({
            path: sheet.href,
            page: 'shared/pages/sheet.html',
            context: { pageTitle: sheet.title, sheet, description: data.site.description, canonical: `${config.SITE_URL}${sheet.href}`, idle: config.GALLERY_IDLE },
        })),
        { path: '/404.html', page: 'shared/pages/404.html', context: { pageTitle: 'Nothing here' } },
    ];
    if (config.PROJECT_VIEW === 'page') {
        for (const project of data.projects) {
            list.push({
                path: project.href,
                page: 'shared/pages/project.html',
                context: { pageTitle: project.title, project, canonical: `${config.SITE_URL}${project.href}`, idle: config.GALLERY_IDLE },
            });
        }
    }
    return list;
}

/** dist-relative file for a route path. */
export function fileFor(path) {
    return path.endsWith('/') ? `${path}index.html` : path;
}
