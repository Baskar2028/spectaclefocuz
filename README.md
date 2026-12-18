# SPECTACLE FOCUZ Photography

Use Node 22.12+ and npm. Run `npm ci`, then `npm run dev`. Build with `npm run build`. The build writes 16 route-specific HTML documents with social metadata plus robots.txt and sitemap.xml. Vercel serves these through clean URLs. Use the repository root as the Vercel project root so it also deploys api/chat.js. Vite preview only serves the static build.

## Before publishing

Copy .env.example to .env.local for development. Set the equivalent variables in Vercel and rebuild. Only VITE_ variables are public.

- Set VITE_SITE_URL to the canonical HTTPS origin. Without it, the build uses the Vercel project or deployment URL, then localhost for local previews.
- Supply verified VITE_PHONE, VITE_WHATSAPP (international number including country code), VITE_EMAIL VITE_INSTAGRAM and VITE_FACEBOOK (full URLs). Without profile URLs, the footer offers sharing on WhatsApp and Facebook and copies a link for Instagram. The footer contact action opens the assistant.
- Set GROQ_API_KEY on the server. GROQ_MODEL defaults to qwen/qwen3.8-27b. The client falls back to local answers after 950 ms. The endpoint sends only the current question for topic classification. Answers come from approved local text. Without credentials or on failure, local keyword matching offers guidance. Configure usage limits on the provider and rate limiting for /api/chat before public traffic.
- Confirm the five service collections. Add approved reviews as objects with quote and optional name in src/content.js. Empty reviews hide the section in production. To preview five fictional entries locally, visit `/about?preview=reviews` in development.
- See PHOTOS.md for the Pexels register. These editorial collections illustrate style and do not document SPECTACLE FOCUZ commissions. Replace with authorized studio work before presenting as a client portfolio. Supply matching event sequences, a team portrait and permission to publish any identifiable clients. The existing text wordmark remains in use.

## Photography

IDs in src/content.js and src/App.jsx reference public/photos. Each image has a full WebP and an 800px-wide -s.webp version. Keep src/dimensions.js and src/alt.js in sync. The films use MP4 clips with WebP posters in public/media.

## Verification

Run `npm test` after building. For browser checks, open every route from the sitemap, test navigation and gallery keys at mobile and desktop widths, and verify fast replies with and without the server key. The assistant cannot send a studio enquiry or reserve dates.
