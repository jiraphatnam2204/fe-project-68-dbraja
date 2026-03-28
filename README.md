# Online Job Fair Registration

Frontend web app for a Job Fair platform where users can browse participating companies, book interview slots, and manage registrations.

Live demo: https://fe-project-68-dbraja.vercel.app

## Features

- Credentials-based authentication with NextAuth.
- Company listing and company detail pages.
- Booking flow with date selection and validation.
- My Bookings page for viewing, editing, and cancelling registrations.
- Admin-only statistics page for registration insights.
- Responsive UI built with Tailwind CSS and selected MUI components.

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- NextAuth.js (JWT session strategy)
- Tailwind CSS 4
- MUI (Material UI)
- Jest + Testing Library (unit/integration test setup)
- Cypress (E2E testing)

## Prerequisites

- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm
- A running backend API for auth, companies, and registrations

## Getting Started

1. Clone the repository.

```bash
git clone <your-repo-url>
cd fe-project-68-dbraja
```

2. Install dependencies.

```bash
npm install
```

3. Create a `.env.local` file in the project root.

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_random_secret
BACKEND_URL=http://localhost:5000
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
```

Notes:

- The app reads backend endpoint from `NEXT_PUBLIC_BACKEND_URL` first, then falls back to `BACKEND_URL`.
- In production, set `NEXTAUTH_URL` to your deployed frontend URL.

4. Run the development server.

```bash
npm run dev
```

Open http://localhost:3000

## Environment Variables

| Variable                  | Required    | Description                                          |
| ------------------------- | ----------- | ---------------------------------------------------- |
| `NEXTAUTH_URL`            | Yes         | Public URL of this frontend app.                     |
| `NEXTAUTH_SECRET`         | Yes         | Secret used by NextAuth for signing/encryption.      |
| `BACKEND_URL`             | Recommended | Backend API base URL (server-side fallback).         |
| `NEXT_PUBLIC_BACKEND_URL` | Recommended | Backend API base URL accessible in client-side code. |

## Available Scripts

- `npm run dev` - Start development server (Turbopack).
- `npm run build` - Build production bundle.
- `npm run start` - Run production server.
- `npm run lint` - Run ESLint.
- `npm run test` - Run Jest tests.
- `npm run test:watch` - Run Jest in watch mode.
- `npm run cypress` - Open Cypress test runner.
- `npm run e2e` - Start app and run Cypress tests.

## Main Routes

- `/` - Landing page.
- `/company` - Company listing.
- `/company/[id]` - Company details.
- `/company/[id]/book` - Registration page for selected company.
- `/my-bookings` - Auth-required page for user registrations.
- `/admin/stats` - Admin-only statistics page.
- `/register` - User registration page.
- `/api/auth/[...nextauth]` - NextAuth API route.

## Project Structure

```text
src/
    app/
        admin/stats/
        api/auth/[...nextauth]/
        company/
        my-bookings/
        register/
    components/
    config/
    libs/
    providers/
    types/
```

## Authentication and Authorization

- Sign-in uses NextAuth Credentials Provider.
- Session data is stored in JWT and includes user role and backend token.
- `/my-bookings` requires authenticated users.
- `/admin/stats` requires users with role `admin`.

## Testing

- Unit/integration tests: Jest + Testing Library.
- End-to-end tests: Cypress.

Example commands:

```bash
npm run test
npm run e2e
```

## Deployment

The app is deployable on platforms like Vercel.

Production checklist:

- Set all required environment variables.
- Ensure backend API CORS allows your frontend domain.
- Verify `NEXTAUTH_URL` matches deployed URL.

[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/ZoerMYa3)
