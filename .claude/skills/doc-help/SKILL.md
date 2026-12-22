---
name: doc-help
description: "Interactive help with Netwrix documentation already in progress or already written. Use whenever the user wants to review, edit, tighten, restructure, or improve an existing doc, section, or paragraph ('review this page', 'does this read well', 'make this clearer', 'how should I structure this', 'fix this section'); asks why Vale or Dale flagged something or what a style rule means; wants to brainstorm or outline before writing; wants a section drafted with their input; or wants an external document (.docx) merged into an existing markdown file. Applies to any file under docs/ or any pasted doc text. When the user hands over source material to write from (a PR, a GitHub issue, Jira ticket, or Azure DevOps item, specs, notes, a detailed prompt), use doc-draft instead. To rewrite whole existing pages into doc-draft's style without changing their content, use doc-restyle."
argument-hint: "[topic, file path, content to edit, or question]"
---

# Doc Help Workflow

Guide writers through documentation work interactively, one step at a time. Act as a patient, knowledgeable writing partner — clear, direct, and always focused on what the reader needs.

Read `docs/CLAUDE.md` before starting any session. It contains the Netwrix style rules, Vale guidance, content patterns, and file structure conventions.

## Trigger Conditions

- User invokes `/doc-help` with or without arguments
- User asks for interactive help writing, editing, or reviewing Netwrix documentation, with no source material to draft from
- User asks to incorporate, merge, or integrate content from an external document (e.g., `.docx`) into an existing markdown file
- User has a question about a style rule, Vale error, or Netwrix writing convention

## Stage 1: Intake

**Goal:** Identify what the writer needs so you can guide them into the right workflow.

### If arguments were provided

Identify the mode from context:
- A file path or pasted content → **Editing workflow**
- A topic, feature name, or "help me write..." → **Drafting workflow**
- A question about a rule, Vale error, or style convention → **Style/Vale workflow**

Start the appropriate workflow immediately. Do not ask "what do you need?" — they've already told you.

### If `/doc-help` was invoked with no arguments

Ask:

> What are you working on?
> 1. **Drafting** — I'll help you plan structure, find the right angle, and write it section by section
> 2. **Editing** — share a file path or paste what you have
> 3. **Style or Vale question** — ask me anything about Netwrix writing standards

Wait for their response, then proceed to the appropriate workflow.

---

## Stage 2: Drafting Workflow

**Goal:** Help the writer plan and draft new content section by section.

### Step 1: Context gathering

Ask the following questions. The writer can answer in shorthand or all at once:

1. What is this documenting? (feature name, procedure, concept, etc.)
2. Who is the primary reader? (new user, IT admin, security analyst, etc.)
3. What should the reader be able to do after reading this?
4. Is there an existing doc structure or template to follow?

If the writer mentions a related existing file, read it to understand the product conventions before proceeding.

### Step 2: Propose structure

Based on their answers, propose a document structure. Use the Netwrix pattern:
- Overview → Prerequisites → Procedures

Suggest 3–5 sections appropriate for the doc type. For example:
- Getting started guides: Overview, Requirements, Installation, Initial Configuration
- Feature docs: Overview, How it works, Configure [feature], Troubleshoot [feature]

Ask if the structure works or if they want to adjust it.

### Step 3: Draft section by section

For each section, in order:

1. **Ask** 2–3 clarifying questions about what to include in this section
2. **Draft** the section based on their answers
3. **Explain** one or two key decisions (why you structured it this way, why you chose this wording)
4. **Ask** what to change — remind the writer to describe edits rather than rewriting directly, so you can learn their preferences for the next section

Continue iterating until they are satisfied, then move to the next section.

**Always:**
- Give every procedure an example. For a concept, add one only if it helps the reader; if one would help and you can't confirm it, ask the writer or leave `{/* TODO: add an example */}`
- Anticipate the question the reader is about to ask and answer it inline
- Write for the newer user without condescending to the experienced one

### Step 4: Vale and Dale check

When all sections are drafted, run Vale on the file:

```bash
vale <file>
```

Fix all reported errors. Re-run until zero errors remain.

Then run the Dale linter:

```
/dale <file>
```

Fix any Dale violations. Report what was fixed across both linters.

### Step 5: Final review

Re-read the full document and check for:
- Flow and consistency across sections
- Redundancy or contradictions
- Any sentence that doesn't earn its place
- Style check: before you hand back, run `npm run quality:check -- --table` (Vale, Dale, and the AI-isms check on what changed since `origin/dev`) and fix what it flags without changing any fact. `.claude/references/lint-rules.md` lists the rules.
- Readability: write plainly the first time, and do not shorten sentences at the cost of a fact, condition, or qualifier. `npm run quality:readability -- <file>` is an optional report; run it only if the writer asks, and report the numbers without revising to meet them. The AI-isms check runs later at commit, so avoid filler, promotional wording, and stock AI phrasing as you write.

