# Copilot / AI Assistant Instructions for this repository

Short, focused guidance so an AI agent can be immediately productive.

## Big picture (what this repo is)
- Small Angular 21 single-page app using standalone components and signals-based local state.
- Entrypoint: `src/main.ts` uses `bootstrapApplication(App, appConfig)` (no NgModule).
- Router is configured via `src/app/app.routes.ts` and provided in `src/app/app.config.ts`.
- Simple model layer under `src/app/model` (e.g. `todo.model.ts`, `mock-data.ts`).

## Key files to read first
- `src/main.ts` — how the app is bootstrapped.
- `src/app/app.config.ts` — where global providers (router, error handlers) are declared.
- `src/app/app.ts` and `src/app/*.html` — example of a standalone component using `signal`.
- `src/app/model/*` — canonical place for small types and mock data.
- `package.json` — scripts and dependencies (see `start`, `build`, `test`).
- `tsconfig.json` — TypeScript is in **strict** mode; fix type issues rather than loosening compiler options.

## Project-specific patterns and conventions
- Standalone components only (import them directly into TestBed or other components; no NgModule).
  - Example: `TestBed.configureTestingModule({ imports: [App] })` in `app.spec.ts`.
- Runtime bootstrap uses `ApplicationConfig` (`appConfig`) and `provideRouter(routes)` instead of `RouterModule`/NgModule import.
- Signals: local state is implemented with `signal()` from `@angular/core`. The repo also includes `@ngrx/signals` as a dependency — prefer the framework signals for small local state; add `@ngrx/signals` only if needing its specific utilities.
- Testing uses Vitest + jsdom via `ng test` (see `package.json` and `tsconfig.spec.json`). Use `TestBed` with standalone imports.
- Formatting: Prettier is configured inside `package.json` (html parser set to `angular`).

## Developer workflows (copyable commands)
- Start dev server: `npm start` (runs `ng serve`) — open `http://localhost:4200/`.
- Build production: `npm run build` (runs `ng build`). Output -> `dist/`.
- Watch build: `npm run watch`.
- Run tests: `npm test` (runs `ng test`, Vitest + jsdom).
- Use Angular CLI for code generation and installing schematics: e.g. `ng generate component my-component` or `ng add @ngrx/signals@latest`.

## Integration points & dependencies
- Angular v21 (+ CDK & Material installed). Look for Angular-specific APIs and new CLI features.
- `@ngrx/signals` is present; it's optional and was added via CLI in the terminal history.
- Testing stack: `vitest`, `jsdom` (jsdom environment matters for DOM-based tests).

## Known quirks / gotchas discovered
- `Todo.id` is declared as `string` in `src/app/model/todo.model.ts`, but `mock-data.ts` uses numeric ids (`1`) — this will break strict TypeScript checks; prefer string ids or change the type to `number` consistently.
- Because this repo uses strict TS and standalone components, tests should import components directly (no module shims).

## How to make common changes
- Add a global provider (interceptor, error handler): update `src/app/app.config.ts` and add the provider to the `providers` array.
- Add a route: update `src/app/app.routes.ts` and add a lazy/standalone component to imports where needed.
- Add a new component: `ng generate component feature/X --standalone` (or `ng generate component X` and make it standalone).
- Add state that needs sharing across features: evaluate `@ngrx/signals` utilities first; otherwise implement a small service that exposes signals.

## Tests & CI hints
- Tests use Vitest; DOM tests require `jsdom`. Keep tests fast and avoid heavy e2e frameworks unless necessary.
- Unit tests follow Angular TestBed patterns with standalone components — see `src/app/app.spec.ts` for an example.

---
If something above is unclear or you want more examples (component scaffolding, typical PR checklist, or preferred commit messages), tell me which area to expand and I will update this doc. ✅
