# Project memory

## Product intent & audience

- Project codename: **HILGA** (repo: `al-halqa`; Arabic name "حلقة", "the circle").
- Android-first (mobile-first web) financial app for currency prices in the Libyan dinar context — audience appears to be Libyan/Arabic users tracking exchange rates and converting currencies.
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
- Foundation is scaffolded, dependencies installed, and production build verified passing.
- Restriction: do NOT create a database, do NOT use Bolt Database, do NOT connect Supabase yet — despite an existing Supabase DB from earlier context, connection is postponed.
- No real or invented currency prices: prices live in an empty in-memory placeholder ready to receive real data; last-update bar shows "لم يتم تحديث الأسعار بعد" until then.
- No API keys or secrets in frontend code; any future credentials go in env/secure config (`.env` is gitignored).
- Converter supports both directions (foreign → dinar and dinar → foreign).
- Existing Supabase schema (from earlier context) must not be disrupted when eventually connected.
- Keep project structure clean and easy to extend.

## Open questions & assumptions

- Where will real currency prices come from (API, admin input, Supabase later)? Source unconfirmed.
- Which currencies/units should be supported in prices and converter?
- How will the admin dashboard publish prices when implemented, and who administers it?
- Assumption: price data ingestion is the next major milestone after this foundation.
- Assumption: Supabase connection happens later, driven by user-provided credentials.