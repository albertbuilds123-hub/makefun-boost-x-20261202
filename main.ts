// Boost entrypoint for the make.fun boost-X bounty.
// Node 22, standard library only.
//
// The entry is the posts themselves: up to 4 posts on X, all from one public
// account, each quoting or replying directly to a different one of make.fun's
// newest posts, each carrying make.fun or @makefunai and a play code in its
// own words, with the make.fun post each answers liked from the same account.
// All this program does is hand the posts' addresses to the gate: it reads
// POSTS.json from the repository root, checks it names 1 to 4 X post URLs,
// and copies the file to /output/POSTS.json, where the gate reads it.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const POSTS_FILE = "POSTS.json";

function readPostUrls(): string[] {
  const path = join(BOT_DIR, POSTS_FILE);
  if (!existsSync(path)) {
    throw new Error(`missing ${POSTS_FILE} in ${BOT_DIR}`);
  }
  const data: unknown = JSON.parse(readFileSync(path, "utf8"));
  if (typeof data !== "object" || data === null) {
    throw new Error(`${POSTS_FILE} must be a JSON object with a "posts" array`);
  }
  const posts = (data as { posts?: unknown }).posts;
  if (!Array.isArray(posts) || posts.length === 0 || posts.length > 4) {
    throw new Error(`${POSTS_FILE} must name 1 to 4 posts`);
  }
  for (const url of posts) {
    if (
      typeof url !== "string" ||
      !/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(url)
    ) {
      throw new Error(`not an X post URL: ${String(url)}`);
    }
  }
  return posts as string[];
}

const urls = readPostUrls();

// The bounty ties each post to a different make.fun post and wants them all
// from one X account, so refuse a list that repeats a post or mixes accounts.
const handles = new Set(
  urls.map((u) => u.replace(/^https:\/\/(x\.com|twitter\.com)\//, "").split("/")[0]),
);
if (handles.size !== 1) {
  throw new Error(`all posts must be from one X account, got: ${[...handles].join(", ")}`);
}
if (new Set(urls).size !== urls.length) {
  throw new Error("POSTS.json names the same post twice");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, POSTS_FILE);
copyFileSync(join(BOT_DIR, POSTS_FILE), outPath);

// Round-trip check: the gate reads the copy, so confirm the copy itself
// parses back to the same list instead of trusting the copy call.
const copied = JSON.parse(readFileSync(outPath, "utf8")) as { posts?: unknown };
if (JSON.stringify(copied.posts) !== JSON.stringify(urls)) {
  throw new Error(`copied ${POSTS_FILE} does not match the entry posts`);
}
for (const url of urls) {
  console.log(`entry post: ${url}`);
}
console.log(`wrote ${outPath}`);
