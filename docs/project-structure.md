# Project Structure | بنية المشروع

هذا الملف يشرح **البنية الموجودة فعليًا** في المستودع، وليس بنية مستقبلية مقترحة.

## 1. Root

| Path | Responsibility |
| --- | --- |
| `package.json` | Dependencies and development scripts |
| `package-lock.json` | Locked npm dependency tree; keep it committed |
| `index.html` | HTML entry point and metadata |
| `vite.config.js` | Vite build, aliases, chunk splitting, and build-time service-worker versioning |
| `vitest.config.js` | Unit-test configuration |
| `playwright.config.js` | Browser-test configuration |
| `tailwind.config.js` | Tailwind theme and content scanning |
| `.env.example` | Names and placeholders for required frontend environment variables |
| `vercel.json` | Hosting rewrites and response headers |
| `public/` | Static files copied as-is by Vite |
| `src/` | Application source |
| `e2e/` | Playwright browser tests |
| `supabase/migrations/` | Existing Supabase SQL migrations |
| `docs/` | Maintainer and developer documentation |

## 2. Application entry and providers

The browser entry point is `src/main.jsx`. It mounts the React application and wraps it in the router and global providers.

Current provider composition:

```text
React.StrictMode
└── BrowserRouter
    └── LanguageProvider
        └── ThemeProvider
            └── AuthProvider
                └── UserDataProvider
                    └── ScrollProvider
                        └── App
```

`src/App.jsx` contains the shared application shell, global UI, and route rendering. Page-level components are loaded lazily through `src/utils/lazyRecovery.js`.

## 3. Source directories

| Directory | What belongs here | Guidance |
| --- | --- | --- |
| `src/components/` | Reusable UI and feature components | Group feature-specific components in a descriptive subfolder; keep truly shared components in `shared/` |
| `src/context/` | Cross-application React providers | Use for state that genuinely needs broad application scope |
| `src/data/` | Static curricula, categories, and sample content | Do not place credentials or user-specific records here |
| `src/hooks/` | Reusable React hooks | Hook filenames use the `use` prefix |
| `src/i18n/` | Arabic and English translation dictionaries | Keep keys semantically aligned between both locales |
| `src/pages/` | Route-level screens | One primary page per file; lazy-load through the router |
| `src/router/` | Route table and client-side route guards | Backend authorization must independently protect sensitive data |
| `src/services/` | Data-access and integration functions | Keep UI rendering out of services; centralize external API access |
| `src/test/` | Vitest unit and component tests | Name tests after the behavior or module they verify |
| `src/test-utils/` | Shared test setup, mocks, and render helpers | Do not import test mocks into production modules |
| `src/utils/` | Framework-independent helpers and domain logic | Prefer small, testable functions with explicit inputs and outputs |

## 4. Current data flow

The current frontend service layer is under `src/services/`. It is still coupled to Supabase through `src/services/supabase.js` and related service modules. Some features also use browser storage for local preferences or local-only state.

**Do not describe this repository as a Laravel-backed application yet.** The Laravel API, server-side authentication, independent database access, and migration of Supabase-dependent services must be implemented and verified as a separate backend migration.

Security-sensitive operations must be enforced by the server. React route guards are user-interface controls, not a substitute for API authorization.

## 5. Public assets and PWA

- `public/` contains icons, fonts, the web manifest, robots and sitemap files, and service-worker scripts.
- `public/boot.js` applies early language and theme preferences before React mounts.
- `public/sw-register.js` registers the service worker.
- `public/sw.js` manages the app shell and selected runtime caching rules.
- Files in `public/` are copied as-is by Vite. Vite transforms the source files under `src/`, not these public assets.

Avoid deleting or renaming public assets without checking references in `index.html`, the manifest, and the service worker.

## 6. Testing layers

| Layer | Location | Purpose |
| --- | --- | --- |
| Unit/component tests | `src/test/` | Verify isolated logic and UI behavior |
| Shared test setup | `src/test-utils/` | Configure jsdom, providers, and mocks |
| Browser E2E tests | `e2e/` | Exercise the built app through Playwright |

The current shared unit-test setup mocks Supabase. These tests do not establish that production database policies, credentials, or network integrations work. E2E tests also use controlled test flows; they are not a substitute for a production integration test.

## 7. Import and naming conventions

- Use the configured aliases (`@/`, `@components/`, `@context/`, `@hooks/`, `@pages/`, `@services/`, `@utils/`, and `@i18n/`) for clearer imports when appropriate.
- React components and page files use PascalCase.
- Hooks use `useCamelCase`.
- Services and utilities use camelCase.
- Keep feature-specific code near its feature; use `shared/` only for genuinely reusable components.
- Avoid creating another abstraction when a simple existing helper already covers the use case.

## 8. Safe cleanup rules

Before removing or moving a file:

1. Search for direct imports, dynamic imports, URL references, and string-based references.
2. Check configuration files, the service worker, the HTML entry point, and tests.
3. Confirm the file is not loaded by Vite, Vercel, or browser runtime conventions.
4. Run lint, unit tests, and a production build after the change.
5. Keep moves and behavior changes in separate commits where practical.

A file that is not imported by a React component may still be required as a public asset, a build input, a migration, or a test fixture.
