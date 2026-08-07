# AI Productivity Academy — Website

A multi-page static website for AI Productivity Academy, built with separated HTML, CSS, and JavaScript for easy GitHub hosting and maintenance.

## Folder Structure

```
ai-productivity-academy/
├── index.html                  Home page
├── courses.html                All courses
├── scholarship-program.html    Scholarship info + application
├── become-partner.html         Sponsorship tiers + partner form
├── about.html                  Mission, values, founder
├── faq.html                    Frequently asked questions
├── contact.html                Contact form (Formspree)
├── css/
│   ├── base.css                 Resets, CSS variables, typography
│   ├── layout.css                Header, footer, nav, page grids
│   └── components.css            Buttons, cards, forms, accordion, tiers
├── js/
│   ├── main.js                    Hamburger menu + shared behaviors
│   ├── faq.js                      FAQ accordion logic
│   └── contact-form.js             Formspree AJAX submission
├── assets/
│   ├── images/
│   │   ├── logo/                    logo-full.png, logo-icon.png
│   │   └── founder/                 founder-photo.jpg
│   └── icons/                       (empty — add extra icons here)
└── README.md
```

## Forms & Integrations

| Page | Purpose | Integration |
|---|---|---|
| Contact | General inquiries | Formspree → `https://formspree.io/f/mkjwgowy` |
| Scholarship Program | Apply for a scholarship | Google Form (opens in new tab) |
| Become a Partner | Sponsorship | Google Form (opens in new tab) + WhatsApp |

WhatsApp number used throughout: **+234 806 242 8060**

## Known Placeholders To Replace

Search the codebase for `PLACEHOLDER` comments. Key items still needed:

- Hero image/illustration on Home page
- Real testimonials (names, quotes, photos)
- Real impact stats (people trained, scholarships awarded, founding partners)
- Course descriptions — confirm/refine wording per course
- Founder bio text (About page)
- Sponsorship tier pricing/student counts — confirm final numbers
- Real email address and location (Contact page)
- Real social media links (Facebook, Instagram, etc. — currently `#`)
- Course "Enroll Now" links (currently placeholder `#`)

## Design Notes

- **Colors**: Deep Blue `#1E3A8A`, Bright Orange `#F97316`, White, Dark Gray `#1F2937`, Success Green `#22C55E` — per brand guide.
- **Fonts**: Sora (display/headings), Inter (body) — loaded via Google Fonts.
- **Navigation**: Horizontal nav on desktop (≥900px), hamburger menu on mobile.
- **Mobile-first**: Built and tested primarily for smartphone use, per target audience.

## Deploying to GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to repo **Settings → Pages**.
3. Set source branch to `main` (or `master`) and root folder `/`.
4. Your site will be live at `https://<username>.github.io/<repo-name>/`.

## Local Preview

Since this is a static site with no build step, just open `index.html` in a browser, or run a simple local server:

```bash
npx serve .
```
