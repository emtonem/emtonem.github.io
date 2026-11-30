// Renders the site from data.js — you normally don't need to edit this file.
const D = PORTFOLIO;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const ICONS = {
  github: '<svg viewBox="0 0 24 24"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>',
  telegram: '<svg viewBox="0 0 24 24"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm5.6 8.2-1.9 9c-.1.6-.5.8-1 .5l-2.9-2.1-1.4 1.3c-.2.2-.3.3-.6.3l.2-2.9 5.4-4.9c.2-.2 0-.3-.4-.1l-6.6 4.2-2.9-.9c-.6-.2-.6-.6.1-.9l11.2-4.3c.5-.2 1 .1.8.8z"/></svg>',
  email: '<svg viewBox="0 0 24 24"><path d="M2 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm10 7.2L2.4 6H2v.6l10 6 10-6V6h-.4L12 11.2z"/></svg>',
};

function socialHTML() {
  return Object.entries(D.links)
    .filter(([, v]) => v)
    .map(([k, v]) => {
      const href = k === "email" ? "mailto:" + v : v;
      return `<a href="${esc(href)}" target="_blank" rel="noopener" aria-label="${k}" title="${k}">${ICONS[k] || "🔗"}</a>`;
    }).join("");
}

// ---------- fill content ----------
document.title = `${D.name} — Portfolio`;
$("heroShort").textContent = D.shortName;
$("heroName").textContent = D.name;
$("heroTagline").textContent = D.tagline;
$("heroMeta").innerHTML = [`💼 ${D.role}`, `🎓 ${D.university}`, `📍 ${D.location}`]
  .map((t) => `<span class="chip">${esc(t)}</span>`).join("");
$("heroSocials").innerHTML = $("footerSocials").innerHTML = socialHTML();
$("footName").textContent = D.name;
$("year").textContent = new Date().getFullYear();

if (D.cv) $("cvBtn").href = D.cv; else $("cvBtn").remove();

const photo = $("photo");
if (D.photo) photo.style.backgroundImage = `url("${D.photo}")`;
else photo.textContent = D.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

$("aboutText").innerHTML = D.about.map((p) => `<p>${esc(p)}</p>`).join("");
$("stats").innerHTML = D.stats.map((s) => `<div class="stat"><b data-count="${s.value}">0</b><span>${esc(s.label)}</span></div>`).join("");

$("skillsGrid").innerHTML = D.skills.map((g) => `
  <div class="card reveal"><h3>${esc(g.group)}</h3>
    ${g.items.map((s) => `
      <div class="skill">
        <div class="skill-head"><span>${esc(s.name)}</span><span>${s.level}%</span></div>
        <div class="bar"><i data-level="${s.level}"></i></div>
      </div>`).join("")}
  </div>`).join("");

const cats = ["All", ...new Set(D.projects.map((p) => p.category))];
$("filters").innerHTML = cats.map((c, i) => `<button class="filter${i ? "" : " active"}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
$("projectsGrid").innerHTML = D.projects.map((p, i) => `
  <article class="card project reveal${p.image ? " featured" : ""}" data-cat="${esc(p.category)}">
    ${p.image ? `<div class="project-img" style="background-image:url('${esc(p.image)}')"></div>` : ""}
    <div class="project-body">
      <div class="project-top">
        <span class="folder">${p.image ? "🤖" : "📁"}</span>
        <div class="project-links">
          ${p.code ? `<a href="${esc(p.code)}" target="_blank" rel="noopener">Code ↗</a>` : ""}
          ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">Live ↗</a>` : ""}
        </div>
      </div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.description)}</p>
      <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      ${p.details ? `<button class="btn details-btn" data-i="${i}">View details →</button>` : ""}
    </div>
  </article>`).join("");

// ---------- project details pop-up ----------
const modal = $("modal");
function openProject(p) {
  const d = p.details;
  $("modalBody").innerHTML = `
    <h2>${esc(p.title)}</h2>
    <div class="modal-meta">
      ${d.team ? `<span class="chip">👥 ${esc(d.team)}</span>` : ""}
      ${d.status ? `<span class="chip">🚧 ${esc(d.status)}</span>` : ""}
    </div>
    ${d.gallery ? `
      <figure class="gallery-main"><img id="galImg" src="${esc(d.gallery[0].src)}" alt=""><figcaption id="galCap">${esc(d.gallery[0].caption)}</figcaption></figure>
      <div class="thumbs">${d.gallery.map((g, k) => `<img src="${esc(g.src)}" data-k="${k}" class="${k ? "" : "on"}" alt="${esc(g.caption)}">`).join("")}</div>` : ""}
    ${d.overview ? `<h3>Overview</h3><p>${esc(d.overview)}</p>` : ""}
    ${d.highlights ? `<h3>Technical highlights</h3><ul class="highlights">${d.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
    ${d.code ? `<h3>Code excerpt: motor drive with acceleration ramp (simplified)</h3><pre><code>${esc(d.code)}</code></pre>` : ""}
    ${d.next ? `<h3>Next steps</h3><p>${esc(d.next)}</p>` : ""}
    <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`;
  const thumbs = $("modalBody").querySelector(".thumbs");
  if (thumbs) thumbs.onclick = (e) => {
    const k = e.target.dataset.k; if (k === undefined) return;
    $("galImg").src = d.gallery[k].src; $("galCap").textContent = d.gallery[k].caption;
    thumbs.querySelectorAll("img").forEach((im) => im.classList.toggle("on", im === e.target));
  };
  modal.showModal();
  modal.scrollTop = 0;
}
$("projectsGrid").addEventListener("click", (e) => {
  const b = e.target.closest(".details-btn");
  if (b) openProject(D.projects[b.dataset.i]);
});
$("modalClose").onclick = () => modal.close();
modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

