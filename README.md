# Anusha Mahesh – Tarot Website
Plain HTML/CSS/JS + Supabase. Pages: `index.html` (main), `feedback.html` (submit only), `admin.html` (protected moderation, not linked publicly).

## Structure
`index.html, feedback.html, admin.html, css/style.css, js/{supabase,main,feedback,admin}.js, supabase/schema.sql`

## Run locally
`python3 -m http.server 8000` then open http://localhost:8000

## Supabase setup
1. supabase.com → New project.
2. SQL Editor → paste all of `supabase/schema.sql` → Run (creates `client_feedback`, RLS, policies, realtime).
3. Authentication → Users → Add user (your email + strong password). Auth → Providers/Settings: **disable "Allow new users to sign up"**.
4. SQL Editor → run: `insert into public.admins(user_id) select id from auth.users where email='YOUR_EMAIL';`
5. Project Settings → API: copy Project URL and the anon/publishable key into `js/supabase.js`. **Never** use the service_role key.
6. Authentication → URL Configuration: set Site URL to your GitHub Pages URL.

## Deploy on GitHub Pages
1. Create a public GitHub repo, e.g. `tarot-website`. 2. Upload all files (keep folders). 3. Settings → Pages → Deploy from branch → `main` / `(root)` → Save. 4. Site appears at `https://USERNAME.github.io/tarot-website/` (all links are relative).

## Test checklist
1. Open `feedback.html`, submit with consent → success message. 2. Table Editor: row has status `pending`; homepage does not show it. 3. Open `/admin.html`, log in, Approve. 4. Refresh `index.html` (or wait, realtime) → card appears; anonymous shows "Anonymous Client". 5. Reject → stays hidden. 6. Logged out, try updating a row from the browser console → blocked by RLS.

## Updating content
Edit text in `index.html`; phone numbers/WhatsApp message live in `js/supabase.js` (links) and `index.html` (visible text).

## Troubleshooting
- "not configured": fill in `js/supabase.js`.
- Admin list fails: you skipped step 4 (admins row).
- Nothing on homepage: feedback must be `approved` with `public_consent = true`.
- Submit error: re-run `schema.sql`; check browser console.
