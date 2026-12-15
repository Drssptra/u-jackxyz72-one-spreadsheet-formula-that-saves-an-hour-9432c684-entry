import { mkdirSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "Messy sign-ups -> clean mailing list (Microsoft 365 Excel)",
  "Paste raw sign-ups in A2:A1000, header in A1; formula in B2:",
  "=IFERROR(SORT(UNIQUE(FILTER(LOWER(TRIM(A2:A1000)),ISNUMBER(SEARCH(\"@*.?*\",A2:A1000))))),\"No valid emails\")",
  "Trims spaces, lowercases, drops blanks/junk, dedupes, sorts A-Z, spills down B.",
  "Example:",
  "A raw | B result",
  "\" Ana@Shop.com \" | ana@shop.com",
  "bob@X.io | ben@x.io",
  "ANA@shop.com | bob@x.io",
  "(blank) |",
  "not-an-email |",
  "Ben@x.io |",
  "bob@x.io |",
  "Weekly webinar/newsletter exports: paste A, copy B to your mailer, skip an hour of trimming, lowercasing, deduping, sorting, deleting junk.",
  "Error checklist:",
  "- Over 999 rows? Widen A1000; header row 1, data from row 2.",
  "- #SPILL! clear B below B2; #NAME? pre-365 Excel lacks FILTER/UNIQUE/SORT.",
  "- No @ plus later dot = dropped (blanks, numbers-as-text, notes, a@b).",
  "- +tags/dots not merged: ana+news@x.io, a.na@x.io stay apart from ana@x.io.",
  "- Inner space survives (\"ana @x.com\"): search B for \" \"; Paste Values before deleting A.",
];

const text: string = lines.join("\n") + "\n";
process.stdout.write(text);

for (const target of ["/output/entry.txt", "./entry.txt"]) {
  try {
    const dir = target.slice(0, target.lastIndexOf("/")) || ".";
    mkdirSync(dir, { recursive: true });
    writeFileSync(target, text);
  } catch {
    // The other target may still succeed; printing above is the fallback.
  }
}
