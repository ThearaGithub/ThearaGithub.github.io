# Theara — Portfolio

Personal portfolio site for a Year 3 **Data Science & Engineering** student.
Static HTML/CSS/JS — no build step, no dependencies. Hosted on GitHub Pages.

**Live:** `https://thearagithub.github.io/Portfolio/`

---

## Run locally

Just open `index.html` in your browser, or serve the folder:

```bash
# Python
python -m http.server 8000
# or Node
npx serve .
```

Then visit <http://localhost:8000>.

## Edit your content

| What you want to change | Where |
| --- | --- |
| **Projects** (title, description, tags, links, metric) | `script.js` → `PROJECTS` array at the top |
| Name, hero text, stats, about, experience | `index.html` |
| Colors / accent gradient | `styles.css` → `:root` variables |
| Portrait image | `assets/avatar.svg` (replace with a `.jpg`, update the `<img>` in `index.html`) |
| Résumé | Drop your PDF in as `assets/resume.pdf` |
| Email / social links | `index.html` → `#contact` section |

To hide a project temporarily, just delete its object from the `PROJECTS` array.
The category filter buttons rebuild themselves automatically.

## Deploy on GitHub Pages

1. Push everything to the `main` (or `master`) branch of your repo.
2. GitHub → **Settings → Pages**.
3. Under *Build and deployment*: Source = **Deploy from a branch**, Branch = **`main` / `master`**, folder = **`/ (root)`**.
4. Save. Wait ~1 minute, then open `https://thearagithub.github.io/Portfolio/`.

> `/.nojekyll` is included so GitHub serves the files as-is with no Jekyll processing.

## Structure

```
Portfolio/
├── index.html        # all page content
├── styles.css        # design system + layout
├── script.js         # project data + interactions
├── .nojekyll         # skip Jekyll on GitHub Pages
├── README.md
└── assets/
    ├── avatar.svg    # portrait / monogram
    ├── favicon.svg   # tab icon
    ├── og.svg        # social share card
    └── resume.pdf    # ← drop your résumé here
```
