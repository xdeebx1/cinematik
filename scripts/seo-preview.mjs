import { metaFor, SITE } from '../src/seo.js';
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function head(route, id, eraTitle) {
  const m = metaFor(route, id, eraTitle);
  return `<title>${esc(m.title)}</title>
<meta name="description" content="${esc(m.desc)}" />
<meta name="robots" content="${route === 'nf' ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />
<link rel="canonical" href="${esc(m.canonical)}" />
<meta property="og:type" content="${esc(m.type)}" />
<meta property="og:site_name" content="سينماتيك — Egyptian Golden Age" />
<meta property="og:title" content="${esc(m.title)}" />
<meta property="og:description" content="${esc(m.desc)}" />
<meta property="og:url" content="${esc(m.canonical)}" />
<meta property="og:image" content="${esc(m.image)}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(m.title)}" />
<meta name="twitter:description" content="${esc(m.desc)}" />
<meta name="twitter:image" content="${esc(m.image)}" />
<script type="application/ld+json">${JSON.stringify(m.ld || { '@context':'https://schema.org','@type':'WebPage', name:m.title, description:m.desc, url:m.canonical })}</script>`;
}
const which = process.argv[2] || 'home';
const out = which === 'artist' ? head('artist', process.argv[3] || 'umm') : head('home');
console.log(out);
