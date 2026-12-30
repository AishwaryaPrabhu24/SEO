# Contact form email setup

The `/contact` page posts to `/api/contact`. The server-side handler sends through the Resend Email API. The recipient is configured on the server with `CONTACT_TO_EMAIL`; visitors cannot choose or override it. The `CONTACT_FROM_EMAIL` value must be an address on a domain verified in your Resend account. Do not put a Resend key in a `VITE_` variable.

## Configure Resend

1. Create or sign in to a Resend account at [resend.com](https://resend.com/).
2. Add and verify a sending domain in Resend. Follow the DNS records Resend provides.
3. Create a sending API key in the Resend dashboard.
4. Copy `.env.example` to `.env` locally and set `RESEND_API_KEY` to the key, `CONTACT_TO_EMAIL` to `aishu240106@gmail.com`, and `CONTACT_FROM_EMAIL` to a sender address on the verified domain. The project intentionally does not invent a sender address.
5. Keep `.env` private. It is ignored by Git. Never expose the key in React code or a `VITE_*` variable.

## Local test

Start the project with `npm run dev`, open `/contact`, and submit the form. Vite mounts the same server-side handler at `/api/contact` for local development. A real message is sent only when all three environment variables are configured and the sender domain is verified. Without valid credentials, the API responds with an error and the form preserves its contents.

The request-level test suite can run without Resend credentials using `npm test`. It stubs the provider response and does not send email.

## Production deployment

No hosting platform or backend configuration was present when this integration was added. The `api/contact.js` file uses the Node request/response serverless function convention (including Vercel's `/api` convention), and uses only built-in Node/Web APIs. Deploy the repository to a Node serverless host that supports this convention, then add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` as server-side production environment variables in that host's project settings. Deploy/redeploy after setting them. For a host that does not support Node `/api` functions, mount `handleContactRequest` from `server/contactHandler.js` in that host's serverless adapter at `POST /api/contact`; do not ship a static-only Vite build without an API backend.

After deployment, send a real test submission from `/contact` and confirm that Resend accepts it and that it arrives at `aishu240106@gmail.com`. The form reports success after the provider returns an accepted response; provider acceptance does not itself guarantee inbox placement.

## Protection notes

The endpoint accepts POST JSON only, limits request size, validates and sanitizes fields, ignores unknown fields, uses a hidden honeypot, and applies a best-effort in-memory limit of five requests per IP per ten minutes. Serverless instances do not share in-memory state, so the limiter is a basic abuse reduction measure rather than a globally consistent quota. If the endpoint becomes a target, use the hosting provider's shared rate-limit/WAF facility.
