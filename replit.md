# EUSTOMA PHARMA

Premium international pharmaceutical export website for EUSTOMA LABORATORIES PRIVATE LIMITED, Bhopal, India.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/eustoma-pharma run dev` — run the frontend (port 22691)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/scripts run seed-products` — seed the full product catalog
- Required env: `DATABASE_URL` — Postgres connection string (auto-provisioned)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS, Poppins font, Framer Motion
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- DB schema: `lib/db/src/schema/products.ts` — products + inquiries tables
- API spec: `lib/api-spec/openapi.yaml`
- Generated hooks: `lib/api-client-react/src/generated/api.ts`
- API routes: `artifacts/api-server/src/routes/` (products.ts, inquiries.ts)
- Frontend: `artifacts/eustoma-pharma/src/`
  - Pages: home.tsx, about.tsx, products.tsx, certifications.tsx, catalogue.tsx, contact.tsx, admin.tsx
  - Theme: `src/index.css` — Royal Blue (#1e40af) + Medical Green (#15803d) light theme
- Seed script: `scripts/src/seed-products.ts`
- Logo: `attached_assets/194604_1779702186365.png`

## Architecture decisions

- All product prices stored at base MRP; export price = MRP × 1.40 (40% increase), USD = exportPriceInr / 85. Calculated on insert/update in the API route.
- Firebase image support: `imageUrl` field on each product stores Firebase Storage path. Products without images show a category-based placeholder.
- Product data is seeded from the full PDF catalog (192 products) — run seed-products script to re-seed if needed.
- No dark mode — enforced by duplicating light mode values in `.dark` CSS block.
- B2B inquiry model: no shopping cart checkout, just "Send Inquiry" and WhatsApp buttons per product.

## Product

- Homepage with hero, live stats (192 products, 10 categories, 45 export countries), featured products, global export highlights
- Products page: full searchable/filterable catalog by category (Injection, IV Infusion, Tablet/Capsule, Softgel, Syrup, Dry Powder, External Use, Eye Drops, Drops, Respules)
- About Us, Certifications, Catalogue (print/download view), Contact pages
- Admin page to view inquiries
- All prices shown in USD (export price = MRP × 1.60 / 85)
- Firebase image support per product (dynamic imageUrl field)

## User preferences

- All prices increased by 40% from list MRP
- Light premium theme only (Royal Blue + Medical Green)
- Firebase for product image management
- No emojis in UI
- B2B export catalog — inquiry-based, not direct checkout

## Gotchas

- Google Fonts `@import url(...)` MUST be the very first line in `index.css` before `@import "tailwindcss"` — PostCSS fails silently otherwise
- Price formula: exportPriceInr = mrpInr × 1.40; exportPriceUsd = exportPriceInr / 85
- Re-run codegen after any OpenAPI spec change: `pnpm --filter @workspace/api-spec run codegen`

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
