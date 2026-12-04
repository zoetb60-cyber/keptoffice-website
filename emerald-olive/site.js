/* Emerald & Olive — menu toggle, gentle reveals, enquiry + reservation forms (open the visitor's email app) */
(function () {
  "use strict";
  const burger = document.querySelector(".burger");
  const nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
    });
  }

  const els = document.querySelectorAll(".rv");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    els.forEach((e) => e.classList.add("in"));
  } else {
    const io = new IntersectionObserver((en) => en.forEach((x) => {
      if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); }
    }), { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
    els.forEach((e) => io.observe(e));
  }

  const EMAIL = "hello@emeraldandolive.com";
  document.querySelectorAll("form[data-mail]").forEach((f) => {
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = new FormData(f);
      const lines = [];
      d.forEach((v, k) => { if (String(v).trim()) lines.push(k + ": " + v); });
      const subject = f.dataset.mail;
      location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      const note = f.querySelector(".form__note");
      if (note) note.textContent = "Opening your email app… If nothing happens, email " + EMAIL + ".";
    });
  });

  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
