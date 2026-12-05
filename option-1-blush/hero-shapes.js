/* Review only: compare the two Cinematic edge placements */
(function () {
  "use strict";
  const art = document.querySelector(".hero__art--wide");
  if (!art) return;
  const opts = [["low", "Cinematic · lower"], ["top", "Cinematic · beside the headline"]];
  const bar = document.createElement("div");
  bar.className = "shape-picker";
  bar.innerHTML = '<span class="shape-picker__label">Hero placement</span>' +
    opts.map(([k, n]) => `<button type="button" data-k="${k}">${n}</button>`).join("");
  document.body.appendChild(bar);
  const set = (k) => {
    art.dataset.shape = "bleed";
    art.dataset.place = k;
    bar.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.k === k)));
    const u = new URL(location.href); u.searchParams.set("place", k); u.searchParams.delete("shape"); history.replaceState(null, "", u);
  };
  bar.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) set(b.dataset.k); });
  const start = new URL(location.href).searchParams.get("place");
  set(opts.some(([k]) => k === start) ? start : "low");
})();
