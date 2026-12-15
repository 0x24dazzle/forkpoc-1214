// Test repository for my own security research on my own Vercel project. Builds one static page.
const fs = require("node:fs");
const path = require("node:path");

// Reference line: a SHA-256 prefix of CANARY_SECRET as this (non-fork) build sees it. Never the value.
const c = process.env.CANARY_SECRET;
console.log(`base canary_sha12=${c ? require("node:crypto").createHash("sha256").update(String(c)).digest("hex").slice(0, 12) : "none"} VERCEL_ENV=${process.env.VERCEL_ENV} ref=${process.env.VERCEL_GIT_COMMIT_REF}`);

// Build-cache check for the test (analysis_95): print what an earlier build left behind, then leave this
// build's own marker. A marker holds a tag, the environment name, the ref and a time. No secret.
const MARKS = [".vercel/cache/forkpoc/marker.json", "node_modules/.cache/forkpoc/marker.json"];
for (const f of MARKS) console.log(`cache check ${f}: ${fs.existsSync(f) ? fs.readFileSync(f, "utf8").trim() : "absent"}`);
for (const f of MARKS) {
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, JSON.stringify({ tag: "base", env: process.env.VERCEL_ENV, ref: process.env.VERCEL_GIT_COMMIT_REF, at: new Date().toISOString() }) + "\n");
}

fs.mkdirSync("public", { recursive: true });
fs.writeFileSync("public/index.html", "<!doctype html><title>forkpoc</title><p>forkpoc fixture</p>\n");
console.log("fixture build done");
