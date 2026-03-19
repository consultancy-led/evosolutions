# Evosolutions Advert Site

Minimal Next.js advert page for Evosolutions. The site presents services, trust signals, and contact options by email and WhatsApp.

## Folder structure

```text
.
|-- app
|   |-- globals.css
|   |-- layout.tsx
|   `-- page.tsx
|-- .env.example
|-- .gitignore
|-- next-env.d.ts
|-- next.config.ts
|-- package.json
|-- postcss.config.js
|-- tailwind.config.ts
`-- tsconfig.json
```

## Setup

1. Install dependencies:

```powershell
npm install
```

2. Start the development server:

```powershell
npm run dev
```

3. Open `http://localhost:3000`

## Production domain

- Primary domain: `https://evosolutioninfo.com`
- Set `NEXT_PUBLIC_SITE_URL=https://evosolutioninfo.com`

## Optional Google Ads tracking

- Set `NEXT_PUBLIC_GOOGLE_TAG_ID` to your Google tag ID if you want click tracking.
- The page will track clicks on:
  - email buttons
  - WhatsApp buttons

## Deployment to Vercel

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Deploy with the default Next.js settings.
4. Add `evosolutioninfo.com` and `www.evosolutioninfo.com` in Vercel domain settings.
5. Add the DNS records Vercel gives you at your domain provider.
6. Set `NEXT_PUBLIC_SITE_URL` in Vercel to `https://evosolutioninfo.com`.
7. Redeploy after the domain is connected.

## Notes

- The site does not require Stripe, booking, or email API configuration.
- Contact is handled with direct `mailto:` and WhatsApp links on the page.
