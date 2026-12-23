"use client";

import { useEffect, useRef, useState } from "react";
import type { MCQ, QA } from "@/lib/types";
import { optionOrder } from "@/lib/optionOrder";
import { gradeAnswer } from "@/lib/grade";
import { MAX_STUDENT_ANSWER_CHARS, requestAiMark, type AiMarkResult } from "@/lib/aiMark";
import { useStore } from "@/lib/store";
import { shouldHideVoiceAnswer } from "@/lib/useSpeechToText";
import { Inline, Markdown } from "./Markdown";
import { VoiceAnswerButton } from "./VoiceAnswerButton";
import { PhotoAnswerButton } from "./PhotoAnswerButton";

// A timed challenge over a topic's challenge-difficulty questions. MCQs auto-mark;
// written questions are marked via /api/mark with automatic keyword fallback.
export function ChallengeMode({
  topicId,
  questions,
  seconds = 240,
}: {
  topicId: string;
  questions: (MCQ | QA)[];
  seconds?: number;
}) {
  const { recordChallenge, recordResult, progress } = useStore();
  const [started, setStarted] = useState(false);
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(seconds);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const [marking, setMarking] = useState(false);

  useEffect(() => {
    if (!started || done || marking) return;
    if (left <= 0) {
      finish(score);
      return;
    }
    const t = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, left, done, marking]);

  function finish(finalScore = score) {
    setDone(true);
    setMarking(false);
    recordChallenge(topicId, finalScore);
  }

  if (questions.length === 0) {
    return (
      <div className="card p-5 text-center text-ink-soft">
        Challenge questions for this topic are coming soon.
      </div>
    );
  }

  if (!started) {
    return (
      <div className="card p-6 text-center space-y-3">
        <div className="text-4xl">⚡</div>
        <h3 className="text-xl font-black">Challenge mode</h3>
        <p className="text-ink-soft text-sm">
          {questions.length} of the toughest questions. Beat the clock — {Math.round(seconds / 60)}{" "}
          minutes. Written answers are AI-marked against the mark scheme. Best score:{" "}
          {progress.challengeBest[topicId] || 0}.
        </p>
        <button className="btn btn-primary" onClick={() => setStarted(true)}>
          Start challenge
        </button>
      </div>
    );
  }

  if (done) {
    return (
      <div className="card p-6 text-center space-y-2">
        <div className="text-4xl">🏁</div>
        <h3 className="text-xl font-black">Challenge over</h3>
        <p className="text-ink-soft">
          You scored {score} of {questions.length}.
        </p>
        <button
          className="btn btn-ghost"
          onClick={() => {
            setStarted(false);
            setDone(false);
            setI(0);
            setLeft(seconds);
            setScore(0);
            setPicked(null);
            setMarking(false);
          }}
        >
          Try again
        </button>
      </div>
    );
  }

  const q = questions[i];
  const isMcq = "options" in q;

  function next(correct: boolean) {
    const nextScore = correct ? score + 1 : score;
    if (correct) setScore(nextScore);
    recordResult(q.id, correct, { difficulty: "challenge", hintsUsed: 0, topicId, kind: "challenge" });
    setPicked(null);
    if (i + 1 >= questions.length) finish(nextScore);
    else setI(i + 1);
  }

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <span className="chip">
          {i + 1}/{questions.length}
        </span>
        <span className={`chip ${left < 30 ? "tone-rose border-rose-500/40" : ""}`}>
          ⏱️ {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
        </span>
        <span className="chip">⭐ {score}</span>
      </div>

      <div className="card p-5">
        {!isMcq && (q as QA).marks ? (
          <div className="mb-2 flex items-center gap-2 flex-wrap">
            <span className="chip">[{(q as QA).marks} marks]</span>
          </div>
        ) : null}

        <div className="font-semibold text-lg mb-3">
          <Markdown text={q.question} />
        </div>

        {isMcq ? (
          <div className="space-y-2">
            {optionOrder(q.id, (q as MCQ).options).map((origIdx, dispIdx) => {
              const opt = (q as MCQ).options[origIdx];
              const ans = (q as MCQ).answerIndex;
              let cls = "border-line bg-bg-soft";
              if (picked !== null) {
                if (origIdx === ans) cls = "border-emerald-500 bg-emerald-500/15";
                else if (origIdx === picked) cls = "border-rose-500 bg-rose-500/15";
              }
              return (
                <button
                  key={origIdx}
                  disabled={picked !== null}
                  onClick={() => setPicked(origIdx)}
                  className={`w-full text-left px-4 py-3 rounded-xl border ${cls}`}
                >
                  <span className="font-bold mr-2">{String.fromCharCode(65 + dispIdx)}.</span>
                  <Inline text={opt} />
                </button>
              );
            })}
            {picked !== null && (
              <div className="text-sm rounded-lg bg-bg-soft border border-line p-3">
                <Inline text={(q as MCQ).explanation} />
                <div className="mt-2">
                  <button
                    className="btn btn-primary text-sm"
                    onClick={() => next(picked === (q as MCQ).answerIndex)}
                  >
                    {i + 1 >= questions.length ? "Finish challenge →" : "Next →"}
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <QaChallenge
            key={q.id}
            q={q as QA}
            isLast={i + 1 >= questions.length}
            onResult={next}
            onMarkingChange={setMarking}
          />
        )}
      </div>
    </div>
  );
}

function QaChallenge({
  q,
  isLast,
  onResult,
  onMarkingChange,
}: {
  q: QA;
  isLast: boolean;
  onResult: (c: boolean) => void;
  onMarkingChange: (marking: boolean) => void;
}) {
  const [answerText, setAnswerText] = useState("");
  const [marking, setMarking] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [aiResult, setAiResult] = useState<AiMarkResult | null>(null);
  const [verdict, setVerdict] = useState<"correct" | "partial" | "needs-work">("needs-work");
  const [fallbackNote, setFallbackNote] = useState<string | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      onMarkingChange(false);
    };
  }, [onMarkingChange]);

  const totalMarks = q.marks && q.marks >= 1 ? q.marks : q.markScheme.length;
  const fallbackGrade =
    revealed && !aiResult && answerText.trim()
      ? gradeAnswer(answerText.trim(), q.markScheme, q.question, q.modelAnswer, q.marks)
      : null;

  const overLimit = answerText.length > MAX_STUDENT_ANSWER_CHARS;
  const nearLimit = answerText.length >= Math.floor(MAX_STUDENT_ANSWER_CHARS * 0.8);

  async function submitQa() {
    if (revealed || marking || !answerText.trim() || overLimit) return;
    const trimmed = answerText.trim();
    setMarking(true);
    onMarkingChange(true);
    const res = await requestAiMark({
      questionId: q.id,
      question: q.question,
      marks: totalMarks,
      markScheme: q.markScheme.map((point) => ({ point })),
      modelAnswer: q.modelAnswer,
      studentAnswer: trimmed,
      level: "IGCSE Science",
    });
    if (!mountedRef.current) return;
    setMarking(false);
    onMarkingChange(false);

    if (res.ok) {
      const mr = res.result;
      const v: "correct" | "partial" | "needs-work" =
        mr.verdict === "full" ? "correct" : mr.verdict === "partial" ? "partial" : "needs-work";
      setAnswerText(trimmed);
      setAiResult(mr);
      setFallbackNote(null);
      setVerdict(v);
      setRevealed(true);
      return;
    }

    const grade = gradeAnswer(trimmed, q.markScheme, q.question, q.modelAnswer, q.marks);
    const note =
      res.code === "rate_limited"
        ? "Marked automatically by keywords (daily AI marking limit reached)."
        : "Marked automatically by keywords.";
    setAnswerText(trimmed);
    setAiResult(null);
    setFallbackNote(note);
    setVerdict(grade.verdict);
    setRevealed(true);
  }

  const scoreCls =
    aiResult?.verdict === "full" || verdict === "correct"
      ? "border-emerald-500/40 bg-emerald-500/10"
      : aiResult?.verdict === "partial" || verdict === "partial"
        ? "border-amber-500/40 bg-amber-500/10"
        : "border-rose-500/40 bg-rose-500/10";
  const scoreEmoji =
    aiResult?.verdict === "full" || verdict === "correct"
      ? "✅"
      : aiResult?.verdict === "partial" || verdict === "partial"
        ? "🟡"
        : "🔴";

  return (
    <div className="space-y-3">
      <textarea
        className="input min-h-[7rem]"
        placeholder="Write your answer here, then click Mark my answer…"
        aria-label="Your written answer"
        value={answerText}
        onChange={(e) => setAnswerText(e.target.value)}
        disabled={revealed || marking}
      />
      {!revealed && (
        <PhotoAnswerButton
          value={answerText}
          onText={setAnswerText}
          question={q.question}
          disabled={marking}
          resetKey={q.id}
        >
          <VoiceAnswerButton
            value={answerText}
            onText={setAnswerText}
            disabled={marking}
            hidden={shouldHideVoiceAnswer(q)}
            resetKey={q.id}
          />
        </PhotoAnswerButton>
      )}
      {!revealed && answerText.length > 0 && (
        <p
          role={overLimit ? "alert" : undefined}
          aria-live={nearLimit ? "polite" : undefined}
          className={`text-right text-xs ${
            overLimit ? "font-bold tone-rose" : nearLimit ? "font-semibold tone-amber" : "text-ink-soft"
          }`}
        >
          {overLimit
            ? `${answerText.length.toLocaleString()} / ${MAX_STUDENT_ANSWER_CHARS.toLocaleString()} characters — ${(answerText.length - MAX_STUDENT_ANSWER_CHARS).toLocaleString()} over the limit (shorten before submitting)`
            : nearLimit
              ? `${answerText.length.toLocaleString()} / ${MAX_STUDENT_ANSWER_CHARS.toLocaleString()} characters (approaching limit)`
              : `${answerText.length.toLocaleString()} / ${MAX_STUDENT_ANSWER_CHARS.toLocaleString()} characters`}
        </p>
      )}

      {!revealed ? (
        <div className="space-y-2">
          <button
            className="btn btn-primary"
            disabled={marking || !answerText.trim() || overLimit}
            onClick={submitQa}
          >
            {marking ? "Marking…" : "Mark my answer"}
          </button>
          {marking && (
            <div
              role="status"
              aria-live="polite"
              className="flex items-center gap-2 rounded-xl border border-line bg-bg-soft px-3 py-2 text-sm text-ink-soft"
            >
              <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-line border-t-indigo-500" />
              <span>Marking…</span>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {aiResult ? (
            <>
              <div className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3.5 ${scoreCls}`}>
                <span className="font-bold">
                  {scoreEmoji} Score: {aiResult.awarded} / {aiResult.marks}{" "}
                  {aiResult.marks === 1 ? "mark" : "marks"}
                </span>
                <span className="chip text-xs">AI marked</span>
              </div>

              <div className="rounded-xl bg-bg-soft border border-line p-3.5">
                <div className="text-xs font-bold text-ink-soft mb-2">Mark scheme</div>
                <ul className="space-y-2 text-sm">
                  {aiResult.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-label={pt.awarded ? "Awarded" : "Not awarded"}
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          pt.awarded ? "bg-emerald-500/20 text-emerald-600" : "bg-line text-ink-soft"
                        }`}
                      >
                        {pt.awarded ? "✓" : "✕"}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className={pt.awarded ? "font-semibold" : "text-ink-soft"}><Inline text={pt.point} /></div>
                        <p className="mt-0.5 text-xs text-ink-soft"><Inline text={pt.reason} /></p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-bg-soft border border-line p-3.5 text-sm">
                <div className="text-xs font-bold text-ink-soft mb-1">Feedback</div>
                <p><Inline text={aiResult.feedback} /></p>
              </div>
            </>
          ) : (
            <>
              <div className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3.5 ${scoreCls}`}>
                <span className="font-bold">
                  {scoreEmoji} Score: {fallbackGrade ? Math.min(totalMarks, fallbackGrade.matched.length) : 0} /{" "}
                  {totalMarks} {totalMarks === 1 ? "mark" : "marks"}
                </span>
                <span className="chip text-xs">Keyword fallback</span>
              </div>
              {fallbackNote && <p className="text-xs text-ink-soft">{fallbackNote}</p>}
              <div className="rounded-xl bg-bg-soft border border-line p-3.5">
                <div className="text-xs font-bold text-ink-soft mb-2">Mark scheme</div>
                <ul className="space-y-2 text-sm">
                  {q.markScheme.map((m, idx) => {
                    const hit = fallbackGrade?.matched.includes(m) ?? false;
                    return (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-label={hit ? "Matched" : "Not matched"}
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            hit ? "bg-emerald-500/20 text-emerald-600" : "bg-line text-ink-soft"
                          }`}
                        >
                          {hit ? "✓" : "✕"}
                        </span>
                        <span className={hit ? "font-semibold" : "text-ink-soft"}><Inline text={m} /></span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </>
          )}

          <div className="rounded-xl bg-bg-soft border border-line p-3.5">
            <div className="text-xs font-bold text-ink-soft mb-1">Model answer</div>
            <Markdown text={q.modelAnswer} className="text-sm" />
          </div>

          {q.solutions?.map((sol, idx) => (
            <div key={idx} className="rounded-xl bg-bg-soft border border-line p-3">
              <div className="text-xs font-bold text-ink-soft mb-1">{sol.label}</div>
              <ol className="list-decimal ml-5 text-sm space-y-1">
                {sol.steps.map((s, j) => (
                  <li key={j}><Inline text={s} /></li>
                ))}
              </ol>
            </div>
          ))}

          {q.commonError && <p className="text-sm tone-rose">⚠️ Common error: <Inline text={q.commonError} /></p>}

          <div>
            <button className="btn btn-primary text-sm" onClick={() => onResult(verdict === "correct")}>
              {isLast ? "Finish challenge →" : "Next →"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
