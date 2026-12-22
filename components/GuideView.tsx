"use client";

import { useState } from "react";
import type { Topic, GuideSection, SvgDiagram } from "@/lib/types";
import { Inline, Markdown } from "./Markdown";
import { AskAI } from "./AskAI";
import { getExtras } from "@/lib/extras";
import { useStore } from "@/lib/store";

function Diagram({ d }: { d: SvgDiagram }) {
  return (
    <figure className="my-3">
      <div className="diagram" dangerouslySetInnerHTML={{ __html: d.svg }} />
      <figcaption className="text-xs text-ink-soft mt-1 text-center"><Inline text={d.caption} /></figcaption>
    </figure>
  );
}

function Section({ s, topicTitle }: { s: GuideSection; topicTitle: string }) {
  const [revealed, setRevealed] = useState(false);

  function readAloud() {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    const plain = `${s.heading}. ${s.body.replace(/[*#`>-]/g, " ").replace(/&/g, " and ")}`;
    window.speechSynthesis.cancel();
    const voices = window.speechSynthesis.getVoices() || [];
    const best =
      voices.find((v) => /Sonia|Libby|Natural|Neural|Google UK English Female|Serena|Ava/i.test(v.name)) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en-gb")) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en"));
    const u = new SpeechSynthesisUtterance(plain);
    if (best) {
      u.voice = best;
      u.lang = best.lang;
    } else {
      u.lang = "en-GB";
    }
    u.rate = 0.96;
    u.pitch = 1.02;
    window.speechSynthesis.speak(u);
  }

  return (
    <section className="card p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-black"><Inline text={s.heading} /></h3>
        <button onClick={readAloud} className="chip shrink-0" title="Read aloud">
          🔊 Listen
        </button>
      </div>

      {s.discovery && (
        <div className="my-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3">
          <div className="text-xs font-bold tone-amber mb-1">🧩 Try this first</div>
          <Markdown text={s.discovery.problem} />
          {!revealed ? (
            <button className="btn btn-ghost text-sm mt-2" onClick={() => setRevealed(true)}>
              I&apos;ve had a think — reveal the idea
            </button>
          ) : (
            <div className="mt-2 border-t border-amber-500/20 pt-2">
              <Markdown text={s.discovery.idea} />
            </div>
          )}
        </div>
      )}

      <Markdown text={s.body} />

      {s.diagrams?.map((d, i) => <Diagram key={i} d={d} />)}

      {s.whyItWorks && (
        <div className="my-3 rounded-xl border border-sky-500/35 bg-sky-500/10 p-3">
          <div className="text-xs font-bold tone-sky mb-1">💡 Why does this work?</div>
          <Markdown text={s.whyItWorks} />
        </div>
      )}

      {s.strategies && s.strategies.length > 0 && (
        <div className="my-3">
          <div className="text-xs font-bold text-ink-soft mb-1">🧠 How to think about it</div>
          <div className="flex flex-wrap gap-1.5">
            {s.strategies.map((st, i) => (
              <span key={i} className="chip">
                <Inline text={st} />
              </span>
            ))}
          </div>
        </div>
      )}

      {s.keyPoints && s.keyPoints.length > 0 && (
        <div className="mt-3 rounded-xl bg-bg-soft border border-line p-3">
          <div className="text-xs font-bold text-ink-soft mb-1">Key points</div>
          <ul className="list-disc ml-5 text-sm space-y-1">
            {s.keyPoints.map((k, i) => (
              <li key={i}><Inline text={k} /></li>
            ))}
          </ul>
        </div>
      )}

      {s.thinkDeeper && (
        <div className="text-sm text-ink-soft mt-3 italic"><Markdown text={`🤔 Think deeper: ${s.thinkDeeper}`} /></div>
      )}

      <div className="mt-3">
        <AskAI context={`${topicTitle} — ${s.heading}`} compact />
      </div>
    </section>
  );
}

export function GuideView({
  topic,
  onOpenInteractive,
  onOpenWatch,
  onOpenMemory,
}: {
  topic: Topic;
  onOpenInteractive?: () => void;
  onOpenWatch?: () => void;
  onOpenMemory?: () => void;
}) {
  const { markGuideRead, isGuideRead } = useStore();
  const extras = getExtras(topic.id);
  const read = isGuideRead(topic.id);

  return (
    <div className="space-y-4">
      {extras?.hook && (
        <div className="card p-4 border-amber-500/35">
          <div className="text-sm">
            <span className="font-bold tone-amber">Hook: </span>
            <Inline text={extras.hook} />
          </div>
        </div>
      )}

      <p className="text-ink-soft"><Inline text={topic.intro} /></p>

      <div className="grid sm:grid-cols-2 gap-3">
        {onOpenWatch && (
          <button
            onClick={onOpenWatch}
            className="card p-4 w-full text-left border-indigo-500/35 hover:-translate-y-0.5 transition flex items-center gap-3"
          >
            <span className="text-2xl">🎬</span>
            <span>
              <span className="font-bold block">Watch Lesson &amp; Sitcom TV</span>
              <span className="text-xs text-ink-soft">
                Play the narrated 60fps Studio Masterclass or the Cartoon Sitcom episode (+⭐ stars).
              </span>
            </span>
          </button>
        )}

        {onOpenInteractive && (
          <button
            onClick={onOpenInteractive}
            className="card p-4 w-full text-left border-sky-500/35 hover:-translate-y-0.5 transition flex items-center gap-3"
          >
            <span className="text-2xl">🔬</span>
            <span>
              <span className="font-bold block">Explore Interactive Lab</span>
              <span className="text-xs text-ink-soft">
                Change variables in real time and watch the scientific model respond.
              </span>
            </span>
          </button>
        )}
      </div>

      {onOpenMemory && (
        <button
          onClick={onOpenMemory}
          className="card p-3.5 w-full text-left border-emerald-500/35 hover:-translate-y-0.5 transition flex items-center justify-between gap-3"
        >
          <span className="flex items-center gap-3">
            <span className="text-xl">🧠</span>
            <span>
              <span className="font-bold text-sm block">Memory Hooks &amp; Examiner Pitfalls</span>
              <span className="text-xs text-ink-soft">
                High-yield mnemonics and &ldquo;Never Write This → Write This Instead&rdquo; mark-scheme traps.
              </span>
            </span>
          </span>
          <span className="chip shrink-0">Open →</span>
        </button>
      )}

      {topic.guide.map((s, i) => (
        <Section key={i} s={s} topicTitle={topic.title} />
      ))}

      {extras?.didYouKnow && extras.didYouKnow.length > 0 && (
        <section className="card p-5">
          <h3 className="text-lg font-black mb-2">🌟 Did you know?</h3>
          <ul className="space-y-2">
            {extras.didYouKnow.map((d, i) => (
              <li key={i} className="text-sm rounded-lg bg-bg-soft border border-line p-3">
                <Inline text={d} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {extras?.experiments && extras.experiments.length > 0 && (
        <section className="card p-5">
          <h3 className="text-lg font-black mb-3">🧪 Experiments (read the safety note first)</h3>
          <div className="space-y-3">
            {extras.experiments.map((ex, i) => (
              <details key={i} className="rounded-xl bg-bg-soft border border-line p-3">
                <summary className="font-bold cursor-pointer">{ex.title}</summary>
                <div className="mt-2 text-sm space-y-2">
                  <div>
                    <span className="font-semibold">You need: </span>
                    {ex.materials.join(", ")}
                  </div>
                  <ol className="list-decimal ml-5 space-y-1">
                    {ex.steps.map((st, j) => (
                      <li key={j}><Inline text={st} /></li>
                    ))}
                  </ol>
                  <p className="text-ink-soft">
                    <span className="font-semibold">The science: </span>
                    <Inline text={ex.science} />
                  </p>
                  {ex.safety && <p className="tone-rose text-xs font-semibold">⚠️ {ex.safety}</p>}
                </div>
              </details>
            ))}
          </div>
        </section>
      )}

      {extras?.bonusDiagrams?.map((d, i) => (
        <div key={i} className="card p-4">
          <Diagram d={d} />
        </div>
      ))}

      <div className="card p-4 flex items-center justify-between gap-3">
        <div>
          <div className="font-bold">{read ? "Guide completed ✓" : "Finished reading?"}</div>
          <div className="text-xs text-ink-soft">
            {read ? "You earned a star for this guide." : "Mark as read to earn a star."}
          </div>
        </div>
        <button
          className={`btn ${read ? "btn-ghost" : "btn-primary"}`}
          onClick={() => markGuideRead(topic.id)}
          disabled={read}
        >
          {read ? "Done" : "Mark as read ⭐"}
        </button>
      </div>
    </div>
  );
}
