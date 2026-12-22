import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { getQuestion } from "@/lib/content";
import { clientId, takeDailyAllowance, throttle } from "@/lib/server/ratelimit";
import type { QA } from "@/lib/types";
import {
  MAX_STUDENT_ANSWER_CHARS,
  validateAiMarkResponse,
  type AiMarkSchemePoint,
} from "@/lib/aiMark";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const MODEL = process.env.AI_MARK_MODEL || "claude-sonnet-5-5";
const PER_IP_DAILY_LIMIT = 60;
const PER_APP_DAILY_LIMIT = 3000;

const SYSTEM = `You are a strict, fair Edexcel IGCSE Science examiner (4BI1 / 4CH1 / 4PH1) marking a student's written answer against an official mark scheme.

Rules:
- Evaluate EACH mark-scheme point independently and in order.
- Award a point ONLY if the student's answer clearly makes that scientific point.
- Accept valid equivalent wording, correct scientific synonyms, and minor spelling/grammar slips.
- Mark points often show just ONE example of a right answer ("e.g.", "such as", or a single named case). When the question is open ("give two", "any three", "suggest", "describe a way"), award the point for ANY correct answer or valid method that does the same job, even if it is not the example listed. Each mark needs a different idea: never credit the same idea twice.
- Calculations: accept ANY correct method. A correct final answer (with its unit, if a point asks for one) also earns the method points that lead to it, unless the question says the working must be shown ("show that", "show your working", "prove") or the student's own working contradicts it. If the final answer is wrong, still award every correct step, and don't penalise the same slip twice.
- Give NO credit for vague, hand-waving, circular, off-topic, or contradictory answers. If a student states a point and then contradicts it, do NOT award that point.
- Never award more marks than the question's maximum marks.
- Keep each point's "reason" short (5–15 words) and specific to what the student wrote or missed.
- Write "feedback" as 1 or 2 short, friendly, encouraging sentences suitable for a 14–16 year old explaining what was right and what was missing for full marks. Use British spelling.
- Respond with ONLY valid JSON (no markdown fences, no prose outside the JSON object) matching this exact shape:
{"awarded":0,"points":[{"point":"...","awarded":false,"reason":"..."}],"verdict":"none","feedback":"..."}
where "verdict" is "full" if awarded == marks, "partial" if 0 < awarded < marks, or "none" if awarded == 0.`;

function sanitizeMarkScheme(raw: unknown): AiMarkSchemePoint[] {
  if (!Array.isArray(raw)) return [];
  const out: AiMarkSchemePoint[] = [];
  for (const item of raw.slice(0, 30)) {
    if (typeof item === "string" && item.trim()) {
      out.push({ point: item.trim().slice(0, 400) });
    } else if (item && typeof item === "object" && typeof (item as { point?: unknown }).point === "string") {
      const pt = ((item as { point: string }).point).trim();
      if (!pt) continue;
      out.push({ point: pt.slice(0, 400) });
    }
  }
  return out;
}

