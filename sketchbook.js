/* Sketchbook carousel. Slides come from sketchbook-data.js (one row of her Figma frame each).
   Same rhythm as the home intro: 0.5s fade, 12s per slide, loops forever,
   click / tap or arrow keys to move on, nothing labelled.

   Each slide's pages are shown whole and as large as fits inside the white margin.
   They sit side by side; on a tall screen (phones) a pair is stacked instead when that
   shows the pages bigger. Pages that touch in Figma (join) stay side by side, edge to edge. */

const HOLD = 12000;   // ms each slide stays, as on the home page

(function () {
  const stage = document.getElementById("sb");
  const SL = window.SKETCHBOOK || [];
  if (!SL.length) return;

  const slides = SL.map((s, i) => {
    const el = document.createElement("div");
    el.className = "sb-slide";
    const set = document.createElement("div");
    set.className = "sb-set";
    const imgs = s.imgs.map(([file, w, h]) => {
      const im = document.createElement("img");
      im.alt = "Sketchbook page";
      im.decoding = "async";
      im.draggable = false;
      im.dataset.src = "img/sketchbook/" + file;
      im._ar = w / h;
      set.appendChild(im);
      return im;
    });
    el.appendChild(set);
    stage.appendChild(el);
    return { el, set, imgs, join: !!s.join };
  });
  slides[0].imgs.forEach((im) => (im.fetchPriority = "high"));

  // ---- sizing: biggest fit inside the white margin ----
  const clamp = (lo, v, hi) => Math.max(lo, Math.min(v, hi));

  function layout(s) {
    const vw = innerWidth, vh = innerHeight;
    const padX = clamp(20, vw * 0.09, 180);
    const padY = clamp(92, vh * 0.14, 160);     // clears the name + menu
    const W = vw - 2 * padX, H = vh - 2 * padY;
    const n = s.imgs.length;
    const gap = s.join ? 0 : clamp(14, vw * 0.024, 44);
    const sumAr = s.imgs.reduce((a, im) => a + im._ar, 0);
    const sumInv = s.imgs.reduce((a, im) => a + 1 / im._ar, 0);

    const rowH = Math.min(H, (W - gap * (n - 1)) / sumAr);          // side by side
    const colW = Math.min(W, (H - gap * (n - 1)) / sumInv);         // stacked
    const stack = !s.join && n > 1 && colW * colW * sumInv > 1.15 * rowH * rowH * sumAr;

    s.set.style.flexDirection = stack ? "column" : "row";
    s.set.style.gap = gap + "px";
    s.imgs.forEach((im) => {
      const w = stack ? colW : rowH * im._ar;
      im.style.width = Math.floor(w) + "px";
      im.style.height = Math.floor(w / im._ar) + "px";
    });
  }

  // ---- loading: a slide's images only when it is next in line ----
  function prime(i) {
    const s = slides[i];
    return Promise.all(s.imgs.map((im) => {
      if (!im.getAttribute("src")) im.src = im.dataset.src;
      return im.decode ? im.decode().catch(() => {}) : Promise.resolve();
    }));
  }

  let cur = -1, want = -1, timer = null;

  function show(i) {
    i = (i + slides.length) % slides.length;
    want = i;
    clearTimeout(timer);
    layout(slides[i]);
    prime(i).then(() => {
      if (want !== i) return;                     // a later press overtook this one
      if (cur >= 0) slides[cur].el.classList.remove("is-on");
      slides[i].el.classList.add("is-on");
      cur = i;
      const nx = (i + 1) % slides.length;
      layout(slides[nx]); prime(nx);              // get the next one ready
      timer = setTimeout(() => show(cur + 1), HOLD);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") show(want + 1);
    else if (e.key === "ArrowLeft") show(want - 1);
  });

  stage.addEventListener("click", () => show(want + 1));

  let rz;
  addEventListener("resize", () => {
    clearTimeout(rz);
    rz = setTimeout(() => slides.forEach(layout), 100);
  });

  show(0);
})();
