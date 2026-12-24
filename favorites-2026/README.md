# 2026, in rotation

A static year-in-review page for Drew Dale's favorite films, music, and books. Intended for `drewedale.github.io/favorites-2026/` without changing the main portfolio.

## Add selections

Edit `content.js`. Each film can have an image, image alt text, image credit, director, year, and one or more essay paragraphs in `note`. Song entries can have a title, artist, optional HTTPS listening link, and paragraphs. Books can have title, author, year, and optional note. The release year is optional: this is a list of favorites *from* 2026, not necessarily works released in 2026.

Paste a public Spotify playlist URL into `playlistUrl` to activate the player. The page also gives visitors a direct Spotify link. Use only images whose source and permissions you have checked; save local copies under `images/` and record credit in `imageCredit`.

The site uses no build step or third-party JavaScript. It can be tested with `python3 -m http.server` from the repository root.
