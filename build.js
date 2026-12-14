// Test repository for my own security research on my own Vercel project. Builds one static page.
const fs = require("node:fs");
fs.mkdirSync("public", { recursive: true });
fs.writeFileSync("public/index.html", "<!doctype html><title>forkpoc</title><p>forkpoc fixture</p>\n");
console.log("fixture build done");
