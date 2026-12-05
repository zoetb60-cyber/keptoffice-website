/* =========================================================
   Kept Office — shared behaviour
   Tabs, rendering from content.js, shop filters + preview,
   forms, cookie notice, scroll reveals.
   ========================================================= */
(function () {
  "use strict";
  const K = window.KEPT;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const usd = (n) => "$" + n.toLocaleString("en-US");
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };

  /* ---------- Currency display ----------
     Every price in content.js stays in US dollars (the source of truth).
     Prices are only converted for display; nothing is ever saved back. */
  const FX = {
    list: [["ZAR", "South African Rand", "R"], ["USD", "US Dollar", "$"], ["GBP", "British Pound", "£"], ["EUR", "Euro", "€"],
           ["AED", "UAE Dirham", "AED "], ["AUD", "Australian Dollar", "A$"], ["CAD", "Canadian Dollar", "C$"]],
    // Used only until live rates load (or if they can't be reached)
    fallback: { USD: 1, ZAR: K.brand.zarRate, GBP: 0.79, EUR: 0.92, AED: 3.6725, AUD: 1.53, CAD: 1.39 },
    rates: null, live: false, cur: "USD"
  };
  FX.codes = FX.list.map((c) => c[0]);
  FX.sym = (c) => (FX.list.find((x) => x[0] === c) || [, , "$"])[2];
  FX.name = (c) => (FX.list.find((x) => x[0] === c) || [, c])[1];
  FX.rate = (c) => (FX.rates && FX.rates[c]) || FX.fallback[c] || 1;
  FX.fmt = (n, c) => {
    const v = n * FX.rate(c);
    const r = c === "USD" ? v : v >= 1000 ? Math.round(v / 10) * 10 : Math.round(v);
    return FX.sym(c) + r.toLocaleString("en-US", { maximumFractionDigits: c === "USD" ? 2 : 0 });
  };
  try {
    const cached = JSON.parse(store.get("ko-fx-rates") || "null");
    if (cached && cached.rates) { FX.rates = cached.rates; FX.live = true; FX.time = cached.t; }
  } catch (e) { /* ignore */ }
  // Suggest a currency from the visitor's time zone and language (no location lookup, nothing sent anywhere)
  FX.detect = () => {
    const euro = "AT BE CY DE EE ES FI FR GR HR IE IT LT LU LV MT NL PT SI SK".split(" ");
    const byRegion = (r) => ({ ZA: "ZAR", US: "USD", GB: "GBP", AE: "AED", AU: "AUD", CA: "CAD" })[r] || (euro.includes(r) ? "EUR" : null);
    let tz = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { /* ignore */ }
    const tzMap = { "Africa/Johannesburg": "ZAR", "Europe/London": "GBP", "Asia/Dubai": "AED" };
    if (tzMap[tz]) return tzMap[tz];
    if (/^Australia\//.test(tz)) return "AUD";
    if (/^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Moncton|Whitehorse|Yellowknife|Iqaluit)$/.test(tz)) return "CAD";
    const euroTz = /^Europe\/(Vienna|Brussels|Nicosia|Berlin|Tallinn|Madrid|Helsinki|Paris|Athens|Zagreb|Dublin|Rome|Vilnius|Luxembourg|Riga|Malta|Amsterdam|Lisbon|Ljubljana|Bratislava)$/;
    if (euroTz.test(tz)) return "EUR";
    for (const l of navigator.languages || [navigator.language || ""]) {
      const m = /-([A-Z]{2})\b/i.exec(l);
      if (m && byRegion(m[1].toUpperCase())) return byRegion(m[1].toUpperCase());
    }
    if (/^America\//.test(tz)) return "USD";
    return "USD";
  };
  const saved = store.get("ko-currency");
  // Only pages with a currency selector convert prices; the others keep showing US dollars
  if (document.querySelector("[data-currency]")) FX.cur = FX.codes.includes(saved) ? saved : FX.detect();

  // Price markup: a span that knows its US dollar amount, so it can be re-drawn in any currency
  const money = (n, pre = "", suf = "") => `<span class="money" data-usd="${n}" data-pre="${esc(pre)}" data-suf="${esc(suf)}">${esc(pre)}${FX.fmt(n, FX.cur)}${esc(suf)}</span>`;
  // Second line under a price: the rand estimate when showing US dollars, otherwise the US dollar price it comes from
  const altPrice = (n, pre = "", suf = "") => `<span class="money-alt" data-usd="${n}" data-pre="${esc(pre)}" data-suf="${esc(suf)}"></span>`;
  // Amounts that are charged in US dollars (buy buttons)
  const usdTag = (n) => `<span class="money-usd" data-usd="${n}">${usd(n)}</span>`;
  const codeTag = () => `<small class="money-code">${FX.cur}</small>`;
  FX.apply = () => {
    const c = FX.cur;
    $$(".money").forEach((el) => { el.textContent = (c === "USD" ? "" : "≈ ") + el.dataset.pre + FX.fmt(+el.dataset.usd, c) + el.dataset.suf; });
    $$(".money-alt").forEach((el) => {
      const n = +el.dataset.usd;
      el.textContent = c === "USD"
        ? "≈ " + el.dataset.pre + FX.fmt(n, "ZAR") + el.dataset.suf
        : el.dataset.pre + usd(n) + " USD" + el.dataset.suf;
    });
    $$(".money-usd").forEach((el) => { el.textContent = usd(+el.dataset.usd) + (c === "USD" ? "" : " USD"); });
    $$(".money-code").forEach((el) => { el.textContent = c === "USD" ? "USD" : ""; });
    $$("[data-fx-note]").forEach((el) => {
      el.hidden = c === "USD";
      el.innerHTML = `Prices shown in ${esc(FX.name(c))} (${c}) are indicative only. They are converted from our US dollar prices at ${FX.live ? "current" : "recent"} exchange rates and may change. Your invoice or checkout confirms the final amount and the currency you pay in.${FX.live ? ` <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener">Rates by Exchange Rate API</a>` : ""}`;
    });
    $$("[data-currency]").forEach((s) => { s.value = c; FX.shortLabels(s); });
  };
  FX.shortLabels = (s) => $$("option", s).forEach((o) => { o.textContent = o.value; });
  FX.longLabels = (s) => $$("option", s).forEach((o) => { o.textContent = o.value + " — " + FX.name(o.value); });
  FX.load = () => {
    const fresh = FX.time && Date.now() - FX.time < 12 * 3600e3;
    if (fresh || !window.fetch) return;
    fetch("https://open.er-api.com/v6/latest/USD")
      .then((r) => r.json())
      .then((d) => {
        if (!d || d.result !== "success" || !d.rates) return;
        const rates = {};
        FX.codes.forEach((c) => { if (d.rates[c]) rates[c] = d.rates[c]; });
        FX.rates = rates; FX.live = true; FX.time = Date.now();
        store.set("ko-fx-rates", JSON.stringify({ t: FX.time, rates }));
        FX.apply();
      })
      .catch(() => { /* keep the last known rates */ });
  };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let io; // IntersectionObserver for scroll reveals (created lazily)

  /* ---------- Product preview pictures (SVG mock-ups) ---------- */
  function preview(kind, label) {
    const A = "var(--pv-a,#0E7C6B)", B = "var(--pv-b,#FF8A6B)", BG = "var(--pv-bg,#F4F7F6)", L = "var(--pv-line,#D9E2E0)", P = "var(--pv-paper,#fff)";
    let body = "";
    const r = (x, y, w, h, f, rx = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:${f}"/>`;
    if (kind === "calendar") {
      body += r(40, 26, 220, 160, P, 10) + r(40, 26, 220, 30, A, 10) + r(40, 46, 220, 10, A, 0);
      for (let row = 0; row < 4; row++) for (let c = 0; c < 7; c++) {
        const hot = (row * 7 + c) % 5 === 2;
        body += r(50 + c * 29.5, 66 + row * 28, 24, 22, hot ? B : L, 4);
      }
    } else if (kind === "post") {
      for (let i = 0; i < 9; i++) {
        const x = 60 + (i % 3) * 62, y = 18 + Math.floor(i / 3) * 62;
        body += r(x, y, 56, 56, [A, B, L][i % 3], 6);
      }
    } else if (kind === "story") {
      body += r(108, 12, 84, 176, "#1d1d1f", 14) + r(113, 20, 74, 160, A, 9);
      body += r(121, 120, 58, 12, P, 6) + r(121, 138, 40, 8, B, 4) + `<circle cx="150" cy="70" r="20" style="fill:${B}"/>`;
      body += r(40, 40, 52, 120, L, 10) + r(208, 40, 52, 120, L, 10);
    } else if (kind === "sheet") {
      body += r(36, 22, 228, 166, P, 8) + r(36, 22, 228, 26, A, 8) + r(36, 38, 228, 10, A, 0);
      for (let row = 0; row < 6; row++) for (let c = 0; c < 4; c++) body += r(46 + c * 54, 58 + row * 20, 46, 12, row === 5 && c === 3 ? B : L, 3);
    } else if (kind === "planner") {
      body += r(30, 22, 118, 166, P, 6) + r(152, 22, 118, 166, P, 6);
      body += r(42, 34, 60, 10, A, 3) + r(164, 34, 60, 10, B, 3);
      for (let i = 0; i < 7; i++) {
        body += r(42, 56 + i * 18, 8, 8, i < 3 ? A : L, 2) + r(56, 58 + i * 18, 80, 4, L, 2);
        body += r(164, 58 + i * 18, 94, 4, L, 2);
      }
    } else if (kind === "dashboard") {
      body += r(26, 22, 248, 166, P, 10) + r(26, 22, 58, 166, A, 10) + r(74, 22, 10, 166, A, 0);
      for (let i = 0; i < 5; i++) body += r(36, 40 + i * 18, 38, 6, "rgba(255,255,255,.55)", 3);
      body += r(96, 36, 76, 54, L, 8) + r(182, 36, 80, 54, B, 8) + r(96, 100, 166, 76, L, 8);
      body += `<polyline points="106,160 136,140 166,150 196,122 226,132 252,112" style="fill:none;stroke:${A};stroke-width:4;stroke-linecap:round;stroke-linejoin:round"/>`;
    } else { // doc
      body += r(70, 14, 160, 182, P, 6) + r(86, 32, 90, 12, A, 3);
      for (let i = 0; i < 8; i++) body += r(86, 56 + i * 15, i % 3 === 2 ? 90 : 128, 5, L, 2);
      body += r(86, 178, 50, 8, B, 3);
    }
    return `<svg viewBox="0 0 300 210" role="img" aria-label="Preview of ${esc(label)}" preserveAspectRatio="xMidYMid slice"><rect width="300" height="210" style="fill:${BG}"/>${body}</svg>`;
  }
  window.KEPT_PREVIEW = preview;
  // Realistic mock-up (shared/mockups.js) when available, simple SVG otherwise.
  const pic = (p, opts) => (window.KEPT_MOCK && window.KEPT_MOCK(p, opts)) || preview(p.kind, p.name);
  // Product thumbnail: the product image, or a drawn cover when no image is set.
  const thumb = (p) => p.img
    ? `<img src="${esc(p.img)}" alt="${esc(p.name)} cover" loading="lazy">`
    : `<span class="prod__cover"><span class="prod__cover-type">${esc(p.type)}</span><span class="prod__cover-name">${esc(p.name)}</span><span class="prod__cover-mock">${pic(p, { badge: false })}</span><span class="prod__cover-foot">Editable · Instant download</span></span>`;
  // Buy button: goes to the product's checkout page once buyUrl is set.
  const buyBtn = (p, cls = "") => p.buyUrl
    ? `<a class="btn btn--primary ${cls}" href="${esc(p.buyUrl)}" target="_blank" rel="noopener">Buy now · ${usdTag(p.price)}</a>`
    : `<button class="btn btn--primary ${cls}" data-buy="${esc(p.id)}">Buy now · ${usdTag(p.price)}</button>`;

  /* ---------- Renderers ---------- */
  const R = {
    services(el) {
      el.innerHTML = K.services.map((s, i) => `
        <a class="svc" href="#${s.tab}" data-tab-link="${s.tab}" data-reveal style="--d:${i * 80}ms">
          <div class="svc__img"><img src="${K.img[s.img]}" alt="" loading="lazy"></div>
          <div class="svc__body">
            <h3 class="svc__title">${esc(s.title)}</h3>
            <p class="svc__text">${esc(s.text)}</p>
            <span class="svc__from">From ${money(s.from)}${s.unit}</span>
            <span class="svc__arrow" aria-hidden="true">→</span>
          </div>
        </a>`).join("");
    },
    steps(el) {
      el.innerHTML = K.steps.map((s, i) => `
        <li class="step" data-reveal style="--d:${i * 100}ms">
          <span class="step__n">${s.n}</span>
          <h3 class="step__title">${esc(s.title)}</h3>
          <p class="step__text">${esc(s.text)}</p>
        </li>`).join("");
    },
    packages(el) {
      const svc = el.dataset.service;
      const label = { executive: "Executive Support", social: "Social Media", websites: "Website" }[svc];
      el.innerHTML = K.packages[svc].map((p, i) => `
        <article class="pkg${p.featured ? " pkg--featured" : ""}" data-reveal style="--d:${i * 90}ms">
          ${p.featured ? `<span class="pkg__badge">${p.once ? "Live in 14 days" : "Most popular"}</span>` : ""}
          <h3 class="pkg__name">${esc(p.name)}</h3>
          <p class="pkg__price"><span class="pkg__amt">${money(p.price)}</span><span class="pkg__per">${p.once ? " once-off" : "/mo"}</span></p>
          <p class="pkg__zar">${altPrice(p.price, "", p.once ? "" : " per month")}</p>
          <ul class="pkg__list">${p.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          <a class="btn ${p.featured ? "btn--primary" : "btn--ghost"} pkg__cta" href="#contact" data-tab-link="contact" data-topic="${esc(label + " — " + p.name)}">${p.once ? "Start my website" : "Choose " + esc(p.name)}</a>
        </article>`).join("");
    },
    faq(el) {
      el.innerHTML = K.faq[el.dataset.service].map(([q, a]) => `
        <details class="faq__item">
          <summary><span>${esc(q)}</span><i class="faq__icon" aria-hidden="true"></i></summary>
          <div class="faq__a"><p>${esc(a).replace(/\$(\d[\d,]*)/g, (m, d) => money(+d.replace(/,/g, "")))}</p></div>
        </details>`).join("");
    },
    addons(el) {
      el.innerHTML = K.addons.map((a) => {
        const pre = a.price.startsWith("+") ? "+" : "", suf = /\/mo/.test(a.price) ? "/mo" : "";
        return `
        <li class="addon"><span class="addon__name">${esc(a.name)}</span><span class="addon__price">${money(a.zar, pre, suf)}</span><small class="addon__zar">${altPrice(a.zar, pre, suf)}</small></li>`;
      }).join("");
    },
    samples(el) {
      el.innerHTML = K.samples.map((s, i) => {
        const tag = s.url || s.preview ? "a" : "div";
        const attrs = s.url ? `href="${s.url}" target="_blank" rel="noopener"`
          : s.preview ? `href="#preview-${s.preview}" data-site-preview="${s.preview}" aria-haspopup="dialog"` : `aria-disabled="true"`;
        const cta = s.url ? "View the live sample ↗" : s.preview ? "Preview the website →" : "Coming soon";
        return `
        <${tag} class="sample${s.url || s.preview ? "" : " sample--soon"}${s.preview ? " sample--preview" : ""}" ${attrs} data-reveal style="--d:${i * 90}ms">
          <div class="browser">
            <div class="browser__bar"><i></i><i></i><i></i><span class="browser__url">${esc(s.domain)}</span></div>
            <div class="browser__view">
              <img src="${K.img[s.img]}" alt="Screenshot of the ${esc(s.name)} sample website" loading="lazy">
              <div class="browser__mock">
                <div class="browser__nav"><b>${esc(s.name)}</b><span>Menu · About · Book</span></div>
                <p class="browser__head">${esc(s.type === "Restaurant" ? "Seasonal plates, Cape Town" : s.type === "Beauty salon" ? "Hair, skin & brows" : "Homes on the Atlantic seaboard")}</p>
              </div>
            </div>
          </div>
          <div class="sample__meta">
            <h3>${esc(s.name)}</h3>
            <p>${esc(s.type)} · sample site for a fictional business</p>
            <span class="sample__cta">${cta}</span>
          </div>
        </${tag}>`;
      }).join("");
    },
    filters(el) {
      const cats = ["All", ...new Set(K.products.map((p) => p.cat))];
      el.setAttribute("role", "group");
      el.setAttribute("aria-label", "Filter templates by category");
      el.innerHTML = cats.map((c, i) => `<button class="chip${i === 0 ? " is-active" : ""}" aria-pressed="${i === 0}" data-filter="${esc(c)}">${esc(c)}</button>`).join("");
      el.addEventListener("click", (e) => {
        const b = e.target.closest("[data-filter]");
        if (!b) return;
        $$(".chip", el).forEach((c) => { c.classList.toggle("is-active", c === b); c.setAttribute("aria-pressed", c === b); });
        const f = b.dataset.filter;
        $$(".prod").forEach((p) => {
          const show = f === "All" || p.dataset.cat === f;
          p.hidden = !show;
          if (show) { p.classList.remove("is-visible"); requestAnimationFrame(() => p.classList.add("is-visible")); }
        });
      });
    },
    products(el) {
      el.innerHTML = K.products.map((p, i) => `
        <article class="prod" data-cat="${esc(p.cat)}" data-reveal style="--d:${(i % 4) * 70}ms">
          <button class="prod__thumb" data-open-product="product:${i}" aria-label="View details of ${esc(p.name)}">${thumb(p)}</button>
          <div class="prod__body">
            <span class="prod__cat">${esc(p.type)} · ${esc(p.cat)}</span>
            <h3 class="prod__name">${esc(p.name)}</h3>
            <p class="prod__desc">${esc(p.desc)}</p>
            <span class="prod__fmt">${esc(p.fmt)} · instant download</span>
            <div class="prod__foot">
              <span class="prod__price">${money(p.price)} ${codeTag()}</span>
              <button class="btn btn--ghost btn--sm" data-open-product="product:${i}">Details</button>
            </div>
            ${buyBtn(p, "btn--sm prod__buy")}
          </div>
        </article>`).join("");
    },
    topics(el) {
      const opts = ["A free 30-minute discovery call"];
      ["executive", "social"].forEach((s) => K.packages[s].forEach((p) => opts.push(({ executive: "Executive Support", social: "Social Media" })[s] + " — " + p.name)));
      opts.push("Website — Business Website", "Template shop question", "Something else");
      el.innerHTML = opts.map((o) => `<option>${esc(o)}</option>`).join("");
    }
  };
  $$("[data-render]").forEach((el) => R[el.dataset.render] && R[el.dataset.render](el));

  /* ---------- Currency selector + notes ---------- */
  // A short note under each set of packages and under the shop (shown only when a currency other than USD is chosen)
  $$('[data-render="packages"], [data-render="products"]').forEach((el) => el.insertAdjacentHTML("afterend", '<p class="fx-note" data-fx-note hidden></p>'));
  $$("[data-usd-static]").forEach((el) => { el.outerHTML = money(+el.dataset.usdStatic); });
  $$("[data-currency]").forEach((s) => {
    s.innerHTML = FX.codes.map((c) => `<option value="${c}">${c}</option>`).join("");
    s.title = "Show prices in another currency";
    const open = () => FX.longLabels(s);
    s.addEventListener("mousedown", open);
    s.addEventListener("focus", open);
    s.addEventListener("keydown", open);
    s.addEventListener("blur", () => FX.shortLabels(s));
    s.addEventListener("change", () => {
      FX.cur = s.value;
      store.set("ko-currency", FX.cur);
      FX.apply();
      s.blur();
    });
  });
  FX.apply();
  if (document.querySelector("[data-currency]")) FX.load();
  $$("[data-offer]").forEach((el) => (el.textContent = K.brand.offer));
  $$("[data-email]").forEach((el) => { el.textContent = K.brand.email; if (el.tagName === "A") el.href = "mailto:" + K.brand.email; });
  $$("[data-booking]").forEach((el) => { el.href = K.brand.bookingUrl; el.target = "_blank"; el.rel = "noopener"; });
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Tabs (one page, each tab shows only its own content) ---------- */
  const panels = $$("[data-panel]");
  const names = panels.map((p) => p.dataset.panel);
  const baseTitle = document.title;
  const header = $(".header");
  function show(name, opts = {}) {
    if (!names.includes(name)) name = "home";
    panels.forEach((p) => {
      const on = p.dataset.panel === name;
      p.hidden = !on;
      p.classList.toggle("is-active", on);
    });
    $$(".nav [data-tab-link], .tabs [data-tab-link]").forEach((a) => {
      const on = a.dataset.tabLink === name;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    const panel = panels.find((p) => p.dataset.panel === name);
    const label = panel && panel.dataset.title;
    document.title = name === "home" ? baseTitle : (label || name) + " — Kept Office";
    document.body.dataset.tab = name;
    document.body.classList.remove("nav-open");
    const toggle = $(".nav-toggle");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
    if (opts.push) history.pushState({ tab: name }, "", "#" + name);
    if (opts.scroll !== false) window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    if (opts.focus && panel) {
      const h = $("h1, h2", panel);
      if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    }
    observeReveals();
    document.dispatchEvent(new CustomEvent("tabchange", { detail: name }));
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-tab-link]");
    if (!a) return;
    e.preventDefault();
    if (a.dataset.topic) {
      const sel = $("select[name=topic]");
      if (sel) sel.value = a.dataset.topic;
    }
    show(a.dataset.tabLink, { push: true, focus: true });
  });
  window.addEventListener("popstate", () => show(location.hash.slice(1) || "home", { scroll: false }));
  show(location.hash.slice(1) || "home", { scroll: false });

  const toggle = $(".nav-toggle");
  if (toggle) toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", open);
  });

  /* ---------- Header state on scroll ---------- */
  const onScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Scroll reveals ---------- */
  function observeReveals() {
    if (reduceMotion || !("IntersectionObserver" in window)) { $$("[data-reveal]").forEach((el) => el.classList.add("is-visible")); return; }
    if (!io) io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    $$("[data-reveal]:not(.is-visible)").forEach((el) => io.observe(el));
  }
  observeReveals();

  /* ---------- Count-up numbers ---------- */
  $$("[data-count]").forEach((el) => {
    const end = +el.dataset.count, pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
    if (reduceMotion) { el.textContent = pre + end.toLocaleString() + suf; return; }
    const run = () => {
      const t0 = performance.now(), dur = 1400;
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
        el.textContent = pre + v.toLocaleString() + suf;
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { run(); o.disconnect(); } }).observe(el);
  });

  /* ---------- Modal (product preview + policies) ---------- */
  const modal = document.createElement("dialog");
  modal.className = "modal";
  modal.innerHTML = `<div class="modal__inner"><button class="modal__close" aria-label="Close">×</button><div class="modal__content"></div></div>`;
  document.body.appendChild(modal);
  const mContent = $(".modal__content", modal);
  const openModal = (html) => {
    mContent.innerHTML = html;
    FX.apply();
    if (modal.showModal) modal.showModal(); else modal.setAttribute("open", "");
    document.body.classList.add("modal-open");
  };
  const closeModal = () => { if (modal.close) modal.close(); else modal.removeAttribute("open"); };
  modal.addEventListener("close", () => { document.body.classList.remove("modal-open"); modal.classList.remove("modal--site"); });
  $(".modal__close", modal).addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  /* Short scrollable preview of a sample website (fictional business) */
  const sitePreviews = {
    lumiere: () => `
      <div class="sitepv" aria-label="Preview of the Lumière Beauty sample website">
        <div class="browser sitepv__frame">
          <div class="browser__bar"><i></i><i></i><i></i><span class="browser__url">lumierebeauty.co.za</span></div>
          <div class="sitepv__scroll" tabindex="0">
            <header class="lb-hero">
              <img src="${K.img.salon}" alt="The Lumière Beauty reception with its glowing gold sign">
              <nav class="lb-nav"><b>Lumière</b><span>Hair · Spa · Laser · Book</span></nav>
            </header>
            <section class="lb-intro">
              <p class="lb-eyebrow">Lumière Beauty</p>
              <h2>Hair, skin &amp; brows</h2>
              <p>A calm, light-filled space for the treatments that make you feel like yourself again.</p>
              <span class="lb-btn">Book an appointment</span>
            </section>
            <section class="lb-row">
              <img src="${K.img.salonSpa}" alt="Two massage beds in the softly lit spa room" loading="lazy">
              <div class="lb-copy">
                <p class="lb-eyebrow">Massage &amp; spa</p>
                <h3>Slow down for an hour</h3>
                <p>Warm towels, quiet music and skilled hands. Come alone or book side by side with a friend.</p>
                <ul><li>Signature full-body massage <small>60 min</small></li><li>Hot stone ritual <small>75 min</small></li><li>Couples massage <small>60 min</small></li><li>Back, neck &amp; shoulders <small>30 min</small></li></ul>
              </div>
            </section>
            <section class="lb-row lb-row--flip">
              <img src="${K.img.salonLaser}" alt="The laser hair removal room with treatment chair and laser machine" loading="lazy">
              <div class="lb-copy">
                <p class="lb-eyebrow">Laser hair removal</p>
                <h3>Smooth skin, fewer appointments</h3>
                <p>Gentle, modern laser treatments in a private room, with a consultation before your first session.</p>
                <ul><li>Underarms</li><li>Bikini line</li><li>Full legs</li><li>Face &amp; lip</li></ul>
              </div>
            </section>
            <section class="lb-book">
              <h3>Your glow, by appointment</h3>
              <span class="lb-btn">Book an appointment</span>
            </section>
          </div>
        </div>
        <p class="sitepv__note">Preview of a sample website for a fictional business. Scroll inside the frame to see more.</p>
      </div>`,

    atlantic: () => `
      <div class="sitepv sitepv--ak" aria-label="Preview of the Atlantic Keys sample website">
        <div class="browser sitepv__frame">
          <div class="browser__bar"><i></i><i></i><i></i><span class="browser__url">atlantickeys.co.za</span></div>
          <div class="sitepv__scroll" tabindex="0">
            <nav class="ak-nav"><b>Atlantic Keys</b><span>Homes · Selling · About · Contact</span></nav>
            <header class="ak-hero">
              <div class="ak-hero__copy">
                <p class="ak-eyebrow">Atlantic seaboard property</p>
                <h2>Homes shaped by light, stone and sea.</h2>
                <p>A boutique agency for buying and selling coastal homes, with calm, considered advice from the first viewing to the final key.</p>
                <span class="ak-btn">Book a private consultation</span>
              </div>
              <img class="ak-hero__img" src="${K.img.estate}" alt="A modern glass villa at sunset, with a stone terrace, fire pit and infinity pool looking out over the ocean and mountains">
            </header>
            <section class="ak-row">
              <img src="${K.img.estateLiving}" alt="An open-plan living room with a cream sofa, marble coffee table and fireplace, opening onto an ocean view at dusk" loading="lazy">
              <div class="ak-copy">
                <p class="ak-eyebrow">Interiors</p>
                <h3>Considered living, inside and out</h3>
                <p>We present every home the way it is meant to be lived in: honest photography, clear details and room to imagine yourself there.</p>
                <ul><li>Private viewings</li><li>Property valuations</li><li>Professional photography</li><li>Guidance for buyers and sellers</li></ul>
              </div>
            </section>
            <section class="ak-row ak-row--flip">
              <img src="${K.img.estateTerrace}" alt="A covered dining terrace with woven lanterns and a long wooden table beside a pool, with Table Mountain behind" loading="lazy">
              <div class="ak-copy">
                <p class="ak-eyebrow">Outdoor living</p>
                <h3>Made for long summer evenings</h3>
                <p>From pool terraces to garden dining, we show the outdoor spaces that make coastal life feel like a holiday at home.</p>
                <ul><li>Pools and terraces</li><li>Mountain and sea views</li><li>Gardens and outdoor dining</li><li>Space for entertaining</li></ul>
              </div>
            </section>
            <section class="ak-cta">
              <p class="ak-eyebrow">Let's talk</p>
              <h3>Find your place by the sea</h3>
              <span class="ak-btn">Arrange a consultation</span>
            </section>
          </div>
        </div>
        <p class="sitepv__note">Preview of a sample website for a fictional business. The homes shown are illustrations, not real listings. Scroll inside the frame to see more.</p>
      </div>`
  };

  document.addEventListener("click", (e) => {
    const sp = e.target.closest("[data-site-preview]");
    if (sp && sitePreviews[sp.dataset.sitePreview]) {
      e.preventDefault();
      openModal(sitePreviews[sp.dataset.sitePreview]());
      modal.classList.add("modal--site");
      return;
    }
    const b = e.target.closest("[data-open-product]");
    if (b) {
      const p = K.products[b.dataset.openProduct.split(":")[1]];
      openModal(`
        <div class="pmodal">
          <div class="pmodal__media">
            <div class="pmodal__thumb">${thumb(p)}</div>
            <p class="pmodal__h">Look inside</p>
            <div class="pmodal__preview">${pic(p)}</div>
          </div>
          <div class="pmodal__info">
            <span class="prod__cat">${esc(p.type)} · ${esc(p.fmt)} · instant download</span>
            <h2 class="pmodal__name">${esc(p.name)}</h2>
            <p class="pmodal__price">${money(p.price)} ${codeTag()}</p>
            <p class="fx-note fx-note--left" data-fx-note hidden></p>
            <p class="pmodal__desc">${esc(p.desc)}</p>
            <h3 class="pmodal__h">What you receive</h3>
            <ul class="pkg__list">${p.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
            <h3 class="pmodal__h">Who it's for</h3>
            <p class="pmodal__who">${esc(p.who)}</p>
            ${buyBtn(p, "pmodal__buy")}
            <p class="pmodal__note">${p.buyUrl ? "Secure checkout. Your download link is emailed to you straight after payment." : ""}</p>
          </div>
        </div>`);
      return;
    }
    const buy = e.target.closest("[data-buy]");
    if (buy) {
      // No checkout link yet: say so honestly and offer email ordering.
      const p = K.products.find((x) => x.id === buy.dataset.buy);
      openModal(`<div class="policy"><h2>Checkout opens soon</h2><p>Online checkout for <strong>${esc(p.name)}</strong> (${usd(p.price)} USD) is being set up. To buy it now, email <a href="mailto:${K.brand.email}?subject=${encodeURIComponent("Order: " + p.name)}">${esc(K.brand.email)}</a> and you'll receive a secure payment link and your download.</p></div>`);
      return;
    }
    const pol = e.target.closest("[data-policy]");
    if (pol) {
      e.preventDefault();
      const t = {
        privacy: ["Privacy policy", "Kept Office collects only the details you choose to send (such as your name and email) to reply to you, deliver purchases and provide services. Your information is never sold. Client account access is used only for agreed work and removed when you ask. Email " + K.brand.email + " to see or delete your data."],
        refund: ["Refund policy", "Monthly packages are paid upfront and can be cancelled before the next month starts. Because templates are instant digital downloads, they are non-refundable — but if a file is faulty, email " + K.brand.email + " and it will be fixed or replaced."]
      }[pol.dataset.policy];
      openModal(`<div class="policy"><h2>${t[0]}</h2><p>${esc(t[1])}</p><p class="policy__small">Last updated ${new Date().toLocaleDateString("en-ZA", { month: "long", year: "numeric" })}.</p></div>`);
    }
  });

  /* ---------- Forms ---------- */
  $$("form[data-form]").forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = $(".form__status", form);
      const data = new FormData(form);
      const say = (msg, ok) => { if (status) { status.textContent = msg; status.dataset.state = ok ? "ok" : "err"; } };
      if (K.brand.formEndpoint) {
        try {
          const res = await fetch(K.brand.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
          if (!res.ok) throw new Error();
          form.reset();
          say(form.dataset.form === "lead" ? "Thank you! Your free download is on its way to your inbox." : "Thank you — I'll reply within one business day.", true);
        } catch (err) { say("Sorry, that didn't send. Please email " + K.brand.email + ".", false); }
        return;
      }
      const subject = form.dataset.form === "lead" ? "Free content calendar" : (data.get("topic") || "Enquiry");
      const body = form.dataset.form === "lead"
        ? "Please send me the free content calendar.\n\nEmail: " + data.get("email")
        : `Hello,\n\n${data.get("message") || ""}\n\n— ${data.get("name") || ""}\n${data.get("email") || ""}${data.get("company") ? "\n" + data.get("company") : ""}`;
      window.location.href = `mailto:${K.brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      say("Opening your email app… If nothing happens, email " + K.brand.email + ".", true);
    });
  });

  /* ---------- Cookie notice ---------- */
  if (!store.get("kept-cookies")) {
    const c = document.createElement("div");
    c.className = "cookie";
    c.setAttribute("role", "region");
    c.setAttribute("aria-label", "Cookie notice");
    c.innerHTML = `<p>We use essential cookies, plus analytics only if you allow them. <a href="#" data-policy="privacy">Privacy policy</a></p>
      <div class="cookie__btns"><button class="btn btn--ghost btn--sm" data-cookie="essential">Essential only</button><button class="btn btn--primary btn--sm" data-cookie="all">Allow analytics</button></div>`;
    document.body.appendChild(c);
    requestAnimationFrame(() => c.classList.add("is-in"));
    c.addEventListener("click", (e) => {
      const b = e.target.closest("[data-cookie]");
      if (!b) return;
      store.set("kept-cookies", b.dataset.cookie);
      // TODO: load Google Analytics here only when b.dataset.cookie === "all"
      c.classList.remove("is-in");
      setTimeout(() => c.remove(), 400);
    });
  }
})();
