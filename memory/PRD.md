# PRD — The Paris Multicuisine Family Restaurant And Cafe, Rohtak

## Original Problem Statement
User owns "The Paris Multicuisine Family Restaurant And Cafe" (441/1, Ground Floor, Dev Colony, Rohtak; +91 99967 23666; dining 3.2/15 ratings, delivery 3.9/5,296 ratings; cuisines: North Indian, Biryani, Chinese, Seafood, Kebab, Pasta, Pizza, Beverages) and asked: "make a website for my restaurant."

## User Choices (collected)
- Scope: one-page showcase + full menu with online ordering + table reservation
- Contact: phone/WhatsApp button (+91 99967 23666) + contact form that stores enquiries (both)
- Vibe: warm family restaurant + elegant fine dining (dark luxury bistro, champagne gold)
- Content: sample menu + stock photos for now (user will replace with real ones later)

## Architecture
- Frontend: React 19 + Tailwind + framer-motion (scroll reveals, masked line hero) + lenis (momentum scroll) + shadcn/ui + sonner toasts. Single-page app at `/`.
- Backend: FastAPI at `/api/*` — `GET /api/menu`, `POST /api/orders` (server-side price/coupon/GST/delivery-fee math), `POST /api/reservations`, `POST /api/enquiries`, `POST/GET /api/reviews`, `GET /api/health`.
- DB: MongoDB via MONGO_URL/DB_NAME — collections: orders, reservations, enquiries, reviews (4 seeded sample reviews).
- Coupons: PARISFIRST (15% off), FAMILYCELEBRATE (₹150 off, min ₹999). GST 5%, delivery fee ₹40 under ₹499.

## Implemented (2026-08-24)
- Kinetic hero: masked line-by-line headline reveal, gold-dust canvas reacting to cursor, parallax on scroll, ratings pill (3.9 delivery / 3.2 dining)
- Slow editorial marquee ribbon
- Numbered manifesto chapters (01–03) with clipped photo frames
- Menu engine: 16 dishes, 8 cuisine tabs, search, veg-only filter, spice badges, add-to-cart with qty steppers
- Cart drawer: order type (delivery/dine-in pre-order/takeaway), customer details, coupons, live totals, direct order + receipt modal + WhatsApp confirm
- Reservation engine: date, time slots, guests stepper, seating, occasion, confirmation modal + WhatsApp reminder
- Gallery: filterable spotlight grid + lightbox
- Reviews: rating summary, dining/delivery filter, leave-a-review modal with stars (persists to DB)
- Contact: address, call/WhatsApp/directions buttons, embedded Google Map, catering enquiry form (stored in DB)
- Floating action dock (call / WhatsApp / reserve), editorial footer

## Verified
- curl: health, menu (16), order with coupon math (₹980 → ₹875), invalid coupon 400, reservation, enquiry, review post/get
- e2e screenshots: hero render, menu add-to-cart, cart coupon + checkout + receipt modal, reservation + confirmation modal, gallery, reviews. No console errors.

## Not Done / Backlog
- P0: Replace sample menu items, prices and stock photos with real ones (user to provide)
- P1: Admin dashboard to view orders/reservations/enquiries and edit the menu
- P1: Real payment collection (currently pay-on-delivery/counter; orders stored only)
- P2: SMS/email notifications to owner on new order/reservation (Resend/Twilio)
- P2: Multi-language (Hindi) toggle, SEO meta + Open Graph tags, custom domain

## Next Tasks
1. Collect real menu + photos from owner and update MENU_ITEMS in /app/backend/server.py
2. Add owner admin view for incoming orders/bookings
3. Enable notifications to owner phone/email
