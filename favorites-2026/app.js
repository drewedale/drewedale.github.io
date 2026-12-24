(() => {
  "use strict";
  const data = window.yearInRotation || {};
  const $ = (id) => document.getElementById(id);
  const element = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = String(value);
    return node;
  };
  const paragraphs = (parent, note) => {
    const items = Array.isArray(note) ? note : note ? [note] : [];
    items.forEach((part) => parent.append(element("p", "entry-paragraph", part)));
  };
  const count = (id, items) => { $(id).textContent = String(items.length).padStart(2, "0"); };
  const safeExternal = (raw) => {
    try { const url = new URL(raw); return url.protocol === "https:" ? url.href : null; }
    catch { return null; }
  };

  const films = Array.isArray(data.films) ? data.films : [];
  films.forEach((film, index) => {
    const card = element("article", "film-card");
    const cover = element("div", "film-cover");
    if (film.image) {
      const img = element("img");
      img.src = film.image;
      img.alt = film.imageAlt || `Cover image for ${film.title}`;
      img.loading = "lazy";
      img.decoding = "async";
      cover.append(img);
    } else cover.append(element("span", "cover-fallback", film.title || "FILM"));
    cover.append(element("span", "cover-number", String(index + 1).padStart(2, "0")));
    card.append(cover);
    const copy = element("div", "film-copy");
    copy.append(element("p", "film-meta", [film.director, film.year].filter(Boolean).join(" / ")));
    copy.append(element("h3", "", film.title || "Untitled film"));
    paragraphs(copy, film.note);
    if (film.imageCredit) copy.append(element("p", "image-credit", `Image: ${film.imageCredit}`));
    card.append(copy);
    $("film-list").append(card);
  });
  count("film-count", films);
  $("films-empty").hidden = films.length > 0;

  const playlistUrl = data.playlistUrl || "";
  const playlistMatch = playlistUrl.match(/^(?:https:\/\/open\.spotify\.com\/playlist\/|spotify:playlist:)([A-Za-z0-9]{22})(?:[/?#].*)?$/);
  if (playlistMatch) {
    const id = playlistMatch[1];
    const frame = element("iframe");
    frame.src = `https://open.spotify.com/embed/playlist/${id}?utm_source=generator`;
    frame.title = "My Top 26 Favorite Songs of 2026 on Spotify";
    frame.loading = "lazy";
    frame.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    frame.height = "352";
    $("playlist-embed").append(frame);
    $("playlist-link").href = `https://open.spotify.com/playlist/${id}`;
    $("playlist-link").hidden = false;
    $("playlist-note").textContent = data.playlistNote || "A listening companion to the notes below.";
  }

  const songs = Array.isArray(data.songs) ? data.songs : [];
  songs.forEach((song, index) => {
    const card = element("article", "song-card");
    card.append(element("span", "song-number", String(index + 1).padStart(2, "0")));
    const copy = element("div", "song-copy");
    copy.append(element("h3", "", song.title || "Untitled song"));
    copy.append(element("p", "song-artist", song.artist || ""));
    const url = safeExternal(song.link);
    if (url) {
      const link = element("a", "song-link", "Listen on Spotify ↗");
      link.href = url; link.target = "_blank"; link.rel = "noopener noreferrer";
      copy.append(link);
    }
    paragraphs(copy, song.note);
    card.append(copy);
    $("song-list").append(card);
  });
  count("song-count", songs);
  $("songs-empty").hidden = songs.length > 0;

  const books = Array.isArray(data.books) ? data.books : [];
  books.forEach((book, index) => {
    const card = element("article", book.image ? "book-card" : "book-card book-card-text");
    if (book.image) {
      const cover = element("div", "book-cover");
      const img = element("img");
      img.src = book.image;
      img.alt = book.imageAlt || "Cover of " + (book.title || "book");
      img.loading = "lazy";
      img.decoding = "async";
      cover.append(img);
      card.append(cover);
    }
    const copy = element("div", "book-copy");
    copy.append(element("span", "book-number", String(index + 1).padStart(2, "0")));
    copy.append(element("h3", "", book.title || "Untitled book"));
    copy.append(element("p", "book-author", [book.author, book.year].filter(Boolean).join(" / ")));
    paragraphs(copy, book.note);
    if (book.imageCredit) copy.append(element("p", "book-image-credit", "Cover: " + book.imageCredit));
    card.append(copy);
    $("book-list").append(card);
  });
  count("book-count", books);
  $("books-empty").hidden = books.length > 0;
})();
