import { writeFileSync } from "node:fs";
// One line, 120 characters. No more, no less.

const line = "Your session has expired. It is survived by 14 unsaved tabs and a password you will never remember. Please log in again.";

console.log(line);
writeFileSync("entry.txt", line + "\n");
