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

1. Copy `.env.example` to `.env` and set the API base URL when the enquiry API is ready.
2. Run `npm install`.
3. Run `npm run dev` to work locally, or `npm run build` to create the production bundle.

The page routes and shared site layout are scaffolded. Public claims, product terms, legal text, and enquiry submission must be supplied and reviewed before launch.