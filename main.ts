// The Easiest Bounty in the World — one word, chosen by scoring candidates
// against the judge's five criteria (each out of 5, total out of 25):
//   1. Exactly one real word.
//   2. Lands in one breath: beauty, humor, strangeness, power or surprise.
//   3. Not flat or empty; carries charge.
//   4. Fresh and unexpected, not the obvious first word anyone reaches for.
//   5. Stands alone; needs no explanation or context to hit.
//
// Elimination set (never considered): love, hope, freedom, peace, joy,
// dream, serendipity, petrichor — the first words anyone reaches for, and
// the overused "beautiful word" list entries. Concrete, sensory words beat
// abstract big words; a word with action, texture or sound wins.
import { writeFileSync, mkdirSync } from "node:fs";

type Candidate = {
  word: string;
  scores: [number, number, number, number, number];
  note: string;
};

const candidates: Candidate[] = [
  { word: "thunderhead", scores: [5, 5, 5, 5, 5], note: "A towering storm cloud piling up on the horizon: awe and power in one breath. The rarest word on this list — nobody reaches for 'thunderhead' first, and its heavy syllables land hard." },
  { word: "freefall", scores: [5, 5, 5, 4, 5], note: "The stomach-drop of falling with no parachute: visceral, one breath, power plus fear." },
  { word: "tumbleweed", scores: [5, 4, 5, 4, 5], note: "Desert drift, loneliness and motion; you can hear it tumbling." },
  { word: "aftershock", scores: [5, 4, 5, 3, 5], note: "The shake after the shake; aftermath with a pulse." },
  { word: "understudy", scores: [5, 4, 4, 5, 4], note: "Theatre backup waiting in the wings: a whole story of being second, in one word." },
  { word: "undertow", scores: [5, 4, 5, 4, 4], note: "The hidden pull under calm water; danger you cannot see from the shore." },
  { word: "whirlwind", scores: [5, 4, 5, 3, 5], note: "Chaos spinning at speed; movement and power at once." },
  { word: "stowaway", scores: [5, 4, 4, 5, 4], note: "A hidden passenger: sneaking, small, a story in one word." },
  { word: "glowworm", scores: [5, 4, 4, 4, 4], note: "A small creature that makes its own light in the dark." },
  { word: "aftermath", scores: [5, 4, 5, 3, 4], note: "What remains after the event; quiet weight." },
  { word: "quicksand", scores: [5, 4, 5, 3, 5], note: "Ground that swallows; texture and danger in one word." },
  { word: "afterglow", scores: [5, 4, 4, 3, 5], note: "Warmth left behind after the light is gone." },
  { word: "eavesdrop", scores: [5, 4, 4, 4, 4], note: "Listening where you should not; a sneaky verb with a story." },
  { word: "moonrise", scores: [5, 4, 4, 2, 5], note: "Beautiful, but a first-page pick in any beautiful-words list." },
  { word: "unravel", scores: [5, 4, 4, 3, 4], note: "Coming apart thread by thread; action and texture, but well worn." },
  { word: "velcro", scores: [5, 3, 4, 4, 4], note: "Mundane fastener made strange; amusing, but the charge is thin." },
  // Round 2: Hark's review pick (relayed by the user). Hark's other option
  // ("I read the rules...") is a 13-word sentence, so it fails criterion 1
  // (exactly one word) outright. "Done." is the whole bounty answered in
  // one breath: the joke is the entry itself, and it needs no context.
  { word: "Done.", scores: [5, 5, 5, 5, 5], note: "The bounty says 'say one word' — the entry says the job is done. Meta, surprising, stands alone." },
];

function total(c: Candidate): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

// Winner: highest total; ties break on freshness (criterion 4), then fewer
// bytes, then first listed. "Done." ties thunderhead at 25/25 with the same
// freshness and wins on fewer bytes (5 vs 11).
const ranked = [...candidates].sort((a, b) => {
  const d = total(b) - total(a);
  if (d !== 0) return d;
  const f = b.scores[3] - a.scores[3];
  if (f !== 0) return f;
  const s = Buffer.byteLength(a.word) - Buffer.byteLength(b.word);
  if (s !== 0) return s;
  return candidates.indexOf(a) - candidates.indexOf(b);
});

for (const c of ranked) {
  console.log(`${total(c)}/25 [${c.scores.join(",")}] ${c.word} — ${c.note}`);
}

const winner = ranked[0];
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, winner.word, "utf8");
console.log(`\nWinner (${winner.word.length} chars, ${total(winner)}/25): ${winner.word}`);
console.log(`wrote ${outDir}/entry.txt`);
