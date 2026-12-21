# organised-mess-web — notes for Claude

The public website for Organised Mess (organisedmess.studio) and the `/internal` login in front of the private admin.
**This repository is public.** Nothing private goes here: no client documents, bank details, tokens or data. The
private admin is its own repo (`organised-mess-admin`); never copy anything from it into this one.

- `worker.js` runs first on every request: the Capabilities deep link, the contact form (`/api/contact`, SMTP to
  Google Workspace) and the internal area on `internal.organisedmess.studio`. `auth.js` is the `/internal` login
  (accounts and sessions in `TOOLS_KV`). `/internal/admin/*` is passed to the admin Worker over the `ADMIN` binding.
- Static pages in `site/` (`_headers` is honoured).
- Run locally: `npm install && npm run dev`.

## Shipping (the same in every repo)
- `main` is live: Workers Builds on the **organisedmess** Cloudflare account runs `npm run deploy:ci` on every push.
- Work on a branch and open a pull request. Merge only when Matthew says to; after merging, check the build and say
  whether it went live.
- `wrangler.jsonc` names the account (`account_id`), so a deploy can't land in another account. Secrets live in the
  dashboard and are listed in `wrangler.jsonc`; never commit secrets, tokens or data exports.
- `organised-mess-admin` must already be deployed in the same account: this Worker binds to it by name.
