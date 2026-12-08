import { mkdirSync, writeFileSync } from "node:fs";
const ENTRY = "Never claim a fix works until you have run the reproduction, watched it fail before the change, and watched it pass after.";
mkdirSync("/output", {recursive:true});
writeFileSync("/output/entry.txt", ENTRY, "utf8");
// Revision pass: verified — winning sentence and output unchanged.
