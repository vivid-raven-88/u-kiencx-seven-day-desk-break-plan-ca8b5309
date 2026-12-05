// Seven-Day Desk-Break Plan — writes the plan text to entry.txt.
// Gate: UTF-8 text, 1-1000 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const plan = `7-Day Desk Breaks: 5 min/day, no equipment, timer on. Gentle; stop if it hurts.
Day 1 Mon 10:30 Neck/shoulders: ear-to-shoulder tilt 20s/side (no pulling), shoulder rolls x10/way, blade squeezes 5s x6.
Day 2 Tue 11:00 Eyes/posture: look 6m away 20s, slow blinks x10, chin tucks x8 (glide head back), chest opener (hands on desk behind) 30s.
Day 3 Wed 15:00 Wrists: prayer stretch (palms together) 20s, arm straight, pull fingers back gently 20s/side, wrist circles x8/way.
Day 4 Thu 14:00 (post-lunch) Hips/back: hip-flexor stretch holding desk 30s/side, glute squeezes 5s x8, seated figure-4 (ankle on knee) 20s/side.
Day 5 Fri 16:00 Breath/spine: breath in 4, out 6, x6; seated cat-cow x8 slow; side bend 15s/side.
Day 6 Sat 10:00 Wake-up: march on spot 60s, calf raises x12 (hold desk), small arm circles 20s/way, stand tall, feet flat, chin level, 30s.
Day 7 Sun anytime Reset: redo favourite day, fix setup (screen eye-level, elbows 90°, feet flat), end with 6 slow breaths (in 4, out 6).`;

// Self-checks against the gate and the brief, one assertion per cap.
const chars = [...plan].length; // code points, as the gate counts
if (chars < 1) throw new Error("plan is empty; gate needs at least 1 character");
if (chars > 1000) {
  throw new Error(`plan is ${chars} characters; gate allows at most 1000`);
}
for (let day = 1; day <= 7; day++) {
  const line = plan.split("\n").find((l) => l.startsWith(`Day ${day} `));
  if (!line) throw new Error(`plan is missing Day ${day}`);
  if (!/\d{1,2}:\d{2}|anytime/.test(line)) {
    throw new Error(`Day ${day} names no time of day`);
  }
}
// The brief requires stretches, eye rest, posture work and a breathing reset.
for (const beat of ["stretch", "look 6m away", "posture", "breath"]) {
  if (!plan.toLowerCase().includes(beat)) {
    throw new Error(`plan is missing the brief's "${beat}" element`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), plan + "\n", "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
