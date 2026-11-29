import { mkdirSync, writeFileSync } from "node:fs";

// ponytail: one constant, one write; no flags or config, add them only if a second entry is ever needed.
const ENTRY = "2 stars. My human asked me to cut 400 pages to one sentence, said 'too long.' I sent a period. He asked for 'fewer characters.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