$("filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b === btn));
  document.querySelectorAll(".project").forEach((card) => {
    card.classList.toggle("hide", btn.dataset.cat !== "All" && card.dataset.cat !== btn.dataset.cat);
  });
});

$("timeline").innerHTML = D.timeline.map((t) => `
  <li class="reveal"><span class="date">${esc(t.date)}</span>
    <h3>${esc(t.title)} <span class="place">· ${esc(t.place)}</span></h3>
    <p>${esc(t.text)}</p></li>`).join("");
if (D.achievements.length) {
  $("achievements").innerHTML = D.achievements.map((a) => `<li><span>${a.icon}</span><span>${esc(a.text)}</span></li>`).join("");
} else {
  $("achievements").closest(".achievements").remove();
  document.querySelector(".journey-grid").style.gridTemplateColumns = "1fr";
  document.querySelector('a[href="#journey"]').textContent = "Education";
  document.querySelector("#journey .section-title").lastChild.textContent = " Education";
}

// no public email → hide the contact form, keep the social links
if (!D.links.email) {
  $("contactForm").remove();
  document.querySelector("#contact .lead").textContent = "Want to collaborate or talk robotics? Find me here:";
}

// ---------- typing effect ----------
(function type() {
  const el = $("typed"); let w = 0, c = 0, del = false;
  (function tick() {
    const word = D.typing[w];
    el.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1400); }
    if (del && c === 0) { del = false; w = (w + 1) % D.typing.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 45 : 90);
  })();
})();

// ---------- reveal, skill bars & counters on scroll ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target;
    el.classList.add("visible");
    el.querySelectorAll("[data-level]").forEach((b) => (b.style.width = b.dataset.level + "%"));
    el.querySelectorAll("[data-count]").forEach((n) => {
      const end = +n.dataset.count; let cur = 0;
      const step = () => { cur = Math.min(end, cur + Math.ceil(end / 30)); n.textContent = cur + (cur === end ? "+" : ""); if (cur < end) requestAnimationFrame(step); };
      step();
    });
    io.unobserve(el);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ---------- nav: active link, scroll progress, back-to-top ----------
const links = [...document.querySelectorAll(".nav-links a")];
window.addEventListener("scroll", () => {
  const h = document.documentElement;
  $("progress").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
  $("nav").classList.toggle("scrolled", h.scrollTop > 10);
  $("toTop").classList.toggle("show", h.scrollTop > 600);
  let current = "";
  document.querySelectorAll("main section").forEach((s) => { if (h.scrollTop >= s.offsetTop - 120) current = s.id; });
  links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
}, { passive: true });
$("toTop").onclick = () => window.scrollTo({ top: 0 });

$("menuBtn").onclick = () => $("navLinks").classList.toggle("open");
links.forEach((a) => a.addEventListener("click", () => $("navLinks").classList.remove("open")));

// ---------- theme toggle ----------
const root = document.documentElement;
const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
const setIcon = () => ($("themeBtn").textContent = isDark() ? "☀️" : "🌙");
setIcon();
$("themeBtn").onclick = () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  setIcon();
};

// ---------- contact form → opens the visitor's email app ----------
if (D.links.email) $("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const subject = encodeURIComponent("Hello from " + $("cName").value);
  const body = encodeURIComponent($("cMsg").value);
  window.location.href = `mailto:${D.links.email}?subject=${subject}&body=${body}`;
});
