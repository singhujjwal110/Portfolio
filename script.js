/* =========================================================
   EDIT YOUR CONTENT HERE — the page is generated from these.
   ========================================================= */

const TYPED_ROLES = ["web applications", "clean UIs", "full-stack projects", "things that matter"];

// TODO: replace these sample projects with your real ones.
// `image` is optional — e.g. "assets/project1.png". Without it, `emoji` is shown.
const PROJECTS = [
  {
    title: "Portfolio Website",
    description: "This site — a fast, responsive personal portfolio with dark/light mode, deployed on Vercel.",
    tags: ["HTML", "CSS", "JavaScript"],
    category: "Web",
    emoji: "🌐",
    color: "#6366f1",
    github: "https://github.com/singhujjwal110/Portfolio",
    live: "",
  },
  {
    title: "Sample Project Two",
    description: "Placeholder — describe what the project does, the problem it solves and your role in it.",
    tags: ["React", "Node.js", "MongoDB"],
    category: "Full-stack",
    emoji: "🚀",
    color: "#0ea5e9",
    github: "",
    live: "",
  },
  {
    title: "Sample Project Three",
    description: "Placeholder — mention an interesting technical challenge and how you solved it.",
    tags: ["Python", "Flask", "SQL"],
    category: "Backend",
    emoji: "⚙️",
    color: "#10b981",
    github: "",
    live: "",
  },
];

// TODO: adjust to your real skills.
const SKILLS = [
  { group: "Frontend", icon: "🎨", items: ["HTML", "CSS", "JavaScript", "React", "Tailwind"] },
  { group: "Backend", icon: "🛠️", items: ["Node.js", "Express", "Python", "REST APIs"] },
  { group: "Data", icon: "🗄️", items: ["MongoDB", "MySQL", "PostgreSQL"] },
  { group: "Tools", icon: "🧰", items: ["Git", "GitHub", "VS Code", "Vercel", "Figma"] },
];

// TODO: replace with your real experience / education (newest first).
const TIMELINE = [
  {
    when: "2025 — Present",
    title: "Your Current Role / Degree",
    where: "Company or University",
    text: "Placeholder — a sentence or two about what you do or study there and what you've achieved.",
  },
  {
    when: "2023 — 2025",
    title: "Previous Role / School",
    where: "Organisation",
    text: "Placeholder — highlight a measurable result or something you're proud of.",
  },
];

/* =========================================================
   Rendering & interactions (no need to edit below)
   ========================================================= */

const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function renderProjects(filter = "All") {
  const grid = $("#projectGrid");
  const list = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  grid.innerHTML = list
    .map((p) => {
      const thumb = p.image
        ? `<img src="${esc(p.image)}" alt="${esc(p.title)} screenshot" loading="lazy">`
        : `<span>${p.emoji || "💡"}</span>`;
      const links = [
        p.github && `<a href="${esc(p.github)}" target="_blank" rel="noopener">GitHub ↗</a>`,
        p.live && `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live demo ↗</a>`,
      ].filter(Boolean).join("");
      return `
        <article class="project reveal">
          <div class="project-thumb" style="background:linear-gradient(135deg, ${esc(p.color || "#6366f1")}33, ${esc(p.color || "#6366f1")}0d)">${thumb}</div>
          <div class="project-body">
            <h4>${esc(p.title)}</h4>
            <p>${esc(p.description)}</p>
            <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
            <div class="project-links">${links}</div>
          </div>
        </article>`;
    })
    .join("");
  observeReveals();
}

function renderFilters() {
  const cats = ["All", ...new Set(PROJECTS.map((p) => p.category))];
  const wrap = $("#filters");
  wrap.innerHTML = cats.map((c, i) => `<button class="filter${i === 0 ? " active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  wrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    wrap.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b === btn));
    renderProjects(btn.dataset.cat);
  });
}

function renderSkills() {
  $("#skillsGrid").innerHTML = SKILLS.map(
    (s) => `
      <div class="skill-card reveal">
        <h4><span>${s.icon}</span>${esc(s.group)}</h4>
        <div class="chips">${s.items.map((i) => `<span class="chip">${esc(i)}</span>`).join("")}</div>
      </div>`
  ).join("");
}

function renderTimeline() {
  $("#timeline").innerHTML = TIMELINE.map(
    (t) => `
      <li class="reveal">
        <span class="when">${esc(t.when)}</span>
        <h4>${esc(t.title)} <span class="where">· ${esc(t.where)}</span></h4>
        <p>${esc(t.text)}</p>
      </li>`
  ).join("");
}

// Typing effect
function typeLoop() {
  const el = $("#typed");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let r = 0, i = 0, deleting = false;
  (function tick() {
    const word = TYPED_ROLES[r];
    el.textContent = word.slice(0, i);
    if (!deleting && i === word.length) { deleting = true; return setTimeout(tick, 1600); }
    if (deleting && i === 0) { deleting = false; r = (r + 1) % TYPED_ROLES.length; }
    i += deleting ? -1 : 1;
    setTimeout(tick, deleting ? 40 : 85);
  })();
}

// Scroll reveal + counters
let revealObserver;
function observeReveals() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visible"); revealObserver.unobserve(e.target); }
      }),
      { threshold: 0.12 }
    );
  }
  document.querySelectorAll(".reveal:not(.visible)").forEach((el) => revealObserver.observe(el));
}

function animateCounters() {
  const obs = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target, target = +el.dataset.count;
    let n = 0;
    const step = () => { n++; el.textContent = n; if (n < target) setTimeout(step, 1000 / target); };
    step();
    obs.unobserve(el);
  }), { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach((el) => obs.observe(el));
}

// Nav: theme, mobile menu, scroll state, active link
function setupNav() {
  $("#themeToggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });
  const links = $("#navLinks");
  $("#menuToggle").addEventListener("click", () => links.classList.toggle("open"));
  links.addEventListener("click", (e) => { if (e.target.tagName === "A") links.classList.remove("open"); });

  const nav = $(".nav");
  const sections = [...document.querySelectorAll("main section[id]")];
  const navAnchors = [...links.querySelectorAll("a")];
  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 10);
    const y = window.scrollY + 120;
    let current = "";
    sections.forEach((s) => { if (s.offsetTop <= y) current = s.id; });
    navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();
  document.querySelectorAll(".about-grid, .contact").forEach((el) => el.classList.add("reveal"));
  renderFilters();
  renderProjects();
  renderSkills();
  renderTimeline();
  setupNav();
  typeLoop();
  animateCounters();
  observeReveals();
});
