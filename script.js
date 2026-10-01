/* ============================================================
   THEARA — Portfolio interactions
   Edit PROJECTS below to add / remove / reorder your work.
   ============================================================ */

const PROJECTS = [
  {
    title: "Seoul Bike Demand Forecasting",
    icon: "🚲",
    cat: "ML",
    desc: "Hourly rental-demand prediction from weather, holiday and seasonal signals. Feature engineering + LightGBM with rolling-origin cross validation.",
    tags: ["LightGBM", "pandas", "Optuna", "MLflow"],
    metric: "CV RMSE −24% vs. baseline",
    repo: "https://github.com/ThearaGithub",
    demo: "",
  },
  {
    title: "News Topic Classifier",
    icon: "📰",
    cat: "NLP",
    desc: "Fine-tuned a compact transformer to sort 120k headlines into 8 topics. Quantized and served through a FastAPI endpoint.",
    tags: ["PyTorch", "HuggingFace", "FastAPI", "Docker"],
    metric: "94.1% test accuracy",
    repo: "https://github.com/ThearaGithub",
    demo: "",
  },
  {
    title: "Customer Churn Early-Warning",
    icon: "📉",
    cat: "ML",
    desc: "Gradient-boosted churn model on transaction logs plus a weekly Streamlit report the growth team actually opens.",
    tags: ["XGBoost", "SHAP", "Streamlit", "SQL"],
    metric: "F1 0.83 · 3 hrs → 0 manual work",
    repo: "https://github.com/ThearaGithub",
    demo: "",
  },
  {
    title: "Real-Time Bus Delay Predictor",
    icon: "🚌",
    cat: "Data Eng",
    desc: "Hackathon winner. Streaming GTFS vehicle positions joined with weather to predict stop-level delays, refreshed every 30 seconds.",
    tags: ["Kafka", "Spark", "Redis", "Leaflet"],
    metric: "🥇 1st place · 36h build",
    repo: "https://github.com/ThearaGithub",
    demo: "",
  },
  {
    title: "Movie Recommender System",
    icon: "🎬",
    cat: "ML",
    desc: "Two-tower collaborative filtering with content-based fallback for cold-start titles. Evaluated with recall@10 on the MovieLens 25M set.",
    tags: ["PyTorch", "Matrix Factorization", "Airflow"],
    metric: "recall@10 = 0.41",
    repo: "https://github.com/ThearaGithub",
    demo: "",
  },
  {
    title: "ETL Pipeline & Data Warehouse",
    icon: "🧱",
    cat: "Data Eng",
    desc: "Postgres → dbt → dashboard pipeline for a mock retail store: 20+ tested models, incremental loads, scheduled on GitHub Actions.",
    tags: ["dbt", "PostgreSQL", "Docker", "CI/CD"],
    metric: "40+ dbt tests green",
    repo: "https://github.com/ThearaGithub",
    demo: "",
  },
  {
    title: "Wine Quality EDA Notebook",
    icon: "🧪",
    cat: "Data Eng",
    desc: "A teaching-oriented walkthrough of the full analysis loop: cleaning, outlier handling, multicollinearity checks and interpretable models.",
    tags: ["Jupyter", "seaborn", "statsmodels"],
    metric: "2.4k views on GitHub",
    repo: "https://github.com/ThearaGithub",
    demo: "",
  },
  {
    title: "Portfolio Analytics Dashboard",
    icon: "💹",
    cat: "Data Eng",
    desc: "Monte-Carlo retirement simulator with a Plotly dashboard: drag risk tolerance, see 10,000 simulated wealth paths instantly.",
    tags: ["NumPy", "Plotly", "Dash", "Monte Carlo"],
    metric: "10k paths in <400ms",
    repo: "https://github.com/ThearaGithub",
    demo: "",
  },
];

/* ---------- Render projects ---------- */
const grid = document.getElementById("projectGrid");
const filterRow = document.getElementById("filters");

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function cardHTML(p, i) {
  const repo = p.repo
    ? `<a class="icon-btn" href="${esc(p.repo)}" target="_blank" rel="noopener" aria-label="${esc(p.title)} source code" title="Source code">
         <svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>
       </a>`
    : "";
  const demo = p.demo
    ? `<a class="icon-btn" href="${esc(p.demo)}" target="_blank" rel="noopener" aria-label="${esc(p.title)} live demo" title="Live demo">
         <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 3H3.5A1.5 1.5 0 0 0 2 4.5v8A1.5 1.5 0 0 0 3.5 14h8a1.5 1.5 0 0 0 1.5-1.5V10M10 2h4v4M14 2 7.5 8.5"/></svg>
       </a>`
    : "";

  return `
    <article class="card reveal" data-cat="${esc(p.cat)}" style="transition-delay:${Math.min(i, 5) * 60}ms">
      <div class="card-top">
        <span class="card-ico" aria-hidden="true">${esc(p.icon)}</span>
        <div class="card-links">${repo}${demo}</div>
      </div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.desc)}</p>
      <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      ${p.metric ? `<div class="card-metric">▹ ${esc(p.metric)}</div>` : ""}
    </article>`;
}

function renderGrid(cat = "All") {
  const list = cat === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === cat);
  grid.innerHTML = list.length
    ? list.map(cardHTML).join("")
    : `<p style="color:var(--text-mute)">No projects in this category yet.</p>`;
  observeReveals();
}

function renderFilters() {
  const cats = ["All", ...new Set(PROJECTS.map((p) => p.cat))];
  filterRow.innerHTML = cats
    .map((c, i) => `<button class="chip${i === 0 ? " on" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`)
    .join("");

  filterRow.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    filterRow.querySelectorAll(".chip").forEach((c) => c.classList.remove("on"));
    btn.classList.add("on");
    renderGrid(btn.dataset.cat);
  });
}

/* ---------- Reveal on scroll ---------- */
let revealObserver;
function observeReveals() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            revealObserver.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
  }
  document.querySelectorAll(".reveal:not(.in)").forEach((el) => revealObserver.observe(el));
}

/* ---------- Nav: scrolled state + mobile toggle ---------- */
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
  const open = navMenu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

navMenu.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

/* ---------- Scroll progress ---------- */
const progressBar = document.getElementById("progress");

function onScroll() {
  const y = window.scrollY;
  nav.classList.toggle("scrolled", y > 20);

  const h = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = h > 0 ? `${(y / h) * 100}%` : "0%";
}

window.addEventListener("scroll", onScroll, { passive: true });

/* ---------- Scroll spy ---------- */
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-links a")];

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

/* ---------- Init ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
renderFilters();
renderGrid();
observeReveals();
onScroll();
