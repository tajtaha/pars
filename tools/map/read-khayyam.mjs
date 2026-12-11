import { readFileSync } from "node:fs";
const h = readFileSync(process.env.TEMP + "/k138.html", "utf8");
const i = h.indexOf("برخیز و مخور");
console.log(h.slice(i - 400, i + 900));
