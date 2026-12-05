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

  /* ---------- 0. Hero: once per visit, the board lights up card by card ---------- */
  const introArt = document.querySelector(".hero__art--wide");
  if (introArt && !reduce) {
    const photo = introArt.querySelector(".hero__photo");
    const start = () => requestAnimationFrame(() => introArt.classList.add("is-intro"));
    if (photo && !photo.complete) photo.addEventListener("load", start, { once: true }); else start();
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
      const card = e.target.closest && e.target.closest(".svc, .prod, .pkg, .step, .cta-band, .lead, .addon, .page-hero__img");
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
