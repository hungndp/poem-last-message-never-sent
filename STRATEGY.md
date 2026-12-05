# Strategy — A Poem for the Last Message You Never Sent

## The poem (183 chars, 5 lines)

> Typed at 2 a.m., deleted by 2:01 —
> my thumb has learned the way back.
> Three winters it has waited in my drafts,
> still addressed to you, still unread:
> Come home. The door is unlocked.

## Design

- **One mechanism, twist last, then stop.** Four setup lines build one scene
  (typed → deleted → thumb returns → three winters in drafts), and the final
  line IS the unsent message itself — the punchline, revealed last, with
  nothing after it.
- **Brief-word removal test: passed.** Delete "drafts" / "deleted" /
  "unread" and the poem collapses — the unsent-ness is structural, not a
  label. The message could not be the punchline of any other poem.
- **Winner skeleton:** named second party ("you") + precise times (2 a.m.,
  2:01, three winters) + escalation (deleted once → thumb keeps returning →
  three winters of waiting → the door still unlocked).
- **Image that carries the feeling:** "my thumb has learned the way back"
  (the body returning to the draft) and "still addressed to you, still
  unread" (the message waiting, addressed, never delivered).

## Grade history (Tier B, one Gemini call per round, max 3)

- **Round 1 (v1, "I never stopped loving you"):** FIX-FIRST, 20/50. Gaps:
  plain-clilché punchline, action-list setup, brief stated outright.
- **Round 2 (v2, this poem):** FIX-FIRST, 28/50. Prompt fidelity 10/10,
  rhythm 8/9; remaining gaps were taste calls on the final message and the
  mid-section.
- **Round 3 (v3, draft-speaks + streaming-bill punchline):** FIX-FIRST,
  30/50. The grader reversed itself on the punchline (specific message now
  "trivializes the stakes") and named a real defect (pronoun collision:
  draft-speaker vs writer-speaker in the final line).
- **Oscillation stop (skill rule):** 3 rounds, grader moving the goalposts on
  the punchline's tone. Stopped grading, applied the brief-word test instead,
  and shipped v2: one voice, one scene, no pronoun defect, cleanest
  brief-word pass of the three versions.

## Program

`main.ts` (Node 22, no deps, no network, no model calls) renders the fixed
poem to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), validates the
1–1000-char gate before writing, and verifies the file on disk is
byte-identical to the poem. Output is deterministic: identical bytes across
runs, exit 0.
