/* Works page: builds the list from WORKS (work-data.js) and shows each
   collection's first photo full-screen while its row is hovered or focused. */

(function () {
  const list = document.getElementById("list");
  const peek = document.getElementById("peek");
  const head = document.querySelector(".head");
  const body = document.body;
  const canHover = matchMedia("(hover: hover)").matches;

  const rows = WORKS.map((w, i) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.className = "row";
    a.href = "project.html?p=" + w.id;
    a.innerHTML =
      '<span class="year">' + (w.year ? "<span>" + w.year + "</span>" : "") + "</span>" +
      '<h2 class="title"></h2>' +
      '<span class="tags"></span>';
    a.querySelector(".title").textContent = w.title;
    a.querySelector(".tags").textContent = w.tags;
    li.appendChild(a);
    list.appendChild(li);

    const im = document.createElement("img");
    im.alt = "";
    im.decoding = "async";
    if (w.pos) im.style.objectPosition = w.pos;
    peek.appendChild(im);
    return { a, im, w };
  });

  if (!canHover) return;   // phones: plain list

  // load the hover photos one after another once the page is up
  window.addEventListener("load", () => {
    let k = 0;
    const next = () => {
      if (k >= rows.length) return;
      const r = rows[k++];
      if (!r.im.getAttribute("src")) r.im.src = r.w.img;
      r.im.decode().catch(() => {}).then(next);
    };
    next();
  });

  // ---- black or white text, judged on the part of the photo under it ----
  const probe = document.createElement("canvas");
  const PW = 40, PH = 10;
  probe.width = PW; probe.height = PH;
  const pctx = probe.getContext("2d", { willReadFrequently: true });
  const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };

  function toneUnder(im, r) {
    const iw = im.naturalWidth, ih = im.naturalHeight;
    if (!iw) return "light";
    const vw = innerWidth, vh = innerHeight;
    const s = Math.max(vw / iw, vh / ih);
    const [px, py] = (getComputedStyle(im).objectPosition || "50% 50%")
      .split(" ").map((v) => (v.endsWith("%") ? parseFloat(v) / 100 : 0.5));
    const ox = (vw - iw * s) * px, oy = (vh - ih * s) * py;
    try {
      pctx.drawImage(im, (r.left - ox) / s, (r.top - oy) / s, r.width / s, r.height / s, 0, 0, PW, PH);
      const d = pctx.getImageData(0, 0, PW, PH).data;
      const onBlack = [], onWhite = [];
      for (let k = 0; k < d.length; k += 4) {
        const L = 0.2126 * lin(d[k]) + 0.7152 * lin(d[k + 1]) + 0.0722 * lin(d[k + 2]);
        onBlack.push((L + 0.05) / 0.05);
        onWhite.push(1.05 / (L + 0.05));
      }
      const low = (a) => a.sort((x, y) => x - y)[Math.floor(a.length * 0.15)];
      return low(onBlack) > low(onWhite) ? "dark" : "light";
    } catch (e) {
      return "light";
    }
  }

  let current = null;

  function show(r) {
    if (current === r) return;
    if (current) { current.a.classList.remove("is-on"); current.im.classList.remove("is-on"); }
    current = r;
    if (!r.im.getAttribute("src")) r.im.src = r.w.img;
    r.a.classList.add("is-on");
    r.im.classList.add("is-on");
    body.classList.add("peeking");
    r.im.complete && r.im.naturalWidth ? retone() : r.im.decode().then(() => { if (current === r) retone(); }, () => {});
  }

  function retone() {
    if (!current) return;
    body.classList.toggle("row-dark", toneUnder(current.im, current.a.getBoundingClientRect()) === "dark");
    body.classList.toggle("head-dark", toneUnder(current.im, head.getBoundingClientRect()) === "dark");
  }

  function hide() {
    if (!current) return;
    current.a.classList.remove("is-on");
    current.im.classList.remove("is-on");
    current = null;
    body.classList.remove("peeking", "row-dark", "head-dark");
  }

  rows.forEach((r) => {
    r.a.addEventListener("mouseenter", () => show(r));
    r.a.addEventListener("focus", () => show(r));
    r.a.addEventListener("blur", hide);
  });
  list.addEventListener("mouseleave", hide);
  let st;
  addEventListener("scroll", () => { clearTimeout(st); st = setTimeout(retone, 80); }, { passive: true });
  addEventListener("resize", () => { clearTimeout(st); st = setTimeout(retone, 80); });
})();
