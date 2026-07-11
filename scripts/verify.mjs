import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const clientRoot = join(root, "client");
const endpoint = "https://mcp.framepony.cn/mcp";

function sha256(value) {
  return createHash("sha256").update(value).digest("hex");
}

async function walk(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(path)));
    else if (entry.isFile()) files.push(path);
  }
  return files;
}

const manifest = JSON.parse(await readFile(join(clientRoot, "manifest.json"), "utf8"));
assert.equal(manifest.version, "0.7.2");
assert.equal(manifest.distribution, "remote-client-only");
assert.equal(manifest.endpoint, endpoint);
assert.equal(manifest.requiresConfiguredRemoteMcp, true);

for (const entry of manifest.files) {
  const bytes = await readFile(join(clientRoot, entry.path));
  assert.equal(bytes.byteLength, entry.bytes, `${entry.path} byte count`);
  assert.equal(sha256(bytes), entry.sha256, `${entry.path} checksum`);
}

const sums = await readFile(join(clientRoot, "SHA256SUMS"), "utf8");
for (const line of sums.trim().split("\n")) {
  const match = line.match(/^([0-9a-f]{64})  (.+)$/);
  assert.ok(match, `invalid SHA256SUMS line: ${line}`);
  assert.equal(sha256(await readFile(join(clientRoot, match[2]))), match[1], `${match[2]} distribution checksum`);
}

const skill = await readFile(join(clientRoot, "skills/xiaoma-motion-deck/SKILL.md"), "utf8");
assert.match(skill, /^---\nname: xiaoma-motion-deck\ndescription:/);
assert.match(skill, /build_html_deck/);
assert.doesNotMatch(skill, /(?:node|python3?)\s+[^\n]*xiaoma/i);

const configs = await Promise.all([
  "codex.config.toml",
  "claude.mcp.json",
  "cursor.mcp.json",
  "gemini.settings.template.json",
].map((name) => readFile(join(clientRoot, "configs", name), "utf8")));
for (const config of configs) {
  assert.match(config, /https:\/\/mcp\.framepony\.cn\/mcp/);
  assert.match(config, /XIAOMA_HTTP_BEARER_TOKEN/);
}

const forbiddenRoots = new Set(["assets", "catalog", "mcp", "runtime", "src", "node_modules"]);
const clientEntries = await readdir(clientRoot, { withFileTypes: true });
for (const entry of clientEntries) assert.equal(forbiddenRoots.has(entry.name), false, `forbidden client payload: ${entry.name}`);

const allFiles = await walk(root);
for (const path of allFiles) {
  if (path.includes("/.git/")) continue;
  const text = await readFile(path, "utf8").catch(() => "");
  assert.doesNotMatch(text, /XIAOMA_HTTP_BEARER_TOKEN=[A-Za-z0-9_-]{16,}/, `credential-like value in ${relative(root, path)}`);
  assert.doesNotMatch(text, /\/(?:Users|home)\/[^/]+\//, `absolute local path in ${relative(root, path)}`);
}

console.log(JSON.stringify({
  ok: true,
  version: manifest.version,
  endpoint,
  manifestFiles: manifest.files.length,
  credentialIncluded: false,
  serverSourceIncluded: false,
}, null, 2));
