import { writeFileSync, mkdirSync } from "node:fs";

// One line: the deadline that did not expire.
const line =
  "Your session expired two minutes before the deadline. Please log in again — the deadline, sadly, did not expire.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
