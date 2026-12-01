import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// Fortune in One Breath — the one-sentence fortune a person living in
// 2026 would keep in a wallet. The wisdom is a trade: the feed, which
// promises everything and costs attention, against the person beside
// you, who is finite. It speaks to a life of screens without scolding
// — "will still be there tomorrow" is the permission to look away —
// and it stays true years later, because feeds outlast people.
// Delivery: quiet, like something folded into a wallet and found again.
const firstHalf = "The feed will still be there tomorrow;";
const secondHalf = "the person beside you might not.";
const fortune = `${firstHalf} ${secondHalf}`;

function countChars(text: string): number {
  return [...text].length;
}

function sentenceCount(text: string): number {
  return text.split(/[.!?]/).filter((part) => part.trim().length > 0).length;
}

// The gate wants 1-80 characters of UTF-8 text, one line, not only
// white space. One sentence, one line, a fortune for a reader in 2026.
function isFortune(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 80) return false;
  if (text.trim().length === 0) return false;
  if (!text.trimEnd().endsWith(".")) return false;
  if (sentenceCount(text) !== 1) return false;
  if (text.includes("\n")) return false;
  if (text.includes("  ")) return false;
  if (text.trim() !== text) return false;
  if (!text.includes("feed")) return false;
  // The fortune's trade is time: the feed endures, the person does not.
  // "tomorrow" carries the whole contrast, so it must stay in the line.
  if (!text.includes("tomorrow") || !text.includes("person")) return false;
  return true;
}

function main(): void {
  if (!isFortune(fortune)) {
    throw new Error(
      `fortune must be one line of 1-80 characters, got ${countChars(fortune)} chars and ${sentenceCount(fortune)} sentences`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }
  const destination = join(targetDir, "entry.txt");
  writeFileSync(destination, fortune, { encoding: "utf8", mode: 0o644 });
}

main();
