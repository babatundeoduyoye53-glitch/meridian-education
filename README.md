# Meridian Education Group
### A fully responsive multi-page education website with admin dashboard

---

## Overview

Meridian Education Group is a premium higher-education website built entirely with **vanilla HTML, CSS, and JavaScript** — no frameworks, no build tools, no dependencies except Google Fonts and Chart.js.

It demonstrates a complete product: a polished public-facing website connected to a functional admin dashboard that captures and manages real data via `localStorage`.

---

## Project Structure

```
meridian-education/
├── index.html       — Main public website (5 pages in one SPA)
├── styles.css       — All public site styles
├── script.js        — All public site JavaScript
├── admin.html       — Admin dashboard
├── admin.css        — Admin dashboard styles
├── admin.js         — Admin dashboard JavaScript
├── favicon.svg      — Site favicon
└── README.md        — This file
```

---

## How to Run

No installation required. Just open the files directly in a browser.

1. Open `index.html` to view the public website
2. Open `admin.html` to access the admin dashboard

> **Tip:** Use VS Code with the Live Server extension for the best experience.

---

## Public Website Features

| Section | Details |
|---|---|
| **Home** | Hero slider (5 slides), accreditation ticker, mission + animated stats, school cards, testimonials, events, news |
| **About** | Timeline, leadership team, core values |
| **Schools** | Filterable programme grid (5 schools, 12+ programmes), FAQ accordion |
| **Admissions** | Key dates, 4-step application process, full multi-step form with validation |
| **Contact** | Contact info, enquiry form, campus locations |
| **Shared** | Sticky navbar with dropdowns, mobile menu, search overlay, cookie banner, newsletter signup, back-to-top, scroll progress bar |

---

## Admin Dashboard

### Login Credentials
| Field | Value |
|---|---|
| **Username** | `admin` |
| **Password** | `meridian2025` |

### Dashboard Features

| Tab | Features |
|---|---|
| **Overview** | Live stat cards, recent applications table, recent enquiries table |
| **Applications** | Search, filter by status, bulk select, bulk status change, bulk delete, export CSV, view full detail modal, status update, internal notes, delete |
| **Enquiries** | Search, filter unread/read, view full message, auto-mark as read, mailto reply link, delete |
| **Subscribers** | Search, export CSV, remove individual subscribers |
| **Analytics** | 5 Chart.js charts — status breakdown, applications by school, top nationalities, scholarship interest, 14-day submissions timeline |
| **Activity Log** | Auto-records all admin actions (login, status change, delete, bulk, notes, export), searchable, filterable, exportable |

### Data Flow
- Submitting the **application form** → saves to `localStorage` key `mrd-applications`
- Submitting the **contact form** → saves to `localStorage` key `mrd-enquiries`
- Signing up for the **newsletter** → saves to `localStorage` key `mrd-subscribers`
- Admin **notes** → saved to `localStorage` key `mrd-notes`
- Admin **activity log** → saved to `localStorage` key `mrd-activity-log`

---

## Responsive Design

Fully responsive across 4 breakpoints:

| Breakpoint | Target |
|---|---|
| `≤ 1024px` | Tablet |
| `≤ 768px` | Mobile |
| `≤ 480px` | Small mobile |
| `≤ 360px` | Very small phones |

---

## Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Semantic structure, SPA routing |
| CSS3 | Custom properties, Grid, Flexbox, animations, 4 breakpoints |
| Vanilla JavaScript | DOM manipulation, localStorage, IntersectionObserver, form validation |
| Google Fonts | Playfair Display + DM Sans |
| Chart.js 4.4 | Analytics charts (CDN, admin only) |

---

## Limitations & Next Steps

This project uses `localStorage` for data persistence — meaning data is stored in the browser only and is not shared across devices or users. To take this to production, the next steps would be:

1. Add a **Node.js / Express backend** (or Firebase / Supabase)
2. Replace `localStorage.setItem` calls with `fetch()` POST requests
3. Add **proper authentication** (JWT or session-based)
4. Deploy to a hosting platform (Vercel, Netlify, or a VPS)

---

## Author

Built as a portfolio/demonstration project showcasing full-stack frontend development skills.

---

*© 2025 Meridian Education Group. All rights reserved.*
