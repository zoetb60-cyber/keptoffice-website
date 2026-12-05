/* Review only: switch between hero shape ideas */
(function () {
  "use strict";
  const art = document.querySelector(".hero__art--wide");
  if (!art) return;
  const shapes = [
    ["current", "Current"], ["halo", "1 · Light halo"], ["panes", "2 · Layered glass"],
    ["hud", "3 · Precision frame"], ["bleed", "4 · Cinematic edge"]
  ];
  const bar = document.createElement("div");
  bar.className = "shape-picker";
  bar.innerHTML = '<span class="shape-picker__label">Hero shape</span>' +
    shapes.map(([k, n]) => `<button type="button" data-k="${k}">${n}</button>`).join("");
  document.body.appendChild(bar);
  const set = (k) => {
    art.dataset.shape = k;
    bar.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.k === k)));
    const u = new URL(location.href); u.searchParams.set("shape", k); history.replaceState(null, "", u);
  };
  bar.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) set(b.dataset.k); });
  const start = new URL(location.href).searchParams.get("shape");
  set(shapes.some(([k]) => k === start) ? start : "halo");
})();
