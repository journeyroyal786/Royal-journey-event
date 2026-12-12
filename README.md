# Royal Journey Events Management — Website Starter

A Next.js App Router starter for the Royal Journey Events Management website, styled around the agreed affordable-luxury direction (charcoal, warm gold and editorial typography).

## Included

- Next.js + TypeScript project structure
- Responsive homepage and starter About, Services, Portfolio and Contact pages
- SEO metadata, robots.txt and sitemap.xml
- Event enquiry form that opens the visitor's email application (no enquiry is stored or sent to a server yet)
- Placeholder portfolio guidance and editable brand copy
- Vercel-ready configuration and environment variable template

## Important before launch

This is the initial deployable website foundation, not the completed production website described in the Master Project Document. Before public launch:

1. Replace the example imagery with licensed company event photography and approved video.
2. Confirm the final logo, brand copy, company address, trade licence details and contact information.
3. Add approved English and Arabic translations and full RTL layouts. Arabic is not yet implemented in this starter.
4. Connect a secure server-side enquiry endpoint and email provider. The current form uses `mailto:` and does not deliver or store enquiries itself.
5. Add the approved WhatsApp Business number, social URLs, Google Analytics 4 and Search Console verification.
6. Add the real project case studies and testimonials only after approval.
7. Add a privacy policy and cookie/analytics consent mechanism appropriate to the site's deployment and audience.
8. Confirm hosting, domain, email and legal requirements with the business owner.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

Before deployment:

```bash
npm run build
```

## Deploy to GitHub and Vercel

### GitHub

Create an empty repository named `royal-journey-events`, then run from this project folder:

```bash
git init
git add .
git commit -m "Initial Royal Journey website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/royal-journey-events.git
git push -u origin main
```

Replace `YOUR-USERNAME` with the GitHub account or organization that owns the repository.

### Vercel

1. Sign in to Vercel and choose **Add New → Project**.
2. Import the `royal-journey-events` GitHub repository.
3. Keep the detected framework as **Next.js**.
4. Add the environment variables from `.env.example` in Project Settings → Environment Variables.
5. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain.
6. Deploy. Vercel will build the project and create a deployment URL.
7. Connect the purchased domain in Vercel → Project → Settings → Domains and follow the DNS records Vercel provides.
8. Push future changes to the connected GitHub branch to trigger deployments.

## Environment variables

- `NEXT_PUBLIC_SITE_URL`: final canonical website URL.
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: international number without `+`, spaces or punctuation. Not wired to a button yet.
- `NEXT_PUBLIC_CONTACT_EMAIL`: public-facing enquiry email used by the starter contact form.
- `RESEND_API_KEY`: optional secret for a future server-side email integration. Do not expose it with a `NEXT_PUBLIC_` prefix.

## Content and claims

Do not publish placeholder copy, stock images as company work, invented testimonials, client logos, awards, statistics, search rankings or credentials. Distinguish completed events from concept/inspiration work.
