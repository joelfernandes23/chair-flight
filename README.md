# Chair Flight

Chair Flight is an aviation question bank for ATPL, PPL, Boeing 737 and Airbus
A320 study. Students, instructors and pilots maintain the questions and their
explanations.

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

Each template is a way of asking the same question. A question counts as
explained once any of its templates has an explanation.

[GitHub Actions](.github/workflows/progress.yml) checks the banks daily at
06:17 UTC and opens or updates a progress PR when the figures change.
Run `pnpm progress:check` to compare the README with the banks, or
`pnpm progress` to update it locally.

## Contribute an explanation

Pick a bank you know and look for `explanation: ""` in its question files.
Explain why the answer is correct and cite a source the reviewer can check.
One question is enough for a pull request. Include its ID in the description.
[Content guide](content/AGENTS.md)

## Run locally

Install Node.js 26.x and pnpm 12.9.1. Start Docker, then run:

```sh
pnpm install --frozen-lockfile
pnpm supabase:start
pnpm supabase:migrate
pnpm dev
```

The dev server compiles question-bank YAML from `content/` on startup.
Development and migrations use `.env.local`.

## Check a change

```sh
pnpm build
node src/tools/check-static-build.ts
```

The build checks formatting and types. The second command verifies the generated
public pages. Run `pnpm run preview` to view the build.
