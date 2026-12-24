# Travora

**Compare more. Travel better.**

Travora is an early-stage travel package comparison marketplace. Customers can explore packages from travel operators, compare prices and inclusions, and submit availability enquiries.

## Current MVP

- Responsive homepage and destination discovery
- Sample holiday package listings
- Search and sorting
- Compare up to three packages side by side
- Enquiry form UI (demo only; does not send or store personal data)
- Clear pending-availability messaging
- Operator attribution on package cards

## Important demo limitations

The packages, prices, ratings, operators and images currently shown are sample content for design/testing. They are not live offers and must be replaced with verified operator-supplied information before public use.

The enquiry form currently runs only in the browser. It does not send customer details to an operator, create a booking, accept payments or store data. Do not use it to collect real customer information until a secure backend, privacy notice, consent flow and operator workflow are implemented.

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Planned next milestones

1. Replace sample package data with verified operator listings.
2. Add a database and secure server-side API.
3. Add operator accounts and package management.
4. Add enquiry routing, consent records and customer status tracking.
5. Add admin review, audit logs and complaint handling.
6. Add clear provider, payment, cancellation and refund disclosures.
7. Evaluate payment integrations only after the operating model and provider eligibility are confirmed.

## Deployment

This is a standard Next.js app. Choose a hosting target that supports the Next.js runtime. For Cloudflare, follow the current official Next.js deployment guide and use the supported Workers/OpenNext adapter where required; do not assume every Next.js feature deploys as a static Cloudflare Pages site.

## Brand

Travora is the current working brand name. Domain and trademark availability have not been verified.
