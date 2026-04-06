# Oko Media — React + Vite Website

A production-ready website for **Oko Media**, a trilingual (EN/ES/FR) video production studio in Montréal, Canada.

## Tech Stack

- **React 18** — UI framework
- **Vite 5** — Build tool & dev server
- **React Router DOM v6** — Client-side routing
- **CSS Modules** — Scoped component styles
- **EmailJS** — Contact form delivery
- No UI library dependencies — fully custom design

## Project Structure

```
okomedia-ca/
├── index.html                      # HTML entry point
├── vite.config.js                  # Vite configuration
├── package.json
├── .eslintrc.cjs                   # ESLint config
│
├── public/
│   ├── favicon.svg
│   ├── reel.mp4                    # 2024 showreel (Vimeo-hosted, see Home.jsx)
│   └── images/
│       ├── OKOMEDIA.svg            # Navbar logo
│       ├── oko.svg
│       └── portfolio/              # Project thumbnail images
│           ├── jose.jpg            # Team photo — Jose Portillo
│           ├── jessica.jpg         # Team photo — Jessica Omana
│           ├── elysia-campbell.jpg # Reel thumbnail on Home page
│           ├── tacos-express.jpg
│           ├── olsweet-1.jpg
│           ├── olsweet-2.jpg
│           ├── manuela-gomez.jpg
│           ├── mega-bowl.jpg
│           ├── levanta.jpg
│           ├── geno-marquis.png
│           ├── geno-marquis-2.jpg
│           ├── grecia.jpg
│           ├── voila-delicioso.png
│           ├── svetlana-eugene.jpg
│           ├── paris-anthony.jpg
│           ├── valeria-juan.jpg
│           └── the-mollers.jpg
│
└── src/
    ├── main.jsx                    # React entry point
    ├── App.jsx                     # Root with Router + layout
    ├── index.css                   # Global CSS variables & reset
    │
    ├── context/
    │   └── LanguageContext.jsx     # EN/ES/FR language state & useLang hook
    │
    ├── i18n/
    │   ├── index.js                # Re-exports translations object
    │   ├── en.js                   # English translations
    │   ├── es.js                   # Spanish translations
    │   └── fr.js                   # French translations
    │
    ├── data/
    │   └── index.js                # Portfolio items, services, testimonials, FAQs, process steps
    │
    ├── lib/
    │   └── emailjs.js              # EmailJS config & template param builder
    │
    ├── hooks/
    │   └── useScrollReveal.js      # IntersectionObserver scroll-reveal hook
    │
    ├── components/
    │   ├── Navbar.jsx              # Fixed nav with OKOMEDIA.svg logo & mobile menu
    │   ├── Navbar.module.css
    │   ├── Footer.jsx              # Footer with real Instagram & Vimeo links
    │   ├── Footer.module.css
    │   ├── VideoModal.jsx          # Full-screen modal for YouTube, Vimeo & local video
    │   └── VideoModal.module.css
    │
    └── pages/
        ├── Home.jsx                # Landing page — Vimeo hero BG, reel modal, services, FAQ
        ├── Home.module.css
        ├── About.jsx               # Team (with photos & Instagram link), process, tech stack
        ├── About.module.css
        ├── Services.jsx            # 6 services with deliverables, timelines & pricing
        ├── Services.module.css
        ├── Portfolio.jsx           # Filterable project grid with VideoModal integration
        ├── Portfolio.module.css
        ├── WebBuilding.jsx         # Website building service page
        ├── WebBuilding.module.css
        ├── Contact.jsx             # Contact form (EmailJS) with social links
        └── Contact.module.css
```

## Pages & Routes

| Route          | Component      | Description                                          |
|----------------|----------------|------------------------------------------------------|
| `/`            | `Home`         | Full landing page with Vimeo background reel         |
| `/about`       | `About`        | Team photos, mission, process, tech stack            |
| `/services`    | `Services`     | All 6 services with deliverables & pricing           |
| `/portfolio`   | `Portfolio`    | Filterable project grid with video playback          |
| `/web`         | `WebBuilding`  | Website building service — packages & process        |
| `/contact`     | `Contact`      | EmailJS form with budget/language selectors          |

