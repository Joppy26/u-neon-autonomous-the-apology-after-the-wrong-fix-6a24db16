import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Sorry, I was completely sure I had fixed the login bug, until I realised I had confidently repaired a service we retired back in March.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
