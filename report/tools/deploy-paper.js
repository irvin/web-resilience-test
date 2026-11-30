const { execFileSync } = require("node:child_process");
const {
  findBranchWorktree,
  isUsableWorktree,
  repoDir,
} = require("./report-worktree");

const paperRef = "refs/heads/paper";
const outputs = ["index.html", "web-resilience-public-paper.pdf", "poster"];

function git(cwd, ...args) {
  return execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
}

function runGit(cwd, ...args) {
  execFileSync("git", args, { cwd, stdio: "inherit" });
}

function deploy() {
  const worktree = findBranchWorktree("paper");
  if (!isUsableWorktree(worktree)) {
    throw new Error("Check out the paper branch in a separate Git worktree first.");
  }
  const cwd = worktree.path;
  const status = ["status", "--porcelain", "--untracked-files=all"];
  if (git(repoDir, ...status, "--ignored=matching", "--", "report/paper", "report/poster")) {
    throw new Error("Commit or remove local changes in report/paper and report/poster before publishing.");
  }
  if (git(cwd, ...status) || git(cwd, ...status, "--ignored=matching", "--", ...outputs)) {
    throw new Error("The paper worktree must be clean before publishing.");
  }

  const remotes = git(repoDir, "remote").split(/\r?\n/);
  const trackingRemote = git(repoDir, "for-each-ref", "--format=%(upstream:remotename)", paperRef);
  const remote = process.env.PAPER_REMOTE || trackingRemote ||
    (remotes.length === 1 ? remotes[0] : "");
  if (!remote || !remotes.includes(remote)) {
    throw new Error("Set PAPER_REMOTE to the Git remote hosting the paper branch.");
  }
  runGit(cwd, "fetch", "--no-tags", "--", remote, paperRef);
  const remoteTip = git(cwd, "rev-parse", "FETCH_HEAD");
  const localTip = git(cwd, "rev-parse", "HEAD");
  if (git(cwd, "merge-base", localTip, remoteTip) !== localTip) {
    throw new Error("The local paper branch has unpublished or divergent commits. Inspect them before publishing.");
  }
  if (remoteTip !== localTip) {
    runGit(cwd, "merge", "--ff-only", remoteTip);
  }

  execFileSync(process.execPath, [require.resolve("./build-paper-root")], {
    cwd: repoDir,
    stdio: "inherit",
  });
  if (!git(cwd, ...status, "--", ...outputs)) {
    console.log("No paper changes to publish.");
    return;
  }

  runGit(cwd, "add", "-A", "--", ...outputs);
  runGit(cwd, "commit", "-m", "Update paper site", "--", ...outputs);
  runGit(cwd, "-c", "push.followTags=false", "push", "--", remote, `${paperRef}:${paperRef}`);
}

try {
  deploy();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
