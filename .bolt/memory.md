# Project memory

## Product intent & audience

- Project codename: **HILGA** (repo: `al-halqa`; Arabic name "حلقة", "the circle").
- Android-first (mobile-first web) financial app for currency prices in the Libyan dinar context — audience is Libyan/Arabic users tracking exchange rates and converting currencies.
- Core screens: Home (logo, currency prices, converter, last-update timestamp, mobile nav), currency price cards (name/unit, price in Libyan dinars, last-updated date), converter (amount input, currency selection, bidirectional result).
- Admin dashboard is explicitly deferred — not built yet.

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
- Foundation scaffolded, dependencies installed, production build verified passing.
- Supabase connection is now the active workstream: user will connect their **existing** Supabase project (not Bolt Database, no new DB/project).
  - Connection pattern agreed: Project URL + anon/public key go into git-ignored `.env`; a small client file (to be created) reads them. service_role key is forbidden — never requested, used, or stored.
  - Hard constraints: do NOT create/delete/modify any tables; do NOT change the UI or design; adapt code to the existing schema, never the reverse.
  - No packages installed or files modified yet — awaiting user-provided URL and anon key (full values needed for `.env`; keys must never be hardcoded or exposed in frontend code).
- No real or invented currency prices: prices live in an empty in-memory placeholder until Supabase data is wired; last-update bar shows "لم يتم تحديث الأسعار بعد" until then.
- Converter supports both directions (foreign → dinar and dinar → foreign).
- Existing Supabase schema must not be disrupted when connected.
- Keep project structure clean and easy to extend.

## Open questions & assumptions

- Which currencies/units should be supported in prices and converter?
- How will the admin dashboard publish prices when implemented, and who administers it?
- Unknown: actual schema of the user's existing Supabase tables (table/column names for currency prices) — will be discovered after connection.
- Assumption: user's anon key has read access to price data via RLS; if fetches fail, RLS policies may need review (on the user's side, not by modifying tables).