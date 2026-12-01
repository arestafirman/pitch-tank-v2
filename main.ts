import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Investors, meet the RinseMeter: a shower head that bills 40 cents a minute and cuts the water mid-shampoo, because warm showers steal mornings — 14 customers now rinse off at the office gym. $89.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
