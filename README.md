# Oko Media — React + Vite Website

A production-ready website for **Oko Media**, a bilingual video production studio in Montréal, Canada.

## Tech Stack

- **React 18** — UI framework
- **Vite 5** — Build tool & dev server
- **React Router DOM v6** — Client-side routing
- **CSS Modules** — Scoped component styles
- No UI library dependencies — fully custom design

## Project Structure

```
okomedia/
├── index.html                  # HTML entry point
├── vite.config.js              # Vite configuration
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                # React entry point
    ├── App.jsx                 # Root with Router + layout
    ├── index.css               # Global CSS variables & reset
    ├── data/
    │   └── index.js            # Shared content data
    ├── hooks/
    │   └── useScrollReveal.js  # IntersectionObserver hook
    ├── components/
    │   ├── Navbar.jsx          # Fixed nav with mobile menu
    │   ├── Navbar.module.css
    │   ├── Footer.jsx
    │   └── Footer.module.css
    └── pages/
        ├── Home.jsx            # Landing page (hero, services, testimonials, FAQ)
        ├── Home.module.css
        ├── About.jsx           # Team, process, equipment
        ├── About.module.css
        ├── Services.jsx        # Full service breakdown with pricing
        ├── Services.module.css
        ├── Portfolio.jsx       # Filterable work grid
        ├── Portfolio.module.css
        ├── Contact.jsx         # Contact form with state + thank you screen
        └── Contact.module.css
```

## Pages

| Route        | Component       | Description                                 |
|-------------|----------------|---------------------------------------------|
| `/`          | `Home`          | Full landing page                            |
| `/about`     | `About`         | Team, mission, process, tech stack           |
| `/services`  | `Services`      | All 6 services with deliverables & pricing  |
| `/portfolio` | `Portfolio`     | Filterable project grid                      |
| `/contact`   | `Contact`       | Form with budget/language selectors          |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## SEO Highlights

- `.ca` domain signals Canadian relevance
- Location keywords (Montréal, Québec, Canada) in page titles and headings
- Bilingual EN/FR language toggle in footer
- Structured contact form with service + budget qualifiers
- FAQ section with natural-language keyword coverage

## Design System

| Token            | Value                    |
|-----------------|--------------------------|
| `--accent`       | `#C8A96E` (gold)         |
| `--serif`        | Playfair Display          |
| `--sans`         | DM Sans                  |
| Background       | `#0A0A0A` dark           |
| Border           | `rgba(255,255,255,0.08)` |

## Customization

All site content lives in `src/data/index.js` — update services, portfolio items, testimonials, FAQs, and process steps there without touching component files.

To connect the contact form to a backend, replace the `handleSubmit` function in `src/pages/Contact.jsx` with a `fetch()` or Axios call to your API endpoint or form service (e.g. Formspree, EmailJS, or your own API).
