# thearagithub.github.io

Personal site for Theara, Data Science and Engineering student in Phnom Penh.

Live: **https://thearagithub.github.io/**

Static HTML, CSS and JavaScript. No build step, no dependencies, no tracker.

---

## What is on it

- Animated hero with a canvas particle field, typed line and count-up stats
- About section
- Project grid built from the real repos (filterable)
- Stack, approach, contact
- Scroll reveal, card tilt and spotlight, magnetic buttons
- Respects `prefers-reduced-motion`

## Files

```
index.html      page content
styles.css      all styling and animation
script.js       project data + interactions
assets/
  avatar.jpg    GitHub avatar
  favicon.svg   tab icon
  og.svg        social share card
.nojekyll       serve files as-is, no Jekyll
```

## Edit content

| Change | Where |
| --- | --- |
| Projects: title, description, tags, links, metric | `script.js`, `PROJECTS` array at the top |
| Hero text, stats, about, approach, contact | `index.html` |
| Colors, spacing, animation timing | `styles.css`, `:root` block |
| Social share image | `assets/og.svg` |

Project categories are generated from the `cat` field, so a new category appears as a
filter button by itself.

The contact section links to GitHub only. To add an email, replace the primary button
`href` in `#contact` with `mailto:you@example.com` and update the label.

## Run locally

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy

This repo is named `<user>.github.io`, so GitHub Pages publishes `main` at the root URL
automatically. Push and wait about a minute.

## Credits

Built by hand. Fonts: Inter and JetBrains Mono from Google Fonts.
