/* Project page: project.html?p=<id>. Text comes from WORKS (work-data.js),
   photos from PROJECTS (projects-data.js, built from her Figma Desktops).
   Wide screens: every photo sits where she placed it on the Desktop, scaled to the page.
   Phones: the same photos in her order, rows kept side by side. */

(function () {
  const id = new URLSearchParams(location.search).get("p");
  const work = WORKS.find((w) => w.id === id);
  if (!work) { location.replace("work.html"); return; }
  const proj = (typeof PROJECTS !== "undefined" && PROJECTS[id]) || null;

  document.title = work.title + " – Dana Soniya";
  document.getElementById("title").textContent = work.title;

  // narrative first; her date / camera lines go at the end of the page, after the photos
  const para = (box, lines) => {
    const p = document.createElement("p");
    lines.forEach((l, i) => { if (i) p.appendChild(document.createElement("br")); p.appendChild(document.createTextNode(l)); });
    box.appendChild(p);
  };
  const summary = document.getElementById("summary");
  const closing = document.getElementById("closing");
  if (work.text) para(summary, [work.text]); else summary.remove();
  if (work.info && work.info.length) para(closing, work.info); else closing.remove();

  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      }), { rootMargin: "0px 0px 300px 0px" })      // reveal just before it scrolls in
    : null;

  let n = 0;
  const img = (ph, k) => {
    const im = document.createElement("img");
    im.src = ph.src;
    im.width = ph.w;
    im.height = ph.h;
    im.alt = work.title + ", photograph " + k;
    im.loading = k <= 4 ? "eager" : "lazy";
    im.decoding = "async";
    im.dataset.k = k;
    if (io) io.observe(im); else im.classList.add("is-visible");
    return im;
  };
  const pct = (v, of) => (v / of * 100).toFixed(4) + "%";

  if (proj) {
    // ---- her Desktop layout ----
    const b = proj.board, board = document.getElementById("board");
    board.style.maxWidth = b.W + "px";
    board.style.aspectRatio = b.W + " / " + b.H;
    board.style.setProperty("--fw", b.W);
    board.style.setProperty("--cap", b.cap || 30);
    b.items.forEach((it, k) => {
      const im = img(it, k + 1);
      Object.assign(im.style, { left: pct(it.x, b.W), top: pct(it.y, b.H), width: pct(it.bw, b.W), height: pct(it.bh, b.H) });
      board.appendChild(im);
    });
    b.caps.forEach((c) => {
      const p = document.createElement("p");
      p.className = "cap";
      p.style.top = pct(c.y, b.H);
      p.textContent = c.text.replace(/ \/ /g, "\n");
      board.appendChild(p);
    });

    // ---- phones: rows ----
    const gallery = document.getElementById("gallery");
    proj.rows.forEach((blk) => {
      if (blk.caption) {
        const c = document.createElement("p");
        c.className = "caption";
        c.textContent = blk.caption.replace(/ \/ /g, "\n");
        gallery.appendChild(c);
        return;
      }
      const fig = document.createElement("figure");
      fig.className = "row";
      blk.row.forEach((ph) => {
        const cell = document.createElement("div");
        cell.style.flex = (ph.w / ph.h) + " 1 0";     // equal heights across the row
        cell.appendChild(img(ph, ++n));
        fig.appendChild(cell);
      });
      gallery.appendChild(fig);
    });
  }

  // ---- end of the collection, like jackdavison.co.uk's Thumbs view ----
  const finale = document.getElementById("finale");
  const thumbs = document.getElementById("thumbs");
  if (proj) {
    const items = proj.board.items;
    const last = items[items.length - 1];
    const ghost = document.getElementById("ghost");
    ghost.src = last.src;
    ghost.style.aspectRatio = last.w + " / " + last.h;
    ghost.style.setProperty("--ar", last.w / last.h);
    items.forEach((it, k) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "thumb";
      b.setAttribute("aria-label", "Go to photograph " + (k + 1));
      b.style.transitionDelay = (300 + k * 45) + "ms";    // one after another, as in the video
      const im = document.createElement("img");
      im.src = it.t || it.src;
      im.alt = "";
      im.decoding = "async";
      b.appendChild(im);
      b.addEventListener("click", () => {
        const all = [...document.querySelectorAll('.photos img[data-k="' + (k + 1) + '"]')];
        const target = all.find((el) => el.offsetParent !== null) || all[0];
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      thumbs.appendChild(b);
    });
    if ("IntersectionObserver" in window) {
      const ob = new IntersectionObserver((es) => {
        if (es.some((e) => e.isIntersecting)) { finale.classList.add("in"); ob.disconnect(); }
      }, { threshold: 0.35 });
      ob.observe(finale);
    } else finale.classList.add("in");
  } else finale.remove();

  // ---- back to Works / next project ----
  const i = WORKS.findIndex((w) => w.id === id);
  const next = WORKS[(i + 1) % WORKS.length];
  const nx = document.getElementById("next");
  nx.href = "project.html?p=" + next.id;
  nx.title = next.title;
})();
