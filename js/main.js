{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pad = n => String(n).padStart(2, "0");
const toastEl = $("#toast"); let toastT;
const toast = msg => { toastEl.textContent = msg; toastEl.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("on"), 2600); };

/* ---------- icons ---------- */
const ICON = {
  email: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2.3V17h16V7.3l-8 5.4-8-5.4zM5.3 7l6.7 4.5L18.7 7H5.3z"/>',
  whatsapp: '<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z"/>',
  linkedin: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3V9.5zm6.5 0h3.8v1.6h.1a4.2 4.2 0 0 1 3.8-2c4 0 4.8 2.6 4.8 6.1V21h-4v-5.2c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V21h-4V9.5z"/>',
  behance: '<path d="M8.2 11.3c.9-.5 1.5-1.2 1.5-2.4C9.7 6.6 8 6 6 6H1v12h5.2c2 0 3.9-.9 3.9-3.2 0-1.4-.7-2.5-1.9-2.8zM3.4 8h2.2c.8 0 1.6.2 1.6 1.2s-.6 1.2-1.4 1.2H3.4V8zm2.4 8H3.4v-3.3h2.5c1 0 1.7.4 1.7 1.6 0 1.3-.9 1.7-1.8 1.7zM15.5 3.9h5.2v1.3h-5.2zM18.2 8.4c-2.9 0-4.8 2-4.8 4.8 0 3 1.8 4.8 4.8 4.8 2.2 0 3.7-1 4.4-3.3h-2.3c-.2.8-1.2 1.3-2 1.3-1.5 0-2.3-.9-2.3-2.4h6.8c.1-3-1.6-5.2-4.6-5.2zm-2.2 3.9c.1-1.2.9-2 2.1-2 1.3 0 1.9.8 2 2h-4.1z"/>',
  instagram: '<path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 3.8c2.7 0 3 0 4 .1 2.7.1 4 1.4 4.1 4.1v8c-.1 2.7-1.4 4-4.1 4.1h-8c-2.7-.1-4-1.4-4.1-4.1v-8C4 5.3 5.3 4 8 3.9h4zM12 2H7.9C4.2 2.2 2.2 4.2 2 7.9v8.2c.2 3.7 2.2 5.7 5.9 5.9h8.2c3.7-.2 5.7-2.2 5.9-5.9V7.9C21.8 4.2 19.8 2.2 16.1 2H12z"/>',
  dribbble: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.6 4.6a8.5 8.5 0 0 1 1.9 5.3 19.8 19.8 0 0 0-5.9-.3l-.7-1.6a11.4 11.4 0 0 0 4.7-3.4zM12 3.5a8.5 8.5 0 0 1 5.6 2.1 9.9 9.9 0 0 1-4.4 3.1 44.6 44.6 0 0 0-3.2-5A8.6 8.6 0 0 1 12 3.5zM8.3 4.4a52 52 0 0 1 3.2 4.9 31.3 31.3 0 0 1-8 1.1 8.5 8.5 0 0 1 4.8-6zM3.5 12v-.2a30.7 30.7 0 0 0 8.8-1.2l.7 1.5a13.3 13.3 0 0 0-7 5.6A8.5 8.5 0 0 1 3.5 12zM12 20.5a8.5 8.5 0 0 1-5.2-1.8 11.7 11.7 0 0 1 6.8-5.3 35.4 35.4 0 0 1 1.8 6.5 8.4 8.4 0 0 1-3.4.6zm4.9-1.5a36.6 36.6 0 0 0-1.6-6.1 12.8 12.8 0 0 1 5 .3 8.5 8.5 0 0 1-3.4 5.8z"/>'
};
const svg = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
const OUT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';

/* ---------- socials (contact) ---------- */
const soc = [
  { k: "whatsapp", href: `https://wa.me/${PROFILE.whatsapp}`, label: "WhatsApp" },
  ...Object.entries(PROFILE.socials).filter(([, u]) => u).map(([k, u]) => ({ k, href: u, label: k[0].toUpperCase() + k.slice(1) })),
  { k: "email", href: `mailto:${PROFILE.email}`, label: "Email", self: 1 }
];
$("#cSocials").innerHTML = soc.map(l => `<li><a href="${esc(l.href)}" aria-label="${esc(l.label)}" title="${esc(l.label)}"${l.self ? "" : ' target="_blank" rel="noopener"'}>${svg(l.k)}</a></li>`).join("");

