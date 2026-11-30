# Paper source layout

`manuscript.tex` is the canonical paper source. Edit the title, abstract, keywords, sections, tables, and figure references there.

The public web edition uses a thin wrapper at `../IEEE_format/manuscript_public.tex`, which selects the IEEE-style layout without duplicating the paper text.

Shared bibliography data lives in `references.bib`, and shared paper figures live in `figures/`.

Build the public web edition from the repository root:

```bash
npm run paper:build:public
```

This builds `../IEEE_format/manuscript_public.tex` in a temporary output directory
and updates `report/paper/web-resilience-public-paper.pdf` after a successful build.
`npm run paper:build` is an alias for this command.

With the `paper` branch checked out in a separate worktree, run
`npm run paper:build:site` from the source checkout to prepare the paper
landing page, PDF, and poster for publication. Edit the poster in
`report/poster/`; the build replaces the generated `poster/` directory
on the `paper` branch so it matches that source. The build does not commit
or push. The public poster is served at `/web/paper/poster/`.

To publish after the source changes have merged, run from the updated source
checkout:

```bash
npm run paper:deploy
```

Use a clean `paper` worktree. The command uses that branch's upstream remote,
or the only configured remote. If neither selects a remote, specify it with
`PAPER_REMOTE=irvin npm run paper:deploy`.
It fetches and fast-forwards `paper` when needed, runs `paper:build:site`,
and commits and pushes only changed paper-site files. It stops if the worktree
is dirty or has unpublished or divergent commits. It uses the existing public
PDF rather than recompiling LaTeX. After publishing, update the Profile
`paper` submodule and then the portal `web` submodule to make it live.

## Reproduce the paper statistics

The paper uses the July 21, 2026 measurement snapshot. The published tables are
in the [`test-results/` data snapshot at `c1bf6c5`](https://github.com/irvin/web-resilience-test-result/tree/c1bf6c5912df6215def7591108aa88a8266b79e7),
which retains the original observations from `59b31a9`. The rankings and
provider registry are pinned to [`278222f`](https://github.com/irvin/top-traffic-website-list-taiwan/tree/278222fa07c1056c0aee8e3783e891464b35f6de).

With both submodules at their pinned revisions and the project dependencies
installed, run from the repository root:

```sh
analysis_output="$(mktemp -d)"
node generate_statistic.js --data 2026-07-21 --output-dir "$analysis_output"
node asn_taiwan_ratio.js --output-dir "$analysis_output"
```

These commands reanalyze saved observations without repeating measurements or
overwriting published files. The first command uses Playwright Chromium for PNG
previews. The published site-level and aggregate tables are
`test-results/statistic.tsv` and `test-results/overall-result.tsv`, respectively.
