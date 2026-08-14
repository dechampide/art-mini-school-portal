import {execFileSync} from "node:child_process";
import {readFileSync, statSync} from "node:fs";

const tracked = execFileSync("git", ["ls-files", "-z"], {
  encoding: "utf8",
})
  .split("\0")
  .filter(Boolean);

const required = [
  ".env.example",
  ".github/dependabot.yml",
  ".github/workflows/public-release-check.yml",
  "CHANGELOG.md",
  "CONTENT_LICENSE.md",
  "CONTRIBUTING.md",
  "LICENSE",
  "NOTICE.md",
  "README.md",
  "SECURITY.md",
];
const forbiddenPrefixes = [
  ".git/",
  ".openai/hosting.json",
  "dist/",
  "node_modules/",
  "public/thumbs/",
  "public/videos/",
];
const forbiddenPaths = new Set(["public/premium-build.json"]);
const forbiddenExtensions = new Set([
  ".aac",
  ".avi",
  ".flac",
  ".m4a",
  ".mkv",
  ".mov",
  ".mp3",
  ".mp4",
  ".ogg",
  ".wav",
  ".webm",
]);
const textExtensions = new Set([
  ".css",
  ".html",
  ".js",
  ".json",
  ".md",
  ".mjs",
  ".ts",
  ".tsx",
  ".txt",
  ".yaml",
  ".yml",
]);
const sensitivePatterns = [
  ["private key", /BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY/],
  ["GitHub token", /gh[pousr]_[A-Za-z0-9_]{20,}/],
  ["OpenAI-style key", /sk-[A-Za-z0-9_-]{20,}/],
  ["Hugging Face token", /hf_[A-Za-z0-9]{20,}/],
  ["Windows user path", /[A-Za-z]:[\\/]Users[\\/][^\\/\s"']+/i],
  ["Unix user path", /\/(?:Users|home)\/[^/\s"']+/],
  ["live Sites project ID", /appgprj_[A-Za-z0-9]{16,}/],
];
const errors = [];

for (const path of required) {
  if (!tracked.includes(path)) errors.push(`missing required file: ${path}`);
}

for (const path of tracked) {
  const normalized = path.replaceAll("\\", "/");
  const lower = normalized.toLowerCase();
  if (forbiddenPaths.has(normalized)) {
    errors.push(`forbidden tracked path: ${normalized}`);
  }
  if (forbiddenPrefixes.some((prefix) => normalized.startsWith(prefix))) {
    errors.push(`forbidden tracked path: ${normalized}`);
  }
  const extension = lower.includes(".") ? lower.slice(lower.lastIndexOf(".")) : "";
  if (forbiddenExtensions.has(extension)) {
    errors.push(`forbidden media file: ${normalized}`);
  }
  const size = statSync(path).size;
  if (size > 10 * 1024 * 1024) {
    errors.push(`tracked file exceeds 10 MiB: ${normalized}`);
  }
  if (!textExtensions.has(extension) || normalized === "scripts/check-public-release.mjs") {
    continue;
  }
  const content = readFileSync(path, "utf8");
  for (const [label, pattern] of sensitivePatterns) {
    if (pattern.test(content)) errors.push(`${label} found in ${normalized}`);
  }
}

if (errors.length > 0) {
  console.error("Public release check failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Public release check passed: ${tracked.length} tracked files checked.`);