/* ---------- stats ---------- */
$("#stats").innerHTML = STATS.map(s => `<div><dd>${esc(s.projects ? PROJECTS.length : s.n)}</dd><dt>${esc(s.label)}</dt></div>`).join("");

/* ---------- services ---------- */
$("#acc").innerHTML = SERVICES.map(([t, d, scope], i) => `
  <li class="rv${i === 0 ? " open" : ""}">
    <button class="svc-b" type="button" aria-expanded="${i === 0}" aria-controls="svc${i}" id="svcb${i}">
      <span class="n">${pad(i + 1)}</span><h3>${esc(t)}</h3><span class="pm" aria-hidden="true"></span>
    </button>
    <div class="svc-p" id="svc${i}" role="region" aria-labelledby="svcb${i}"><div><div class="inner"><p>${esc(d)}</p><small>${esc(scope)}</small></div></div></div>
  </li>`).join("");
$("#acc").addEventListener("click", e => {
  const b = e.target.closest(".svc-b"); if (!b) return;
  const li = b.parentElement, open = !li.classList.contains("open");
  $$("#acc li.open").forEach(x => { x.classList.remove("open"); $(".svc-b", x).setAttribute("aria-expanded", "false"); });
  if (open) { li.classList.add("open"); b.setAttribute("aria-expanded", "true"); }
});
$("#svcSelect").insertAdjacentHTML("beforeend", SERVICES.map(([t]) => `<option>${esc(t)}</option>`).join("") + "<option>Other</option>");

/* ---------- experience & education ---------- */
const job = EXPERIENCE[0];
$("#job").innerHTML = `<div class="job"><div class="job-t"><h4>${esc(job.role)}</h4><span>${esc(job.period)} · ${esc(job.place)}</span></div>
  <p class="job-co">${esc(job.company)}</p><ul>${job.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div>`;
$("#edu").innerHTML = EDUCATION.map(e => `<li><b>${esc(e.title)}</b><p>${esc(e.place)}</p><span>${esc(e.period)}</span></li>`).join("");

/* ---------- tools ---------- */
const TOOL_SVG = {
  figma: '<svg viewBox="0 0 38 57"><path fill="#1ABCFE" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/><path fill="#0ACF83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z"/><path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z"/><path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/><path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/></svg>',
  framer: '<svg viewBox="0 0 24 36"><path fill="currentColor" d="M0 0h24v12H12zM0 12h12l12 12H0zM0 24h12v12z"/></svg>',
  canva: '<svg viewBox="0 0 48 48"><defs><linearGradient id="cg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#00C4CC"/><stop offset=".5" stop-color="#6A5AF9"/><stop offset="1" stop-color="#7D2AE8"/></linearGradient></defs><circle cx="24" cy="24" r="24" fill="url(#cg)"/><text x="24" y="30" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="15" fill="#fff">Canva</text></svg>',
  wordpress: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="none" stroke="#21759B" stroke-width="3"/><circle cx="24" cy="24" r="17" fill="#21759B"/><text x="24" y="31.5" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="21" fill="#fff">W</text></svg>',
  claude: '<svg viewBox="0 0 48 48"><g stroke="#D97757" stroke-width="4.2" stroke-linecap="round">' + Array.from({ length: 10 }, (_, k) => { const a = k * Math.PI / 5 + .3, r2 = k % 2 ? 15 : 20; return `<line x1="${(24 + 5 * Math.cos(a)).toFixed(2)}" y1="${(24 + 5 * Math.sin(a)).toFixed(2)}" x2="${(24 + r2 * Math.cos(a)).toFixed(2)}" y2="${(24 + r2 * Math.sin(a)).toFixed(2)}"/>`; }).join("") + '</g></svg>',
  chatgpt: '<svg viewBox="0 0 48 48"><g fill="none" stroke="currentColor" stroke-width="3.4">' + Array.from({ length: 6 }, (_, k) => `<rect x="17" y="6" width="14" height="22" rx="7" transform="rotate(${k * 60} 24 24)"/>`).join("") + '</g></svg>',
  gemini: '<svg viewBox="0 0 48 48"><defs><linearGradient id="gm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4796E3"/><stop offset=".55" stop-color="#9177C7"/><stop offset="1" stop-color="#CA6673"/></linearGradient></defs><path fill="url(#gm)" d="M24 3c1.6 11 9 19.4 21 21-12 1.6-19.4 10-21 21C22.4 34 15 25.6 3 24c12-1.6 19.4-10 21-21z"/></svg>',
  poe: '<svg viewBox="0 0 48 48"><path fill="#5D3FD3" d="M10 8h28a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H22l-9 7v-7h-3a6 6 0 0 1-6-6V14a6 6 0 0 1 6-6z"/><text x="24" y="27.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="12" fill="#fff">Poe</text></svg>'
};
const toolGroups = [...new Set(TOOLS.map(t => t.group))];
$("#tools-list").innerHTML = toolGroups.map(g => `<div class="tg rv"><h3>${esc(g)}</h3><ul>${TOOLS.filter(t => t.group === g).map(t => `<li><span class="tic">${TOOL_SVG[t.icon] || ""}</span><span>${esc(t.name)}</span></li>`).join("")}</ul></div>`).join("");

