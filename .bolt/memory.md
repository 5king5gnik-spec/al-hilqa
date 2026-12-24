# Project memory

## Product intent & audience

- Project codename: **HILGA** (repo: `al-halqa`).
- Being built from scratch; user wants to preserve an existing Supabase database (schema/tables already exist and must not be disrupted).
- Core features and screens not yet specified; awaiting definition from user.

## Brand personality & voice

- Not yet defined.

## Visual design & UX direction

- Not yet defined.

## Decisions, constraints & rationale

- Repository is effectively empty: only `.gitignore` (Vite/Vitest-style, ignores `node_modules/` and `.env`), a one-line `README.md`, and an empty `package-lock.json`.
- No `package.json`, dependencies, or scripts exist yet; nothing to preserve in code.
- `.gitignore` hints the project was intended as a Vite-based web app (signals, not a decision).
- Constraint: do not modify or delete existing files without user direction; Supabase database is the only existing asset.
- Any Supabase credentials must come from user-provided env configuration (`.env` is gitignored) — store keys in env/secure config, never in code or memory.
- App must be wired to the existing Supabase tables rather than recreating schema.

## Open questions & assumptions

- What are HILGA's core features, screens, and user roles?
- What does "al-Halqa" (the circle) refer to — likely Arabic-context product (possibly a community/study-circle app)? Unconfirmed.
- Which Supabase tables/columns exist and what does the data model look like?
- Preferred frontend framework/stack (Vite suggested by `.gitignore`, but no explicit choice yet).
- Assumption: build order is scaffold first, then connect Supabase via env credentials provided by the user.