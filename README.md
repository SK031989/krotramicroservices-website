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

1. Vite loads `.env.development` for local work and `.env.production` for production builds. These point the website to Laravel at `http://localhost:8000/api/v1` locally and `https://api.krotramicroservices.com/api/v1` in production. The Login link points to the React portal at `http://localhost:5173/login` locally and `https://admin.krotramicroservices.com/login` in production.
2. Run `npm install`.
3. Run `npm run dev` to work locally, or `npm run build` to create the production bundle.

For local development, run the Laravel API on port 8000, the portal on port 5173, and this website on port 5174. The page routes and shared site layout are scaffolded. Public claims, product terms, legal text, and enquiry submission must be supplied and reviewed before launch.
