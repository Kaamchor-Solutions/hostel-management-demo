# HostelOS: hostel management dashboard demo

One dashboard for a college's hostels: QR attendance at the gate, food menus, complaints,
yearly fees, and public hostel reviews. Every name and number in it is invented.

**Live demo:** https://kaamchor-solutions.github.io/hostel-management-demo/

![HostelOS dashboard for a college admin: student count, attendance, fees collected, hostel rating, and the live QR attendance list](docs/media/dashboard.png)

![A partner PG's public review page with occupancy, yearly fees, and verified student reviews](docs/media/hostel-page.png)

## What you can try

- **Switch roles** with the pills at the top: College Admin, Warden, PG Owner, Student.
  Each role sees only its own hostels, students, and pages.
- **Try a Scan** on the home or Attendance page: a student turns Present and the
  "sent to college" log updates.
- **Hostel Reviews**: a public page per hostel with ratings from verified students,
  occupancy, and yearly fees.
- **Fees**: yearly and instalment payments, with the share matched automatically.
- **Student View**: the student's phone screen with their QR code, timetable, food menu,
  complaints, and fees.

A short guide opens on your first visit; the **Guide** button in the header opens it again.

## Run it locally

Needs Node 22 or later.

```sh
npm ci
npm run dev            # http://localhost:3000
```

To check the static site exactly as GitHub Pages serves it, under `/hostel-management-demo/`:

```sh
npm run build:pages    # static export into out/
npm run preview        # http://127.0.0.1:4317/hostel-management-demo/
```

Tests:

```sh
npx playwright install chromium   # once
npm run lint
npm run typecheck
npm test               # builds for Pages, checks out/, then opens three pages in Chromium
```

## What is invented

Everything. The hostels, students, wardens, PG owners, reviews, fees, attendance, and the
"college software" log all live in `data/index.ts` and are made up. Hostel pictures are
drawn with CSS and avatars are initials; the site loads no photos, faces, or fonts from
other servers.

## What this demo does not do

- No backend, database, or login. Role switching is a button, not access control.
- No real QR scanning. "Try a Scan" marks the next absent student present.
- No payments, receipts, or bank matching; the fee figures are fixed.
- No link to any real college system. The "College Connected" badge and sync log are
  part of the story, not a working integration.
- Changes you make (a scan, a complaint status) reset when you reload.

## What a real engagement adds

- **Real data connections**: the college's student list, the hostel gate scanners, the
  fee ledger and bank statements, and the college's own software, so attendance and fees
  update by themselves.
- **Permissions**: real sign-in, with wardens, PG owners, and students each limited to
  their own hostels and records, and a person who approves changes before they go out.
- **Audit trail**: who scanned, changed, approved, or replied, and when, kept so a
  complaint or a fee dispute can be traced afterwards.

## Tech

Next.js 16 (App Router, static export), Tailwind CSS 4, Framer Motion, Recharts, and the
Geist font bundled from npm. Tests use Node's test runner and Playwright.

## Licence

MIT. See [LICENSE](LICENSE).

## Who builds this

Built by [Kaamchor](https://bekaamchor.com/?utm_source=github&utm_medium=readme&utm_campaign=hostel-management-demo),
a small team that connects the tools a business already uses to AI, with a person keeping the
final say. If this looks like a problem you have,
[book a free 30-minute call](https://bekaamchor.com/contact?utm_source=github&utm_medium=readme&utm_campaign=hostel-management-demo)
or write to [hello@bekaamchor.com](mailto:hello@bekaamchor.com).
More: [demos](https://github.com/Kaamchor-Solutions/demos) ·
[all Kaamchor repos](https://github.com/Kaamchor-Solutions).
