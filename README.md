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

## Hostinger deployment

The GitHub Actions workflow builds and publishes `dist/` to the public domain
on every push to `main`, then checks that the site responds. Enable SSH in
hPanel and authorize the public key for the private key stored in GitHub. Keep
the public domain's document root separate from the admin portal and API
directories.

Add these repository secrets under **Settings → Secrets and variables →
Actions** in `SK031989/krotramicroservices-website`:

| Secret | Value |
| --- | --- |
| `HOSTINGER_HOST` | Hostinger SSH hostname |
| `HOSTINGER_PORT` | SSH port from hPanel |
| `HOSTINGER_USER` | SSH username from hPanel |
| `HOSTINGER_SSH_KEY` | Private SSH key whose public key is authorized in hPanel |
| `HOSTINGER_FINGERPRINT` | Verified SHA256 fingerprint of the Hostinger SSH host key |
| `HOSTINGER_PATH` | Absolute document-root path for `krotramicroservices.com` |

The deployment preserves the existing `.htaccess` and `.well-known/` files.
Do not reuse this target path for the admin portal or API.