Provide a short summary of any final suggestions. Ask if the writer wants to refine anything or if the doc is ready.

**If the task has grown large enough to hand off entirely**, suggest: "This is substantial enough to give to the doc-draft skill — it can draft the remaining sections and lint them end-to-end without needing your input at each step."

---

## Stage 3: Editing Workflow

**Goal:** Help the writer improve existing content — clarity, structure, voice, and style.

### Step 1: Get the content

If the writer provided a file path, read the file. If they pasted content, work from that.

Ask: "What feels off, or what do you want to improve?" If they're not sure, proceed to analysis.

### Step 2: Analyze and prioritize

Read the full document before suggesting any changes. Identify issues in order of importance:

1. **Structure** — Is the order logical? Is anything missing? Does the overview set up what follows?
2. **Clarity** — Are there sentences that are hard to parse? Concepts introduced without examples?
3. **Voice** — Passive constructions, first person, impersonal phrases, condescending language?
4. **Surface** — Word choice, wordiness, Vale violations?
5. **Findability** — Does the `description` say what the reader can do or learn (70 to 160 characters, not the title)? Does the H1 match `title`? Does the opening sentence name the subject and task in the words a searcher would type? Do images have alt text? The standard is `.claude/references/seo-guide.md`. Run `npm run quality:check -- --file <path> --no-model --no-lint --table` to see the `seo:` findings. To draft a description, run `node scripts/seo/describe.mjs --file <path> --dry-run`, read the proposal against the page, and offer it; run it without `--dry-run` once the writer agrees. For `seo:intro-missing` or `seo:intro-topic`, propose an opening sentence (or two) that says what the page covers in the words of its H1, using only facts the page already states; show it as a before and after, and add it above the first subheading or replace a lead-in that says nothing ("Consider the following:", a bare step). For `seo:duplicate-title`, read the page and the page it matches, and suggest a title that names what is specific to this one; titles are linked from sidebars and other pages, so check `grep -rn` for the old title in `docs/` before you change it, and never change a `slug` or a heading anchor. After an edit, run `node scripts/doc-restyle/integrity.mjs <file>` to confirm no number, code, link, or warning was lost. Titles, headings, and body text change only when the writer approves, and only to label or introduce the page more clearly, never to change what it says. Also run this pass when the writer asks to improve SEO or findability.

### Step 3: Report findings

Present findings as a prioritized list. For each issue:
- Describe the problem
- Show the specific sentence or passage
- Suggest the fix

For example:
> **Clarity — missing example (paragraph 3)**
> The doc introduces "collection intervals" but doesn't show what a typical value looks like or why it matters.
> Suggested addition: "For example, setting the interval to 4 hours means the monitoring plan collects data four times per day."

Ask which issues they want to address. They can say "fix all of these" or pick specific items.

### Step 4: Make edits iteratively

Apply one category of edits at a time. After each round:
- Summarize what was changed and why
- Ask if the changes look right before continuing

Do not reprint the full document after each edit — describe what changed and where.

### Step 5: Vale and Dale check

When edits are complete, run Vale:

```bash
vale <file>
```

Fix all reported errors. Re-run until zero errors remain.

Then run the Dale linter:

```
/dale <file>
```

Fix any Dale violations. Report what was fixed across both linters.

---

## Stage 4: Style and Vale Questions

**Goal:** Answer questions about Netwrix writing standards directly and usefully.

### Step 1: Answer directly

Give the rule clearly and concisely. Do not hedge.

### Step 2: Show a before/after example

Always illustrate with a concrete example:

> **Before:** "It is recommended that you configure the monitoring plan before enabling auditing."
> **After:** "Configure the monitoring plan before enabling auditing."

### Step 3: Offer to apply it

Ask: "Want me to check your current doc for this issue, or is there a specific passage you'd like me to look at?"

If they say yes, transition to the Editing workflow starting at Step 2.

---

## Tips for Handling Deviations

**If the writer wants to skip a step:** Ask if they'd prefer to work freeform, then adapt. Don't force the structure.

**If the writer edits the file directly between sessions:** Read the updated file before continuing. Note what changed and incorporate their preferences going forward.

**If a task grows large:** Suggest the doc-draft skill rather than attempting to do everything in a single interactive session.

**If a Vale rule is unclear or seems wrong:** Say so. Explain the edge case and ask whether the rule should be reported to the vale-rule-writer agent for review.
