/* Home intro slideshow.
   SLIDES = the 8 photos in the Figma frame "home intro", top row then bottom row.
   pos values follow how each photo is framed there.
     src   path to the photo
     alt   one line saying what is in it
     pos   optional crop focus, e.g. "30% 50%" or "center top".
           Photos fill the whole screen, so a phone shows only the middle
           of a wide photo; use pos to keep the part that matters.
     tone  optional "dark" or "light" to force the name + menu colour.
           Left out, it is picked from the photo itself: black text over
           bright areas, white over dark, checked for whatever screen it is on. */

const SLIDES = [
  { src: "img/home/01.jpg", alt: "People walking in a line across a green field", pos: "50% 80%" },
  { src: "img/home/02.jpg", alt: "Children around a hanging swing, streaked with coloured light", pos: "0% 0%" },
  { src: "img/home/03.jpg", alt: "A girl holding a bird close to her face", pos: "15% 50%" },
  { src: "img/home/04.jpg", alt: "Sunlight through a cloth canopy", pos: "50% 60%" },
  { src: "img/home/05.jpg", alt: "Bare trees standing in still water" },
  { src: "img/home/06.jpg", alt: "Cows resting under a cloth shade", pos: "91% 50%" },
  { src: "img/home/07.jpg", alt: "Yarn being dyed yellow in a vat" },
  { src: "img/home/08.jpg", alt: "Hands holding cotton bolls", pos: "46% 50%" },
];

const HOLD = 12000;   // ms each photo stays (reference: 12s)

(function () {
  const stage = document.getElementById("slider");
  const head = document.querySelector(".head");
  if (!SLIDES.length) return;

  const imgs = SLIDES.map((s, i) => {
    const im = document.createElement("img");
    im.className = "slide";
    im.alt = s.alt || "";
    im.decoding = "async";
    im.draggable = false;
    if (s.pos) im.style.objectPosition = s.pos;
    if (i === 0) { im.src = s.src; im.fetchPriority = "high"; }
    stage.appendChild(im);
    return im;
  });

  let cur = -1, want = -1, timer = null;

  // load a photo only when it is next in line, so the first one is fast
  function prime(i) {
    const im = imgs[i];
    if (!im.getAttribute("src")) im.src = SLIDES[i].src;
    return im.decode ? im.decode().catch(() => {}) : Promise.resolve();
  }

  // ---- text colour: read the part of the photo sitting under the name + menu ----
  const probe = document.createElement("canvas");
  const PW = 40, PH = 10;
  probe.width = PW; probe.height = PH;
  const pctx = probe.getContext("2d", { willReadFrequently: true });
  const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };

  // the box around some text: the name + menu, or IG on its own in the corner
  function boxOf(els) {
    const rs = els.map((e) => e.getBoundingClientRect());
    const l = Math.min(...rs.map((r) => r.left)), t = Math.min(...rs.map((r) => r.top));
    const R = Math.max(...rs.map((r) => r.right)), B = Math.max(...rs.map((r) => r.bottom));
    return { left: l, top: t, width: R - l, height: B - t };
  }
  const textEls = [head.querySelector(".name"), ...head.querySelectorAll("ul li:not(.ig)")];
  const igEl = head.querySelector(".ig");

  function pickTone(i, r) {
    if (SLIDES[i].tone) return SLIDES[i].tone;
    const im = imgs[i], iw = im.naturalWidth, ih = im.naturalHeight;
    if (!iw) return "light";
    const vw = innerWidth, vh = innerHeight;
    const s = Math.max(vw / iw, vh / ih);                 // object-fit: cover
    const [px, py] = (getComputedStyle(im).objectPosition || "50% 50%")
      .split(" ").map((v) => (v.endsWith("%") ? parseFloat(v) / 100 : 0.5));
    const ox = (vw - iw * s) * px, oy = (vh - ih * s) * py;
    try {
      pctx.clearRect(0, 0, PW, PH);
      pctx.drawImage(im, (r.left - ox) / s, (r.top - oy) / s, r.width / s, r.height / s, 0, 0, PW, PH);
      const d = pctx.getImageData(0, 0, PW, PH).data;
      const onBlack = [], onWhite = [];
      for (let k = 0; k < d.length; k += 4) {
        const L = 0.2126 * lin(d[k]) + 0.7152 * lin(d[k + 1]) + 0.0722 * lin(d[k + 2]);
        onBlack.push((L + 0.05) / 0.05);    // contrast of black text here
        onWhite.push(1.05 / (L + 0.05));    // contrast of white text here
      }
      // judge each colour by its weak spots (the worst 15%), not the average,
      // so a name half over sky and half over shadow still stays readable
      const low = (a) => a.sort((x, y) => x - y)[Math.floor(a.length * 0.15)];
      return low(onBlack) > low(onWhite) ? "dark" : "light";
    } catch (e) {
      return "light";   // opened as a file:// page: browsers block reading pixels
    }
  }

  function setTone(i) {
    document.body.classList.toggle("tone-dark", pickTone(i, boxOf(textEls)) === "dark");
    if (igEl) document.body.classList.toggle("ig-dark", pickTone(i, boxOf([igEl])) === "dark");
  }

  function show(i) {
    i = (i + SLIDES.length) % SLIDES.length;
    want = i;                                  // fast key presses count from here
    clearTimeout(timer);
    prime(i).then(() => {
      if (want !== i) return;                  // a later press overtook this one
      if (cur >= 0) imgs[cur].classList.remove("is-on");
      imgs[i].classList.add("is-on");
      setTone(i);
      cur = i;
      prime((i + 1) % SLIDES.length);          // get the next one ready
      timer = setTimeout(() => show(cur + 1), HOLD);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") show(want + 1);
    else if (e.key === "ArrowLeft") show(want - 1);
  });

  stage.addEventListener("click", () => show(want + 1));   // click / tap anywhere on the photo

  let rz;
  addEventListener("resize", () => {
    clearTimeout(rz);
    rz = setTimeout(() => { if (cur >= 0) setTone(cur); }, 150);
  });

  show(0);
})();
