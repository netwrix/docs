# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Netwrix product documentation site — 27+ security products, built with Docusaurus (always the latest stable release). Hosted on Azure, deployed from `main`. Writing standards and doc-specific guidance are in `docs/CLAUDE.md` (loaded automatically when working in `docs/`).

## Commands

```bash
# Development (requires Node >=22)
npm install              # Install dependencies
npm run start            # Dev server on port 4500 (auto-copies KB first)
npm run start-chok       # Dev server with polling (for network drives)
npm run build            # Production build (auto-copies KB first)
npm run serve            # Serve production build on port 8080
npm run clear            # Clear Docusaurus cache (fixes stale build issues)

# Linting
vale <file>              # Run Vale style checker on a markdown file
/dale <file>             # Run Dale linter (Claude skill) on a markdown file
npm run quality:check    # Vale + Dale + AI-isms + SEO check on your staged or branch docs (what the pre-commit hook runs)
npm run quality:check -- --file <path>   # the same check on one page, whole

# Vale and the git hooks (hk) are pinned in .config/mise.toml
# macOS: brew install mise    Windows: winget install jdx.mise
mise install             # installs Vale + hk and the hooks (accept the trust prompt)
mise x -- hk check --pr  # run the hook checks on the branch's changed files

# In Claude Code, prefer /docs-build and /docs-preview over running these by hand

# KB management
npm run kb:clean         # Remove copied KB files from versioned folders
npm run kb:dry           # Dry run of KB copy script

# Single-product builds (faster iteration — only generates plugins/routes for one product)
DOCS_PRODUCT=pingcastleenterprise npm run build
DOCS_PRODUCT=pingcastleenterprise npm run start
```

The build requires 16GB heap (`NODE_OPTIONS=--max-old-space-size=16384`, set automatically by npm scripts). Markdown links and anchors always throw build errors. `onBrokenLinks` also throws, except it's relaxed to `'warn'` for `DOCS_PRODUCT` single-product builds, since those intentionally filter out other products' pages (cross-product links 404 on purpose).

## Architecture

### Central configuration

`src/config/products.js` is the single source of truth. It defines every product's ID, name, versions, categories, and paths. Docusaurus plugins, routes, navbar dropdowns, and sidebars are all auto-generated from this file. To add a product or version, edit this file — don't manually create plugin entries in `docusaurus.config.js`.