async function checkDailyAllowance(name: string, limit: number): Promise<boolean> {
  try {
    return await takeDailyAllowance(name, limit);
  } catch {
    return throttle(`mark-fallback:${name}`, limit, 24 * 60 * 60 * 1000);
  }
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: "AI marking is not configured for this app yet.", code: "no_key" },
      { status: 503 },
    );
  }

  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const rawStudentAnswer = typeof body.studentAnswer === "string" ? body.studentAnswer : "";
  if (rawStudentAnswer.length > MAX_STUDENT_ANSWER_CHARS) {
    return NextResponse.json(
      { error: `Answer is too long (maximum ${MAX_STUDENT_ANSWER_CHARS} characters).` },
      { status: 400 },
    );
  }
  const studentAnswer = rawStudentAnswer.trim();
  if (!studentAnswer) {
    return NextResponse.json({ error: "Please write an answer before submitting." }, { status: 400 });
  }

  const questionId = typeof body.questionId === "string" ? body.questionId.trim() : "";
  const indexed = questionId ? getQuestion(questionId) : undefined;
  let question: string;
  let marks: number;
  let markScheme: AiMarkSchemePoint[];
  let modelAnswer: string;
  let subjectTag = "IGCSE Science";

  if (indexed && indexed.kind === "qa") {
    const qa = indexed.question as QA;
    question = qa.question;
    markScheme = qa.markScheme.map((pt) => ({ point: pt }));
    marks = qa.marks && qa.marks >= 1 ? qa.marks : markScheme.length;
    modelAnswer = qa.modelAnswer;
    if (indexed.subject) subjectTag = `IGCSE ${indexed.subject[0].toUpperCase()}${indexed.subject.slice(1)}`;
  } else {
    question = typeof body.question === "string" ? body.question.trim().slice(0, 1500) : "";
    const parsedMarks = typeof body.marks === "number" ? Math.round(body.marks) : 0;
    markScheme = sanitizeMarkScheme(body.markScheme);
    marks = parsedMarks >= 1 && parsedMarks <= 30 ? parsedMarks : markScheme.length;
    modelAnswer = typeof body.modelAnswer === "string" ? body.modelAnswer.trim().slice(0, 3000) : "";
  }

  if (!question || !markScheme.length || marks < 1) {
    return NextResponse.json({ error: "Missing question or mark scheme." }, { status: 400 });
  }

  const ipHash = clientId(req);
  const [ipOk, appOk] = await Promise.all([
    checkDailyAllowance(`mark-ip-${ipHash}`, PER_IP_DAILY_LIMIT),
    checkDailyAllowance("mark-app", PER_APP_DAILY_LIMIT),
  ]);
  if (!ipOk || !appOk) {
    return NextResponse.json(
      { error: "Daily AI marking limit reached.", code: "rate_limited" },
      { status: 429 },
    );
  }

  const level = typeof body.level === "string" && body.level.trim() ? body.level.trim().slice(0, 80) : subjectTag;
  const numberedScheme = markScheme.map((m, i) => `${i + 1}. ${m.point}`).join("\n");
  const userPrompt = [
    `Level / Subject: ${level}`,
    `Maximum marks: ${marks}`,
    `Question:\n${question}`,
    `Official mark scheme (${markScheme.length} points):\n${numberedScheme}`,
    modelAnswer ? `Model answer:\n${modelAnswer}` : "",
    `Student's answer:\n---\n${studentAnswer}\n---`,
    `Return ONLY the JSON object evaluating all ${markScheme.length} mark-scheme points in order.`,
  ]
    .filter(Boolean)
    .join("\n\n");

  try {
    const client = new Anthropic();
    const isClaude5 = /\bclaude-[a-z]+-[5-9]\b/.test(MODEL);
    const msg = await client.messages.create({
      model: MODEL,
      max_tokens: 3000,
      ...(isClaude5 ? { output_config: { effort: "low" as const } } : { temperature: 0 }),
      system: SYSTEM,
      messages: [{ role: "user", content: userPrompt }],
    });

    const text = msg.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text)
      .join("\n")
      .trim();

    const validated = validateAiMarkResponse(text, markScheme, marks);
    if (!validated) {
      console.error("AI mark parse failed", { model: MODEL, preview: text.slice(0, 300) });
      return NextResponse.json(
        { error: "Could not parse AI marking result.", code: "failed" },
        { status: 502 },
      );
    }

    return NextResponse.json(validated);
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) {
      console.error("AI mark rate limited", { model: MODEL, message: e.message });
      return NextResponse.json(
        { error: "AI marker is busy right now.", code: "rate_limited" },
        { status: 429 },
      );
    }
    if (e instanceof Anthropic.APIError) {
      console.error("AI mark API error", { model: MODEL, status: e.status, message: e.message });
    } else {
      console.error("AI mark unexpected error", e);
    }
    return NextResponse.json(
      { error: "AI marking failed temporarily.", code: "failed" },
      { status: 502 },
    );
  }
}
