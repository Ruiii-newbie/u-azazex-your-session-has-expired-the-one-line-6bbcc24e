import { writeFileSync, mkdirSync } from "node:fs";

// One line: the cruelest irony — the session expired while the user was
// reading the instructions on how to keep their session from expiring.
// Setup and punchline are the same act; the sting lands on the final word.
const line =
  "My session expired while I was reading the instructions on how to keep my session from expiring.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
