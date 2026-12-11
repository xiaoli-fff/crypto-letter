import { mkdirSync, writeFileSync } from "node:fs";

// The letter is built from its four paragraphs so each one can be
// revised on its own; the joined text is the entry, byte for byte.
function paragraphs(): string[] {
  return [
    "Hey,",
    "I heard. That hollow feeling — checking the price again like the number might apologise — I know it. It isn't really the money that hurts. It's feeling foolish in front of yourself.",
    "Here's the one thing I wish someone had told me: the market doesn't know you exist. It didn't single you out, and it isn't keeping score. The moment you stop taking it personally, you can actually learn from it instead of just hurting from it.",
    "You're not behind. You're not foolish. You paid the same first fee everyone pays. Get some sleep — I'll still be here tomorrow, and so will you.",
  ];
}

function letter(): string {
  return paragraphs().join("\n\n");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter(), "utf8");
