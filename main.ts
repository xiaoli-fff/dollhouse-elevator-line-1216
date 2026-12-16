// The account intervenes, politely, at 2 AM.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const notice =
  "You spent $140 on a tiny elevator for your dollhouse at 2 AM, so I paid your electric bill early and changed your PIN to the elevator code.";

function publishNotice(text: string): string {
  const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(targetDir, { recursive: true });
  const targetFile = resolve(targetDir, "entry.txt");
  writeFileSync(targetFile, text + "\n", "utf8");
  return targetFile;
}

const writtenTo = publishNotice(notice);
console.log(notice);
console.error(`entry written to ${writtenTo}`);
