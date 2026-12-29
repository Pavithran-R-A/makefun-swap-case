import { readdirSync, readFileSync, writeFileSync } from "fs";
const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const swapped = text.replace(/[a-z]/gi, (c) => String.fromCharCode(c.charCodeAt(0) ^ 32));
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), swapped);
