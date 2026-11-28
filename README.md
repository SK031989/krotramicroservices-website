# Krotra public website

A separate React/Vite app for public pages. Authenticated staff and customer portals remain in `../krotramicroservices-frontend/`.

## Pages

- Home
- About
- Services
- Loan products
- Eligibility
- How it works
- Contact
- FAQ
- Legal information

## Setup

1. Copy `.env.example` to `.env`. Set `VITE_PORTAL_URL` to the deployed portal URL if it uses a different domain or path; `/login` assumes the portal is served on the same domain.
2. Run `npm install`.
3. Run `npm run dev` to work locally, or `npm run build` to create the production bundle.

For local development, set `VITE_PORTAL_URL=http://localhost:5173/login` in `.env.local` while the portal app is running. The page routes and shared site layout are scaffolded. Public claims, product terms, legal text, and enquiry submission must be supplied and reviewed before launch.
