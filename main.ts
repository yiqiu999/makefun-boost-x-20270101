// Entry program for make.fun "Boost make.fun's newest posts on X".
// Copies POSTS.json (up to 4 X post URLs) into the output directory.
// Node 22, standard library only, no network.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(data.posts) || data.posts.length > 4) {
  throw new Error("POSTS.json must list at most 4 post URLs");
}
for (const url of data.posts) {
  if (typeof url !== "string" || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) {
    throw new Error(`Invalid X post URL: ${String(url)}`);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
console.log(`Wrote ${data.posts.length} post URL(s) to ${join(outputDir, "POSTS.json")}`);
