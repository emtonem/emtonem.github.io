// Fills the page from data.js — you normally don't need to edit this file.
const D = PORTFOLIO;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

document.title = D.name;
$("brand").textContent = D.name;
$("name").textContent = D.name;
$("role").textContent = D.role;
$("foot-name").textContent = D.name;
$("year").textContent = new Date().getFullYear();

if (D.photo) $("avatar").style.backgroundImage = `url("${D.photo}")`;
else $("avatar").textContent = D.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2);

$("facts").innerHTML = [`📍 ${D.location}`, `🎓 ${D.university}`].map((f) => `<li>${esc(f)}</li>`).join("");

const links = Object.entries(D.links);
if (D.cv) links.push(["CV (PDF)", D.cv]);
$("links").innerHTML = links.map(([label, url]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a></li>`).join("");

$("about-text").innerHTML = D.about.map((p) => `<p>${esc(p)}</p>`).join("");

$("project-list").innerHTML = D.projects.map((p) => `
  <article class="project">
    <h3>${esc(p.title)}</h3>
    ${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}
    <p>${esc(p.description)}</p>
    ${p.points.length ? `<ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    ${p.images.length ? `<div class="images">${p.images.map((im) => `
      <a href="${esc(im.src)}" target="_blank" rel="noopener"><img src="${esc(im.src)}" alt="${esc(im.caption)}"><span>${esc(im.caption)}</span></a>`).join("")}</div>` : ""}
    <p class="tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</p>
    ${p.link ? `<a class="more" href="${esc(p.link)}" target="_blank" rel="noopener">View on GitHub ↗</a>` : ""}
  </article>`).join("");

$("skill-list").innerHTML = Object.entries(D.skills).map(([group, items]) => `
  <div class="skill-row"><strong>${esc(group)}</strong><span>${items.map(esc).join(", ")}</span></div>`).join("");

$("edu-list").innerHTML = D.education.map((e) => `
  <li><strong>${esc(e.title)}</strong><br>${esc(e.place)} <span class="date">· ${esc(e.date)}</span></li>`).join("");

if (D.achievements.length) {
  $("achievements").hidden = false;
  $("ach-list").innerHTML = D.achievements.map((a) => `<li>${esc(a.text)}</li>`).join("");
}
