# Flex Nation Club — Premium Fitness Club Website Redesign

A modern, responsive web application redesigning the digital presence of **Flex Nation Club** (Lahari Arcade, RT Nagar, Bengaluru). Designed with a dark architectural editorial aesthetic inspired by luxury athletic clubs such as Third Space London, Equinox, and Nike Training Club, the site focuses on brand authority, authentic club photography, accessibility, and frictionless membership enquiries.

---

## Project Overview

- **Subject:** Flex Nation Club (`flexnationclub.com`) — Multi-floor strength, conditioning, combat studio, and wellness club in RT Nagar, Bengaluru
- **Primary Objective:** Transform a legacy WordPress template into a cohesive, high-converting single-page web experience that drives membership and personal training enquiries without relying on fabricated prices, fake reviews, or unconfigured backend checkouts.
- **Visual Direction:** Deep obsidian (`#09090B`) and graphite (`#121215`) surfaces, crisp bone-white typography (`#F5F5F0`), restrained brushed metallic bronze accents (`#C9A96E`), tall athletic condensed display type (`Barlow Condensed`), and clean architectural body copy (`Plus Jakarta Sans`).

---

## Key Features

- **Responsive Navigation & Mobile Drawer:** Sticky three-zone header with the official Flex Nation Club emblem, smooth section scrolling, and an accessible mobile drawer with Escape-key dismissal and scroll lock.
- **Full-Screen Editorial Hero:** Authentic on-site club photography paired with measured contrast scrims, clear typographic hierarchy (`BUILT FOR MORE.`), and direct conversion CTAs.
- **About & Facilities Showcase:** Structured multi-floor overview highlighting verified club zones—Strength & Weight Training (Jerai free weights & plate-loaded machines), Cardio & Core (FreeMotion treadmills, cross-trainers & air bikes), Combat, CrossFit & Studios (Goodwin heavy bags, MMA, Kickboxing, Muay Thai, Jiu Jitsu, TRX, Yoga & Zumba), and Amenities (timber lockers, steam & sauna, juice bar & co-working space).
- **Coaching Roster (Editable):** Showcases the club's certified coaching disciplines with cleanly structured, non-fabricated profile slots ready for individual coach names, credentials, and portraits.
- **Enquiry-Driven Memberships:** Monthly, Annual, Family, and Personal Training / Trial plans using transparent enquiry-based CTAs that pre-select the chosen plan in the enquiry form.
- **Interactive Club Gallery & Lightbox:** Filterable by club zone (`All Spaces`, `Training Floor`, `Studios & Combat`, `Recovery & Club`) with a keyboard-accessible full-screen lightbox modal (Arrow keys + Escape).
- **Honest Member Reputation Section:** Summarizes verified public review themes (`4.9 / 5` listing consensus) with links to public Google Reviews and editable slots for member-approved quotes—zero fabricated testimonials.
- **Contact, Google Maps & Validated Enquiry Flow:** Displays verified RT Nagar address, clickable `tel:` and `mailto:` links, tabular opening hours, embedded Google Maps view with directions link, and a fully validated membership enquiry form that prepares a structured summary with a 1-click pre-filled WhatsApp enquiry deep link.
- **SEO & Accessibility:** Semantic HTML5 landmarks, skip-to-content link, visible focus rings, `prefers-reduced-motion` support, OpenGraph/Twitter Card tags, and Schema.org `HealthClub` JSON-LD structured data.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 19 + TypeScript |
| **Build Tool** | Vite 8 |
| **Styling** | Tailwind CSS v4 |
| **Typography** | Google Fonts (`Barlow Condensed`, `Plus Jakarta Sans`) |
| **Icons** | Lucide React |
| **Unit Testing** | Node.js Test Runner (`node:test`) with `tsx` |
| **Structured Data** | Schema.org `HealthClub` JSON-LD |

---

## Project Structure

```text
├── index.html                        # Entry HTML, Google Fonts, SEO meta & JSON-LD
├── public/
│   └── favicon.svg                   # Branded FN monogram favicon
├── src/
│   ├── App.tsx                       # Root layout & enquiry plan state routing
│   ├── main.tsx                      # React entrypoint
│   ├── index.css                     # Tailwind v4 theme tokens & base styles
│   ├── assets/images/club/           # Imported official Flex Nation Club photos & logo
│   ├── data/
│   │   └── clubData.ts               # Centralized, easily editable club content & config
│   ├── utils/
│   │   ├── enquiry.ts                # Pure form validation, WhatsApp builder & filters
│   │   └── enquiry.test.ts           # Unit tests (node:test)
│   └── components/
│       ├── Navbar.tsx                # Sticky header & mobile navigation drawer
│       ├── Hero.tsx                  # Full-screen hero banner
│       ├── AboutSection.tsx          # Split editorial philosophy section
│       ├── FacilitiesSection.tsx     # 2x2 facilities & services showcase
│       ├── TrainersSection.tsx       # Editable coaching roster cards
│       ├── MembershipsSection.tsx    # Enquiry-based membership tiers
│       ├── GallerySection.tsx        # Filterable gallery & accessible lightbox
│       ├── TestimonialsSection.tsx   # Verified review consensus & editable slots
│       ├── ContactEnquirySection.tsx # Location, Google Maps, WhatsApp & enquiry form
│       ├── MediaFrame.tsx            # Resilient image frame with fallback handling
│       └── Footer.tsx                # Navigation, contact details & social links
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- Node.js `v20+`
- npm `v10+`

### Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (http://localhost:3000)
npm run dev
```

### Available Scripts

```bash
npm run dev      # Run local Vite development server on port 3000
npm run build    # Create optimized production bundle in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run strict TypeScript type-checking (tsc --noEmit)
npm test         # Run unit tests for form validation, WhatsApp links & gallery filter
```

---

## Updating Club Content

All business information is centralized in **`src/data/clubData.ts`**, making updates straightforward without editing component code:

- **Contact & WhatsApp Number:** Update `CLUB_INFO.contact` (`whatsappNumber`, phone numbers, email).
- **Address & Hours:** Update `CLUB_INFO.address` and `CLUB_INFO.hours`.
- **Trainers:** Populate verified coach names, certifications, and portraits inside `TRAINER_SLOTS`.
- **Memberships:** Adjust plan descriptions or add verified fee structures inside `MEMBERSHIP_TIERS`.
- **Testimonials:** Add member-approved quotes and names inside `VERIFIED_REVIEW_STANDING.editableSlots`.

---

## Submission Details

- **Student Name:** _[Add your name]_
- **Roll / Registration Number:** _[Add your ID]_
- **Course / Subject:** _[Add your course name]_
- **Institution:** _[Add your college/university name]_
- **Submission Date:** _[Add date]_
