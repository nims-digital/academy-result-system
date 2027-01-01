# Academy Result System

A lightweight web toolkit for academies to create result sheets, report cards,
certificates, fee vouchers, top-performer posters and official notices —
directly in the browser, with no database required for the design tools.

## Tools included

| Page | Purpose |
| --- | --- |
| `index.html` | Result Sheet Studio — build and print class result sheets |
| `report.html` | Report Card Maker — individual student report cards |
| `certificate.html` | Certificate Maker — achievement and completion certificates |
| `fee.html` | Fee Voucher and Receipt generator |
| `poster.html` | Top Performers Poster for announcements and social media |
| `notice.html` | Notification Maker — design official notices and publish them as shareable links |

## Notice publishing (optional)

The notice tool can publish a finished notice image through small serverless
functions in `api/`, backed by Vercel Blob storage. Published notices get a
short shareable link (`/n/<id>`) with a read-only viewer page.

## Tech stack

- Plain HTML, CSS and JavaScript (no build step)
- Vercel serverless functions (`api/*.mjs`)
- Vercel Blob for published notice images

## Setup

1. Deploy the project to Vercel (or serve the HTML files with any static host
   if you do not need notice publishing).
2. For notice publishing, set these environment variables in your host —
   see `.env.example`:
   - `ADMIN_KEY` — secret key required to publish a notice
   - `BLOB_READ_WRITE_TOKEN` — Vercel Blob read/write token
3. Open `index.html` and start creating.

> Never commit real keys. Keep them only in your hosting provider's
> environment settings.

## Author

Built by **Nims** — websites and WhatsApp automation for academies, clinics
and local businesses.
