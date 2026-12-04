/* =========================================================
   Kept Office · Blush — interactive details
   Lightweight, no libraries. Everything here is progressive:
   without JS (or with reduced motion) the page looks the same, just still.
   ========================================================= */
(function () {
  "use strict";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  document.documentElement.classList.toggle("has-fine-pointer", finePointer);

  /* ---------- 0. Hero: glass service cards, linked to the cards on the board ---------- */
  const glass = document.querySelector("[data-glass]");
  const K = window.KEPT;
  if (glass && K && K.services) {
    const icons = {
      executive: '<path d="M4 7h16v13H4z"/><path d="M4 11h16M8 4v5M16 4v5"/><path d="M8 15h3M13 15h3"/>',
      social: '<rect x="7" y="3" width="10" height="18" rx="2.2"/><path d="M11 18h2"/>',
      websites: '<rect x="3" y="5" width="18" height="12" rx="1.6"/><path d="M1.5 19.5h21"/>',
      shop: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'
    };
    glass.innerHTML = K.services.map((s, i) => `
      <a class="glass__card" href="#${s.tab}" data-tab-link="${s.tab}" data-svc="${s.tab}" style="--i:${i}">
        <span class="glass__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${icons[s.tab] || ""}</svg></span>
        <span class="glass__title">${s.title}</span>
        <span class="glass__panel">
          <span class="glass__text">${s.text}</span>
          <span class="glass__meta"><b>From $${s.from}${s.unit}</b><span>Explore <i aria-hidden="true">→</i></span></span>
        </span>
      </a>`).join("");

    // Hovering a glass card lights its card on the board, and the other way round
    const link = (key, on) => {
      document.querySelectorAll(`.spot[data-svc="${key}"], .glass__card[data-svc="${key}"]`)
        .forEach((el) => el.classList.toggle("is-lit", on));
    };
    document.querySelectorAll(".glass__card, .spot").forEach((el) => {
      const key = el.dataset.svc;
      el.addEventListener("pointerenter", () => link(key, true));
      el.addEventListener("pointerleave", () => link(key, false));
      el.addEventListener("focus", () => link(key, true));
      el.addEventListener("blur", () => link(key, false));
    });

    // Once per visit: the board lights up card by card and the glass cards arrive
    const artEl = glass.closest(".hero__art");
    if (!reduce && artEl) {
      artEl.classList.add("will-intro");
      const photo = artEl.querySelector(".hero__photo");
      const start = () => requestAnimationFrame(() => artEl.classList.add("is-intro"));
      if (photo && !photo.complete) photo.addEventListener("load", start, { once: true }); else start();
    }
  }

  /* ---------- 1. Hero: subtle depth + champagne light that follows the mouse ---------- */
  const art = document.querySelector(".hero__art--wide");
  if (art && finePointer && !reduce) {
    const stage = art.querySelector(".hero__stage");
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, active = false;

    const frame = () => {
      // ease toward the target so movement always feels smooth and calm
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      art.style.setProperty("--nx", cx.toFixed(4));
      art.style.setProperty("--ny", cy.toFixed(4));
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) raf = requestAnimationFrame(frame);
      else raf = 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

    art.addEventListener("pointermove", (e) => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      tx = Math.max(-1, Math.min(1, x * 2 - 1));
      ty = Math.max(-1, Math.min(1, y * 2 - 1));
      stage.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
      stage.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      if (!active) { active = true; art.classList.add("is-live"); }
      kick();
    });
    art.addEventListener("pointerleave", () => {
      tx = 0; ty = 0; active = false; art.classList.remove("is-live"); kick();
    });
  }

  /* ---------- 2. Cards: a soft light that sits under the pointer ---------- */
  if (finePointer && !reduce) {
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest && e.target.closest(".svc, .prod, .pkg");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--px", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
      card.style.setProperty("--py", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
    }, { passive: true });
  }

  /* ---------- 3. Section headings: gentle reveal as they come into view ---------- */
  const heads = document.querySelectorAll(".section-head, .page-hero__grid > div:first-child, .cta-band");
  if (reduce || !("IntersectionObserver" in window)) {
    heads.forEach((h) => h.classList.add("is-shown"));
  } else {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-shown"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    heads.forEach((h) => { h.classList.add("will-show"); io.observe(h); });
  }
})();
