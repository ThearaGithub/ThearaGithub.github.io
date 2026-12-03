/* ============================================================
   Theara · portfolio
   Plain JavaScript, no dependencies.
   ------------------------------------------------------------
   Edit PROJECTS to change the work shown. `cat` becomes a
   filter button automatically.
   ============================================================ */

const PROJECTS = [
  {
    title: "PhnomPenh3D",
    icon: "🏙️",
    cat: "3D",
    desc: "Central Phnom Penh rebuilt from OpenStreetMap geometry and flyable in the browser. 12,195 extruded buildings, 4,371 road ribbons, the RUPP campus with real storey counts, over satellite tiles.",
    tags: ["three.js", "WebGL", "OpenStreetMap", "JavaScript"],
    metric: "12,195 buildings · 4,371 roads · 1:1 scale",
    repo: "https://github.com/ThearaGithub/PhnomPenh3D",
    demo: "https://thearagithub.github.io/PhnomPenh3D/",
  },
  {
    title: "MoodFlix",
    icon: "🎬",
    cat: "ML",
    desc: "Mood based movie recommender built with Streamlit on the MovieLens dataset. Pick a feeling, get a shortlist that fits it instead of another endless grid.",
    tags: ["Streamlit", "Python", "MovieLens", "recommender"],
    metric: "runs in the browser",
    repo: "https://github.com/ThearaGithub/MoodFlix",
    demo: "",
  },
  {
    title: "Khmer Sentiment",
    icon: "💬",
    cat: "ML",
    desc: "Data mining final project: three class sentiment classification on Khmer social media text. TF-IDF features with linear models, plus the cleaning pipeline Khmer text needs.",
    tags: ["Python", "scikit-learn", "TF-IDF", "NLP"],
    metric: "3 class · TF-IDF + linear models",
    repo: "https://github.com/ThearaGithub/DataMining-Khmer-Sentiment",
    demo: "",
  },
  {
    title: "EduRisk Analytics",
    icon: "🎓",
    cat: "Data",
    desc: "Student risk analytics split into two services: a FastAPI backend for scoring and a Streamlit frontend for the people reading the numbers.",
    tags: ["FastAPI", "Streamlit", "Python", "REST"],
    metric: "backend + frontend split",
    repo: "https://github.com/ThearaGithub/EduRiskAnalysis-backend",
    demo: "",
  },
  {
    title: "MLflow Exact Stack",
    icon: "🧪",
    cat: "Data",
    desc: "A small lakehouse with experiment tracking wired end to end, so a training run can be reproduced instead of remembered.",
    tags: ["MLflow", "Docker", "Python", "lakehouse"],
    metric: "reproducible training runs",
    repo: "https://github.com/ThearaGithub/mlflow-exact-stack-v2",
    demo: "",
  },
  {
    title: "Online Shop System",
    icon: "🛒",
    cat: "Web",
    desc: "A phone shop storefront in plain JavaScript: product listing, cart and checkout flow, no framework and no build step.",
    tags: ["JavaScript", "HTML", "CSS"],
    metric: "framework free storefront",
    repo: "https://github.com/ThearaGithub/Online-Shop-System",
    demo: "",
  },
  {
    title: "iOS Calculator",
    icon: "🔢",
    cat: "Web",
    desc: "The iOS calculator rebuilt with HTML, CSS and JavaScript as a layout and state machine exercise. Keyboard input included.",
    tags: ["HTML", "CSS", "JavaScript"],
    metric: "zero dependencies",
    repo: "https://github.com/ThearaGithub/iOS-Calculator",
    demo: "",
  },
  {
    title: "GNOME-style bar",
    icon: "🪟",
    cat: "Desktop",
    desc: "A Windows 11 top bar that looks and behaves like a GNOME shell panel: work area reservation, acrylic, clock, calendar, volume and power menu. C# and WPF, no framework.",
    tags: ["C#", "WPF", "Win32", "Windows"],
    metric: "26 DIP tall · acrylic · appbar API",
    repo: "",
    demo: "",
  },
];

/* ---------------- helpers ---------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

/* ---------------- projects ---------------- */
const grid = $("#projectGrid");
const filterRow = $("#filters");

function cardHTML(p, i) {
  const links = [
    p.repo
      ? `<a class="icon-btn" href="${esc(p.repo)}" target="_blank" rel="noopener" aria-label="${esc(p.title)} source code" title="Source code">
           <svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>
         </a>`
      : "",
    p.demo
      ? `<a class="icon-btn" href="${esc(p.demo)}" target="_blank" rel="noopener" aria-label="${esc(p.title)} live build" title="Live build">
           <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 3H3.5A1.5 1.5 0 0 0 2 4.5v8A1.5 1.5 0 0 0 3.5 14h8a1.5 1.5 0 0 0 1.5-1.5V10M10 2h4v4M14 2 7.5 8.5"/></svg>
         </a>`
      : "",
  ].join("");

  return `
    <article class="card reveal" data-cat="${esc(p.cat)}" style="--d:${Math.min(i, 5) * 70}ms">
      <div class="card-top">
        <span class="card-ico" aria-hidden="true">${esc(p.icon)}</span>
        <div class="card-links">${links}</div>
      </div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.desc)}</p>
      <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      ${p.metric ? `<div class="card-metric">▹ ${esc(p.metric)}</div>` : ""}
    </article>`;
}

function renderGrid(cat = "All") {
  const list = cat === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === cat);
  grid.innerHTML = list.map(cardHTML).join("");
  observeReveals();
}

