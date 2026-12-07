VIBE PLAYER — starter project

WHAT IS READY
- Dark responsive PWA UI.
- Search UI calls /api/search.
- Track play UI calls /api/track/:id.
- Local favourites and playlist-name storage.
- Express backend proxy scaffold.
- Environment variables for server-side partner credentials.
- PWA manifest, service worker, app icons.

IMPORTANT
The real Zaycev integration is intentionally not fabricated. Publicly surfaced material includes an old reverse-engineering article about an unofficial mobile API (2016); it is not current partner documentation and should not be used as authorization or as a production contract.
The API adapter returns a clear "not configured / waiting for official docs" response until current official partner docs, API base URL, authentication method, search schema, track metadata schema, and authorized stream/playback method are supplied.
Do not place API keys in public/index.html or commit .env.
The browser player accepts only a stream URL returned by the authorized backend adapter. Do not scrape protected audio URLs or mirror copyrighted files without explicit scope covering that use.

LOCAL RUN
1. Install Node.js 20+.
2. Extract ZIP.
3. Open terminal in extracted folder.
4. Run: npm install
5. Copy .env.example to .env and fill credentials only when provided by the partner.
6. Run: npm start
7. Open http://localhost:3000

GITHUB PAGES NOTE
GitHub Pages hosts static files only; it cannot run this Express server. For the full app with API proxy, deploy the Node server to a Node-capable host (Render, Railway, Fly.io, VPS, etc.) and configure the PWA to use that server's domain. Do not publish a secret API key in GitHub Pages.
For a temporary visual preview, public/index.html can be published as a static site, but live catalog search/playback will remain unavailable until the backend is deployed and official API adapter is implemented.

WHAT TO REQUEST FROM ZAYCEV
- Current partner API documentation and version.
- API base URL and authentication flow.
- Search endpoint and pagination/rate limits.
- Track metadata and artwork response fields.
- Official playback/stream endpoint and permitted playback conditions.
- Whether audio proxying/caching or re-hosting is allowed, and for which territories/term.
- CORS requirements and partner branding requirements.