Setting the `DOCS_PRODUCT` environment variable (matching a product's `id`) scopes plugin generation, navbar, homepage, redirects, and KB copy down to that single product, speeding up local builds and dev server startup. Set `DOCS_PRODUCT_LATEST_ONLY=true` to also build only that product's latest version (default: all versions). See `getActiveProducts()`/`getActiveVersions()` in `src/config/products.js`.

### Versioning

- Multi-version products: `docs/<product>/<version>/` (e.g., `docs/accessanalyzer/12.0/`)
- Single-version (SaaS) products: `docs/<product>/` with `version: "current"`
- URLs convert dots to underscores: `12.0` becomes `/docs/accessanalyzer/12_0/`
- Sidebars: `sidebars/<product>/<version>.js` — auto-generated, rarely need manual editing
- Edits to one version do not propagate to others

### Knowledge Base

`docs/kb/` is the canonical source for Knowledge Base (KB) articles. The `scripts/copy-kb-to-versions.mjs` script copies KB content into versioned product folders at build time (runs as `prestart`/`prebuild`). Never manually copy KB files — they're gitignored in versioned folders. `kb_allowlist.json` is a generated artifact (written by the copy script) that records which products received KB content; do not edit it manually.

### Static assets

Images go in `static/images/<product>/` as `.webp` files, organized by version and section (e.g., `static/images/passwordreset/3.3/administration/`). Reference with absolute paths: `/images/<product>/<version>/<image>.webp`. Some products share images across product boundaries (e.g., passwordreset images under `passwordpolicyenforcer/`).

## Branch Workflow

PRs target `dev`. Never commit directly to `dev` or `main`. The `sync-dev-to-main` workflow merges `dev` to `main` daily at 8 AM PST if the build passes. Production deploys from `main` to Azure Blob Storage. Writers don't deploy: merging to `dev` deploys the dev site, and the daily sync deploys production.

## CI/CD Workflows

| Workflow | Trigger | Purpose |
|---|---|---|
| `build-and-deploy.yml` | Push to main/dev, PRs to dev, manual | Build the site. Pushes deploy to Azure (`dev` to development, `main` to production); PRs build only. Runs a non-blocking check of the KB canonical links, sitemap, and `robots.txt` (`scripts/seo/check-canonicals.mjs`) |
| `script-tests.yml` | PRs that change `scripts/` or `package.json` | Runs the repo's script tests. Docs are linted before the PR (pre-commit: Vale, Dale, AI-isms); `vale-autofix.yml` still lints on the PR as a backstop, but only the lines the PR added or edited |
| `md-extension-autofix.yml` | PRs to dev | Adds missing `.md` extensions and frontmatter, and commits the fix |
| `claude-code-review.yml` | PRs to dev that change non-doc files | Code review comment |
| `claude-code-followup.yml` | `@claude` comment on a code PR (owners, members, collaborators) | Answers or applies a fix |
| `claude-doc-pr.yml` | PRs to dev with `docs/` changes; `@claude` comments | Editorial review (`doc-review` job) and `@claude` follow-up (`doc-followup` job) |
| `seo-check.yml` | PRs to dev that change `docs/` pages | Posts one advisory comment listing SEO findings for the changed pages. Plain code: no model, no secrets. It never fails the PR, updates its comment on each push, and removes it once the findings are fixed |
| `claude-issue-labeler.yml` | Issues opened/edited, comments | Security screening, CoC check, auto-labeling, content fix automation |
| `auto-create-pr-tracking-issues.yml` | Review requested on a PR | Creates the admin or KB tracking issue |
| `slack-notify-pr.yml` | PR opened, review requested or re-requested, PR comment | Posts to #docs-gh and @-mentions the CODEOWNERS teams for the changed files; skips GitHub's automatic CODEOWNERS review requests at open |
| `slack-notify-issue.yml` | Issue reopened or commented | Posts to #docs-gh and @-mentions the relevant CODEOWNERS members. New issues are announced by `claude-issue-labeler.yml` after labeling. After team membership changes, run `npm run slack:sync` to refresh `.github/team-slack-map.json` |
| `update-project-board-on-pr-merge.yml` | PR closed | Sets the linked tracking issue's status on the project board |
| `sync-dev-to-main.yml` | Daily 8 AM PST (16:00 UTC), manual | Auto-merge dev to main if the build passes |

## Skills and Agents

Skills (`.claude/skills/`) are invoked with `/skill-name`. Agents (`.claude/agents/`) are autonomous workers launched via the Agent tool.

When a user asks for help with documentation, always use the appropriate tool:
- **`/doc-help` skill** — Interactive tasks: reviewing content, suggesting improvements, discussing structure or flow, brainstorming, explaining style rules, incorporating external documents (e.g., `.docx` files) into existing markdown files, or any back-and-forth conversation about writing.
- **`/doc-draft` skill** — Drafts documentation from source material, in your session: a PR to document ("look at PR X in repo Y"), a GitHub issue, Jira ticket, or Azure DevOps item to document ("look at PLAT-1234"), specs for a feature, notes to turn into a document, or a prompt detailed enough to draft from. Product context for PR drafting lives in `.claude/references/products/<product>.md`; add a brief there for any product you want it to understand. It does not edit existing docs; use `/doc-help`, `/dale`, or Vale for that.
- **`/doc-restyle` skill** — Rewrites existing pages, one or a batch, into `/doc-draft`'s style and structure without changing their content. The original page is the source of truth: it reads no code or PRs. It runs the style check and a content-integrity check (`scripts/doc-restyle/integrity.mjs`).
- **`/doc-gaps` skill** — Audits one product version's docs against its code release for coverage gaps (features, API, procedures; not troubleshooting or the KB), drafts a fix for each, and publishes a review page where reviewers approve, edit, hold, or reject each fix. Run state lives in `.doc-gaps/<product>-<version>/` (do not commit it). It never edits `docs/` or opens a PR on its own.

| Component | Type | Purpose |
|---|---|---|
| `/docs-build` | Skill | Build one product or the whole site locally; summarizes broken links and MDX errors |
| `/docs-preview` | Skill | Start, stop, or check a local dev server or production preview |
| `/dale` | Skill | Custom linter for Netwrix-specific writing patterns |
| `/doc-help` | Skill | Interactive writing assistant (terminal sessions) |
| `/doc-draft` | Skill | Drafts new pages from a PR, a work item (GitHub issue, Jira ticket, Azure DevOps item), specs, notes, or a detailed prompt, and structures new docs directories |
| `/doc-restyle` | Skill | Rewrites existing pages into the style and structure `/doc-draft` produces, keeping their content as the source of truth |
| `/doc-gaps` | Skill | Audits a product version's docs against its code release, drafts fixes for the gaps, and publishes a review page for approve / edit / hold / reject decisions |
| `/doc-pr` | Skill | Automated PR editorial review |
| `/content-fix` | Skill | Autonomous issue-to-PR fixer for content_fix issues |
| `/doc-pr-fix` | Skill | Autonomous PR fixer triggered by `@claude` |
| `/derek` | Skill | KB article quality reviewer (frontmatter, structure, title format, product names, callouts, bolding/path formatting, image alt-text/external-refs, keywords) |
| `/kb-writer` | Skill | Interactive KB article content coach — depth, structure, clarity before linting |
| `/kb-pr-open` | Skill | Last-mile KB submission helper for TSEs — lints and opens a PR to `dev` |
| `/kb-pr-review` | Skill | Reviews a KB PR (Vale + Dale + Derek) and drafts a review comment |
| `/audit-fix` | Skill | Applies a docs-audit correction to a page and its duplicate versions |
| `vale-rule-writer` | Agent | Creates new Vale rules |
| `vale-auditor` | Agent | Audits Vale rule set for conflicts |
| `github-issue-manager` | Agent | Issue intake pipeline orchestrator |

## Hooks

Project hooks are in `.claude/settings.json`:
- **PostToolUse (Edit|Write)**: After editing a `docs/*.md` file, reminds to run `/dale`; a second hook records the file so the Stop hook knows which docs this session edited
- **PostToolUse (Bash)**: After running `vale`, reminds to fix and re-run until clean
- **Stop**: When Claude finishes a turn, runs the style and SEO check (Vale, Dale, AI-isms, description and title rules) on the docs this session edited and hands any findings back to Claude, up to 3 rounds

Hook scripts live in `.claude/hooks/`.

Git hooks are defined in `.config/hk.pkl` and installed by `mise install` once the user accepts mise's trust prompt for `.config/mise.toml` (`npm install` reinstalls them after that; it never trusts the config itself). Pre-commit applies the mechanical Vale fixes (`scripts/vale-local.mjs`), runs the anchor check, blocks on the style and SEO check (Vale, Dale, AI-isms, description and title rules: `scripts/quality/check.mjs --staged`), and warns about draft markers. Pre-push blocks on Vale warnings on lines the branch changed since it left `dev`. The hooks use `.vale-local.ini`, which adds the local-only `DaleLocal` style; CI keeps `.vale.ini`.
