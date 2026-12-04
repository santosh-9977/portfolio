/* Vintunnnaa — interaction layer */
(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover:hover) and (min-width: 901px)").matches;
  const desktop = matchMedia("(min-width: 1001px)").matches;
  const ease = "expo.inOut";
  gsap.registerPlugin(ScrollTrigger);

  const yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- smooth scroll (Lenis) ---------- */
  if (!reduce && typeof Lenis !== "undefined") {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1.4 });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* ---------- split words (mask reveal) ---------- */
  function splitWords(el) {
    if (!el) return [];
    const walk = (node) => {
      Array.from(node.childNodes).forEach((c) => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            const w = document.createElement("span"); w.className = "word";
            const i = document.createElement("span"); i.className = "wi"; i.textContent = p;
            w.appendChild(i); frag.appendChild(w);
          });
          node.replaceChild(frag, c);
        } else if (c.nodeType === 1) walk(c);
      });
    };
    walk(el);
    return $$(".wi", el);
  }
  $$("[data-split]").forEach((el) => {
    const parts = splitWords(el);
    if (reduce || !parts.length) return;
    gsap.from(parts, { yPercent: 115, duration: 1.2, ease: "expo.out", stagger: 0.045,
      scrollTrigger: { trigger: el, start: "top 88%", once: true } });
  });

  /* ---------- simple reveals ---------- */
  if (!reduce) {
    $$(".rv-s").forEach((el) => gsap.fromTo(el, { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } }));
  }

  /* ---------- scramble ---------- */
  const glyphs = "!<>-_/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  function scramble(el) {
    const final = el.dataset.scramble || el.textContent;
    let f = 0;
    const id = setInterval(() => {
      let out = "";
      for (let i = 0; i < final.length; i++) out += final[i] === " " ? " " : (f / 1.6 > i ? final[i] : glyphs[(Math.random() * glyphs.length) | 0]);
      el.textContent = out;
      if (++f > final.length * 1.6 + 10) { clearInterval(id); el.textContent = final; }
    }, 32);
  }
  if (!reduce) $$("[data-scramble]").forEach((el) => ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: () => scramble(el) }));

  /* ---------- video autoplay on view ---------- */
  const vids = $$("video[data-auto]");
  vids.forEach((v) => { v.muted = true; v.playsInline = true; });
  const io = new IntersectionObserver((ens) => ens.forEach((en) => (en.isIntersecting ? en.target.play().catch(() => {}) : en.target.pause())), { threshold: 0.2 });
  vids.forEach((v) => io.observe(v));

  /* ---------- counters + bars ---------- */
  $$("[data-count]").forEach((el) => {
    const end = parseFloat(el.dataset.count), o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () =>
      gsap.to(o, { v: end, duration: reduce ? 0 : 2.2, ease: "power3.out",
        onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString("en-IN")),
        onComplete: () => (el.textContent = end.toLocaleString("en-IN")) }) });
  });
  $$(".bar b").forEach((b) => ScrollTrigger.create({ trigger: b, start: "top 92%", once: true,
    onEnter: () => gsap.to(b, { width: b.dataset.level + "%", duration: 1.8, ease: "expo.out" }) }));

  /* ---------- custom cursor ---------- */
  if (fine && !reduce) {
    const cur = document.createElement("div"); cur.className = "cur"; cur.innerHTML = "<span></span>";
    document.body.appendChild(cur);
    const ring = document.createElement("div"); ring.className = "cur-ring"; document.body.appendChild(ring);
    let rx = innerWidth / 2, ry = innerHeight / 2, mx = rx, my = ry, rs = 1, ts = 1;
    addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; });
    document.addEventListener("pointerover", (e) => { ts = e.target.closest && e.target.closest("a,button,[data-cursor]") ? 2.2 : 1; });
    (function ringLoop() {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16; rs += (ts - rs) * 0.18;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%) scale(${rs})`;
      requestAnimationFrame(ringLoop);
    })();
    const label = cur.querySelector("span");
    const cx = gsap.quickTo(cur, "x", { duration: 0.4, ease: "power3" });
    const cy = gsap.quickTo(cur, "y", { duration: 0.4, ease: "power3" });
    addEventListener("pointermove", (e) => { cx(e.clientX); cy(e.clientY); cur.classList.remove("hide"); });
    document.addEventListener("pointerout", (e) => { if (!e.relatedTarget) cur.classList.add("hide"); });
    document.addEventListener("pointerover", (e) => {
      const t = e.target.closest("[data-cursor]");
      cur.classList.toggle("big", !!t);
      label.textContent = t ? t.dataset.cursor : "";
    });
  }

  /* ---------- magnetic buttons ---------- */
  if (fine && !reduce) {
    $$(".mag").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.28, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.5, ease: "power3.out" });
      });
      el.addEventListener("pointerleave", () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1,0.4)" }));
    });
  }

  /* ---------- menu ---------- */
  const menu = $("#menu"), menuBtn = $("#menuBtn");
  const openMenu = () => { menu.classList.add("open"); menuBtn.classList.add("open"); menuBtn.setAttribute("aria-expanded", "true"); document.documentElement.classList.add("menu-open"); window.__lenis && window.__lenis.stop(); };
  const closeMenu = () => { menu.classList.remove("open"); menuBtn.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); document.documentElement.classList.remove("menu-open"); window.__lenis && window.__lenis.start(); };
  if (menuBtn) menuBtn.addEventListener("click", () => (menu.classList.contains("open") ? closeMenu() : openMenu()));
  addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
  $$(".menu a").forEach((a) => { if (a.getAttribute("href") === (location.pathname.split("/").pop() || "index.html")) a.setAttribute("aria-current", "page"); });

  /* ---------- iris + shared-element transitions ---------- */
  /* camera shutter: hexagonal aperture (mask on an SVG overlay) */
  const shutterEl = $("#shutter"), apHole = $("#apHole"), apWhite = $("#apWhite"), apBlack = $("#apBlack"), apMaskEl = $("#apMask"), flashEl = $("#flash");
  const apS = { r: 0, rot: 0 };
  const apMax = () => Math.hypot(innerWidth, innerHeight) * 0.62;
  function drawAperture() {
    const cx = innerWidth / 2, cy = innerHeight / 2;
    const pts = [];
    for (let i = 0; i < 6; i++) { const a = (apS.rot + i * 60) * Math.PI / 180; pts.push((cx + Math.cos(a) * apS.r).toFixed(1) + "," + (cy + Math.sin(a) * apS.r).toFixed(1)); }
    apHole.setAttribute("points", pts.join(" "));
  }
  function sizeShutter() {
    const W = innerWidth, H = innerHeight;
    shutterEl.setAttribute("viewBox", `0 0 ${W} ${H}`);
    [apMaskEl, apWhite, apBlack].forEach((el) => { el.setAttribute("width", W); el.setAttribute("height", H); });
    apMaskEl.setAttribute("width", W); apMaskEl.setAttribute("height", H);
    drawAperture();
  }
  sizeShutter();
  addEventListener("resize", sizeShutter);
  const shutterOpen = (done) => {
    if (reduce) { apS.r = apMax(); apS.rot = 0; drawAperture(); return done && done(); }
    gsap.timeline({ onComplete: done })
      .fromTo(apS, { r: 0, rot: 70 }, { r: apMax(), rot: 0, duration: 1.15, ease: "expo.out", onUpdate: drawAperture });
  };
  const shutterClose = (done) => {
    if (reduce) return done();
    gsap.timeline({ onComplete: done })
      .to(apS, { r: 0, rot: 70, duration: 0.7, ease: "expo.in", onUpdate: drawAperture })
      .fromTo(flashEl, { opacity: 0 }, { opacity: 0.85, duration: 0.06, ease: "none" }, "-=0.02")
      .to(flashEl, { opacity: 0, duration: 0.35, ease: "power2.out" });
  };

  function revealPage(delay = 0) {
    if (reduce) return;
    if (!$$(".rv").length) return;
    gsap.fromTo(".rv", { y: 60, opacity: 0, filter: "blur(10px)" },
      { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2, ease: "expo.out", stagger: 0.09, delay, clearProps: "filter" });
  }
  function consumeFlip() {
    const raw = sessionStorage.getItem("vt-flip");
    sessionStorage.removeItem("vt-flip");
    if (!raw) return null;
    try { const f = JSON.parse(raw); return Date.now() - f.ts < 6000 ? f : null; } catch (_) { return null; }
  }

  const introEl = $("#intro");
  if (!introEl) {
    const f = consumeFlip();
    if (f && !reduce) {
      // arrival: the card you clicked on the previous page expands to fill the screen, then dissolves
      const clone = document.createElement("div");
      clone.className = "flip-clone";
      Object.assign(clone.style, { left: f.rect.x + "px", top: f.rect.y + "px", width: f.rect.w + "px", height: f.rect.h + "px" });
      const img = document.createElement("img"); img.src = f.poster; img.alt = "";
      clone.appendChild(img); document.body.appendChild(clone);
      apS.r = apMax(); apS.rot = 0; drawAperture();
      gsap.timeline({ onComplete: () => clone.remove() })
        .to(clone, { left: 0, top: 0, width: innerWidth, height: innerHeight, borderRadius: 0, duration: 1.0, ease })
        .to(clone, { opacity: 0, duration: 0.55, ease: "power2.out" }, "+=0.1");
      revealPage(0.2);
    } else {
      shutterOpen(() => revealPage());
    }
  }

  // leaving: internal link click
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a) return;
    const href = a.getAttribute("href");
    if (!href || href.startsWith("#") || a.target === "_blank" || a.hasAttribute("download")) return;
    if (/^(mailto:|tel:)/.test(href) || (/^https?:/.test(href) && !href.startsWith(location.origin))) return;
    e.preventDefault();
    closeMenu();
    const src = a.closest("[data-flip]");
    if (src && !reduce) {
      const media = $("img,video", src);
      const poster = media ? (media.tagName === "VIDEO" ? media.poster : media.src) : "";
      const r = src.getBoundingClientRect();
      sessionStorage.setItem("vt-flip", JSON.stringify({ poster, ts: Date.now(), rect: { x: r.left, y: r.top, w: r.width, h: r.height } }));
      const clone = document.createElement("div");
      clone.className = "flip-clone";
      Object.assign(clone.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
      const im = document.createElement("img"); im.src = poster; im.alt = ""; clone.appendChild(im);
      document.body.appendChild(clone);
      gsap.timeline({ onComplete: () => (location.href = href) })
        .to(clone, { left: 0, top: 0, width: innerWidth, height: innerHeight, borderRadius: 0, duration: 0.85, ease });
      return;
    }
    shutterClose(() => (location.href = href));
  });

  /* ---------- HOME: intro leader, then hero ---------- */
  if (introEl) {
    apS.r = apMax(); apS.rot = 0; drawAperture();
    const ring = $("#ringFg"), num = $("#leaderNum"), tag = $("#introTag");
    const heroIn = () => {
      if (reduce) return;
      gsap.fromTo(".hero video", { scale: 1.12 }, { scale: 1.02, duration: 3.6, ease: "power3.out" });
      gsap.fromTo(".hero-body .eyebrow, .hero-body .hero-tag, .hero-body .hero-sub, .hero-body .hero-cta",
        { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.12, delay: 0.2 });
      gsap.fromTo(".wordmask", { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.6, ease: "expo.out" });
    };
    const finish = () => {
      gsap.to(introEl, { clipPath: "inset(50% 0% 50% 0%)", duration: 1.3, ease: "power4.inOut", onComplete: () => (introEl.style.display = "none") });
      gsap.timeline().fromTo(flashEl, { opacity: 0 }, { opacity: 0.8, duration: 0.07, ease: "none" }).to(flashEl, { opacity: 0, duration: 0.4, ease: "power2.out" });
      heroIn();
    };
    if (reduce) { introEl.style.display = "none"; heroIn(); }
    else {
      const tl = gsap.timeline({ onComplete: finish });
      [3, 2, 1].forEach((n) => tl.call(() => (num.textContent = n))
        .fromTo(ring, { strokeDashoffset: 565 }, { strokeDashoffset: 0, duration: 0.85, ease: "power2.inOut" })
        .fromTo(num, { scale: 1.45, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(2)" }, "<")
        .to(num, { opacity: 0, duration: 0.15 }, "+=0.3")
        .set(ring, { strokeDashoffset: 565 }));
      tl.call(() => { num.textContent = "ACTION"; num.classList.add("action"); num.parentElement.classList.add("act"); })
        .fromTo(num, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)" })
        .to(tag, { opacity: 1, duration: 0.8, ease: "power2.out" }, "<")
        .to({}, { duration: 0.6 });
    }
  }

  /* ---------- HOME: scroll-driven transitions (scrubbed, not one-shot) ---------- */
  if (!reduce && $(".hero")) {
    // hero recedes: copy drifts up and fades, video parallaxes and eases back
    gsap.to(".hero-body", { yPercent: -38, opacity: 0, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero video", { yPercent: 16, scale: 1.14, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero-scroll", { opacity: 0, ease: "none", scrollTrigger: { trigger: ".hero", start: "8% top", end: "28% top", scrub: true } });
    gsap.to(".hero", { filter: "brightness(.7)", ease: "none", scrollTrigger: { trigger: ".hero", start: "50% top", end: "bottom top", scrub: true } });

    // marquee: travels with scroll and skews with scroll speed
    const track = $(".marquee-track");
    if (track) {
      gsap.to(track, { xPercent: -14, ease: "none", scrollTrigger: { trigger: ".marquee", start: "top bottom", end: "bottom top", scrub: true } });
      ScrollTrigger.create({ trigger: ".marquee", start: "top bottom", end: "bottom top",
        onUpdate: (self) => {
          const v = Math.max(-10, Math.min(10, self.getVelocity() / -220));
          gsap.to(track, { skewX: v, duration: 0.35, ease: "power3.out", overwrite: "auto" });
        },
        onLeave: () => gsap.to(track, { skewX: 0, duration: 0.6 }), onLeaveBack: () => gsap.to(track, { skewX: 0, duration: 0.6 }) });
    }

    // the Taara card rises in with depth
    $$(".now-card").forEach((n) => gsap.fromTo(n, { y: 140, rotateX: 16, opacity: 0, transformOrigin: "50% 100%" },
      { y: 0, rotateX: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: n, start: "top 100%", end: "top 58%", scrub: 1 } }));

    // chapters: the section unveils like a shutter, each card scrubs in with depth
    gsap.fromTo(".chapters", { clipPath: "inset(10% 0% 0% 0% round 40px 40px 0 0)" },
      { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: ".chapters", start: "top 92%", end: "top 35%", scrub: true } });
    $$(".chapter").forEach((c) => gsap.fromTo(c, { y: 200, rotateX: 24, scale: 0.9, opacity: 0, transformOrigin: "50% 100%" },
      { y: 0, rotateX: 0, scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: c, start: "top 100%", end: "top 52%", scrub: 1 } }));
  }

  /* ---------- EVERY PAGE: gentle scroll-in for each component (no receding frames) ---------- */
  if (!reduce) {
    $$("main > section").filter((s) => !s.matches(".hero,.mosaic,.statement,.cam-hero")).forEach((sec) => {
      gsap.fromTo(sec, { scale: 0.985, opacity: 0.6 }, { scale: 1, opacity: 1, ease: "none",
        scrollTrigger: { trigger: sec, start: "top 98%", end: "top 55%", scrub: true } });
    });
  }

  /* ---------- HOME: scroll-linked statement (sharpens line by line) ---------- */
  const stmEl = $(".statement");
  if (stmEl && !reduce) {
    const lines = $$(".stm-line", stmEl);
    const tl = gsap.timeline({ scrollTrigger: { trigger: stmEl, start: "top top", end: "bottom bottom", scrub: 0.6 } });
    lines.forEach((ln, i) => {
      tl.fromTo(ln, { opacity: 0.08, filter: "blur(10px)", y: 28 }, { opacity: 1, filter: "blur(0px)", y: 0, duration: 1, ease: "none" }, i * 0.9);
    });
  }
  /* ---------- REEL: mosaic collapses into one full frame (scrubbed, pinned) ---------- */
  const mosaic = $("#mosaic");
  if (mosaic && desktop && !reduce) {
    const tiles = $$(".mosaic-grid .media");
    if (tiles.length < 6) return;
    const center = tiles[5];
    const cr = center.getBoundingClientRect();
    const mtl = gsap.timeline({ scrollTrigger: { trigger: mosaic, start: "top top", end: "+=130%", scrub: 0.9, pin: true } });
    tiles.forEach((t, i) => {
      if (t === center) return;
      const r = t.getBoundingClientRect();
      mtl.to(t, { x: innerWidth / 2 - (r.left + r.width / 2), y: innerHeight / 2 - (r.top + r.height / 2), scale: 0.04, opacity: 0, duration: 1, ease: "power3.in" }, (i % 4) * 0.02);
    });
    mtl.to(".mosaic-title", { opacity: 0, scale: 1.15, duration: 0.6, ease: "power2.in" }, 0);
    Object.assign(center.style, { position: "fixed", zIndex: 2, left: cr.left + "px", top: cr.top + "px", width: cr.width + "px", height: cr.height + "px" });
    mtl.to(center, { left: 0, top: 0, width: "100vw", height: "100vh", borderRadius: 0, duration: 1.2, ease: "power3.inOut" }, 0.5);
  } else if (mosaic) {
    $$(".mosaic-title").forEach((t) => (t.style.opacity = 1));
  }

  /* ---------- 3D reveals for cards, lists and grids ---------- */
  if (!reduce) {
    $$(".rv-3d").forEach((el) => gsap.fromTo(el, { rotateX: 26, y: 140, opacity: 0, transformOrigin: "50% 0%" },
      { rotateX: 0, y: 0, opacity: 1, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } }));
  }

  /* ---------- REEL scenes: clip-path reveal, zoom-through exit, parallax ---------- */
  if (!reduce) {
    $$(".scene").forEach((sc) => {
      const f = $(".frame", sc); if (!f) return;
      gsap.fromTo(f, { scale: 0.9, rotateY: -8 }, { scale: 1, rotateY: 0, ease: "none", scrollTrigger: { trigger: sc, start: "top bottom", end: "top 30%", scrub: true } });
      gsap.to(f, { scale: 0.86, filter: "brightness(.5)", ease: "none", scrollTrigger: { trigger: sc, start: "bottom 65%", end: "bottom top", scrub: true } });
    });
    $$(".scene .frame").forEach((f) => gsap.fromTo(f, { clipPath: "inset(14% 14% 14% 14% round 28px)" },
      { clipPath: "inset(0% 0% 0% 0% round 24px)", ease: "none", scrollTrigger: { trigger: f, start: "top 92%", end: "top 40%", scrub: true } }));
    $$(".parallax").forEach((el) => gsap.fromTo(el, { yPercent: -7 }, { yPercent: 7, ease: "none",
      scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));
  }


  /* ---------- CINEMATOGRAPHY: chapters wipe in and zoom out as they leave ---------- */
  if (!reduce) {
    $$(".chapter-full").forEach((ch) => {
      const m = $("video,img", ch);
      gsap.fromTo(ch, { clipPath: "inset(12% 6% 12% 6% round 28px)" },
        { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: ch, start: "top 95%", end: "top 30%", scrub: true } });
      if (m) gsap.fromTo(m, { scale: 1.18 }, { scale: 1.0, ease: "none", scrollTrigger: { trigger: ch, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.to(ch.querySelector(".label"), { yPercent: -18, ease: "none", scrollTrigger: { trigger: ch, start: "center center", end: "bottom top", scrub: true } });
    });
  }

  /* ---------- FILMS tabs ---------- */
  $$(".tab").forEach((tab) => tab.addEventListener("click", () => {
    $$(".tab").forEach((t) => { const on = t === tab; t.classList.toggle("active", on); t.setAttribute("aria-selected", on); });
    $$(".slam").forEach((card) => {
      const show = card.dataset.group === tab.dataset.tab;
      card.hidden = !show;
      if (show && !reduce) gsap.fromTo(card, { y: 120, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: "expo.out" });
    });
  }));

  /* ---------- LOOKBOOK: 3D photo ring (embedded photos, works from file://) ---------- */
  const host = $("#reel3d");
  if (host && window.THREE && window.PHOTOS) {
    const scene = new THREE.Scene();
    const w = () => host.clientWidth, h = () => host.clientHeight;
    const camera = new THREE.PerspectiveCamera(34, w() / h(), 0.1, 100);
    camera.position.set(0, 0.3, 15);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(w(), h());
    host.appendChild(renderer.domElement);
    const group = new THREE.Group(); scene.add(group);
    const loader = new THREE.TextureLoader();
    const cards = [];
    const R = 6.6, n = window.PHOTOS.length;
    window.PHOTOS.forEach((p, i) => {
      const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 3.3), mat);
      loader.load(p.src, (t) => {
        mat.map = t; mat.needsUpdate = true;
        const ar = t.image.width / t.image.height;
        mesh.geometry = new THREE.PlaneGeometry(2.5 * Math.min(1, ar / 0.75 + 0.0001) * 1, 3.3);
      });
      const a = (i / n) * Math.PI * 2;
      mesh.position.set(Math.sin(a) * R, Math.sin(i * 1.3) * 0.45, Math.cos(a) * R);
      mesh.lookAt(0, mesh.position.y, 0);
      mesh.rotateY(Math.PI);
      mesh.userData = { src: p.src, alt: p.name, base: mesh.position.clone(), s: 1 };
      group.add(mesh); cards.push(mesh);
    });
    let auto = 0.0016, vel = 0, drag = false, lastX = 0, moved = 0, hover = null;
    const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
    const pick = (cx, cy) => {
      const r = host.getBoundingClientRect();
      ptr.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ptr, camera);
      const hit = ray.intersectObjects(cards)[0];
      return hit ? hit.object : null;
    };
    host.addEventListener("pointerdown", (e) => { drag = true; lastX = e.clientX; moved = 0; host.setPointerCapture(e.pointerId); });
    host.addEventListener("pointermove", (e) => {
      if (drag) { const dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx); vel = dx * 0.0024; group.rotation.y += vel; }
      hover = pick(e.clientX, e.clientY);
      host.style.cursor = hover ? "pointer" : "grab";
    });
    host.addEventListener("pointerup", (e) => {
      drag = false;
      if (moved < 6) { const hit = pick(e.clientX, e.clientY); if (hit) openLightbox(hit.userData.src, hit.userData.alt); }
    });
    const t0 = performance.now();
    (function loop(now) {
      const t = (now - t0) / 1000;
      if (!drag) { vel *= 0.94; group.rotation.y += auto + vel; }
      cards.forEach((c, i) => {
        c.userData.s += ((c === hover ? 1.14 : 1) - c.userData.s) * 0.12;
        c.scale.set(c.userData.s, c.userData.s, c.userData.s);
        c.position.y = c.userData.base.y + Math.sin(t * 1.1 + i) * 0.12;
      });
      renderer.render(scene, camera);
      requestAnimationFrame(loop);
    })(performance.now());
    addEventListener("resize", () => { camera.aspect = w() / h(); camera.updateProjectionMatrix(); renderer.setSize(w(), h()); });
  }

  /* ---------- lightbox ---------- */
  const lb = $("#lightbox"), lbImg = $("#lbImg");
  function openLightbox(src, alt) {
    if (!lb) return;
    lbImg.src = src; lbImg.alt = alt || ""; lb.hidden = false;
    if (!reduce) gsap.fromTo(lbImg, { scale: 0.86, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: "expo.out" });
  }
  if (lb) {
    lb.addEventListener("click", (e) => { if (e.target !== lbImg) lb.hidden = true; });
    addEventListener("keydown", (e) => { if (e.key === "Escape") lb.hidden = true; });
    $$(".lb-open").forEach((img) => img.addEventListener("click", () => openLightbox(img.getAttribute("src"), img.alt)));
  }

  /* ---------- contact form ---------- */
  const form = $("#contactForm");
  if (form) {
    const status = $("#formStatus");
    const ENDPOINT = ""; // paste a Formspree or Web3Forms endpoint to receive submissions by email
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      $$(".field", form).forEach((f) => f.classList.remove("err"));
      const name = form.name.value.trim(), email = form.email.value.trim(), message = form.message.value.trim();
      let ok = true;
      if (!name) { ok = false; form.name.closest(".field").classList.add("err"); }
      if (!/^\S+@\S+\.\S+$/.test(email)) { ok = false; form.email.closest(".field").classList.add("err"); }
      if (message.length < 10) { ok = false; form.message.closest(".field").classList.add("err"); }
      if (!ok) { status.textContent = "Check the highlighted fields."; return; }
      const payload = { name, email, topic: form.topic.value, message };
      status.textContent = "Sending…";
      try {
        if (ENDPOINT) {
          const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
          if (!res.ok) throw new Error("bad");
          status.textContent = "Thanks — your message is on its way.";
        } else {
          const subject = encodeURIComponent(`[Website] ${payload.topic} — ${name}`);
          const body = encodeURIComponent(`${message}\n\n— ${name} <${email}>`);
          location.href = `mailto:kothasaisantosh69@gmail.com?subject=${subject}&body=${body}`;
          status.textContent = "Opening your email app…";
        }
        form.reset();
      } catch (_) { status.textContent = "Couldn't send. Email kothasaisantosh69@gmail.com directly."; }
    });
  }
})();
