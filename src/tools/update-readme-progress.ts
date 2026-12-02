import { readFile, writeFile } from "node:fs/promises";
import { questionBankNameSchema } from "../libs/core/content/question-bank-name.ts";
import { compileQuestionBanks } from "./compile-question-banks.ts";
import type { QuestionBankFile } from "../libs/core/content/question-bank-file.ts";

await compileQuestionBanks();

const banks = await Promise.all(
  questionBankNameSchema.options.map(async (id) => {
    const source = await readFile(
      `generated/question-banks/${id}/index.json`,
      "utf8",
    );
    const bank: QuestionBankFile = JSON.parse(source);
    const explained = bank.questions.filter((question) => {
      return question.templates.some((template) => template.explanation.trim());
    }).length;
    const templates = bank.questions.flatMap((question) => question.templates);
    return {
      name: bank.shortTitle,
      questions: bank.questions.length,
      explained,
      templates: templates.length,
      explanations: templates.filter((template) => template.explanation.trim())
        .length,
      annexes: bank.annexes.length,
    };
  }),
);
const totals = banks.reduce(
  (sum, bank) => ({
    questions: sum.questions + bank.questions,
    explained: sum.explained + bank.explained,
    templates: sum.templates + bank.templates,
    explanations: sum.explanations + bank.explanations,
    annexes: sum.annexes + bank.annexes,
  }),
  { questions: 0, explained: 0, templates: 0, explanations: 0, annexes: 0 },
);
const number = new Intl.NumberFormat("en-GB");
const coverage = new Intl.NumberFormat("en-GB", {
  style: "percent",
  maximumFractionDigits: 1,
});
const rows = [...banks, { name: "Total", ...totals }].map((bank) => [
  bank.name,
  ...[bank.questions, bank.templates, bank.explanations, bank.annexes].map(
    number.format,
  ),
  coverage.format(bank.questions ? bank.explained / bank.questions : 0),
]);
const readme = await readFile("README.md", "utf8");
const section =
  /<!-- bank-progress:start -->([\s\S]*?)<!-- bank-progress:end -->/g;
const matches = [...readme.matchAll(section)];
if (matches.length !== 1)
  throw new Error("Expected one README progress section.");
const previousReport = process.env.PROGRESS_PREVIOUS_README
  ? await readFile(process.env.PROGRESS_PREVIOUS_README, "utf8")
  : "";
const pendingHistory = [...previousReport.matchAll(section)][0]?.[1] ?? "";
const historyByDay = new Map(
  [matches[0][1], pendingHistory]
    .flatMap((block) => block.split("\n"))
    .filter((line) => /^- \d{4}-\d{2}-\d{2} · /.test(line))
    .map((line) => [line.slice(2, 12), line]),
);
const history = [...historyByDay.values()].toSorted().reverse();
const today = new Date().toISOString().slice(0, 10);
const summary = `${number.format(totals.questions)} questions · ${number.format(totals.explained)} explained · ${number.format(totals.templates)} templates · ${number.format(totals.explanations)} template explanations · ${number.format(totals.annexes)} annexes`;
const snapshots =
  history[0]?.slice(15) === summary
    ? history
    : [
        `- ${today} · ${summary}`,
        ...history.filter((line) => !line.startsWith(`- ${today} · `)),
      ];
const header = [
  "Bank",
  "Questions",
  "Templates",
  "Template explanations",
  "Annexes",
  "Questions explained",
];
const widths = header.map((label, col) =>
  Math.max(label.length, ...rows.map((row) => row[col].length)),
);
const formatRow = (row: string[]) =>
  `| ${row.map((cell, col) => cell.padEnd(widths[col])).join(" | ")} |`;
const report = [
  "<!-- bank-progress:start -->",
  "",
  `**${number.format(totals.explained)} of ${number.format(totals.questions)} questions have explanations.**`,
  "",
  formatRow(header),
  formatRow(widths.map((width) => "-".repeat(width))),
  ...rows.map(formatRow),
  "",
  "```mermaid",
  "pie",
  "    title Question explanation coverage",
  `    "With an explanation" : ${totals.explained}`,
  `    "Awaiting an explanation" : ${totals.questions - totals.explained}`,
  "```",
  "",
  "### Progress history",
  "",
  ...snapshots,
  "",
  "<!-- bank-progress:end -->",
].join("\n");
const updated = readme.replace(section, () => report);
if (updated === readme) {
  console.info("README progress is current.");
} else if (process.argv.includes("--check")) {
  console.error(
    "README progress has changed. Run pnpm progress to refresh it.",
  );
  process.exitCode = 1;
} else {
  await writeFile("README.md", updated);
  console.info("Updated README progress.");
}
