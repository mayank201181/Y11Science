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

const {
  MIC_BLOCKED_MESSAGE,
  appendSpokenText,
  cleanFinalTranscript,
  getSpeechRecognitionConstructor,
  mapSpeechError,
  shouldHideVoiceAnswer,
} = await import("../lib/speechText");

test("cleanFinalTranscript capitalises first letter and converts spoken punctuation", () => {
  assert.equal(
    cleanFinalTranscript("sound travels as vibrations full stop"),
    "Sound travels as vibrations.",
  );
  assert.equal(
    cleanFinalTranscript("in solids comma particles are close together full stop"),
    "In solids, particles are close together.",
  );
  assert.equal(
    cleanFinalTranscript("why does pitch depend on frequency question mark"),
    "Why does pitch depend on frequency?",
  );
  assert.equal(
    cleanFinalTranscript("the time period is 0.5 seconds full stop"),
    "The time period is 0.5 seconds.",
  );
});

test("appendSpokenText appends with a space and never wipes typed text", () => {
  assert.equal(appendSpokenText("", "hello world full stop"), "Hello world.");
  assert.equal(
    appendSpokenText("First sentence.", "second sentence full stop"),
    "First sentence. Second sentence.",
  );
  assert.equal(appendSpokenText("Keep typed text", "   "), "Keep typed text");
});

test("mapSpeechError returns exact blocked message and silences benign codes", () => {
  assert.equal(mapSpeechError("not-allowed"), MIC_BLOCKED_MESSAGE);
  assert.equal(mapSpeechError("service-not-allowed"), MIC_BLOCKED_MESSAGE);
  assert.equal(mapSpeechError("no-speech"), null);
  assert.equal(mapSpeechError("aborted"), null);
});

test("getSpeechRecognitionConstructor detects standard, webkit, or unsupported browsers", () => {
  class FakeSpeech {}
  assert.equal(getSpeechRecognitionConstructor({ SpeechRecognition: FakeSpeech }), FakeSpeech);
  assert.equal(getSpeechRecognitionConstructor({ webkitSpeechRecognition: FakeSpeech }), FakeSpeech);
  assert.equal(getSpeechRecognitionConstructor({}), null);
  assert.equal(getSpeechRecognitionConstructor(undefined), null);
});

test("shouldHideVoiceAnswer hides exact-spelling and numeric-only questions", () => {
  assert.equal(shouldHideVoiceAnswer({ id: "q1", question: "Explain mitosis." }), false);
  assert.equal(shouldHideVoiceAnswer({ id: "q2", exact: true }), true);
  assert.equal(shouldHideVoiceAnswer({ id: "q3", numeric: true }), true);
});
