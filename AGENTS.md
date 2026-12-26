## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Architecture

```
src/
  components/
    ui/        # shadcn/ui primitives
  hooks/       # reusable client-side hooks and state helpers
  lib/         # pure functions, data loading, formatting, constants
  types/       # shared types, interfaces, and type guards
  pages/       # thin route files only
```

- Keep `src/pages/*` thin. A page may import components, call a loader from `src/lib/`, and pass props to components. It must not contain loops, filtering, `map`, arithmetic, ternaries, or multi-step expressions in markup.
- Put reusable logic in `src/lib/`. Functions must be pure when possible, small, and individually exported.
- Put reusable client-side hooks in `src/hooks/`. Hooks must not contain page-specific copy or layout.
- Put all shared types in `src/types/`. Never redeclare a shared type inside a page or component.
- Put reusable UI in `src/components/`. Never duplicate markup across pages.
- UI primitives come from shadcn/ui in `src/components/ui/`. Add primitives through shadcn instead of hand-rolling buttons, inputs, dialogs, and similar controls. Do not introduce another component library.
- Use Phosphor icons only. Do not mix icon sets, and do not draw inline SVG icons.
- Use kebab-case for every source file and folder name (for example `burn-hero.tsx`, `use-dashboard.ts`, `usage-day.ts`). Component and type identifiers stay PascalCase. Root docs such as `README.md` and `AGENTS.md` are exempt.

### Thin page: good

```astro
---
import ProjectGrid from '../components/project-grid.astro';
import { getFeaturedProjects } from '../lib/projects';

const projects = await getFeaturedProjects();
---

<ProjectGrid projects={projects} />
```

### Thin page: bad

```astro
---
import { getProjects } from '../lib/projects';

const projects = (await getProjects()).filter((project) => project.featured);
---

<ul>
	{projects.map((project) => (
		<li>
			<a href={project.url}>{project.name.toUpperCase()}</a>
		</li>
	))}
</ul>
```

## Code Rules

- No inline comments. Do not write `//`, `/* */`, or `<!-- -->` comments in source files. The only allowed comments are TSDoc blocks on exported APIs.
- No inline logic in Astro markup. Compute derived values in `src/lib/` or the component's frontmatter and pass them as props.
- Use TypeScript strict mode. Avoid `any`; prefer explicit parameter and return types for exports.
- Use named exports. Prefer small functions with descriptive names over comments.

### No inline comments: good

```ts
const vatRate = 0.11;
const total = computeLineTotal(price, quantity, vatRate);
```

### No inline comments: bad

```ts
// calculate total
const total = price * quantity; // includes VAT
```

### No inline logic: good

```ts
/**
 * Keeps only featured projects from a project list.
 *
 * @param projects - Full list of projects.
 * @returns Projects marked as featured.
 */
export function getFeaturedProjects(projects: Project[]): Project[] {
	return projects.filter((project) => project.featured);
}
```

### No inline logic: bad

```ts
const featured = projects
	.filter((project) => project.featured)
	.map((project) => ({ ...project, name: project.name.toUpperCase() }));
```

## Principles

- DRY: Do not repeat logic, markup, or types. Extract shared pieces into `src/lib/`, `src/hooks/`, `src/types/`, or `src/components/`.
- KISS: Prefer the simplest solution that works. Avoid unnecessary abstraction, indirection, and clever code.
- SOLID: Keep modules focused on one responsibility, depend on shared abstractions, and extend behavior by adding code rather than editing many call sites.

## TSDoc

Every exported function, hook, type, interface, and constant in `src/lib/`, `src/hooks/`, and `src/types/` needs a TSDoc block. Include `@param` for each parameter and `@returns` when a value is returned. Do not use TSDoc to restate the obvious.

### TSDoc: good

```ts
/**
 * Formats a date for display in the site locale.
 *
 * @param date - Date to format.
 * @param locale - BCP 47 locale tag.
 * @returns Formatted date string.
 */
export function formatDate(date: Date, locale = 'en-US'): string {
	return new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(date);
}
```

### TSDoc: bad

```ts
// formats the date
export const fmt = (d: any) => new Intl.DateTimeFormat('en-US').format(d);
```

## Commits

- Format: `<prefix>: <subject>`
- Subject length: 3-6 words.
- Use imperative mood, lowercase, and no trailing period.
- Subject only. No body, no footer, no bullet lists.
- Allowed prefixes: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `style`, `perf`, `build`, `ci`.

### Commit: good

```
feat: add project filter grid
```

```
fix: prevent empty contact submit
```

### Commit: bad

```
feat: implement the new project filter grid component with animations and accessibility updates
```

```
feat: add project filter grid

This adds a new grid with animated cards and filters.
```

## Tooling

- Lint: `bun run lint`, auto-fix: `bun run lint:fix`
- Format: `bun run format`, verify: `bun run format:check`
- Pre-commit hook: `.husky/pre-commit` runs `lint-staged`, which runs ESLint `--fix` and Prettier on staged TypeScript, JavaScript, and Astro files, plus Prettier on JSON, CSS, Markdown, and YAML.
- Do not bypass hooks with `--no-verify`.
- Run `bun run lint` and `bun run format:check` before finishing any change.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
