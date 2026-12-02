// Sell Sunscreen to a Vampire
// (u-azazex-sell-sunscreen-to-a-vampire-77171bae)
// Writes one line to /output/entry.txt: the line that gets a vampire to buy sunscreen.
// Deterministic: the entry text is fixed. No network, no input, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Three hundred years of midnight and you've never seen a sunrise. SPF 50: finally watch one — without becoming the morning's first barbecue.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
