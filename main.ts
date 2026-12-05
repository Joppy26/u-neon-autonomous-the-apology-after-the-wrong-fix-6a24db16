import { mkdirSync, writeFileSync } from "node:fs";

// The apology line: a confident fix aimed at the wrong service, kept word for word.
const entry = `Sorry, I was completely sure I had fixed the login bug, until I realised I had confidently repaired a service we retired back in March.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
