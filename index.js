import { readFileSync } from "node:fs";
import "./server.js";

const { dependencies } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url)));
const loaded = [];
for (const name of Object.keys(dependencies)) { await import(name); loaded.push(name); }
console.log("proof app: version 3, packages loaded: " + loaded.join(", "));
