npm# Oko Media — React + Vite Website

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
- Trilingual EN/SP/FR language toggle in footer
- Structured contact form with service + budget qualifiers
- FAQ section with natural-language keyword coverage

## Design System

| Token            | Value                    |
|------------------|--------------------------|
| `--accent`       | `#ebd1a0` (gold)         |
| `--serif`        | Playfair Display          |
| `--sans`         | DM Sans                  |
| Background       | `#0A0A0A` dark           |
| Border           | `rgba(255,255,255,0.08)` |

## Customization

All site content lives in `src/data/index.js` — update services, portfolio items, testimonials, FAQs, and process steps there without touching component files.

To connect the contact form to a backend, replace the `handleSubmit` function in `src/pages/Contact.jsx` with a `fetch()` or Axios call to your API endpoint or form service (e.g. Formspree, EmailJS, or your own API).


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
