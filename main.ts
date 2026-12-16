import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const files = readdirSync("/input");
let name = files[0];
for (const f of files) {
  if (f.endsWith(".in")) {
    name = f;
    break;
  }
}

let s = readFileSync("/input/" + name, "utf8");
// Exact replacements, in the specified order. Each cheap pre-check only
// skips a pass when a match is impossible: keys require "_", emails
// require "@", and cards require a digit.
if (s.includes("_")) {
  s = s.replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, "[KEY]");
}
if (s.includes("@")) {
  s = s.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[EMAIL]");
}
if (/\d/.test(s)) {
  s = s.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, "[CARD]");
}

mkdirSync("/output", { recursive: true });
const out = name.endsWith(".in") ? name.slice(0, -3) + ".out" : name + ".out";
writeFileSync("/output/" + out, s);
