// Entry: writes the JSON-cleanup program text for the judge.
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// JSON cleanup: keep the first record per id, sort by numeric id.
const chunks = [];
process.stdin.on("data", (chunk) => chunks.push(chunk));
process.stdin.on("end", () => {
  const records = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) firstById.set(record.id, record);
  }
  const cleaned = [...firstById.values()].sort((a, b) =>
    a.id < b.id ? -1 : a.id > b.id ? 1 : 0
  );
  process.stdout.write(JSON.stringify(cleaned));
});
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program);
