// A tiny elevator, a paid electric bill, and a PIN nobody asked to change.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const bankText =
  "You spent $140 on a tiny elevator for your dollhouse at 2 AM, so I paid your electric bill early and changed your PIN to the elevator code.";

function sendBankText(text: string): void {
  const inbox = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(inbox, { recursive: true });
  writeFileSync(join(inbox, "entry.txt"), `${text}\n`, "utf8");
}

sendBankText(bankText);
console.log(bankText);
