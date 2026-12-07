# Beaker Breakers — Year 9 Science Sitcom Bible

## Show Premise
**Beaker Breakers** is a mockumentary comedy set in **Lab S2** (Year 9 Science Lab, Singapore (warm, accessible KS3/Year 9 explanations)). Five recurring characters — two humans and three animated subject props — turn every topic of **Year 9 Science** into a crisp, memorable, exam-accurate episode.

## Cast & Voices (Kokoro TTS)
| Key | Display Name | Voice | Role |
|---|---|---|---|
| `neel` | NEEL SHAH, 13 | `am_puck` | Year 9 lab enthusiast · Mixes up mass and weight every Monday. |
| `ms_wong` | MS WONG | `bf_emma` | Year 9 Science Teacher · Turns messy experiments into clear rules. |
| `helix` | HELIX | `af_bella` | Biology orb · Tracks cells, genetics, photosynthesis and ecology. |
| `beaker` | BEAKER | `bm_george` | Chemistry card · Balances equations, bonding and reactivity series. |
| `spark` | SPARK | `af_sky` | Physics shield · Checks forces, circuits, waves and energy transfers. |
| `narr` | Narrator | `af_heart` | Crisp documentary narrator framing scenes and transitions. |

## Editorial & Technical Rules
1. **Source of truth:** Every definition, equation, case study, quotation, or exam trap MUST come strictly from this topic's own `guide.ts` (or `lib/topics/<topic>.ts` for `Y11Science`).
2. **Arithmetic & quotations:** Every number and sign spoken aloud MUST match the displayed working; every quotation inside quotes MUST be verbatim from `guide.ts` (use `…` for omissions).
3. **Explain technical terms on first use** clearly for the target year group.
4. **No single `*` italics or backticks** in `cap` or SVG card strings (`**bold**` only). End `META["dek"]` with `— {chapters} scenes.`.
5. **Kit registration:** Set `META["kit"] = ["sitcom", "sci9"]`.

## Visual Kit (`lessons/engine/sci9.js`)
- `sci9Director(S)` — Mockumentary director (`d.add`, `d.who`, `d.shot`, `d.mood`, `d.look`, `d.lower`, `d.pop`, `d.shake`, `d.upd`).
- `sci9Title(parent, epLine)` — Cold-open / title card for **BEAKER BREAKERS**.
- `sci9Room(parent)` & `sci9StageBg(parent)` — Primary classroom/studio set and spotlight stage.
- `sci9Cast(parent, kind, o)` — Animated cast puppets (`neel, ms_wong, helix, beaker, spark`).
- `sci9Card`, `sci9Steps`, `sci9Compare`, `sci9Stamp`, `sci9QuizScene(S, o)`.
