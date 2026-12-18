import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One Line: The Worst Advice You Ever Actually Followed (make.fun, $2).
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters, one line,
// not only white space. The judge weighs, in order: on-subject (worst advice
// actually followed), genuinely funny, specific (concrete advice + damage),
// original, and punch/rhythm.
//
// Benchmark used for every draft: the advice is quoted, the consequence is
// concrete with named numbers, and the line ends on a twist. Fresh angle:
// the advice sounded wise, and the damage escalates absurdly but logically.

interface Candidate {
  line: string;
  funny: number;
  specific: number;
  original: number;
  punch: number;
  note: string;
}

const candidates: Candidate[] = [
  {
    line: "'Fake it till you make it': I faked Excel for 8 months, got promoted to train 14 people, and now I am the documentation.",
    funny: 5,
    specific: 5,
    original: 5,
    punch: 5,
    note: "Wise-sounding advice; the fake escalates logically into becoming the authority and the manual.",
  },
  {
    line: "'Fix it yourself and save money': one $9 tutorial, 4 flooded rooms, and a $2,300 plumber later, the leak is now a water feature.",
    funny: 4,
    specific: 5,
    original: 4,
    punch: 4,
    note: "Strong numbers and damage, but the DIY-flood angle is a well-worn trope.",
  },
  {
    line: "'Ask forgiveness, not permission': I borrowed Dad's truck, returned it with 1 dent, 0 gas, and a goat I now legally own.",
    funny: 5,
    specific: 4,
    original: 4,
    punch: 4,
    note: "Goat lands well, but it arrives from nowhere instead of escalating logically.",
  },
  {
    line: "'Say yes to everything': 214 yeses later I own 3 timeshares, a ferret named Greg, and a calendar that testifies against me.",
    funny: 4,
    specific: 5,
    original: 3,
    punch: 4,
    note: "Good escalation list, but the say-yes year is a familiar movie premise.",
  },
  {
    line: "'Trust your gut': my gut approved the gas-station sushi; 6 hours, 2 IV bags, and 1 apologetic nurse later, it has been demoted.",
    funny: 4,
    specific: 5,
    original: 3,
    punch: 4,
    note: "Concrete wince, but bad-sushi consequences are a common confession.",
  },
  {
    line: "'Just be yourself': I did my 12-minute kazoo bit at my sister's wedding, emptied 3 tables, and got uninvited from Christmas.",
    funny: 4,
    specific: 5,
    original: 4,
    punch: 4,
    note: "Specific and warm; the cost is social embarrassment, a softer wince.",
  },
  {
    line: "'Answer every email fast': I cleared 47 messages in one night, including my own out-of-office reply, which I then apologized to.",
    funny: 4,
    specific: 4,
    original: 4,
    punch: 3,
    note: "Meta twist is neat, but the advice itself is less universally given.",
  },
  {
    line: "'Sleep on it before you reply': I slept 3 nights, missed my own job offer, and woke up professionally unemployed.",
    funny: 3,
    specific: 4,
    original: 3,
    punch: 4,
    note: "Clean rhythm, but the damage is a single step, not an escalation.",
  },
];

function checkCandidate(c: Candidate): void {
  const line = c.line;
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("candidate is not one line: " + line);
  }
  if (line.trim().length === 0) {
    throw new Error("candidate is only white space");
  }
  if (line.length < 1 || line.length > 140) {
    throw new Error("candidate outside 1-140 characters (" + line.length + "): " + line);
  }
  if (!line.startsWith("'") || line.indexOf("':") < 2) {
    throw new Error("candidate does not quote the advice first: " + line);
  }
  if (!/[0-9]/.test(line)) {
    throw new Error("candidate names no concrete number: " + line);
  }
  if (!line.endsWith(".")) {
    throw new Error("candidate does not land on a final sentence: " + line);
  }
  for (const score of [c.funny, c.specific, c.original, c.punch]) {
    if (score < 1 || score > 5) {
      throw new Error("candidate score out of range: " + line);
    }
  }
}

for (const c of candidates) checkCandidate(c);

const total = (c: Candidate): number => c.funny + c.specific + c.original + c.punch;
const ranked = [...candidates].sort((a, b) => total(b) - total(a));
const chosen = ranked[0];

const expected =
  "'Fake it till you make it': I faked Excel for 8 months, got promoted to train 14 people, and now I am the documentation.";
if (chosen.line !== expected) {
  throw new Error("selection drifted from the reviewed winner: " + chosen.line);
}
if (total(chosen) <= total(ranked[1])) {
  throw new Error("chosen line does not beat the runner-up on the judge criteria");
}

// Write the winning line with no trailing newline: the gate counts every
// character, and a smaller text wins an exact tie.
const dirs = [process.env.MAKEFUN_OUTPUT_DIR, "/output"].filter(
  (d): d is string => typeof d === "string" && d.length > 0,
);
let writtenTo = "";
for (const dir of dirs) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(dir + "/entry.txt", chosen.line, "utf8");
    writtenTo = dir + "/entry.txt";
    break;
  } catch {
    // Try the next candidate directory.
  }
}
if (!writtenTo) {
  throw new Error("could not write entry.txt to any output directory");
}

// Read it back and verify byte-for-byte, the way the gate will see it.
const readBack = readFileSync(writtenTo, "utf8");
if (readBack !== chosen.line) {
  throw new Error("read-back does not match the chosen line");
}
const bytes = Buffer.byteLength(readBack, "utf8");
if (readBack.length < 1 || readBack.length > 140 || readBack.trim().length === 0) {
  throw new Error("written entry fails the gate length check");
}
if (readBack.includes("\n") || readBack.includes("\r")) {
  throw new Error("written entry is not one line");
}

console.log("candidates checked: " + candidates.length);
for (const c of ranked) {
  console.log("  score " + total(c) + "/20  " + c.line.length + " chars  " + c.line);
}
console.log("chosen: " + chosen.line);
console.log("characters: " + readBack.length + " (gate: 1-140)");
console.log("bytes: " + bytes);
console.log("written to: " + writtenTo);
console.log("read-back match: yes");
console.log("PASS");
