# bodhi-ui

Shared React component library for the Bodhi platform apps (`bodhi-api-platform-fe`, `bodhi-fe`). Plain React + TypeScript, built with Vite library mode — no framework lock-in, so it drops into a Vite SPA or a Next.js app equally.

## Install (local, unpublished)

In the consuming app's `package.json`:

```json
{ "dependencies": { "bodhi-ui": "file:../bodhi-ui" } }
```

Then `npm install`. During development, run `npm run dev` in this repo (watches and rebuilds `dist/`) and re-install/reload in the consumer to pick up changes.

Import the stylesheet once, at your app root:

```ts
import 'bodhi-ui/style.css'
```

## Theming

Components are styled against a small set of CSS variables (`--bui-*`) defined in `src/styles.css`, with light values on `:root` and dark values on `.dark`. Toggle the `.dark` class on `<html>`/`<body>` the same way you already do for your own app (e.g. via `next-themes` with `attribute="class"`) — no extra wiring needed. Override any `--bui-*` variable in your own CSS to retheme.

## Components

- `Logo` — the Bodhi wordmark. `<Logo className="size-8" />`
- `PageHeader` — sticky icon + title + actions bar. Accepts `leading` (e.g. your own sidebar trigger) and `children` (right-aligned actions, e.g. your own theme toggle) so it doesn't assume any particular app shell.
- `Field` / `Input` / `Label` — `Field` composes a label, input, and error message (`<Field label="Email" error={errors.email?.message} {...register('email')} />`). Use `Input`/`Label` directly when you need a different layout (e.g. a password field with a show/hide toggle button inside it).
- `Button` — variants: `default` (gradient CTA), `outline`, `outline_sec`, `secondary`, `destructive`, `ghost`, `link`. Sizes: `default`, `sm`, `xs`, `lg`, `icon`. Supports `asChild` (via Radix `Slot`) to render as a different element, e.g. a router `Link`.

## Storybook

```bash
npm run storybook
```

Use the toolbar's theme control to preview components in light/dark.

## Scripts

- `npm run build` — typecheck, then build `dist/index.js`, `dist/index.d.ts`, `dist/style.css`
- `npm run dev` — build in watch mode
- `npm run lint` / `npm run typecheck`
