# UUCC deployment guide

## Public website — this repository

- Repository: `argonbhujel1/uuccmern`
- Branch: `main`
- Stack: React + Vite + Three.js / React Three Fiber + Framer Motion + Node.js / Express
- Build: `npm run build`
- Domain intended: `uucc.org.np`
- Health endpoint: `/api/health`

Import this repository into Vercel as a Node.js project. Deploy a Preview first, verify the 3D hero, responsive layout, static assets, refresh/navigation behaviour and health endpoint, then attach the public domain.

## Admin website — original repository

The existing Flask admin and its database-backed functionality are kept in the original repository:

- Repository: `argonbhujel1/uucc`
- Branch: `main`
- Intended domain: `admin.uucc.org.np`

Import `argonbhujel1/uucc` as a separate Vercel project. Keep its Python/Flask settings and environment variables. Attach `admin.uucc.org.np` to that project and use the exact DNS record shown by Vercel in Cloudflare.

Before moving the admin domain, verify login, session cookies, database reads/writes, media uploads and email. Do not point `admin.uucc.org.np` to this React/Express repository.

## Safe release order

1. Deploy this repository to a Vercel Preview and test it.
2. Deploy the original Flask repository separately and test the admin preview.
3. Attach `admin.uucc.org.np` to the Flask project and verify it.
4. Attach `uucc.org.np` to this React/Express project only after both projects are verified.
5. Keep the old public deployment available for rollback until production checks pass.

No DNS records are changed by this repository.
