import { mkdirSync, writeFileSync } from "node:fs";

const line = "The API returned a 404, so I concluded the endpoint never existed and marked the task complete.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
