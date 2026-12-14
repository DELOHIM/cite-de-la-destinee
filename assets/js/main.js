// Configuration — à mettre à jour avec les vrais liens de l'église
const CONFIG = {
  facebook: "https://www.facebook.com/", // TODO : lien de la page Facebook de l'église
  whatsapp: "243812779730",
  galleryCount: 23,
  galleryInitial: 9,
};

document.getElementById("year").textContent = new Date().getFullYear();
document.querySelectorAll(".js-facebook").forEach((a) => (a.href = CONFIG.facebook));

// En-tête : fond au défilement + menu mobile
const header = document.querySelector(".site-header");
const toggle = document.querySelector(".nav-toggle");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });
toggle.addEventListener("click", () => {
  const open = header.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
document.querySelectorAll("#menu a").forEach((a) =>
  a.addEventListener("click", () => {
    header.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Apparition des sections
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("visible"), io.unobserve(e.target))),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Prochain rendez-vous (heure de Kinshasa, UTC+1)
const SERVICES = [
  { d: 0, h: 8.5, end: 11, name: "Culte dominical" },
  { d: 1, h: 5.5, end: 6.5, name: "Dévotion matinale" },
  { d: 2, h: 5.5, end: 6.5, name: "Dévotion matinale" },
  { d: 2, h: 17, end: 18.5, name: "Réunion des femmes" },
  { d: 3, h: 5.5, end: 6.5, name: "Dévotion matinale" },
  { d: 3, h: 17, end: 19, name: "Étude biblique" },
  { d: 4, h: 5.5, end: 6.5, name: "Dévotion matinale" },
  { d: 5, h: 5.5, end: 6.5, name: "Dévotion matinale" },
  { d: 5, h: 10, end: 13, name: "Intercession" },
  { d: 5, h: 17, end: 19, name: "Intercession" },
  { d: 6, h: 5.5, end: 6.5, name: "Dévotion matinale" },
  { d: 6, h: 16.5, end: 18.5, name: "Jeunesse" },
];
const DAYS = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
const fmt = (h) => `${Math.floor(h)}h${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;

const kin = new Date(Date.now() + (new Date().getTimezoneOffset() + 60) * 60000);
const nowDay = kin.getDay();
const nowH = kin.getHours() + kin.getMinutes() / 60;
let next = null;
for (let add = 0; add < 8 && !next; add++) {
  const day = (nowDay + add) % 7;
  next = SERVICES.find((s) => s.d === day && (add > 0 || s.end > nowH));
  if (next) next = { ...next, add };
}
if (next) {
  const live = next.add === 0 && next.h <= nowH;
  const when = live ? "En cours" : next.add === 0 ? "Aujourd'hui" : next.add === 1 ? "Demain" : DAYS[next.d];
  document.getElementById("next-service").textContent = `${when} · ${fmt(next.h)} — ${next.name}`;
}
document.querySelectorAll(".slot[data-day]").forEach((el) => {
  const v = el.dataset.day;
  const match = v.includes("-")
    ? nowDay >= +v.split("-")[0] && nowDay <= +v.split("-")[1]
    : +v === nowDay;
  if (match) el.classList.add("today");
});

// Galerie + visionneuse
const gallery = document.getElementById("gallery");
const moreBtn = document.getElementById("gallery-more");
const photos = Array.from({ length: CONFIG.galleryCount }, (_, i) => `assets/img/galerie/${String(i + 1).padStart(2, "0")}.jpg`);
photos.forEach((src, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.setAttribute("aria-label", `Agrandir la photo ${i + 1}`);
  if (i >= CONFIG.galleryInitial) b.classList.add("hidden");
  b.innerHTML = `<img src="${src}" alt="Vie de l'église — photo ${i + 1}" loading="lazy">`;
  b.addEventListener("click", () => openLb(i));
  gallery.appendChild(b);
});
let expanded = false;
moreBtn.addEventListener("click", () => {
  expanded = !expanded;
  gallery.querySelectorAll("button").forEach((b, i) => i >= CONFIG.galleryInitial && b.classList.toggle("hidden", !expanded));
  moreBtn.textContent = expanded ? "Voir moins" : "Voir plus de photos";
  if (!expanded) document.getElementById("galerie").scrollIntoView();
});

const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector("img");
let cur = 0;
const show = (i) => {
  cur = (i + photos.length) % photos.length;
  lbImg.src = photos[cur];
  lbImg.alt = `Photo ${cur + 1} sur ${photos.length}`;
};
function openLb(i) { show(i); lb.hidden = false; document.body.style.overflow = "hidden"; lb.querySelector(".lb-close").focus(); }
const closeLb = () => { lb.hidden = true; document.body.style.overflow = ""; };
lb.querySelector(".lb-close").addEventListener("click", closeLb);
lb.querySelector(".lb-prev").addEventListener("click", () => show(cur - 1));
lb.querySelector(".lb-next").addEventListener("click", () => show(cur + 1));
lb.addEventListener("click", (e) => e.target === lb && closeLb());
document.addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") show(cur - 1);
  if (e.key === "ArrowRight") show(cur + 1);
});

// Formulaire de contact → WhatsApp
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = `Bonjour Cité de la Destinée,\n\n*Objet :* ${f.get("objet")}\n*Nom :* ${f.get("nom")}\n*Contact :* ${f.get("contact")}\n\n${f.get("message")}`;
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});
