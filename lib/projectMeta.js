/**
 * Normalises `profile.projects[].link` for rendering.
 *
 * A project link may be an absolute URL to a live deployment or a path to a
 * route inside this repo. Both surfaces that render project links (the homepage
 * carousel and the /projects index) must agree on which is which — otherwise an
 * in-repo project opens as an off-site link to whatever host happens to be in
 * the JSON.
 */

/** Strip the origin off an absolute URL; leave a bare path untouched. */
function pathOf(link) {
  try {
    return new URL(link).pathname
  } catch {
    return link
  }
}

/**
 * The href to render for a project link. Absolute URLs pointing at this app's
 * own `/projects/*` routes collapse to the path so they route client-side.
 */
export function projectHref(link) {
  const path = pathOf(link)
  return path.startsWith('/projects/') ? path : link
}

/** True for hrefs handled by the router rather than a new browser tab. */
export function isInternalHref(href) {
  return href.startsWith('/')
}
