import test from "node:test";
import assert from "node:assert/strict";
import { register } from "node:module";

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

const { validateAiMarkResponse } = await import("../lib/aiMark");

const scheme = [
  { point: "Identifies the key concept accurately" },
  { point: "Applies it clearly to the scenario" },
];

test("validateAiMarkResponse parses valid JSON and preserves mark points", () => {
  const res = validateAiMarkResponse(
    JSON.stringify({
      awarded: 2,
      points: [
        { point: scheme[0].point, awarded: true, reason: "Clearly stated." },
        { point: scheme[1].point, awarded: true, reason: "Applied well." },
      ],
      verdict: "full",
      feedback: "Well done — full marks!",
    }),
    scheme,
    2,
  );
  assert.ok(res);
  assert.equal(res.awarded, 2);
  assert.equal(res.marks, 2);
  assert.equal(res.verdict, "full");
  assert.equal(res.points.length, 2);
});

test("validateAiMarkResponse strips fences and clamps over-awarded marks", () => {
  const res = validateAiMarkResponse(
    '```json\n{"awarded":99,"points":[{"point":"a","awarded":true,"reason":"ok"},{"point":"b","awarded":false,"reason":"missing"}],"verdict":"full","feedback":"Almost."}\n```',
    scheme,
    2,
  );
  assert.ok(res);
  assert.equal(res.awarded, 1);
  assert.equal(res.verdict, "partial");
  assert.equal(res.points[0].point, scheme[0].point);
  assert.equal(res.points[1].awarded, false);
});

test("validateAiMarkResponse rejects malformed JSON or non-boolean awarded", () => {
  assert.equal(validateAiMarkResponse("not json", scheme, 2), null);
  assert.equal(
    validateAiMarkResponse('{"awarded":1,"points":[{"point":"a","awarded":"yes","reason":"x"}]}', scheme, 2),
    null,
  );
});
