---
title: Labels
description: Tag sources with key=value labels to organize them, search and filter the Sources page, and update labels on many sources at once.
sidebar_position: 5
---

A label is a `key=value` pair attached to a source, such as `env=production` or `team=finance`. Labels organize your sources: they show on the Sources page, the search matches them, and the **Labels** filter narrows the list to the sources that carry them. Label every production file server `env=production`, and one filter shows them all.

Source labels don't decide what a source collects or when. Each source keeps its own discovery and classification settings; see [Discovery and classification](../../admin/discovery-and-classification/index.md).

Labels on sources are separate from labels on agents, which a source's **Agent** setting uses to pick where its runs go; see [Agent labels](../agents/agent-labels.md). They're also separate from classifier labels, which the **Classifiers matching labels** choice on a source's **Classification** step uses; see [Classifiers](../../admin/discovery-and-classification/settings.md#classifiers).

## The Label Model

- A label has a key and a value. Both are required.
- A source can carry up to 50 labels, and each key appears at most once per source. `env=production` and `env=staging` can't both be on the same source.
- Keys can be up to 63 characters and values up to 255. Neither can contain `=`, `;`, or `,`. Spaces, slashes, colons, and non-Latin characters are fine.
- Access Analyzer trims leading and trailing whitespace and compares labels case-insensitively: `Env=Production` and `env=production` are the same label. When you enter a key or value that already exists in another casing, the editor changes it to match the existing form.
- Labels form a shared vocabulary. Attaching `env=production` to a second source reuses the same label, and the editor suggests known keys and, after you pick a key, its known values.

### A Labeling Scheme That Works

Pick a small set of keys, decide their values in advance, and use them on every source. The following scheme answers most of the questions people ask of the Sources page.

| Key | Example values | Use it for |
|---|---|---|
| `env` | `production`, `staging`, `dev` | Finding the production sources, for example to check their freshness first |
| `team` | `finance`, `hr`, `engineering` | Ownership; filtering the list when a team asks what's collected |
| `region` | `emea`, `us-east`, `apac` | Finding the sources that share a maintenance window, to give them the same blackout schedule |
| `data` | `confidential`, `internal`, `public` | Deciding which sources need classification at all |
| `owner` | `jane.doe` | Who to call when a run fails |

With this scheme, filtering on `env=production` and `data=confidential` lists every confidential production source, including any you add later.

## Ways to Set Labels

- In the **Labels** field under **Details** on the **Connection** step of the source page, when you add or edit a source. See [Add a source](index.md#add-a-source).
- In bulk: select several sources on the Sources page and click **Update labels**. See [Update labels on several sources](#update-labels-on-several-sources).
- In a CSV import: the `labels` column takes `key=value` pairs separated by `;`. See [Import sources from a CSV file](import-sources.md).

### The Label Editor

The editor is a two-column grid with **Key** and **Value** headers, a remove button at the end of each row, and an always-present empty row at the bottom for the next label. There's no add button; filling in the empty row creates a new one below it.

Both cells offer autocomplete from the existing vocabulary: keys in the **Key** cell, and the values already used with that key in the **Value** cell. When nothing matches, the list says **No matching keys.** or **No matching values.** Keep typing to create a new label. Pasting `key=value` into the **Key** cell splits it into both cells.

The editor rejects mistakes inline:

| Message | Cause |
|---|---|
| **This label is already added** | The same `key=value` pair is on another row |
| **This key is already added** | Another row uses the same key |
| **Label key is required** / **Label value is required** | A row has only a key or only a value when you save |
| **Label key must be at most 63 characters** / **Label value must be at most 255 characters** | Too long |
| **Label key must not contain "=", ";", or ","** (or the value equivalent) | A forbidden character |

## Update Labels on Several Sources

1. On the Sources page, select the sources with the row checkboxes.
2. In the bulk action bar, click **Update labels**. The dialog title shows how many sources you're editing, such as **Update labels on 3 sources**.
3. Under **Labels**, the dialog lists every label that the selected sources carry, one row each. When you select more than one source, each row shows how many of them carry the label, such as **2 of 3**.
4. Change a row's key or value to change that label on the sources that carry it. Click a row's remove button to remove that label from them.
5. In the empty row at the bottom, enter a new label to add it to every selected source.
6. Click **Apply to N sources**, where N is the number of sources you selected.

For example, to move three file servers from `team=it` to `team=infrastructure`, select them, click **Update labels**, change the value of the `team=it` row to `infrastructure`, and click **Apply to 3 sources**.

A source holds one value per key, so a new or changed label replaces any other value of its key on the sources that have one. The dialog warns with **Some labels are replaced**, and marks the row **Replaced** or **Replaced on N**. A change only to the letter case of a label applies to every source with that label.

You must change, remove, or add at least one label. The dialog refuses an update that would give a source more than 50 labels, or two values of one key, and names the source. When every source updates, the dialog closes and a message confirms **Labels updated on N sources**. If any source fails, the dialog switches to **Label update results** and lists each source as **Updated** or with the reason it failed.

## Filter the Sources Page by Labels

The **Labels** filter in the Sources toolbar takes one or more labels and shows only the sources that carry every one of them. Selecting `env=production` and `team=finance` shows the sources that have both, not either. **Search sources…** also matches label text, so searching for `finance` finds sources labeled `team=finance`. Click **Clear filters** to remove the filter and any other active filter.
