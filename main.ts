import { writeFileSync, mkdirSync } from "node:fs";

// One line: the session expired, the deadline did not — the login loop as the punchline.
const line =
  "Your session expired two minutes before the deadline. Please log in again — the deadline, sadly, did not expire.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
