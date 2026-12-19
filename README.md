# Al-Azhar IT Hub

A bilingual learning platform for Information Technology students at Al-Azhar University in Gaza. It brings lectures, study resources, academic planning, and practical learning tools into one responsive interface.

**[Live application](https://al-azher-it-hub.vercel.app/)** · **[GitHub repository](https://github.com/Abdullah-AL-Ghoul/al-azher-it-hub)**

## Core Features

- **Courses and lectures:** Learning content, video playback, transcripts, and related files.
- **Academic planning:** Curriculum tracking, study plans, weekly schedules, and GPA tools.
- **Study support:** Learning resources, past exams, flashcards, practice quizzes, and task tracking.
- **Student experience:** Profiles, learning progress, announcements, and notifications.
- **Administration:** Student and content management, activity records, and analytics.

The application supports Arabic and English, right-to-left and left-to-right layouts, and a responsive web experience.

## Technology

- **Frontend:** React 18, Vite 7, Tailwind CSS 3, and React Router.
- **Current backend services:** Supabase Authentication, database access, and file storage.
- **Quality:** ESLint, Prettier, Vitest, Testing Library, and Playwright.
- **Hosting:** Vercel.

## Architecture Status

The current application still relies on Supabase. The migration to a PHP/Laravel backend and an independent database is a planned project direction; it is **not implemented in this repository yet**. Do not assume that a Laravel API is available.

## Quick Start

**Requirements:** Node.js 22.12.0 (see `.nvmrc`) and npm.

```bash
git clone https://github.com/Abdullah-AL-Ghoul/al-azher-it-hub.git
cd al-azher-it-hub
npm ci
```

Create `.env.local` from `.env.example` and set the Supabase values:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
```

Start the development server:

```bash
npm run dev
```

## Quality Checks

| Command | Purpose |
| --- | --- |
| `npm run check` | ESLint, unit tests, and production build |
| `npm run test:e2e` | Playwright browser tests |
| `npm run format:check` | Check source formatting |

Install Playwright Chromium before running browser tests for the first time:

```bash
npx playwright install chromium
```

## Repository Guide

- [Project structure and architecture](docs/project-structure.md)
- [Contribution guidelines](CONTRIBUTING.md)
