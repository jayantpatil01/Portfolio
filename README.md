# Jayant Patil — Full-Stack Developer Portfolio

A production-ready, editorial-style developer portfolio and CMS built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **MySQL**, and **Sequelize ORM**.

## Features

- **Push-Reveal Hero Experience**: GSAP + ScrollTrigger editorial hero with `prefers-reduced-motion` support and layered warm atmospheric gradients.
- **Dual-Audience Positioning**: Tailored for both recruiters (experience timeline, skills, resume) and freelance clients (services, process, contact conversion).
- **Dynamic Case Studies**: Dedicated `/projects/[slug]` routes with architecture overview, key features, and tech stack.
- **Full-Stack Backend**: MySQL + Sequelize ORM with versioned migrations, seeders, Zod validation, rate limiting, and Nodemailer notifications.
- **Protected Admin Dashboard**: JWT-authenticated CMS at `/admin/login` and `/admin/dashboard` to manage projects, skills, experience, services, messages, and site settings.

## Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env` and fill in your MySQL credentials and `JWT_SECRET`.

3. **Run database migrations & seeders**:
   ```bash
   npm run db:migrate
   npm run db:seed
   ```

4. **Start development server**:
   ```bash
   npm run dev
   ```

5. **Run tests & production build**:
   ```bash
   npm test
   npm run lint
   npm run build
   ```

## Fonts

Place `NeueMontreal-Regular.woff2`, `NeueMontreal-Medium.woff2`, and `NeueMontreal-SemiBold.woff2` in `public/fonts/`. If unavailable, the site gracefully falls back to `Plus Jakarta Sans`.

## API Endpoints

- `GET /api/projects`, `POST /api/projects` (Admin)
- `GET /api/projects/[slug]`, `PATCH /api/projects/[id]` (Admin), `DELETE /api/projects/[id]` (Admin)
- `GET /api/experience`, `POST /api/experience` (Admin), `PATCH /api/experience/[id]` (Admin), `DELETE /api/experience/[id]` (Admin)
- `GET /api/skills`, `POST /api/skills` (Admin), `PATCH /api/skills/[id]` (Admin), `DELETE /api/skills/[id]` (Admin)
- `GET /api/services`, `POST /api/services` (Admin), `PATCH /api/services/[id]` (Admin), `DELETE /api/services/[id]` (Admin)
- `POST /api/contact` (Public, rate-limited), `GET /api/contact` (Admin), `PATCH /api/contact/[id]` (Admin), `DELETE /api/contact/[id]` (Admin)
- `GET /api/settings`, `PATCH /api/settings` (Admin)
