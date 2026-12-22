---
title: "Clue Building Reports"
description: "Review built-in Data Classification clue building reports on auto classification, missed documents, clue coverage, and RegEx performance."
sidebar_position: 40
---

# Clue Building Reports

Review the list of the built-in clue building reports:

- **Auto Classification Review**— Provides a list of documents tagged with a given set of
  classifications. For full debugging detail, the trace mode "Classification Calculations" must be
  enabled before auto-classification.
- Classification Misses—Reports on documents that almost reached the threshold for classification,
  but ‘missed’ being classified by 20% or less. Supports filtering by URL and source group.
- Clue Coverage—Provides a report on the usage of clues within classification tagging. Assists in
  highlighting clues that aren't aiding the classification process, or clues that are too vague.
  Supports filtering by URL and source group.
- **RegEx Performance** - Provides a report on the usage of regular expressions and its performance
  during the search (call count, matches, max (ms), etc.). To activate the report, **RegEx
  Performance** feature must be enabled in the **Configuration** → **Core** → **System**.
