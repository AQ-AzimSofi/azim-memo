// Publish the site: node tools/deploy.mjs [--dry-run]
import { cpSync, mkdtempSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const STACK = "azim-memo";
const REGION = "ap-northeast-1";
// GitHub Actions is signed in already and has no profiles.
const PROFILE_ARGS = process.env.GITHUB_ACTIONS ? [] : ["--profile", process.env.AWS_PROFILE ?? "personal"];
// Only these files are public. The books and private notes sit in the same folders, so never replace this list with a folder upload.
const PUBLIC_FILES = [
  /^(index|404)\.html$/,
  /^engine\//,
  /^subjects\/(?!_)[^/]+\/(index\.html|(subject|macros|outline|sections)\.js|lessons\/[^/]+\.js|narration\/[^/]+\.(js|mp3)|extra\/[^/]+\.html)$/,
];
// Browsers ask again on every visit. CloudFront keeps its copy until the invalidation below.
const CACHE_CONTROL = "public, max-age=0, s-maxage=31536000";

const run = (command, args) => {
  const { status, stdout, stderr, error } = spawnSync(command, args, { cwd: root, encoding: "utf-8", maxBuffer: 1 << 26 });
  if (status !== 0) throw new Error(`${command} ${args.slice(0, 3).join(" ")} failed: ${error ?? stderr}`);
  return stdout.trim();
};
const git = (...args) => run("git", args);
const aws = (...args) => run("aws", [...args, ...PROFILE_ARGS, "--region", REGION]);

const files = git("ls-files", "-z").split("\0").filter(file => PUBLIC_FILES.some(pattern => pattern.test(file)));
if (process.argv.includes("--dry-run")) {
  console.log(files.join("\n"));
  process.exit(0);
}

git("fetch", "-q", "origin", "main");
if (git("status", "--porcelain", "--untracked-files=no")) throw new Error("There are uncommitted changes. Commit them first.");
if (git("rev-parse", "HEAD") !== git("rev-parse", "origin/main")) throw new Error("Only main as it is on GitHub can be published.");

const outputs = JSON.parse(aws("cloudformation", "describe-stacks", "--stack-name", STACK, "--query", "Stacks[0].Outputs", "--output", "json"));
const { Bucket, DistributionId, Url } = Object.fromEntries(outputs.map(({ OutputKey, OutputValue }) => [OutputKey, OutputValue]));

const staging = mkdtempSync(path.join(tmpdir(), "azim-memo-"));
try {
  files.forEach(file => cpSync(path.join(root, file), path.join(staging, file)));
  aws("s3", "sync", staging, `s3://${Bucket}`, "--delete", "--cache-control", CACHE_CONTROL, "--only-show-errors");
} finally {
  rmSync(staging, { recursive: true, force: true });
}
aws("cloudfront", "create-invalidation", "--distribution-id", DistributionId, "--paths", "/*");
console.log(`${files.length} files published at ${Url}`);
