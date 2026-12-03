# IMAGE FINDER — Frontend MVP (Stage 1)

Premium black-and-gold event photo discovery SaaS starter built with Next.js 14, TypeScript and Tailwind CSS.

## Current status

This delivery is **Stage 1: frontend MVP / interactive demo**. It includes a responsive landing page, photographer dashboard, event creation preview, gallery preview, customer event/selfie consent screens, admin dashboard preview, and policy/contact starter pages.

**Demo Mode is intentional.** Authentication, database persistence, real uploads, QR generation, notifications, background processing and AI face matching are not active yet. The selfie page does not upload, store, embed or analyze an image and never fabricates matching results. The admin page is not production-protected. Do not expose real customer information or deploy it as a live service before Stage 2–5 security work.

## Requirements

- Node.js 20 LTS or newer
- npm

## Run locally

1. Extract the project folder.
2. Open a terminal in `image-finder`.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local` (frontend demo does not require credentials).
5. Run `npm run dev`.
6. Open `http://localhost:3000` on your computer or phone on the same Wi-Fi using your computer's LAN IP.

## Main routes

- `/` landing page
- `/login`, `/register` demo authentication screens
- `/dashboard` photographer overview
- `/dashboard/events`, `/dashboard/events/new`
- `/dashboard/gallery`, `/dashboard/clients`, `/dashboard/settings`
- `/admin` visual admin preview (not secured)
- `/find` customer entry
- `/event/wedding-rose` sample event
- `/event/sample/selfie` consent and selfie UI demo
- `/privacy`, `/terms`, `/contact`

## Android testing

Run the dev server on a computer connected to the same Wi-Fi. Find that computer's local IPv4 address and open `http://LOCAL_IP:3000` in Chrome on Android. For real camera access in a deployed build, use HTTPS and request camera permission only when needed. The current demo uses a file input with `capture="user"` as a mobile-friendly picker hint.

## Deployment

Deploy the Next.js frontend to Vercel after Stage 2 authorization is implemented. Set environment variables in Vercel Project Settings. Never add Supabase service-role keys or AI provider secrets to `NEXT_PUBLIC_*` variables or browser code.

## Planned architecture for subsequent stages

- Frontend: Next.js + TypeScript + Tailwind
- Identity and database: Supabase Auth + PostgreSQL + RLS
- Private media: Supabase Storage buckets with server-issued short-lived signed URLs
- Processing API: Python FastAPI
- Queue: Redis-backed worker (for example, RQ/Celery) with retries and job progress
- AI adapter: replaceable provider interface; no face matching until a provider and lawful consent workflow are configured

## Required production work before launch

1. Implement server-verified roles and deny-by-default authorization.
2. Add Supabase SQL schema, RLS policies and private storage policies.
3. Implement secure event-link access, expiry and revocation.
4. Add file validation, upload limits, malware/abuse controls and signed URL issuance.
5. Implement a privacy-reviewed consent record and deletion/retention jobs.
6. Add rate limiting, audit logs, monitoring and backups.
7. Add a real AI provider only after legal/privacy review and strict one-person, opt-in search controls.
8. Have the privacy policy, terms and biometric data handling reviewed by qualified counsel for the operating region.

## Project structure

```text
image-finder/
├── app/                 # Next.js App Router pages and global styles
│   ├── admin/
│   ├── dashboard/
│   ├── event/[id]/
│   ├── event/sample/selfie/
│   ├── find/ login/ register/
│   └── privacy/ terms/ contact/
├── components/          # Shared UI components
├── lib/                 # Demo event data
├── public/
├── docs/
├── .env.example
├── package.json
└── README.md
```
