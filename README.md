This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## App subdomain placeholder

`app-placeholder/` is a standalone static page for **https://app.lernado.co/**.
It directs visitors who saved the app subdomain to Lernado on Google Play and follows the visitor's system theme.
No application code, sign-in, or user data is included.

Run the local preview with:

```bash
npm run dev:app
```

Publish it to the separate Cloudflare Worker `lernado-app` with:

```bash
npx wrangler login
npm run deploy:app
```

`wrangler.app.jsonc` binds the custom domain `app.lernado.co` and serves only
`app-placeholder/`; the main website still uses `wrangler.jsonc` and `out/`.
The Cloudflare account must have access to the `lernado.co` zone. No Next.js
build is needed for the placeholder. Replace this separate deployment with the
web application when it is ready.

## Google Play artwork

The release page uses the [official English Google Play download badge](https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png), stored locally in `public/brand/google-play-badge.png`.

The original full-color horizontal Google Play lockups in `public/brand/` come
from the **Google Play Logos** folder in the official
[Google Play asset package](https://partnermarketinghub.withgoogle.com/brands/google-play/google-play/lockups-icons-badges/).
The files are unchanged copies of `lockup_Google_Play_RGB_color_horizontal_260x53px.png`
and `lockup_Google_Play_RGB_color_reverse_horizontal_260x53px.png`, renamed for
light and dark themes. They are displayed proportionally without color filters.
Keep the wordmark and prism together, with clear space at least one icon height
on every side.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
