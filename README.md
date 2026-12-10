# UUCC — Universal Utility & Computing Company

Premium public-facing UUCC website built with **React, Vite, Three.js, React Three Fiber, Framer Motion, Node.js and Express**.

## Stack
- React 19 + Vite
- Three.js + React Three Fiber + Drei for the 3D experience
- Framer Motion for interface motion
- Express 5 on Node.js for the API and application routes

## Local development
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm start
```

The Vite build is generated in `public/`. Express serves the built assets locally and exposes `/api/health`.

## Vercel deployment
1. Import `argonbhujel1/uuccmern` into Vercel.
2. Use the `main` branch.
3. Ensure the project uses the Node.js runtime and runs `npm run build`.
4. Deploy a Preview and verify the homepage, mobile layout, 3D hero and `/api/health`.
5. Attach `uucc.org.np` only after preview verification.

## Admin deployment
The existing Flask admin code remains in the original repository, `argonbhujel1/uucc`, on its `main` branch. Deploy that repository as a separate Vercel project and attach `admin.uucc.org.np` to it. Do not point the admin domain to this React/Express project.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for the release checklist.
