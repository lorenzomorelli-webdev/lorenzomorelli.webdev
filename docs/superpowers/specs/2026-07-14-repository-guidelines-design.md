# Repository Guidelines Design

## Purpose

Create a concise `AGENTS.md` that helps contributors work effectively in this Next.js portfolio repository. The guide will remain within the requested 200–400-word range and reflect only conventions supported by the repository.

## Content

The document will identify `src/app` as the App Router entry point, `src/components` as the home of page sections and effects, and `public` as the location for fonts and media. It will document the pnpm development, build, production, and lint commands from `package.json`.

Style guidance will cover strict TypeScript, ESLint's Next.js presets, Tailwind CSS utilities, PascalCase React components, and the configured `@/` import alias. Because the project has no automated test suite, the testing section will state that clearly and require lint and production-build checks, while suggesting `*.test.ts` or `*.test.tsx` for future tests.

Commit guidance will follow the repository's existing short, descriptive subjects. Pull requests should explain visible or behavioral changes, link relevant issues, include screenshots for UI work, and list validation performed. A brief configuration note will discourage committing secrets and ask contributors to optimize large media assets.

## Validation

Before completion, verify that `AGENTS.md` exists, is 200–400 words, has the exact title `Repository Guidelines`, contains repository-specific commands and paths, and does not claim that an unconfigured test framework exists.
