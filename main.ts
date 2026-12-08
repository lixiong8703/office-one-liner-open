// The Office One-Liner Open — entry program (Node 22, no dependencies, no network).
//
// CHAMPION (C1): The microwave beeps for a full minute after your food is done, which is the closest thing to applause anyone gets in this office.
//   129 characters, 24 words, 1 line, 129 bytes, no trailing newline.
// RUNNER-UP (C2): In my exit interview, HR asked what would have made me stay, and I said, 'This conversation, six months ago.'
//   109 characters, 20 words, 1 line, 109 bytes.
//
// ELIMINATION TOURNAMENT — 17 candidates, judged in the judge brief's own
// order (1 office-rootedness, 2 earned twist, 3 freshness, 4 tightness,
// 5 coworker voice). Character/word counts measured by script, never by eye.
//   Round 1 (criterion 1, office-rootedness): cut C15 (lift stops at every
//     floor — any building, not work-specific). 16 remain.
//   Round 2 (criterion 2, earned twist): cut C5 (no-agenda sync — punchline
//     is the first thing anyone would say), C9 (fire drill single file —
//     visible from the setup), C11 (open plan — "pretending not to hear
//     calls" is the predictable direction). 13 remain.
//   Round 3 (criterion 3, freshness): cut C4 (IT ticket — turns on the
//     stock phrase "working as intended"). 12 remain.
//   Round 4 (criterion 4, tightness): cut C14 (intern spreadsheet — 27
//     words, loosest tail; the punch lands on silence, not a verbal twist).
//     11 remain.
//   Round 5 (criterion 5, coworker voice): cut C10 (bathroom/org chart —
//     reads written, not spoken) and C12 (spacebar — "everything else
//     pretends to work" is an aphorism, not break-room speech). 9 remain:
//     C1, C2, C3, C6, C7, C8, C13, C16, C17.
//   Round 6 (semifinals, full criteria in order):
//     C1 beats C17 (applause twist fresher than the fridge-label genre);
//     C2 beats C8 (dialogue twist sharper than "without knowing his name");
//     C3 beats C13 (the $4 vs $4,000 contrast is more concrete);
//     C6 beats C7 ("read every email and reply to none" more quotable).
//     C16 took the bye: after the four semifinal pairings were set, C16
//     was the one candidate left unpaired, so it advanced to the Final 5
//     without a semifinal bout. The bye carried no advantage — C16 entered
//     the final and lost to the champion there.
//     Final 5: C1, C2, C3, C6, C16.
//   Final (head-to-head vs C1; re-run in R4 after R3 found the original
//     "C2's punch is not guessable" claim unproven):
//     C1 beats C2 — predictability, criterion 2's own test ("not a
//     punchline anyone could see coming"). C2's turn is "too late": HR
//     asks what would have made the speaker stay, and the answer is that
//     the conversation should have happened six months ago. That is the
//     single most foreseeable exit-interview direction; the only surprise
//     is wording-level (the conversation itself is the answer), not
//     direction-level. C1's turn is not foreseeable from its setup:
//     nothing in "the microwave beeps for a full minute" points at
//     applause — the beep reframed as the office's only applause is an
//     observation, not a template. C2 wins the later criteria (tighter,
//     109 vs 129 characters; direct quoted speech vs narration), but the
//     brief decides on the first differing criterion unless a later one
//     differs by much more, and a 20-character gap is not much more.
//     C1 beats C3 (129 vs 172 bytes, tighter; the applause line is the
//     fresher single observation); C1 beats C6 (C6's "corporate for ..."
//     explains itself, which criterion 2 warns against); C1 beats C16
//     ("frozen" is guessable once VPN + call is set up; C1's applause
//     reframing is not).
//   Champion C1: office microwave (criterion 1, squarely office), a
//   beep reframed as applause — a twist the setup earns without
//   telegraphing its direction (criterion 2), no stock lines
//   (criterion 3), 129 characters with no throat clearing
//   (criterion 4), plain break-room observation a coworker would say
//   out loud (criterion 5).
//   Runner-up C2: sharpest dialogue reversal, loses only because its
//   "too late" direction is the most predictable exit-interview turn,
//   which criterion 2 penalises; it stays runner-up on tightness
//   (109 characters) and quoted speech.
// Avoided angles: standing-desk raise (office-joke-off), reply-all
//   unsubscribe thread (office-joke-off-2), and all angles in the first 50
//   API submission titles (yogurt job security, Dave's mug, 4:58 quick
//   question, 15-minute standup, coffee-machine campfire, second monitor on
//   resignation morning, fish reheated at 11:58, plant promoted, printer
//   jammed, Wi-Fi password, Dave reply-all thanks, wellness webinar).
// Full candidate list with script-measured counts: repo/candidates.md.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "The microwave beeps for a full minute after your food is done, which is the closest thing to applause anyone gets in this office.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");

// House gate, mirrored locally: UTF-8 text, 1 to 280 characters, not only
// white space. Character count is by Unicode code point, as the gate counts
// characters, not bytes. Byte length is NOT a gate: on an exact win-rate
// tie the smaller text places first, so keeping the entry short is a real
// tie-break advantage (this entry is 129 bytes) — but a byte check would
// wrongly reject a non-ASCII entry inside the 1–280 character gate, so no
// byte ceiling is enforced here (R4 fix for the over-strict check).
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`entry is ${charCount} characters, outside the 1-280 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
