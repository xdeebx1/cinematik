// Real-path router. The app keeps its internal link form ('#/artist/x') for data and
// components, and this module is the only place that turns it into a served path.
export const toPath = h => (typeof h === 'string' && h.startsWith('#/') ? h.slice(1) : (h === '#' ? '/' : h));

export function currentPath() {
  const h = location.hash;
  if (h.startsWith('#/')) return h.slice(1);
  return location.pathname || '/';
}

export function parse(path) {
  const clean = (path || '/').split('?')[0].replace(/^\/+|\/+$/g, '');
  if (!clean) return { route: 'home', id: undefined };
  const parts = clean.split('/');
  return { route: parts[0], id: parts[1] };
}

export function navigate(h, replace = false) {
  const path = toPath(h);
  if (path === location.pathname) return;
  history[replace ? 'replaceState' : 'pushState']({}, '', path);
  dispatchEvent(new PopStateEvent('popstate'));
}

// A click on any in-app link is handled by the router, so a full page load never happens
// on navigation but a hard load of the same URL still works (every route has its own HTML).
export function installLinkHandler() {
  const isFile = p => /\/[^/]*\.[a-z0-9]{2,5}$/i.test(p);
  const onClick = e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest('a');
    if (!a) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const raw = a.getAttribute('href');
    if (!raw || raw === '#' || raw.startsWith('#main')) return;
    if (raw.startsWith('#/')) { e.preventDefault(); navigate(raw); return; }
    if (!raw.startsWith('/') || raw.startsWith('//')) return;
    const u = new URL(raw, location.origin);
    if (u.origin !== location.origin || isFile(u.pathname)) return;
    e.preventDefault();
    navigate(u.pathname + u.search);
  };
  addEventListener('click', onClick);
  return () => removeEventListener('click', onClick);
}
