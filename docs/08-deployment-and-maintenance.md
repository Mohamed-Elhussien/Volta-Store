# 8. Deployment and maintenance

## Requirements
Node.js 18.17 or newer and npm. An internet connection while developing (Google Fonts and Unsplash photos).

## Commands

| Command | Purpose |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Development server on http://localhost:3000 |
| `npm run build` | Production build; prints the route table |
| `npm run start` | Serve the production build |
| `npm run typecheck` | TypeScript check without building |
| `npm run lint` | ESLint |

## Environment variables

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Absolute URL used for metadata, `robots.txt` and `sitemap.xml` |

Create `.env.local` with `NEXT_PUBLIC_SITE_URL=https://your-domain.com` before deploying.

## Deploying to Vercel (optional)
1. Push the project to GitHub (`node_modules` and `.next` are already ignored).
2. On vercel.com choose "Add New Project" and import the repository. Framework detection picks Next.js.
3. Add `NEXT_PUBLIC_SITE_URL` under Environment Variables.
4. Deploy. Each push to the main branch redeploys.
5. Because everything is stored in each visitor's browser, accounts and orders do not carry between devices or visitors.

## Maintenance tasks

| Task | How |
|---|---|
| Change prices or text | Edit `src/data/products.json` (see [03](03-data-model.md)) |
| Change the accent colour | Edit `volt` and `flare` in `tailwind.config.ts`, and the focus colour in `globals.css` |
| Change VAT or delivery fee | Edit the constants in `src/lib/calculations.ts` |
| Reset a tester's data | DevTools, Application, Local Storage, clear the `volta` keys |
| Update dependencies | `npm outdated`, then update `package.json` versions, then run the checks in [07](07-performance-and-best-practices.md) |

## Troubleshooting

| Symptom | Cause and fix |
|---|---|
| Red underlines everywhere in the editor | Dependencies are not installed. Run `npm install`, open the `volta-store` folder itself, then run "TypeScript: Restart TS Server" |
| Product photo shows a gray tile | The remote photo failed to load or is not on an allowed host. Check the URL, or use a local file |
| `Invalid src prop ... hostname is not configured` | Add the host to `images.remotePatterns` in `next.config.mjs`, then restart the dev server |
| Cart count is 0 for a moment after refresh | Expected: the saved cart loads after the first render |
| Hydration warning in the console | Usually a browser extension, or code reading `localStorage` during render. Read it in an effect or event handler instead |
| Fonts fail to load | Google Fonts needs internet during `npm run dev` and `npm run build` |
| Port 3000 is busy | `npm run dev -- -p 3001` |
