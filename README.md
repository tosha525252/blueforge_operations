# BlueForge Labs Website

A responsive React/Vite website for the BlueForge Labs product ecosystem.

## Included pages

- Home
- Solutions
- BlueForge Operations Center
- BlueForge 8AM
- BlueForge Architect
- BlueForge Beacon
- Portfolio
- About
- Contact
- Try BlueForge
- Live Operations Dashboard

## Start locally

```bash
npm install
npm run dev
```

## Connect the demo form to Make

1. Copy `.env.example` to `.env`.
2. Add your custom Make webhook URL:

```env
VITE_MAKE_WEBHOOK_URL=https://hook.us1.make.com/your-webhook-id
```

3. Restart the development server.
4. In Make, click **Run once** before submitting the form.

The app sends JSON with customer details, request details, source, priority, and a generated request ID.

> For a public production deployment, do not expose your Make webhook URL directly. Route the request through a backend or serverless function first.

## Deploy

Build the app:

```bash
npm run build
```

Upload the generated `dist` folder to Netlify, Vercel, Cloudflare Pages, or your existing hosting provider.
