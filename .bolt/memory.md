# Project memory

## Product intent & audience

- Project codename: **HILGA** (repo: `al-halqa`; Arabic name "حلقة", "the circle").
- Android-first (mobile-first web) financial app for currency prices in the Libyan dinar context — audience is Libyan/Arabic users tracking exchange rates and converting currencies.
- Core screens: Home (logo, currency prices, converter, last-update timestamp, mobile nav), currency price cards (name/unit, price in Libyan dinars, last-updated date), converter (amount input, currency selection, bidirectional result).
- Admin dashboard is now approved and in scope (plan agreed): Arabic RTL dashboard with login restricted exclusively to an admin account (session restored with verification), "دخول المدير" link in the "حول" section, full currency management (view including hidden items, add, edit name/price/order, hide/show), input validation, instant home-page refresh.

## Brand personality & voice

- Modern, clean, professional financial tone; entirely Arabic UI copy.
- Brand mark: green circle logo + "حلقة" name with tagline.

## Visual design & UX direction

- Palette: professional dark green + white, with gold accents; dark green works as brand/primary color.
- Typography: Cairo/Tajawal Arabic fonts, emphasis on readability.
- Full RTL layout, Arabic-first (mirrored layout direction, mobile bottom navigation with three tabs: الرئيسية / الأسعار / حول).
- Mobile-first responsive layout; cards with subtle hover/transition effects.
- Empty states are elegant and explanatory (e.g., "prices will appear once published") rather than bare.

## Decisions, constraints & rationale

- Stack (explicit): React + Vite + TypeScript + Tailwind CSS.
- Supabase integration is the active workstream using the user's **existing external** Supabase project — not Bolt Database, no replacement of the current connection.
- A client already exists at `src/lib/supabase.ts` — use it as-is; credentials come from `.env` only. **Do not edit `.env` or any keys/connection settings.** Never hardcode or expose keys. service_role key is forbidden.
- Admin plan approved with hard constraints (user emphasized these):
  - No Bolt Database creation/linking; no replacing the existing Supabase connection.
  - No Migrations or SQL files of any kind.
  - Do NOT create/delete/modify tables; adapt code to the existing schema, never the reverse.
  - Manager RLS policies already exist and are verified — never modify or create policies; if a permission error occurs, report the error without touching DB or policies.
  - No UI/design changes outside the approved admin plan.
- Admin auth: login limited to the admin account only; session restoration must be verified; on any authorization failure, surface the error message only.
- No real or invented currency prices: prices live in an empty in-memory placeholder until Supabase data is wired; last-update bar shows "لم يتم تحديث الأسعار بعد" until then.
- Converter supports both directions (foreign → dinar and dinar → foreign).
- Keep project structure clean and easy to extend.

## Open questions & assumptions

- Which currencies/units should be supported in prices and converter?
- Unknown: actual schema of the user's existing Supabase tables (table/column names for currency prices) — to be discovered from code/schema at build time.
- Assumption: anon key + existing RLS policies grant the admin account the needed read/write access; fetch/permission failures will be reported as errors, not fixed by DB changes.
- Who administers the dashboard long-term and how admins are provisioned (beyond the single admin account) is unresolved.