# cinematik — archive copy (preservation snapshot)

This branch (`media`) is a preservation copy of the cinematik site's content.
It is not the site's source of truth: the code repository `main` still holds the
originals and the site keeps reading from there.

Snapshot taken: 2026-12-18.

Contents:
- `data/archive-index.json` — the site's content data as built: 249 artists
  (id, Arabic/English name, tagline, bio, years, places, aliases) plus songs and films.
- `data/data.source.js`, `data/works.source.js` — the original source files, copied verbatim.
- `images/` — every image the site serves, same paths as the site uses.
- `narration/<id>.mp3` — 229 artist narration tracks.
- `songs/<id>.mp3` — 10 song recordings.

One id space: the artist/work id is the file name here and the route on the site
(`/artist/<id>`, `/song/<id>`).

Audio here is served through jsDelivr (`cdn.jsdelivr.net/gh/xdeebx1/cinematik@media/...`),
which returns `audio/mpeg` with no attachment disposition, so iOS plays it.
