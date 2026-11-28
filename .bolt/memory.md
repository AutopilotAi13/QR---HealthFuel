# Project memory

## Product intent & audience

- Restaurant/food-service menu management system with an admin panel and a customer-facing menu.
- Admins create menu items with related records: servings, nutrition, micronutrients, ingredients, dietary tags, allergens, categories.

## Brand personality & voice

- Functional, direct tone in admin tooling; customer-facing menu has distinct branding preserved across changes.

## Visual design & UX direction

- Customer-facing menu includes a branded HF preloader; must remain untouched by backend/data fixes.
- Admin UI and data services are separate from customer-facing presentation layers.

## Decisions, constraints & rationale

- **Stack:** Vite + React; Supabase as the production database (single existing project — do not create another).
- **ID strategy:** All production tables use plain-text ID columns with no database-side default generator, a leftover from an earlier UUID-to-text migration. Fix uses one shared application-side helper that generates UUID strings compatible with existing text columns; no migration or table recreation.
- **Applied consistently** across every admin insert: menu_items, servings, nutrition, micronutrients, ingredients, dietary_tags, allergens, categories.
- **Preservation rules:** No replacing/recreating tables; no deleting/overwriting/modifying existing production records; preserve existing menu items, categories, servings, nutrition, ingredients, dietary tags, allergens; do not alter customer menu, branding, or preloader.
- **Verification standard:** TypeScript checks + production build required, but database write tests must be run against live production Supabase; build success alone is not sufficient claim of success.

## Open questions & assumptions

- Live Supabase schema could not be inspected this turn because the Bolt-side database connection was disconnected; schema assumptions are based on migration files.
- End-to-end production write test (create item + all related records, verify IDs and relationships) is still pending and must be run once the database connection is restored.
- Assume UUID-string IDs remain compatible with all existing FK relationships; to be confirmed during live test.