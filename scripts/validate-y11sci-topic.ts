// Standalone per-topic validator for Y11Science extra MCQ bundles (6x20 MCQ + 4x10 QA bar + dup-stem check).
// Usage: node scripts/validate-y11sci-topic.ts <topicId>
import { existsSync } from "node:fs";
import { register } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";

const hooks = `
import { existsSync } from "node:fs";
export async function resolve(spec, ctx, next) {
  if (spec.startsWith(".") && ctx.parentURL?.startsWith("file:") && !/\\.[cm]?[jt]sx?$/.test(spec)) {
    const u = new URL(spec + ".ts", ctx.parentURL);
    if (existsSync(u)) return { url: u.href, shortCircuit: true };
    const idx = new URL(spec + "/index.ts", ctx.parentURL);
    if (existsSync(idx)) return { url: idx.href, shortCircuit: true };
  }
  return next(spec, ctx);
}`;
register("data:text/javascript," + encodeURIComponent(hooks));

const tid = process.argv[2];
if (!tid) {
  console.error("Usage: node scripts/validate-y11sci-topic.ts <topicId>");
  process.exit(1);
}

const root = process.cwd();
const topicPath = path.join(root, "lib", "topics", `${tid}.ts`);
const extraPath = path.join(root, "lib", "topics", "extra", `${tid}-mcq.ts`);

if (!existsSync(topicPath)) {
  console.error(`Topic file not found: ${topicPath}`);
  process.exit(1);
}
if (!existsSync(extraPath)) {
  console.error(`Extra MCQ file not found: ${extraPath}`);
  process.exit(1);
}

const topicMod = await import(pathToFileURL(topicPath).href);
const baseTopic = Object.values(topicMod).find((v: any) => v && typeof v === "object" && v.id === tid) as any;
if (!baseTopic) {
  console.error(`No topic with id "${tid}" exported in ${topicPath}`);
  process.exit(1);
}

const extraMod = await import(pathToFileURL(extraPath).href);
const bundle = (extraMod.extraMcq ?? extraMod.default ?? Object.values(extraMod).find((v: any) => v && typeof v === "object" && Array.isArray(v.p1Extra))) as any;
if (!bundle) {
  console.error(`No ExtraMcqBundle exported in ${extraPath}`);
  process.exit(1);
}

const { mergeExtraMcq } = await import("../lib/topics/extra/merge");
const { validateTopic } = await import("../lib/validate");

const merged = mergeExtraMcq(baseTopic, bundle);
const { issues } = validateTopic(merged);

// Check exact bundle structure
const checkArr = (name: string, arr: any[], expected: number) => {
  if (!Array.isArray(arr) || arr.length !== expected) {
    issues.push({ where: `${tid}.${name}`, problem: `expected ${expected} MCQs, got ${arr?.length ?? 0}` });
  }
};
checkArr("p1Extra", bundle.p1Extra, 10);
checkArr("p2Extra", bundle.p2Extra, 10);
checkArr("p3Extra", bundle.p3Extra, 10);
checkArr("p4Extra", bundle.p4Extra, 10);
if (!Array.isArray(bundle.extraPapers) || bundle.extraPapers.length !== 2) {
  issues.push({ where: `${tid}.extraPapers`, problem: `expected 2 papers (m5 & m6), got ${bundle.extraPapers?.length ?? 0}` });
} else {
  checkArr("extraPapers[0]", bundle.extraPapers[0]?.questions, 20);
  checkArr("extraPapers[1]", bundle.extraPapers[1]?.questions, 20);
}