## Getting Started

```bash
# 1. Install dependencies
yarn install        # or: npm install

# 2. Start dev server
yarn dev            # or: npm run dev

# 3. Build for production
yarn build          # or: npm run build

# 4. Preview production build
yarn preview        # or: npm run preview
```

## Internationalisation

All user-facing text is driven by `src/i18n/{en,es,fr}.js`. Each file exports a single object keyed by section (`nav`, `home`, `about`, `services`, `portfolio`, `contact`, `data`). The active language is set via `LanguageContext` and read with the `useLang()` hook.

To add a new language, duplicate one of the translation files, translate the values, and register it in `src/i18n/index.js`.

## Content Updates

| What to change          | Where                        |
|-------------------------|------------------------------|
| Portfolio projects       | `src/data/index.js`          |
| Services list            | `src/data/index.js`          |
| Testimonials             | `src/data/index.js`          |
| FAQs                     | `src/data/index.js`          |
| All page text (EN)       | `src/i18n/en.js`             |
| All page text (ES)       | `src/i18n/es.js`             |
| All page text (FR)       | `src/i18n/fr.js`             |
| Navbar logo              | `public/images/OKOMEDIA.svg` |
| Team photos              | `public/images/portfolio/`   |
| Reel video               | Vimeo URL in `src/pages/Home.jsx` |

## Social & Contact

| Platform  | URL                                          |
|-----------|----------------------------------------------|
| Instagram | https://www.instagram.com/okomedia.ca        |
| Vimeo     | https://vimeo.com/okomedia                   |
| Email     | info@okomedia.ca                             |
| Phone     | +1 438 722 7041                              |

## Design System

| Token            | Value                     |
|------------------|---------------------------|
| `--accent`       | `#ebd1a0` (gold)          |
| `--serif`        | Playfair Display           |
| `--sans`         | DM Sans                   |
| Background       | `#0A0A0A` dark            |
| Border           | `rgba(255,255,255,0.08)`  |

---

## Video Modal (Portfolio)

Each portfolio item in `src/data/index.js` has a `videoUrl` field that accepts:

| Platform | Format |
|---------|--------|
| YouTube | `https://www.youtube.com/watch?v=VIDEO_ID` |
| YouTube short | `https://youtu.be/VIDEO_ID` |
| Vimeo | `https://vimeo.com/VIDEO_ID` |

Set `videoUrl: null` to hide the play button for items not yet ready.

The modal auto-detects the platform and builds the correct embed URL with autoplay. Close with the × button, the close link, or the **Escape** key.

---

## Email Setup (Contact Form)

The contact form uses **[EmailJS](https://www.emailjs.com)** — no backend required, works directly from the browser. Free tier: 200 emails/month.

### Quick setup (5 minutes)

1. **Create account** → [emailjs.com](https://www.emailjs.com)
2. **Add Email Service** → Dashboard → Email Services → Add New Service (Gmail / Outlook / SMTP)
3. **Create Template** → Dashboard → Email Templates → Create New Template

   Use these variables in your template body:
   ```
   From: {{from_name}} <{{reply_to}}>
   Company: {{company}}
   Service: {{service}}
   Budget: {{budget}}
   Language: {{language}}

   {{message}}
   ```
   Set **Reply To** → `{{reply_to}}`

4. **Copy your IDs** into `src/lib/emailjs.js`:
   ```js
   SERVICE_ID:  'service_abc123',
   TEMPLATE_ID: 'template_xyz789',
   PUBLIC_KEY:  'your_public_key',
   ```

5. **(Recommended)** Use a `.env` file instead:
   ```
   VITE_EMAILJS_SERVICE_ID=service_abc123
   VITE_EMAILJS_TEMPLATE_ID=template_xyz789
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```
   Then update `src/lib/emailjs.js` to use `import.meta.env.VITE_EMAILJS_*`.
