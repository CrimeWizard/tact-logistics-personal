import fs from "node:fs";
import path from "node:path";

const VALID_OPACITIES = new Set([
  "0", "5", "10", "15", "20", "25", "30", "35", "40", "45", "50",
  "55", "60", "65", "70", "75", "80", "85", "90", "95", "100",
]);

const OPACITY_TOKEN_RE =
  /\b(?:bg|text|border|ring|outline|from|via|to|shadow|divide|fill|stroke)-[a-zA-Z0-9\-\[\],()%]+?\/(\d+)\b/g;

// Fractional position utilities like slide-in-from-left-1/2 or translate-x-1/2 are valid non-opacity tokens
const POSITION_FRACTION_RE = /(?:left|right|top|bottom|x|y|w|h)-\d+\/\d+$/;

function walk(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, results);
    } else if (/\.(jsx?|tsx?|css)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

const root = path.resolve(process.cwd(), "src");
const files = walk(root);
const errors = [];

for (const file of files) {
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, index) => {
    for (const match of line.matchAll(OPACITY_TOKEN_RE)) {
      const token = match[0];
      const opacity = match[1];
      if (POSITION_FRACTION_RE.test(token)) continue;
      if (!VALID_OPACITIES.has(opacity)) {
        errors.push(`${path.relative(process.cwd(), file)}:${index + 1} -> invalid Tailwind v3 opacity class "${token}"`);
      }
    }
  });
}

if (errors.length > 0) {
  console.error(`Found ${errors.length} invalid Tailwind CSS v3 opacity token(s):`);
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(`Tailwind v3 token check passed (${files.length} files scanned, 0 invalid opacity classes).`);
