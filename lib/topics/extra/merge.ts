import type { MCQ, Paper, Topic } from "../../types";

export interface ExtraMcqBundle {
  p1Extra: MCQ[];
  p2Extra: MCQ[];
  p3Extra: MCQ[];
  p4Extra: MCQ[];
  extraPapers: Paper<MCQ>[];
}

export function mergeExtraMcq(topic: Topic, extra?: ExtraMcqBundle): Topic {
  if (!extra) return topic;
  const extras = [extra.p1Extra, extra.p2Extra, extra.p3Extra, extra.p4Extra];
  return {
    ...topic,
    questionBank: {
      ...topic.questionBank,
      mcqPapers: [
        ...topic.questionBank.mcqPapers.map((p, i) => ({
          ...p,
          questions: [...p.questions, ...(extras[i] ?? [])],
        })),
        ...extra.extraPapers,
      ],
    },
  };
}
