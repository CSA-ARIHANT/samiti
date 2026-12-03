# Samiti App

Member directory for Shri Arihant Vikash Seva Samiti. Neon (Postgres) + Vercel serverless API + static PWA.

## Deploy
1. Push this folder to a GitHub repo.
2. In Vercel: New Project -> import the repo. Set "Output Directory" to `public`.
3. Add Environment Variables:
   - `DATABASE_URL` = Neon connection string (Neon dashboard -> Connect)
   - `ACCESS_CODE`  = a code you share only with members (temporary, until OTP login)
4. Deploy. Open the site, enter the access code.

## Notes
- Never commit the Neon connection string. It lives only in Vercel env vars.
- `swaghoshit_rashi` is not returned by the API.
- Add `icon-192.png` and `icon-512.png` to `public/` so the app can be installed on phones.
