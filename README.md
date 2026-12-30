# Prosync Global — Institutional Investment Research Platform

An institutional investment research and decision-support web platform for **Prosync Global**, serving family offices, AIFs, private equity and venture capital firms, asset managers, hedge funds, and investment advisors across India, the Middle East, Singapore, and global financial centres.

---

## Tech Stack

- **Framework:** React 19.3 + Vite 8.4
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with `Inter` & `JetBrains Mono` typography and brand palette (`#002244` Navy, `#FF5500` Orange)
- **UI Components:** `shadcn/ui` + Radix UI primitives (`Accordion`, `Dialog`/`Sheet`, `Select`, `Tabs`, `Separator`, `Label`)
- **Animations & Icons:** `framer-motion` 15, `lucide-react` 1.96
- **Routing:** `react-router-dom` 7.18
- **Media Delivery:** Cloudinary (`res.cloudinary.com/dfr0zghtc` with `f_auto,q_auto` optimization)

---

## Folder Structure

```text
prosync-global/
├── index.html                    # SEO meta tags, Open Graph, Inter & JetBrains Mono fonts
├── package.json                  # Dependencies & Vite scripts
└── src/
    ├── App.jsx                   # Route definitions & AppProvider
    ├── main.jsx                  # React entry point
    ├── components/
    │   ├── common/               # Badge, Button, Card, Motion, SEO, Section, SectionHeader, ScrollToTop, CookieConsent
    │   ├── layout/               # Floating Navbar, Dark Institutional Footer, PageLayout
    │   ├── sections/             # HomeHero, CodeWindow, IconOrbit, ServiceVerticalsGrid, ClientSegmentsSection, DeliveryApproachSection, WhyProsyncSection, FeaturedInsightsSection
    │   └── ui/                   # shadcn/ui + Radix primitives (accordion, badge, button, card, input, label, select, separator, sheet, tabs, textarea)
    ├── constants/                # navigation.js (NAV_LINKS, SERVICE_VERTICALS)
    ├── context/                  # AppContext.jsx
    ├── data/                     # globalCompanyData.js, homeData.js, aboutData.js, servicesData.js, whoWeServeData.js
    ├── hooks/                    # useScrollReveal.js, useScrollState.js
    ├── lib/                      # utils.js (cn helper)
    ├── pages/                    # Home, About, Services, ServiceDetail, WhoWeServe, Insights, Contact, ThankYou, PrivacyPolicy, CookieNotice, NotFound
    ├── services/                 # api.js (enquiry submission)
    ├── styles/                   # global/index.css, theme/theme.css, typography/typography.css
    └── utils/                    # structuredData.js (JSON-LD schemas), tracking.js
```

---

## Routes

| Path | Page | Description |
|---|---|---|
| `/` | `Home` | Centered hero, Operating Model window, IconOrbit, dark 6-vertical grid, client segments, delivery approach, insights & CTA |
| `/about` | `About` | Research philosophy, quality control, confidentiality, leadership & Prosync Group overview |
| `/services` | `Services` | Overview of the six institutional research verticals |
| `/services/:slug` | `ServiceDetail` | Vertical scope, deliverables, target users, engagement approach & Radix Accordion FAQs |
| `/who-we-serve` | `WhoWeServe` | Client segments (`/:segment` anchor support) & priority markets |
| `/insights` | `Insights` | Research perspectives & illustrative sample report requests |
| `/contact` | `Contact` | Institutional enquiry form with honeypot spam protection |
| `/thank-you` | `ThankYou` | Post-submission confirmation |
| `/privacy-policy` | `PrivacyPolicy` | Privacy policy |
| `/cookie-notice` | `CookieNotice` | Cookie notice |

---

## Local Setup & Scripts

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

---

## Notes

- All visual assets and favicons are served from Cloudinary (`https://res.cloudinary.com/dfr0zghtc/`).
- The footer links strictly to Prosync Global's own channels (`https://www.linkedin.com/company/prosyncglobal/` and `research@prosyncindia.com`).