/* ---------- marquee & process ---------- */
const mq = MARQUEE.map(m => `<span>${esc(m)}</span>`).join("");
$("#track").innerHTML = mq + mq;
$("#steps").innerHTML = PROCESS.map(([t, d], i) => `<li class="rv"><span class="n">${pad(i + 1)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("");

/* ---------- work ---------- */
const img = (p, n, thumb) => `${p.dir}/${pad(n)}${thumb ? "-t" : ""}.webp`;
const host = u => u.replace(/^https?:\/\//, "").replace(/\/$/, "");
const btn = (i, label, inner, start = 1) => `<button class="frame-btn" type="button" data-i="${i}" data-s="${start}" aria-label="${esc(label)}">${inner}</button>`;
const caption = (p, extra = "") => `<p class="pj-meta">${esc(p.meta)}${p.live ? '<span class="livetag">Live</span>' : ""}</p><h4>${esc(p.title)}</h4>${extra}`;

const R = {
  web: (p, i) => {
    const screen = p.dir ? `<img src="${p.dir}/cover.webp" alt="${esc(p.title)} website" loading="lazy">`
      : `<div class="brandpanel" style="--c:${esc(p.color)}"><span></span><b>${esc(p.title)}</b><span><em>Live website</em><em>Visit ↗</em></span></div>`;
    const win = `<div class="browser"><div class="bbar"><span class="dots"><i></i><i></i><i></i></span><span class="url">${esc(p.live ? host(p.live) : p.title + " website")}</span></div><div class="bscreen">${screen}</div></div>`;
    const frame = !p.live ? btn(i, `View ${p.title} screens`, win) : `<a class="frame-btn" href="${esc(p.live)}" target="_blank" rel="noopener" aria-label="Visit ${esc(p.title)} (opens in a new tab)">${win}</a>`;
    const links = `<div class="links-row">${p.dir && !p.live ? `<button class="tl" type="button" data-i="${i}">View ${p.count} screens</button>` : ""}${p.live ? `<a class="tl" href="${esc(p.live)}" target="_blank" rel="noopener">Visit ${esc(host(p.live))} ${OUT}</a>` : ""}</div>`;
    return `<article class="pj rv">${frame}${caption(p, `<p class="d">${esc(p.description)}</p>${links}`)}</article>`;
  },
  app: (p, i) => {
    const ns = Array.from({ length: Math.min(5, p.count) }, (_, k) => k + 1);
    return `<article class="pj rv"><div class="stage">${ns.map(n => btn(i, `View ${p.title} screen ${n}`, `<div class="phone"><img src="${img(p, n)}" alt="${esc(p.title)} screen ${n}" loading="lazy"></div>`, n)).join("")}</div>
      <div class="app-foot"><div>${caption(p, `<p class="d">${esc(p.description)}</p>`)}</div><button class="tl" type="button" data-i="${i}">View all ${p.count} screens</button></div></article>`;
  },
  deck: (p, i) => `<article class="pj rv">${btn(i, `View ${p.title}`, `<div class="slide"><img src="${p.dir}/cover.webp" alt="${esc(p.title)} slide" loading="lazy"></div>`)}${caption(p)}</article>`,
  social: (p, i) => `<article class="pj rv"><div class="posts">${[1, 2, 3, 4].filter(n => n <= p.count).map(n => btn(i, `View post ${n}`, `<div class="post"><img src="${img(p, n)}" alt="${esc(p.title)}, post ${n}" loading="lazy"></div>`, n)).join("")}</div>
      <div class="social-foot"><div>${caption(p, `<p class="d">${esc(p.description)}</p>`)}</div><button class="tl" type="button" data-i="${i}">View all ${p.count} posts</button></div></article>`,
  logo: (p, i) => `<article class="pj rv">${btn(i, `View ${p.title} logo`, `<div class="tile"><img src="${p.dir}/cover.webp" alt="${esc(p.title)} logo" loading="lazy"></div>`)}${caption(p)}</article>`,
  ai: (p, i) => `<article class="pj rv">${btn(i, `View ${p.title}`, `<div class="strip">${[1, 2, 3].map(n => Math.min(n, p.count)).map(n => `<img src="${img(p, n)}" alt="${esc(p.title)} ${n}" loading="lazy">`).join("")}</div>`)}${caption(p, `<p class="d">${esc(p.description)}</p>`)}</article>`
};
$("#groups").innerHTML = GROUPS.map(([type, , heading]) => {
  const items = PROJECTS.map((p, i) => ({ p, i })).filter(x => x.p.type === type);
  if (!items.length) return "";
  return `<section class="grp" data-type="${type}" aria-label="${esc(heading)}"><div class="grp-h"><h3>${esc(heading)}</h3>${items.length > 1 ? `<span>${items.length}</span>` : ""}</div>
    <div class="g-${type}">${items.map(({ p, i }) => R[type](p, i)).join("")}</div></section>`;
}).join("");

$("#filters").innerHTML = `<button type="button" aria-pressed="true" data-f="all">All</button>` +
  GROUPS.filter(([t]) => PROJECTS.some(p => p.type === t)).map(([t, label]) => `<button type="button" aria-pressed="false" data-f="${t}">${esc(label)}</button>`).join("");
$("#filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const f = b.dataset.f;
  $$("#filters button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  $$(".grp").forEach(g => { g.hidden = !(f === "all" || g.dataset.type === f); if (!g.hidden) $$(".rv", g).forEach(el => el.classList.add("in")); });
});

/* ---------- lightbox ---------- */
const lb = $("#lb"), lbImg = $("#lbImg");
let cur = null, idx = 1, lastFocus = null;
const show = n => {
  idx = (n - 1 + cur.count) % cur.count + 1;
  lbImg.classList.add("ld");
  const src = img(cur, idx), pre = new Image();
  pre.onload = pre.onerror = () => { lbImg.src = src; lbImg.classList.remove("ld"); }; pre.src = src;
  lbImg.alt = `${cur.title}, image ${idx} of ${cur.count}`;
  $("#lbC").textContent = cur.count > 1 ? `${idx} / ${cur.count}` : "";
  $$("#lbThumbs button").forEach((b, k) => { const on = k + 1 === idx; b.setAttribute("aria-current", String(on)); if (on) b.scrollIntoView({ block: "nearest", inline: "nearest" }); });
  if (cur.count > 1) new Image().src = img(cur, idx % cur.count + 1);
};
const openLB = (i, start = 1) => {
  cur = PROJECTS[i]; if (!cur.dir) return; lastFocus = document.activeElement;
  $("#lbT").textContent = cur.title; $("#lbM").textContent = cur.meta; $("#lbD").textContent = cur.description;
  const many = cur.count > 1;
  $$(".lb-n", lb).forEach(b => b.hidden = !many);
  $("#lbThumbs").innerHTML = many ? Array.from({ length: cur.count }, (_, k) => `<button type="button" data-n="${k + 1}" aria-label="Image ${k + 1}"><img src="${img(cur, k + 1, true)}" alt="" loading="lazy"></button>`).join("") : "";
  lb.hidden = false; document.body.style.overflow = "hidden";
  requestAnimationFrame(() => lb.classList.add("open"));
  show(start); $(".lb-x", lb).focus();
};
const closeLB = () => {
  lb.classList.remove("open"); document.body.style.overflow = "";
  setTimeout(() => { lb.hidden = true; lbImg.removeAttribute("src"); }, reduce ? 0 : 250);
  lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
};
$("#groups").addEventListener("click", e => { const c = e.target.closest("button[data-i]"); if (c) openLB(+c.dataset.i, +(c.dataset.s || 1)); });
lb.addEventListener("click", e => {
  if (e.target === lb || e.target.closest("[data-close]")) return closeLB();
  if (e.target.closest(".prev")) show(idx - 1);
  if (e.target.closest(".next")) show(idx + 1);
  const t = e.target.closest("[data-n]"); if (t) show(+t.dataset.n);
});
let tx = null;
$(".lb-view").addEventListener("touchstart", e => tx = e.touches[0].clientX, { passive: true });
$(".lb-view").addEventListener("touchend", e => { if (tx == null || !cur || cur.count < 2) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1)); tx = null; });

/* ---------- mobile menu ---------- */
const burger = $("#burger"), mm = $("#mmenu");
const setMenu = open => {
  burger.setAttribute("aria-expanded", String(open)); burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.style.overflow = open ? "hidden" : "";
  if (open) { mm.hidden = false; requestAnimationFrame(() => mm.classList.add("open")); $("a", mm).focus(); }
  else { mm.classList.remove("open"); setTimeout(() => { if (burger.getAttribute("aria-expanded") === "false") mm.hidden = true; }, 300); }
};
burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
mm.addEventListener("click", e => { if (e.target.closest("li a")) setMenu(false); });

document.addEventListener("keydown", e => {
  if (!lb.hidden) {
    if (e.key === "Escape") closeLB();
    if (e.key === "ArrowRight" && cur.count > 1) show(idx + 1);
    if (e.key === "ArrowLeft" && cur.count > 1) show(idx - 1);
    if (e.key === "Tab") { const f = $$("button,a", lb).filter(x => x.offsetParent && !x.hidden); const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  } else if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") { setMenu(false); burger.focus(); }
});

/* ---------- theme ---------- */
const root = document.documentElement, themeBtn = $("#theme");
const syncTheme = () => {
  const dark = root.dataset.theme === "dark";
  themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  $('meta[name="theme-color"]').content = dark ? "#1F170F" : "#F4F1E8";
};
themeBtn.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("sm-theme", root.dataset.theme); } catch (_) {}
  syncTheme();
});
syncTheme();

/* ---------- copy email ---------- */
$("#copyMail").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(PROFILE.email); toast("Email address copied"); } catch (_) { toast(PROFILE.email); }
});

/* ---------- contact form ---------- */
const form = $("#form"); let via = "email";
$$('button[type="submit"]', form).forEach(b => b.addEventListener("click", () => via = b.dataset.via));
form.addEventListener("input", e => e.target.removeAttribute("aria-invalid"));
form.addEventListener("submit", e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form)), bad = [];
  if (!d.name.trim()) bad.push("name");
  if (!/^\S+@\S+\.\S+$/.test(d.email.trim())) bad.push("email");
  if (!d.message.trim()) bad.push("message");
  $$("input,textarea", form).forEach(f => f.toggleAttribute("aria-invalid", bad.includes(f.name)));
  if (bad.length) { $("#ferr").textContent = "Please add your " + bad.map(b => b === "message" ? "project details" : b).join(", ") + "."; form.elements[bad[0]].focus(); return; }
  $("#ferr").textContent = "";
  const lines = ["Hi Sameer,", "", d.message.trim(), "", `Name: ${d.name.trim()}`, `Email: ${d.email.trim()}`];
  if (d.phone.trim()) lines.push(`Phone: ${d.phone.trim()}`);
  if (d.service) lines.push(`Service: ${d.service}`);
  if (d.budget) lines.push(`Budget: ${d.budget}`);
  const body = lines.join("\n"), a = document.createElement("a");
  if (via === "whatsapp") { a.href = `https://wa.me/${PROFILE.whatsapp}?text=${encodeURIComponent(body)}`; a.target = "_blank"; a.rel = "noopener"; }
  else a.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent("Project enquiry from " + d.name.trim())}&body=${encodeURIComponent(body)}`;
  document.body.appendChild(a); a.click(); a.remove();
  toast(via === "whatsapp" ? "Opening WhatsApp…" : "Opening your email app…");
});

/* ---------- reveal, nav state ---------- */
const revIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); revIO.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px", threshold: .06 });
$$(".rv").forEach(el => reduce ? el.classList.add("in") : revIO.observe(el));
$$(".g-web,.g-app,.g-deck,.g-logo,.g-ai").forEach(g => $$(".pj", g).forEach((el, k) => el.style.transitionDelay = (k % 3) * 60 + "ms"));

const nav = $("#nav");
const onScroll = () => nav.classList.toggle("sc", scrollY > 16);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
const navMap = { work: "work", services: "services", about: "about", tools: "about", process: "about", contact: "contact" };
const spyIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const id = navMap[e.target.id];
  $$("#links a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => spyIO.observe(s));
}
