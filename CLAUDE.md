# Lint House

Static website for Lint House, an independent magazine and publishing house.
Mobile-first, no build step, no dependencies.

## Files
- index.html: home (hero, "Latest" cards, latest issue feature, then newsletter signup)
- Newsletter: Substack (https://linthouse.substack.com). Signup forms post to https://linthouse.substack.com/api/v1/free?nojs=true in the same tab (the same address as Substack's own embed; a new tab breaks in in-app browsers), with hidden first_url/current_url set to the page so Substack shows where each signup came from
- publications.html: "All works" horizontal gallery first (one <article class="work"> per piece; arrows appear when they overflow), then all issues, newest first
- hoarder-house.html: Vol. 1 publication page (cover, details, contents)
- a-real-licking.html (fiction), the-murderer.html (non-fiction) and two-fictions.html (two short fictions on one page, each under an <h2 class="story-part">): story pages (art, full text, author bio and portrait); copy one for future pieces. Each new piece also goes in: the home "Latest" cards, the publications gallery and JSON-LD, the Vol. 1 contents, JSON-LD and "From this issue" pieces, 404.html and sitemap.xml
- workshops.html: workshops (art, Writing Obsession details, meeting dates, readings, instructor, sign-up form), also a card in the home "Latest" list. The sign-up form posts to FormSubmit, which emails Cortez with a copy to linthousemag@gmail.com (_cc), then returns to workshops.html#signed-up, where CSS :target shows the thank-you. The form action uses FormSubmit's random-string alias for Cortez's address, not the raw address
- about.html: about copy, "People" (editors), contact
- submit.html: guidelines and submission form. The form posts to FormSubmit (formsubmit.co), which emails each submission and its attachment (10MB total) to linthousemag@gmail.com, then redirects back to submit.html?sent=1. The form action uses FormSubmit's random-string alias, not the raw address; _autoresponse sends submitters a confirmation (needs reCAPTCHA left on)
- site.js: mobile menu toggle; newsletter signup button shows "Signing up…" while Substack loads; submission form subject line, size check, redirect and thank-you message; workshop sign-up subject line. Bump the ?v= number (now 11) on every page when changing it
- styles.css: all styling, including light/dark mode via CSS variables. Bump its ?v= number (now 9) on every page when changing it
- hero.jpg: hero background image
- assets/: favicons, web manifest and full-size originals. Unused originals are listed in .gitignore, so they stay local and are not published
- assets/web/: resized, compressed JPEGs that the pages actually use. When adding an image, put a compressed copy here (about 1200px wide, around 80% JPEG quality) rather than linking the original
- Header/footer markup is duplicated in each page (no build step); change it in every page
- Bracketed text like `[Role]` marks placeholder copy
- print/: postcard template (postcard.html, print-ready postcard.pdf, QR code for lint.house). Local only, listed in .gitignore
- 404.html: shown by GitHub Pages for any missing address; uses root-absolute paths (/styles.css) because it can be served at any depth
- sitemap.xml and robots.txt: add every new page to sitemap.xml
- Structured data: JSON-LD <script> blocks (schema.org Organization, Periodical, PublicationIssue, ShortStory for fiction, Article for non-fiction, Person) in the head of most pages; add one for each new piece
- Link previews: each page has Open Graph/Twitter meta tags (absolute https://lint.house URLs) and a 1200x630 image in assets/og/. Copy the block into new pages

## Design notes
- Matches an original mobile mockup: stacked logo, menu icon (inline links at 800px+), full-bleed hero with a purple gradient, ruled "Latest" heading, thumbnail-left article cards
- Sans-serif headings (Helvetica Neue), serif body blurbs (Garamond)
- Cards become a two-column grid at 800px and up

## Open items
- Fill in bracketed placeholder copy
- Add pages for the rest of Vol. 1's contents (copy a-real-licking.html)
- favicon.svg (~8.6MB) is not referenced by any page; regenerate a small one if an SVG favicon is wanted

## Hosting
- GitHub Pages serves the main branch at https://lint.house (set by the CNAME file). .nojekyll turns off Jekyll processing
- Pushing to main republishes the site within a few minutes

## Preview
Run `python -m http.server 8000` in this folder (on Windows `python3` is the Store stub) and open http://localhost:8000
