import { createHash } from "node:crypto";
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const version = "0.1.0";
const releaseDir = "artifacts/release";
const archiveBase = `${releaseDir}/melbourne-commute-optimiser-${version}`;
const archive = `${archiveBase}.zip`;
mkdirSync(releaseDir, { recursive: true });

const excludes = [
  "node_modules/*",
  ".git/*",
  ".next/*",
  "artifacts/release/*",
  "test-results/*",
  "playwright-report/*",
  "coverage/*"
];

const zip = spawnSync("zip", ["-qr", archive, ".", "-x", ...excludes], {
  stdio: "pipe"
});

if (zip.status !== 0) {
  const tar = spawnSync(
    "tar",
    [
      "-czf",
      `${archiveBase}.tar.gz`,
      "--exclude=node_modules",
      "--exclude=.git",
      "--exclude=.next",
      "--exclude=artifacts/release",
      "--exclude=test-results",
      "--exclude=playwright-report",
      "--exclude=coverage",
      "."
    ],
    {
      stdio: "pipe"
    }
  );
  if (tar.status !== 0) {
    console.error("Unable to create zip or tar.gz release archive.");
    process.exit(1);
  }
  const bytes = readFileSync(`${archiveBase}.tar.gz`);
  writeFileSync(
    `${archiveBase}.tar.gz.sha256`,
    `${createHash("sha256").update(bytes).digest("hex")}  melbourne-commute-optimiser-${version}.tar.gz\n`
  );
  console.log(`${archiveBase}.tar.gz`);
} else {
  const bytes = readFileSync(archive);
  writeFileSync(
    `${archive}.sha256`,
    `${createHash("sha256").update(bytes).digest("hex")}  melbourne-commute-optimiser-${version}.zip\n`
  );
  console.log(archive);
}

function tree(dir: string, depth = 0): string[] {
  if (depth > 2) return [];
  return readdirSync(dir)
    .filter((item) => !["node_modules", ".git", ".next", "artifacts"].includes(item))
    .flatMap((item) => {
      const path = join(dir, item);
      const prefix = `${"  ".repeat(depth)}- ${item}${statSync(path).isDirectory() ? "/" : ""}`;
      return statSync(path).isDirectory() ? [prefix, ...tree(path, depth + 1)] : [prefix];
    });
}

writeFileSync("artifacts/verification/repository-tree.txt", tree(".").join("\n"));
