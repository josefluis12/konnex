# Agent instructions

## Project conventions

- The Next.js application lives in `my-app/`. Make application changes there and preserve the existing project structure. Do not scaffold a second app.
- Before changing Next.js code, read and follow the nearest `AGENTS.md`. In particular, honor the framework-generated instructions in `my-app/AGENTS.md`; consult the installed Next.js documentation under `my-app/node_modules/next/dist/docs/` when dependencies are installed. Next.js APIs can change between versions, so do not rely on memory when local guidance is available.
- Use the App Router and TypeScript already configured in this project. Keep strict typing; avoid `any` and unnecessary type assertions.
- Prefer small, focused components and modules with clear names. Keep one source of truth for repeated values and avoid needless abstractions, duplicate logic, and oversized files.

## Next.js and React

- Use Server Components by default. Add `'use client'` only for components that need state, effects, event handlers, browser APIs, or client-only libraries, and keep the client boundary as small as practical.
- Use the App Router conventions for routes, layouts, loading, error, and not-found UI. Keep route-specific UI close to its route and reusable UI in a shared components area when that area is useful.
- Fetch data in the appropriate server-side layer and avoid client-side fetching when a Server Component can do the work. Follow the installed Next.js version's guidance for caching, revalidation, navigation, and mutations.
- Use the framework's supported navigation, image, font, and metadata features where appropriate. Do not add a dependency for functionality already handled well by the platform.
- Keep secrets on the server. Never expose credentials or private environment values in client components or `NEXT_PUBLIC_` variables.

## Code quality and UI

- Use Inter as the primary typeface. The root layout loads the local variable font.
- Show supplied and uploaded photos in their original colors. Do not add grayscale or other color filters unless requested.
- Make the smallest complete change that solves the request. Keep formatting and naming consistent with nearby code.
- Handle empty, loading, and error states where the user-facing flow needs them. Validate untrusted input at system boundaries and provide useful, non-sensitive error messages.
- Build accessible interfaces: use semantic HTML, label form controls, support keyboard interaction, preserve visible focus, and provide text alternatives for meaningful images.
- Style pages and components with Tailwind utility classes in JSX. Keep shared theme tokens and custom animation keyframes in the global stylesheet. Keep responsive behavior and color contrast in mind.
- Do not add dependencies, configuration, or generated files unless the task needs them.

## Verification

- For code changes, use the scripts defined in `my-app/package.json` that are relevant to the change, and report any checks that could not run. Do not claim a check passed unless it was run.
- Keep changes scoped to the requested work; do not reformat or rewrite unrelated files.
