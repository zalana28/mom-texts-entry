// Caps-lock confession plus the family-group accident, in one text.
// Revised after a read-aloud pass: taxes beat a grocery list for stakes.
import * as fs from "node:fs";

const line: string = "HONEY HOW DO I STOP THIS THING FROM CAPITALIZING MY THOUGHTS. ALSO I SENT OUR TAXES TO THE FAMILY GROUP";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n", "utf8");
