# RobHouldingGolf.com

Personal authority site for Rob Houlding — long-term player-development coach, founder of GolfCoachOS, and architect of Coaching in Context™.

Built with [Astro](https://astro.build) + Tailwind. Static HTML suitable for GreenGeeks shared hosting. **No Base44 dependency.**

## Develop

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

Upload the contents of `dist/` to the GreenGeeks web root (public_html). Include:

- `.htaccess` (redirects + clean URLs)
- `api/contact.php` (Resend delivery)
- `robots.txt`

## Contact form (Resend)

On the server, copy `api/config.example.php` → `api/config.local.php` and set:

```php
define('RESEND_API_KEY', 're_...');
define('CONTACT_TO_EMAIL', 'ROB@ROBHOULDINGGOLF.COM');
define('CONTACT_FROM_EMAIL', 'Rob Houlding Golf <noreply@your-verified-domain.com>');
```

Without `RESEND_API_KEY`, the form returns a clear configuration error (it does not fake success).

## Editable content

Central facts and links live in `src/content/site.ts`. Published insights go in `src/content/insights.ts` (leave empty until real articles exist).

## Deploy (GreenGeeks)

1. `npm run build`
2. Upload contents of `dist/` to the domain’s `public_html` (SFTP preferred)
3. Add `api/config.local.php` with Resend keys (not in git)
4. Point DNS to GreenGeeks when ready to leave Base44
