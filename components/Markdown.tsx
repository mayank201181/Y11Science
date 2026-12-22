"use client";

import React from "react";
import { splitScripts, type Piece } from "@/lib/scripts";

// Markdown-lite for every piece of content text. No HTML injection: we build React nodes.
//   blank line = new paragraph · a single line break is kept (worked examples, equations)
//   "- " bullets and "1. " numbered lists, also straight after a lead-in line
//   "| a | b |" tables · "### Heading" · **bold**, *italic*, `code`

function piece(p: Piece, key: string): React.ReactNode {
  if (typeof p === "string") return p;
  const body = p.body.map((x, i) => <React.Fragment key={i}>{piece(x, `${key}-${i}`)}</React.Fragment>);
  return p.kind === "sub" ? <sub key={key}>{body}</sub> : <sup key={key}>{body}</sup>;
}

/** Ordinary words, with R_T, V_out and Hb^S set as small lowered and raised letters (lib/scripts.ts). */
function words(text: string, key: string, code = false): React.ReactNode[] {
  return splitScripts(text, code).map((p, i) => piece(p, `${key}-s${i}`));
}

/** One line of content text (an option, a hint, a mark point) without a paragraph round it. */
export function Inline({ text }: { text: string }) {
  return <>{inline(text ?? "", "t")}</>;
}

function inline(text: string, keyBase: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // **bold** may hold *italic*; a lone * with spaces round it (3 * 4) stays an asterisk.
  const regex = /(\*\*(?:[^*]|\*(?!\*)[^*]*\*)+?\*\*|\*(?![\s*])[^*]+\*|`[^`]+`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) nodes.push(...words(text.slice(last, m.index), `${keyBase}-${last}`));
    const tok = m[0];
    const key = `${keyBase}-${i++}`;
    if (tok.startsWith("**")) nodes.push(<strong key={key}>{inline(tok.slice(2, -2), key)}</strong>);
    else if (tok.startsWith("`")) nodes.push(<code key={key}>{words(tok.slice(1, -1), key, true)}</code>);
    else nodes.push(<em key={key}>{words(tok.slice(1, -1), key)}</em>);
    last = m.index + tok.length;
  }
  if (last < text.length) nodes.push(...words(text.slice(last), `${keyBase}-${last}`));
  return nodes;
}

type Kind = "ul" | "ol" | "table" | "h" | "p";
interface Run {
  kind: Kind;
  lines: string[];
  start: number;
}

const BULLET = /^\s*[-•]\s+/;
const NUMBERED = /^\s*(\d+)[.)]\s+/;
const HEADING = /^\s*#{2,4}\s+/;

/** Split one block into runs, so "Lead-in:\n- a\n- b" becomes a paragraph and then a list. */
function toRuns(block: string): Run[] {
  const runs: Run[] = [];
  for (const line of block.split("\n")) {
    const num = line.match(NUMBERED);
    const kind: Kind = /^\s*\|.*\|\s*$/.test(line) ? "table" : HEADING.test(line) ? "h" : BULLET.test(line) ? "ul" : num ? "ol" : "p";
    const text = kind === "ul" ? line.replace(BULLET, "") : kind === "ol" ? line.replace(NUMBERED, "") : kind === "h" ? line.replace(HEADING, "") : line.trim();
    const last = runs[runs.length - 1];
    if (last && last.kind === kind && kind !== "h") last.lines.push(text);
    else runs.push({ kind, lines: [text], start: num ? Number(num[1]) : 1 });
  }
  return runs;
}

const cells = (row: string) => row.replace(/^\s*\|/, "").replace(/\|\s*$/, "").split("|").map((c) => c.trim());

function Table({ rows, id }: { rows: string[]; id: string }) {
  const [head, ...body] = rows.filter((r) => !/^\s*\|(?:\s*:?-+:?\s*\|)+\s*$/.test(r)).map(cells);
  return (
    <div className="my-3 overflow-x-auto">
      <table className="w-full min-w-max border-collapse text-left text-sm">
        <thead>
          <tr>
            {head.map((c, i) => (
              <th key={i} className="border border-black/15 bg-black/5 px-2.5 py-1.5 font-bold dark:border-white/20 dark:bg-white/10">
                {inline(c, `${id}-h${i}`)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((r, ri) => (
            <tr key={ri}>
              {r.map((c, ci) => (
                <td key={ci} className="max-w-[18rem] border border-black/15 px-2.5 py-1.5 align-top whitespace-normal dark:border-white/20">
                  {inline(c, `${id}-${ri}-${ci}`)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Markdown({ text, className = "" }: { text: string; className?: string }) {
  const blocks = text.trim().split(/\n\s*\n/);
  return (
    <div className={`prose-lite ${className}`}>
      {blocks.map((block, bi) => (
        <React.Fragment key={bi}>
          {toRuns(block).map((run, ri) => {
            const key = `${bi}-${ri}`;
            if (run.kind === "table") return <Table key={key} id={key} rows={run.lines} />;
            if (run.kind === "h") return <p key={key} className="font-bold">{inline(run.lines[0], key)}</p>;
            if (run.kind === "ul" || run.kind === "ol") {
              const items = run.lines.map((l, li) => <li key={li}>{inline(l, `${key}-${li}`)}</li>);
              return run.kind === "ul" ? <ul key={key}>{items}</ul> : <ol key={key} start={run.start}>{items}</ol>;
            }
            return (
              <p key={key}>
                {run.lines.map((l, li) => (
                  <React.Fragment key={li}>
                    {li > 0 && <br />}
                    {inline(l, `${key}-${li}`)}
                  </React.Fragment>
                ))}
              </p>
            );
          })}
        </React.Fragment>
      ))}
    </div>
  );
}
