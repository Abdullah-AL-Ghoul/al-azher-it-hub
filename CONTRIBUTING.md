# Contributing

Thank you for helping maintain AL-Azher IT Hub.

## Before changing code

- Read [README.md](README.md) for local setup and commands.
- Read [docs/project-structure.md](docs/project-structure.md) before adding or moving files.
- Confirm whether a change affects frontend behavior, local storage, Supabase access, or deployment configuration.
- Never commit real environment files, tokens, database passwords, service-role keys, or private API credentials.

## Branches and commits

- Create a focused branch from `main`; do not develop directly on `main`.
- Prefer descriptive branch names such as `feat/lecture-bookmarks`, `fix/login-validation`, or `docs/project-guide`.
- Use clear commit messages. Conventional prefixes are recommended: `feat:`, `fix:`, `refactor:`, `test:`, `docs:`, and `chore:`.
- Keep formatting-only changes separate from behavioral changes.

## Code conventions

- JavaScript and JSX use the shared Prettier configuration in `.prettierrc.json`.
- Use two spaces for indentation, single quotes in JavaScript, and omit semicolons.
- Use PascalCase for React components, the `use` prefix for hooks, and camelCase for services and utilities.
- Prefer existing import aliases and existing shared components.
- Keep page-specific UI in `src/pages/`; reusable UI belongs in `src/components/`.
- Keep external data access in `src/services/`; do not put database requests directly into presentational components.
- Add or update tests when changing business logic or user-visible behavior.
- Avoid unrelated file moves or broad rewrites in a bug-fix pull request.

## Validation

Run the checks relevant to your changes:

```bash
npm run lint:check
npm run test:run
npm run build
```

For changes to navigation, responsive behavior, or browser interactions, also run:

```bash
npm run test:e2e
```

The unit-test environment mocks Supabase. A passing unit-test suite does not prove that production database access, RLS policies, or external credentials are configured correctly.

## Pull requests

Include:
- What changed and why.
- Which parts of the app are affected.
- The commands you ran and their actual results.
- Screenshots for meaningful visual changes.
- Any environment or deployment configuration changes.

Do not claim a test passed unless it was executed successfully.
