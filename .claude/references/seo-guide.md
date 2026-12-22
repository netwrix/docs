---
last_reviewed: 2026-11-30
sources:
  - https://developers.google.com/search/docs/fundamentals/seo-starter-guide
  - https://developers.google.com/search/docs/appearance/snippet
  - https://developers.google.com/search/docs/appearance/title-link
  - https://developers.google.com/search/docs/fundamentals/creating-helpful-content
  - https://developers.google.com/search/updates
  - https://docusaurus.io/docs/seo
---

# SEO guide for Netwrix documentation

How a page gets found: by search engines, by Algolia on the site, and by link previews. This guide is the one standard. `/doc-draft`, `/doc-help`, `/doc-restyle`, `/doc-pr`, and the quality check (`scripts/quality/lib/seo.mjs`) all follow it. SEO never changes what a page says: improve how it is labeled and introduced, not its facts.

KB articles (`docs/kb/`) keep the rules in `kb-editing-conventions.md` §13. They are not checked by `seo.mjs`.

## `description` (frontmatter, required)

- One sentence, 70 to 160 characters. Search results and link previews cut longer text.
- Say what the reader can do or learn on the page. Write it from the page body, never from the title.
- Name the product (for example "Threat Prevention") when the title does not.
- Never copy the title, or the title plus a few words. `Policy APIs` is not a description.
- Use only facts the page states. No marketing words.

Good: `Create, update, and delete Threat Prevention policies with the Policy REST API, including request and response examples.`

## `title` and H1

- Name the page for the reader's task or the thing it describes. Avoid bare `Overview`, `Introduction`, `Conclusion`.
- Aim for 60 characters or fewer.
- The first body `# H1` matches `title`.

## Body

- Open with a paragraph, not a subheading, list, or code block. It says what the page covers, using the words of the H1 and the words a searcher would type. "**Step 1 –**..." and "Consider the following:" are not openings.
- Give every page a title no other page in its product version has. Two pages called "Installation" are hard to tell apart in search results; name what each one installs or configures.
- Headings describe their section; link text describes the destination; every image has alt text that describes it.

## `keywords`

Not required outside the KB. Search engines ignore them.

## What the check does

| Rule | Flags | Blocks |
|---|---|---|
| `seo:description-missing` | no `description` | yes |
| `seo:description-copies-title` | description equals the title, or the title plus 3 words or fewer | yes |
| `seo:description-length` | under 70 or over 160 characters | yes |
| `seo:title-h1-mismatch` | the H1 differs from `title` | advisory |
| `seo:generic-title` | a title like `Overview` (new pages only) | advisory |
| `seo:title-length` | a title over 60 characters (new pages, or an edited title) | advisory |
| `seo:image-alt` | an image with empty alt text | advisory |
| `seo:intro-missing` | no opening paragraph before the first subheading, list, table, or code block (new pages only) | advisory |
| `seo:intro-topic` | the opening paragraph uses none of the words in the H1 | advisory |
| `seo:duplicate-title` | another page in the same product version has the same title | advisory |

The product name belongs in the `description` (above), not in every opening paragraph: most pages sit under their product's own site, and a rule that required it fired on 69% of real pages.

New pages are checked whole. For an existing page the change touches, the frontmatter rules apply to the page; `seo:image-alt` applies to the lines changed; `seo:intro-topic` applies only if the change edited the opening paragraph; and `seo:duplicate-title` applies only if the change added or edited the title. `touchedPages` in `scripts/quality/config.json` (`warn` or `block`) sets whether those findings block an existing page. Partials (a leading underscore) are skipped.

## Fixing a description

`node scripts/seo/describe.mjs --file <path>` writes a description from the page body, checks it against these rules, requires every number, acronym, identifier, and name in it to be on the page, has a second model call quote the exact text that states each claim (code checks each quote is really there), and changes only the `description` line. A page that cannot pass keeps its description. Use `--dry-run` to preview.

## Keeping this guide current

`last_reviewed` is the date a person last confirmed the guide against `sources`. The quality check prints a note when it is older than `seo.guideMaxAgeDays` (180) in `scripts/quality/config.json`. Anyone who sees the note can refresh the guide on their own machine with their own Claude access:

```bash
node scripts/seo/refresh-guide.mjs                          # checks the sources, shows proposed changes, evidence and a diff, saves the proposal
node scripts/seo/refresh-guide.mjs --apply <proposal.json>  # writes exactly that saved proposal and sets last_reviewed (no new model call)
```

Read the summary before you apply it, because `last_reviewed` records that a person checked. `--apply` writes the proposal you read, and refuses it if the guide has changed since. Then commit the guide in a PR (`git add -f` it if needed). The script refuses a proposal that changes the frontmatter or the rule table. Numeric limits, rule names, and the table mirror `scripts/quality/lib/seo.mjs`; the script lists changes to those as suggestions for you to make in code.
