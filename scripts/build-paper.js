#!/usr/bin/env node

const { spawnSync } = require('node:child_process');
const { copyFileSync, mkdirSync, mkdtempSync, rmSync, symlinkSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');

const repositoryRoot = path.resolve(__dirname, '..');
const formats = {
  public: {
    directory: path.join(repositoryRoot, 'report', 'IEEE_format'),
    source: 'manuscript_public.tex',
    output: path.join(repositoryRoot, 'report', 'paper', 'web-resilience-public-paper.pdf'),
  },
};

const requestedTarget = process.argv[2] || 'public';

function buildPublicPaper({ directory, source, output }) {
  const scratch = mkdtempSync(path.join(tmpdir(), 'web-resilience-paper-'));
  try {
    const buildDirectory = path.join(scratch, 'build');
    mkdirSync(buildDirectory);
    // BibTeX runs in the output directory and follows ../manuscript/references.
    symlinkSync(path.join(repositoryRoot, 'report', 'manuscript'), path.join(scratch, 'manuscript'), 'junction');
    const build = spawnSync(
      'latexmk',
      ['-pdf', '-interaction=nonstopmode', '-halt-on-error', '-file-line-error',
        `-outdir=${buildDirectory}`, source],
      { cwd: directory, stdio: 'inherit' },
    );
    if (build.error) throw build.error;
    if (build.status !== 0) return build.status || 1;

    mkdirSync(path.dirname(output), { recursive: true });
    copyFileSync(path.join(buildDirectory, source.replace(/\.tex$/, '.pdf')), output);
    console.log(`Wrote ${path.relative(repositoryRoot, output)}`);
    return 0;
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}

function main(target) {
  const format = formats[target];
  if (!format) {
    console.error(`Unknown paper format: ${target}. Use public.`);
    process.exit(1);
  }
  console.log(`Building ${target.toUpperCase()} paper...`);
  const status = buildPublicPaper(format);
  if (status !== 0) process.exit(status);
}

main(requestedTarget);
