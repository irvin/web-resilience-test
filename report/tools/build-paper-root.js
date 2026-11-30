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
const pdf = "web-resilience-public-paper.pdf";
const files = [
  ["landing.html", "index.html"],
  [pdf, pdf],
];

for (const [source] of files) {
  fs.accessSync(path.join(sourceDir, source), fs.constants.R_OK);
}
for (const [source, output] of files) {
  fs.copyFileSync(path.join(sourceDir, source), path.join(worktree.path, output));
}
console.log(`Built paper landing page and PDF in ${worktree.path}`);