function renderFilters() {
  const cats = ["All", ...new Set(PROJECTS.map((p) => p.cat))];
  filterRow.innerHTML = cats
    .map((c, i) => `<button class="chip${i === 0 ? " on" : ""}" data-cat="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`)
    .join("");

  filterRow.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    $$(".chip", filterRow).forEach((c) => {
      c.classList.remove("on");
      c.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("on");
    btn.setAttribute("aria-pressed", "true");
    renderGrid(btn.dataset.cat);
  });
}

/* ---------------- reveal on scroll ---------------- */
let revealObserver;
function observeReveals() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add("in");
          revealObserver.unobserve(en.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
  }
  $$(".reveal:not(.in)").forEach((el) => revealObserver.observe(el));
}

/* ---------------- stat counters ---------------- */
function runCounters(scope) {
  $$("[data-count]", scope).forEach((el) => {
    const target = Number(el.dataset.count);
    if (!Number.isFinite(target)) return;
    if (reduceMotion) {
      el.textContent = target.toLocaleString("en-US");
      return;
    }
    const start = performance.now();
    const dur = 1500;
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString("en-US");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

if ("IntersectionObserver" in window) {
  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        runCounters(en.target);
        statObserver.unobserve(en.target);
      });
    },
    { threshold: 0.4 }
  );
  const statsEl = $(".hero-stats");
  if (statsEl) statObserver.observe(statsEl);
} else {
  const statsEl = $(".hero-stats");
  if (statsEl) runCounters(statsEl);
}

/* ---------------- typed line ---------------- */
const PHRASES = [
  "building Phnom Penh in 3D",
  "Streamlit to FastAPI",
  "sentiment models for Khmer",
  "always shipping something",
];

(function typeLoop() {
  const el = $("#typed");
  if (!el) return;
  if (reduceMotion) {
    el.textContent = PHRASES[0];
    return;
  }
  let phrase = 0;
  let chars = 0;
  let deleting = false;

  const step = () => {
    const text = PHRASES[phrase];
    chars += deleting ? -1 : 1;
    el.textContent = text.slice(0, chars);

    let wait = deleting ? 32 : 62;
    if (!deleting && chars === text.length) {
      deleting = true;
      wait = 1500;
    } else if (deleting && chars === 0) {
      deleting = false;
      phrase = (phrase + 1) % PHRASES.length;
      wait = 320;
    }
    setTimeout(step, wait);
  };
  setTimeout(step, 600);
})();

/* ---------------- card tilt + spotlight ---------------- */
if (canHover && !reduceMotion) {
  grid.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const rx = ((y / r.height) - 0.5) * -5;
    const ry = ((x / r.width) - 0.5) * 5;
    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);
    card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
  });

  grid.addEventListener("pointerleave", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    card.style.removeProperty("--rx");
    card.style.removeProperty("--ry");
  });

  /* magnetic buttons */
  $$(".btn").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.12;
      const y = (e.clientY - r.top - r.height / 2) * 0.18;
      btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
    });
  });
}

/* ---------------- cursor glow ---------------- */
if (canHover && !reduceMotion) {
  const glow = $("#glow");
  let gx = 0, gy = 0, cx = 0, cy = 0, glowOn = false;

  window.addEventListener("pointermove", (e) => {
    gx = e.clientX;
    gy = e.clientY;
    if (!glowOn) {
      glowOn = true;
      document.body.classList.add("has-cursor");
    }
  }, { passive: true });

  const render = () => {
    cx += (gx - cx) * 0.12;
    cy += (gy - cy) * 0.12;
    glow.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    requestAnimationFrame(render);
  };
  requestAnimationFrame(render);
}

/* ---------------- background particles ---------------- */
(function background() {
  const canvas = $("#bg");
  if (!canvas || reduceMotion) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0, h = 0, dpr = 1;
  let dots = [];
  const mouse = { x: -9999, y: -9999 };

  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(Math.round((w * h) / 26000), 90);
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.4 + 0.6,
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);

    for (const d of dots) {
      d.x += d.vx;
      d.y += d.vy;
      if (d.x < -20) d.x = w + 20;
      if (d.x > w + 20) d.x = -20;
      if (d.y < -20) d.y = h + 20;
      if (d.y > h + 20) d.y = -20;

      const dx = d.x - mouse.x;
      const dy = d.y - mouse.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 130 && dist > 0.01) {
        d.x += (dx / dist) * 0.6;
        d.y += (dy / dist) * 0.6;
      }

      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(137, 180, 250, 0.5)";
      ctx.fill();
    }

    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const a = dots[i], b = dots[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 > 15000) continue;
        const alpha = (1 - d2 / 15000) * 0.16;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(203, 166, 247, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
    requestAnimationFrame(frame);
  }

  window.addEventListener("pointermove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(size, 150);
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) size();
  });

  size();
  requestAnimationFrame(frame);
})();

/* ---------------- nav ---------------- */
const nav = $("#nav");
const navToggle = $("#navToggle");
const navMenu = $("#navMenu");

navToggle.addEventListener("click", () => {
  const open = navMenu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

navMenu.addEventListener("click", (e) => {
  if (!e.target.closest("a")) return;
  navMenu.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
});

/* ---------------- progress + nav state ---------------- */
const progressBar = $("#progress");

function onScroll() {
  const y = window.scrollY;
  nav.classList.toggle("scrolled", y > 20);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = max > 0 ? `${(y / max) * 100}%` : "0%";
}
window.addEventListener("scroll", onScroll, { passive: true });

/* ---------------- scroll spy ---------------- */
const sections = $$("main section[id]");
const navLinks = $$(".nav-links a");

const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const id = `#${en.target.id}`;
      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => spy.observe(s));

/* ---------------- init ---------------- */
$("#year").textContent = new Date().getFullYear();
renderFilters();
renderGrid();
observeReveals();
onScroll();
