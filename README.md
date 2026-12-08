# Lab website template

A clean, minimal Jekyll website for academic labs that runs on **GitHub Pages**, with no build step and no server.
The example content is a fictional *Flavor Development Lab* working on algae, plants and legumes. Replace it with your own.

**Features:** light/dark mode button · six colour schemes (algal green by default) with an optional visitor picker · built-in logo and favicon · news paginated at build time · publications paginated in the browser with search and filters · mobile menu · RSS feed, sitemap, SEO and social-sharing tags · accessible (skip link, keyboard focus, reduced motion) · works without JavaScript.

---

## Start a new lab site (≈10 minutes)

1. **Copy the template.** If this repo is marked as a template (*Settings → Template repository*), click **Use this template → Create a new repository**. Otherwise, upload these files to a new repo.
   - Repo named `<user>.github.io` → site at `https://<user>.github.io`
   - Any other name, e.g. `flavorlab` → site at `https://<user>.github.io/flavorlab`
2. **Edit `_config.yml`.** Everything a lab usually changes is in sections 1–6 of that file:

   | Section | What you set |
   |---|---|
   | 1. Identity | name, short name, tagline, institution, address, email, **url** and **baseurl** |
   | 2. Branding | your own logo (optional), favicon files, social-sharing image |
   | 3. Design | colour scheme, default light/dark mode, which header buttons to show, heading font, page width |
   | 4. Home page | intro text, buttons, which sections show and how many items |
   | 5. Pagination | news posts per page, publications per page |
   | 6. Links | GitHub, Google Scholar, ORCID, LinkedIn, Bluesky, X |

   > `baseurl` must be `""` for a `<user>.github.io` repo and `"/repo-name"` otherwise, or the site loads without its styling.
3. **Replace the example content.** See the table below.
4. **Publish.** Go to *Settings → Pages → Build and deployment*, choose **Deploy from a branch**, then select `main` and `/ (root)`. The site goes live in about a minute.

---

## Everyday updates

You only edit text files. You can do this on github.com (open the file → ✏️ → **Commit changes**) and the site rebuilds itself.

| To… | Edit |
|---|---|
| Post news | add `_posts/YYYY-MM-DD-short-title.md` (copy an existing post) |
| Add a paper | `_data/publications.yml`: add at the **top** (newest first); `highlight: true` puts it on the home page |
| Add / move a person | `_data/people.yml`: when someone leaves, change `group:` to `alumni` |
| Add a photo | put a square JPG (~400 px) in `assets/img/people/` and set `photo: name.jpg` |
| Research themes | `_data/research.yml` |
| Menu items | `_data/navigation.yml` (reorder, rename, remove) |
| Teaching, Join us | `teaching.md`, `join.md` (plain Markdown) |
| Facilities / funding | bottom of `research.md` |

If a change doesn't appear, open the repo's **Actions** tab. A red ✗ almost always means a YAML indentation slip: spaces, not tabs, and keep items aligned.

**News post template**
```markdown
---
title: "Paper accepted in Food Chemistry"
tags: [paper]
# image: /assets/img/news/photo.jpg
# image_alt: "What the photo shows"
---

Congratulations to everyone involved! Read it [here](https://doi.org/...).
```

**Publication template**
```yaml
- title: "Paper title"
  authors: "**Lab Member A**, Collaborator B, **PI Name**"   # ** ** = bold
  journal: "Journal name"
  year: 2026
  type: article          # article | preprint | review | software | book | chapter | thesis
  doi: "10.xxxx/xxxxx"   # optional: url, pdf, code, data
  highlight: false
```

---

## Look & feel

### Colour schemes
Set the default in `_config.yml`:
```yaml
design:
  palette: algae          # algae | kelp | ocean | turmeric | beetroot | graphite
  default_mode: auto      # auto | light | dark
  show_mode_toggle: true
  show_palette_picker: true   # false = visitors can't change the scheme
```
Each scheme sets a light-mode and a dark-mode colour. To add your institution's colour, copy a block in `_data/palettes.yml`, give it a new `id`, and set `design.palette` to that id. Check that text in your colour is readable (contrast ratio 4.5:1 or more) at <https://webaim.org/resources/contrastchecker/>.

Visitors' choices of light/dark and colour scheme are saved in their browser. Several labs hosted on the same `github.io` account keep separate settings.

### Logo
- **Default:** a leaf with algal cells, drawn in `_includes/logo.svg`. It takes the colour of the active scheme automatically. You can edit that SVG or replace it with your own mark, keeping `stroke="currentColor"`/`fill="currentColor"` so it still follows the scheme.
- **Your own file:** set `lab_logo: "/assets/img/my-logo.svg"` (SVG or PNG, about 40 px tall). If the logo already contains the lab name, set `show_title_in_header: false`.

### Favicon & sharing image
`assets/img/` holds `favicon.svg` (which switches colour in dark mode), `favicon-32.png`, `apple-touch-icon.png` and `social-card.png` (the preview shown when the site is shared in chat apps or on social media).
To regenerate them in your lab's name and colour:
```bash
pip install playwright pyyaml && python -m playwright install chromium
python tools/make-icons.py                 # reads _config.yml + _data/palettes.yml
python tools/make-icons.py --color "#9b2c5a"
```
Or design your own and drop them in with the same file names.

### Fonts & width
`design.heading_font: serif | sans` and `design.max_width`. The remaining styling is in `assets/css/style.css`. The grey tones for light and dark mode are at the top of that file.

---

## Pagination

- **News:** built by `jekyll-paginate` (bundled with GitHub Pages) as `/news/`, `/news/page2/`, … Set the number per page with `paginate:`.
- **Publications:** paged in the browser with search and filters by type and year. Set the number per page with `publications_per_page:`. Page and filters are kept in the URL, so they can be linked. With JavaScript off, the full list shows.

---

## Preview on your computer (optional)

Use **Ruby 3.3** (Ruby 3.4+/4.x doesn't work with the `github-pages` gem). The `.ruby-version` file selects it automatically if you use rbenv:
```bash
brew install rbenv ruby-build        # macOS; on Linux use your package manager
rbenv install 3.3.6
bundle install
bundle exec jekyll serve --livereload   # http://localhost:4000 (+ your baseurl)
```
Restart the server after editing `_config.yml`. Notices from rubyzip, sass and similar gems during `bundle install` are harmless.

---

## File map
```
_config.yml           ← site settings (start here)
_data/
  navigation.yml      menu
  palettes.yml        colour schemes
  people.yml          lab members
  publications.yml    papers (newest first)
  research.yml        research themes
_posts/               news
index.html  research.md  people.html  publications.html  news/  teaching.md  join.md
_includes/ _layouts/  templates: header, footer, logo, list items (rarely edited)
assets/css  assets/js  assets/img
tools/make-icons.py   optional icon generator
```
