# Lab Notes Live — Year 11 IGCSE Science Sitcom Bible

## Show Premise
**Lab Notes Live** is a mockumentary comedy set in **Lab S1** (IGCSE Triple Science Bench (Edexcel 4BI1 / 4CH1 / 4PH1), Singapore). Five recurring characters — two humans and three animated subject props — turn every topic of **Year 11 IGCSE Science** into a crisp, memorable, exam-accurate episode.

## Cast & Voices (Kokoro TTS)
| Key | Display Name | Voice | Role |
|---|---|---|---|
| `rohan` | ROHAN GUPTA, 15 | `am_puck` | Year 11 Triple Science student · Says enzymes 'die' and forgets Kelvin. |
| `dr_patel` | DR PATEL | `bf_emma` | Head of IGCSE Science · Fixes mark-scheme wording in one sentence. |
| `cell` | CELL | `af_bella` | Biology organelle orb · Guards osmosis, active site & homeostasis. |
| `mole` | MOLE | `bm_george` | Chemistry mole card · Counts 6.02×10²³, ionic lattices & equilibria. |
| `joule` | JOULE | `af_sky` | Physics energy shield · Enforces SI units, F=ma & Fleming's Left Hand. |
| `narr` | Narrator | `af_heart` | Crisp documentary narrator framing scenes and transitions. |

## Editorial & Technical Rules
1. **Source of truth:** Every definition, equation, case study, quotation, or exam trap MUST come strictly from this topic's own `guide.ts` (or `lib/topics/<topic>.ts` for `Y11Science`).
2. **Arithmetic & quotations:** Every number and sign spoken aloud MUST match the displayed working; every quotation inside quotes MUST be verbatim from `guide.ts` (use `…` for omissions).
3. **Explain technical terms on first use** clearly for the target year group.
4. **No single `*` italics or backticks** in `cap` or SVG card strings (`**bold**` only). End `META["dek"]` with `— {chapters} scenes.`.
5. **Kit registration:** Set `META["kit"] = ["sitcom", "sci11"]`.
6. **Y11Science source path:** Topic files live at `lib/topics/<topic>.ts` (not `lib/topics/<topic>/guide.ts`). Read `lib/topics/<topic>.ts` and `lib/memoryPitfalls.ts` strictly.

## Visual Kit (`lessons/engine/sci11.js`)
- `sci11Director(S)` — Mockumentary director (`d.add`, `d.who`, `d.shot`, `d.mood`, `d.look`, `d.lower`, `d.pop`, `d.shake`, `d.upd`).
- `sci11Title(parent, epLine)` — Cold-open / title card for **LAB NOTES LIVE**.
- `sci11Room(parent)` & `sci11StageBg(parent)` — Primary classroom/studio set and spotlight stage.
- `sci11Cast(parent, kind, o)` — Animated cast puppets (`rohan, dr_patel, cell, mole, joule`).
- `sci11Card`, `sci11Steps`, `sci11Compare`, `sci11Stamp`, `sci11QuizScene(S, o)`.
