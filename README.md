# Hello UX Cohort

Static landing page. No build step: open `index.html`, or upload the whole folder to any static host.

## Structure

- `index.html`: home page
- `syllabus.html`: syllabus and table of contents (uses `css/syllabus.css` and `js/syllabus.js`)
- `css/`: one stylesheet per section (keep the link order in `index.html`)
  - `base.css` (fonts and shared rules), `hero.css`, `about.css`, `mentor.css`, `apply.css`, `faq.css`, `footer.css`, `animations.css`, `logos.css`
- `js/main.js`: text reveal, scroll animations, mobile menu
- `js/apply-form.js`: application button (set `FORM_URL` to your Google Form link)
- `assets/`: images, logos, fonts and artwork
