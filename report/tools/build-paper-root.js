const fs = require("node:fs");
const path = require("node:path");
const {
  findBranchWorktree,
  isUsableWorktree,
  reportDir,
} = require("./report-worktree");

const worktree = findBranchWorktree("paper");
if (!isUsableWorktree(worktree)) {
  throw new Error("Create the paper worktree first: git worktree add report/paper-publish paper");
}

const sourceDir = path.join(reportDir, "paper");
const posterSource = path.join(reportDir, "poster");
const posterOutput = path.join(worktree.path, "poster");
const pdf = "web-resilience-public-paper.pdf";
const files = [
  ["landing.html", "index.html"],
  [pdf, pdf],
];

for (const [source] of files) {
  fs.accessSync(path.join(sourceDir, source), fs.constants.R_OK);
}
fs.accessSync(path.join(posterSource, "index.html"), fs.constants.R_OK);

// Prepare the complete poster before replacing the generated directory.
const stagingDir = fs.mkdtempSync(path.join(worktree.path, ".poster-build-"));
const stagedPoster = path.join(stagingDir, "poster");
try {
  fs.cpSync(posterSource, stagedPoster, { recursive: true });
  fs.rmSync(posterOutput, { recursive: true, force: true });
  fs.renameSync(stagedPoster, posterOutput);
} finally {
  fs.rmSync(stagingDir, { recursive: true, force: true });
}

for (const [source, output] of files) {
  fs.copyFileSync(path.join(sourceDir, source), path.join(worktree.path, output));
}
console.log(`Built paper landing page, PDF, and poster in ${worktree.path}`);
