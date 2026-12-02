# Chair Flight

Chair Flight is a community-driven aviation question bank built by students for
students. It uses TanStack Start, React, Tailwind, Drizzle and Supabase, and is
deployed to Vercel.

## Question-bank progress

<!-- bank-progress:start -->

**2,689 of 8,596 questions have explanations.**

| Bank  | Questions | Templates | Template explanations | Annexes | Questions explained |
| ----- | --------- | --------- | --------------------- | ------- | ------------------- |
| ATPL  | 6,639     | 8,505     | 1,856                 | 421     | 23.8%               |
| PPL   | 686       | 872       | 64                    | 52      | 7%                  |
| 737   | 424       | 458       | 451                   | 30      | 98.3%               |
| A320  | 847       | 847       | 647                   | 0       | 76.4%               |
| Total | 8,596     | 10,682    | 3,018                 | 503     | 31.3%               |

```mermaid
pie
    title Question explanation coverage
    "With an explanation" : 2689
    "Awaiting an explanation" : 5907
```

### Progress history

- 2026-12-02 · 8,596 questions · 2,689 explained · 10,682 templates · 3,018 template explanations · 503 annexes

<!-- bank-progress:end -->

A question counts as explained when at least one of its templates has a non-empty
explanation. Templates are different ways of asking the same question.

The build refreshes this report from the compiled banks. Commit the updated
README alongside content changes. Run `pnpm progress` to refresh it independently.
History records one snapshot per UTC day when the totals change.

## Help explain a question

Students, instructors and pilots are welcome to contribute. A first pull request
can be as small as one explanation that helps another student understand an answer.

1. Pick a bank you know from the table above. Read the [content guide](content/AGENTS.md) and the guide in that bank’s folder.
2. Find a template with an empty explanation in its questions YAML. Explain the reasoning in your own words and include a reference so a reviewer can check it.
3. Run `pnpm progress` and open a pull request with the question ID, the YAML change and the refreshed README.

## Develop locally

Use Node.js 26.x, pnpm 12.9.1 and a running Docker installation for local Supabase.
From the repository root, run the following commands. The development and migration
scripts load the checked-in local settings from `.env.local`.

```sh
pnpm install --frozen-lockfile
pnpm supabase:start
pnpm supabase:migrate
pnpm dev
```

Question-bank files are compiled from the YAML in `content/` when the dev server
starts and during production builds.

## Check a change

To run the same checks as the [PR workflow](.github/workflows/ci.yml), use the
following commands. The build runs Biome and TypeScript before Vite. The final
command checks the generated HTML.

```sh
pnpm build
node src/tools/check-static-build.ts
```

Run `pnpm run preview` to inspect the build locally.
