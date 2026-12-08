// The Office One-Liner Open — entry program (Node 22, no dependencies, no network).
//
// CHAMPION (C2): In my exit interview, HR asked what would have made me stay, and I said, 'This conversation, six months ago.'
//   109 characters, 20 words, 1 line, 109 bytes, no trailing newline.
// RUNNER-UP (C1): The microwave beeps for a full minute after your food is done, which is the closest thing to applause anyone gets in this office.
//   129 characters, 24 words, 1 line, 129 bytes.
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
//     Final 5: C1, C2, C3, C6, C16.
//   Final (head-to-head vs C2): C2 beats C1 (a dialogue reversal the setup
//     earns beats an observation twist); C2 beats C3 (109 vs 172 bytes,
//     tighter, single spoken line); C2 beats C6 (C6's "corporate for ..."
//     explains itself, which criterion 2 warns against); C2 beats C16
//     ("frozen" is guessable once VPN + call is set up; C2's punch is not).
//   Champion C2: HR + exit interview (criterion 1, squarely office), twist
//   reframes the whole interview in four words (criterion 2), no stock
//   lines (criterion 3), 109 characters with no throat clearing
//   (criterion 4), direct quoted speech a coworker would say out loud
//   (criterion 5).
//   Runner-up C1: freshest single observation, loses only because C2's
//   twist is less predictable and more quotable around a desk.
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
  "In my exit interview, HR asked what would have made me stay, and I said, 'This conversation, six months ago.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");

// House gate, mirrored locally: UTF-8 text, 1 to 280 characters, not only
// white space. Character count is by Unicode code point, as the gate counts
// characters, not bytes. The byte length is checked too: on an exact
// win-rate tie the smaller text places first, so keeping the entry short is
// a real tie-break advantage (this entry is 109 bytes).
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`entry is ${charCount} characters, outside the 1-280 gate`);
}
const byteCount = Buffer.byteLength(ENTRY, "utf8");
if (byteCount > 280) {
  throw new Error(`entry is ${byteCount} bytes, over the 280-byte tie-break ceiling`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