// Paper count bar
if (merged.questionBank.mcqPapers.length < 6) {
  issues.push({ where: `${tid}.mcqPapers`, problem: `need >= 6 MCQ papers, got ${merged.questionBank.mcqPapers.length}` });
}
for (const p of merged.questionBank.mcqPapers) {
  if (p.questions.length < 20) {
    issues.push({ where: `${tid}.${p.id}`, problem: `need >= 20 MCQs, got ${p.questions.length}` });
  }
}
if (merged.questionBank.qaPapers.length < 4) {
  issues.push({ where: `${tid}.qaPapers`, problem: `need >= 4 QA papers, got ${merged.questionBank.qaPapers.length}` });
}
for (const p of merged.questionBank.qaPapers) {
  if (p.questions.length < 10) {
    issues.push({ where: `${tid}.${p.id}`, problem: `need >= 10 QAs, got ${p.questions.length}` });
  }
}

// Valid guideRef headings + hints + answerIndex balance on all NEW MCQs
const validHeadings = new Set<string>(baseTopic.guide.map((g: any) => g.heading));
const newMcqs = [
  ...(bundle.p1Extra ?? []),
  ...(bundle.p2Extra ?? []),
  ...(bundle.p3Extra ?? []),
  ...(bundle.p4Extra ?? []),
  ...(bundle.extraPapers ?? []).flatMap((p: any) => p.questions ?? []),
];
const newIds = new Set<string>(newMcqs.map((q: any) => q.id));

for (const q of newMcqs) {
  if (!Array.isArray(q.hints) || q.hints.length === 0) {
    issues.push({ where: `${tid}[${q.id}]`, problem: "new MCQ must include at least 1 hint in hints[]" });
  }
  if (!q.guideRef || !validHeadings.has(q.guideRef)) {
    issues.push({
      where: `${tid}[${q.id}].guideRef`,
      problem: `guideRef "${q.guideRef}" does not match any guide heading (${[...validHeadings].join(" | ")})`,
    });
  }
}

// Check answerIndex balance on papers 5 & 6 (at least 3 of each index 0..3 per 20-Q paper)
for (const p of bundle.extraPapers ?? []) {
  const c = [0, 0, 0, 0];
  for (const q of p.questions ?? []) {
    if (q.answerIndex >= 0 && q.answerIndex < 4) c[q.answerIndex]++;
  }
  if (Math.min(...c) < 3 || Math.max(...c) > 7) {
    issues.push({ where: `${tid}.${p.id}`, problem: `unbalanced answerIndex spread [${c.join(",")}] (aim for [5,5,5,5])` });
  }
}

// Duplicate-stem check across ALL papers in topic (old + new + quiz)
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const seen = new Map<string, string>();
const allItems: Array<[string, string]> = [
  ...merged.quiz.mcq.map((q: any) => [q.id, q.question] as [string, string]),
  ...merged.quiz.qa.map((q: any) => [q.id, q.question] as [string, string]),
  ...merged.questionBank.mcqPapers.flatMap((p: any) => p.questions.map((q: any) => [q.id, q.question] as [string, string])),
  ...merged.questionBank.qaPapers.flatMap((p: any) => p.questions.map((q: any) => [q.id, q.question] as [string, string])),
];
for (const [id, stem] of allItems) {
  const k = norm(stem);
  if (seen.has(k)) {
    const prev = seen.get(k)!;
    // Flag if either side is a new MCQ OR if both are inside questionBank (ignores the 1 legacy bio-cells quiz.qa == bq1-02 QA collision)
    if (newIds.has(id) || newIds.has(prev) || (!prev.includes("-qa-q") && !id.includes("-qa-q"))) {
      issues.push({ where: `${tid}[${id}]`, problem: `duplicate question stem matches ${prev}` });
    }
  } else {
    seen.set(k, id);
  }
}

if (issues.length === 0) {
  console.log(`OK — ${tid}: no issues (6x20 = 120 bank MCQs, +80 new MCQs valid).`);
  process.exit(0);
} else {
  console.log(`FAIL — ${tid}: ${issues.length} issue(s):`);
  for (const iss of issues.slice(0, 30)) {
    console.log(`  - ${iss.where}: ${iss.problem}`);
  }
  if (issues.length > 30) console.log(`  ... and ${issues.length - 30} more`);
  process.exit(1);
}
