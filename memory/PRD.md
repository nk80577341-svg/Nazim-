# PRD — A2Z Window and Door Interior Company (Mobile App)

## Original Problem Statement
Build a premium, professional Expo mobile app for "A2Z WINDOW AND DOOR INTERIOR COMPANY" — a business selling and installing aluminium/UPVC windows & doors, glass work, partitions, balcony enclosures, shower glass, and interior/modular solutions. Mirror a premium business website: hero, trust badges, about, services (with Get Quote), products showcase, gallery with category filters, why choose us, testimonials, contact/enquiry form, floating WhatsApp + Call buttons, sticky nav, footer.

## Architecture
- **Frontend:** Expo Router (file-based), 5-tab layout under `app/(tabs)/` — Home (single-scroll), Services, Products, Gallery, Contact. `expo-image`, `expo-linear-gradient`, Feather icons, reanimated-ready. Shared components in `/src/components`, static catalog in `/src/data.ts`, theme tokens in `/src/theme.ts`.
- **Backend:** FastAPI (`/app/backend/server.py`) with `/api` prefix. MongoDB via Motor.
- **DB:** MongoDB `enquiries` collection; testimonials seeded in code.

## User Choices
- Layout: single-scroll Home + tabs (Services, Products, Gallery, Contact)
- Enquiries: saved to MongoDB, owner can retrieve later
- Placeholder contacts: +91 98765 43210, info@a2zwindows.com, Mumbai, India
- Images: Unsplash/Pexels stock
- Reviews: 5 seeded testimonials (backend, editable later)

## Design
White surface, charcoal (#121212) text, gold/amber (#D4AF37) accent. Playfair Display headings + Plus Jakarta Sans body. Glass sticky nav, gradient scrims on imagery, floating gold Call + green WhatsApp buttons.

## Implemented (2026-08-17)
- Backend: `GET /api/`, `GET /api/testimonials` (5 seeded), `POST /api/enquiries` (name+phone required), `GET /api/enquiries` (sorted, no `_id` leak) — 8/8 backend tests pass
- Home: hero + 3 CTAs, trust badge scroller, About, services preview (4), Why Choose Us (dark section), testimonials carousel (from backend), CTA strip, footer with quick links + socials
- Services: 15 service cards, each with Get Quote → Contact
- Products: 9 showcase cards with Get Quote / View Details
- Gallery: 12 items, sticky horizontal filter chips (All/Windows/Doors/Glass Work/Aluminium/Interior), tap → full-screen preview modal
- Contact: 4 info cards (call/whatsapp/email/maps), enquiry form (name/phone/email/service dropdown/message) → backend, success/error toasts, validation
- Floating WhatsApp (pre-filled message) + Call buttons on every screen

## Backlog
- P1: Owner/admin screen to view submitted enquiries in-app
- P1: Email notification on new enquiry (Emergent Resend integration)
- P2: Service detail screens with specs & FAQs
- P2: Save/favourite gallery projects
- P2: Editable reviews via admin
