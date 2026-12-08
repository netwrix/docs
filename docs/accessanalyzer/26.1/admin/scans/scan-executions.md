---
title: Scan Executions
description: Track each run of a scan on the Scan executions page, act on a run that's still in progress, open its logs, and see how long the history is kept.
sidebar_position: 3
---

A scan execution is one run of one scan against one source. A scan that targets six sources creates up to six executions each time it runs, and each one has its own status, object count, duration, and logs. The Scan executions page lists them all.

## The Scan Executions Page

Go to **Configuration > Scan executions**. The page refreshes itself every 3 seconds while it's open, so a running execution's status, object count, and duration update without a reload. Clicking **Run** on the Scans page brings you here with the list already filtered to that scan.

![Scan executions list showing a completed execution with status, objects, duration, and started time](/images/accessanalyzer/26.1/scans/executions-list.webp)

| Column | What it shows |
|---|---|
| **Scan Name** | The scan that created the execution. |
| **Scan Type** | **Access**, **Classification**, or **Identity sync**. Child rows show the name of the follow-up step instead. |
| **Source** | The source this execution ran against. |
| **Source Type** | The source's type, such as **File Server**. |
| **Status** | The execution's status; see [Execution statuses](#execution-statuses). |
| **Progress** | How many objects the execution has processed so far, or in total after it has finished. A Classification scan shows a bar and a count of files, such as **6 / 7 files (est.)**, against an estimated total. See [What counts as an object](#what-counts-as-an-object). |
| **Duration** | How long the execution ran, or has been running. |
| **Started** | When Access Analyzer created the execution. |
| **Actions** | The row menu with **View logs** and, while the run is active, **Pause**, **Resume**, or **Stop**. |

Some executions run follow-up steps after the main collection. Those rows have an expand button in the first column; click it to show the child steps, each with its own status, duration, and **View logs**.

**Search executions…** matches the scan name and the source name. The **Scan type**, **Status**, and **Source type** dropdowns narrow the list, and **Clear filters** resets all of them. Sort by **Scan Name**, **Scan Type**, **Source**, **Status**, or **Started**; the newest executions come first by default, and the table shows 10, 25, 50, or 100 rows per page.

![Scan executions status filter options](/images/accessanalyzer/26.1/scans/executions-status-filter.webp)

Click **View details** in an execution's **Actions** menu to open its detail page, with the **Logs** and **Performance** tabs and, for a Classification scan, the **Files** and **MIP labels** tabs. See [Files tab](#files-tab) and [MIP labels tab](#mip-labels-tab).

### What Counts as an Object

An object is one item the execution counted. What counts depends on the scan type and the source type.

| Scan type | Source type | Each of these counts as one object |
|---|---|---|
| **Access** | **File Server** | A share, a folder, or a file. The share also stands for its top-level folder, so that folder doesn't count a second time. |
| **Access** | **SharePoint Online** | A site collection, a site, a list or library, a folder, or a file or list item. |
| **Classification** | **File Server** | A file the scan processed, whether it was clean, had findings, or couldn't be read. Empty files, and files that the [classification settings](scan-types.md#prerequisites) leave out for size or extension, aren't part of the scan, so they don't count. |
| **Classification** | **SharePoint Online** | A document the scan checked. Documents it skips because they're empty, or because the [classification settings](scan-types.md#prerequisites) leave them out for size or extension, still count. |
| **Identity sync** | **Active Directory** | A user, group, computer, or managed service account. Group memberships don't count separately. |
| **Identity sync** | **Entra ID** | A user, a group, or another directory object the sync reads. |

Permission entries never count as objects, on any scan type.

The count belongs to one run and starts from zero each time:

- An Access scan reads everything in its scope on every run, so running it again on a share that hasn't changed shows the same number.
- A Classification scan with **Differential scan** on counts only the files that are new or changed since the last run, so a later run on a File Server source where few files changed can show only a few files, or none.
- An Active Directory Identity sync with **Enable differential scan** on counts only the users, groups, computers, and managed service accounts that changed since the previous sync, including deleted ones.

For example, a share with 4 folders and 6 text files shows 11 for an Access scan and **6 / 6 files (est.)** for a Classification scan. Add an empty file, a `.jpg` image, and one more text file, and run both scans again: the Access scan shows 14, a full Classification scan shows **7 / 7 files (est.)**, and a Classification scan with **Differential scan** on shows **1 / 1 files (est.)**.

While a run is active, the count rises in steps rather than one object at a time, because Access Analyzer records objects in batches. SharePoint Online Access scans and Entra ID Identity syncs report their progress about every 5 minutes. The final count appears when the run finishes. On a File Server Access scan, a folder the scan can't open still counts as one object, but its contents don't; the run then ends as **Completed with errors**.

Child rows for follow-up steps don't show a count; the parent row carries it.

The dashboards count differently: **Total Objects Scanned** on the [Data security dashboard](../dashboards-reports/dashboards/data-security.md) counts each object in the latest inventory once, however many runs read it.

## Execution Statuses

| Status | Meaning | What you can do |
|---|---|---|
| **Pending** | Created and waiting for Access Analyzer to pick it up and start it. Also the state right after **Resume**. | **Stop** cancels it |
| **Running** | The agent is collecting data. | **Pause**, **Stop**, **View logs** |
| **Pausing** | Pause requested; the run is saving its progress. | Wait |
| **Paused** | The run has saved its progress and is waiting. It stays paused until you resume or stop it, or until the scan runs again. | **Resume** or **Run** on the scan; **Stop** ends it |
| **Resuming** | Resume requested; the run is continuing from its saved progress. | Wait |
| **Stopping** | Stop requested; the run is shutting down. | Wait |
| **Post processing** | Collection is done and a follow-up step is running. | **View logs** |
| **Completed** | Finished, and the run wrote all its data. | **View logs** |
| **Completed with errors** | Finished, but the run couldn't write some of its data. The data is partial and the next run of the scan uploads it again. | **View logs** to see the errors |
| **Failed** | The run ended without finishing. | **View logs**, then fix the cause and **Run** the scan again |
| **Stopped** | **Stop** ended it, including a stalled run that Access Analyzer ended after you requested a stop. | **View logs**; **Run** the scan again |
| **Cancelled** | Stopped while still **Pending**, either by **Stop** or because someone deleted the scan. | Nothing further |

**Completed**, **Completed with errors**, **Failed**, **Stopped**, and **Cancelled** are final; an execution in one of those states never changes again. **Paused** isn't final, so a forgotten paused execution sits in the list until something resumes or stops it.

Access Analyzer ends a run that has been stuck in **Pending** or **Running** for more than 2 hours: as **Stopped** when you requested a stop, and as **Failed** otherwise.

## Pause, Resume, or Stop an Execution

The **Actions** menu on each row offers whichever of **Pause**, **Resume**, and **Stop** apply to its status. A confirmation message appears for each request: **Pausing execution**, **Resuming execution**, or **Stopping execution**. To act on every execution of a scan at once, use **Pause** or **Stop** on the scan's row on the Scans page instead.

![Scan execution actions menu with View logs](/images/accessanalyzer/26.1/scans/executions-row-actions.webp)

### Pause an Execution

1. Open the **Actions** menu of a **Running** execution.
2. Click **Pause**.
3. In **Pause execution**, click **Pause execution** to confirm.

The status moves to **Pausing**, then to **Paused** when the run has saved its progress.

### Resume an Execution

1. Open the **Actions** menu of a **Paused** execution.
2. Click **Resume**.

The status passes through **Pending** or **Resuming** and returns to **Running** when the agent resumes the work. Clicking **Run** on the scan resumes its paused executions too.

### Stop an Execution

1. Open the **Actions** menu of a **Running**, **Pending**, or **Paused** execution.
2. Click **Stop**.
3. In **Stop execution**, click **Stop execution** to confirm.

A **Running** execution moves to **Stopping** and then **Stopped**. A **Paused** execution becomes **Stopped** immediately, and a **Pending** one becomes **Cancelled**. All three are final; the next **Run** of the scan creates a new execution.

## View the Logs

**View logs** is available on every execution, whatever its status. Use it to see what a run did and why it ended.

1. Open the execution's **Actions** menu.
2. Click **View logs**.
3. Read the **Overview** tab for the run's milestones.
4. Click **Detailed logs** for the full record.
5. Click **Close**.

The dialog's title is **Logs — `<scan name>`**. Its header shows when the execution started and its status, and offers **Pause scan**, **Resume scan**, or **Stop scan** for an active run, so you can act without closing the dialog. The footer shows **Last updated** with the time the dialog last refreshed.

### Overview

The **Overview** tab is a short timeline of the run's milestones. It opens with **Scan started**, which names the source and its type, and **Initializing scan configuration**, which names what triggered the run. Progress updates follow with the number of objects scanned and counts of warnings and errors. A successful run ends with **Scan completed successfully in** followed by the duration, and **Total objects scanned**; a run with problems ends with **Scan completed with errors**, **Scan failed**, or **Scan cancelled**.

![Execution logs dialog Overview tab with execution summary](/images/accessanalyzer/26.1/scans/execution-logs-overview.webp)

### Detailed Logs

The **Detailed logs** tab shows the log lines the agent wrote during the run. It holds the last 1,000 entries, as the **Showing last 1,000 entries** footer says, and refreshes every 3 seconds while the execution is running. Type in **Search logs…** to filter the lines. **Auto-scroll** keeps the newest line in view on a live run; click **Pause scroll** to stop the view from moving while you read.

An execution that has just started shows **No logs available yet** until the agent's first lines arrive.

![Execution logs dialog Detailed logs tab with structured log lines](/images/accessanalyzer/26.1/scans/execution-logs-detailed.webp)

## Files tab

The **Files** tab of a Classification scan's execution lists every file the run recorded with findings, an error, or a skip. Clean files are counted, not listed: the footer reads, for example, **4,407 files recorded. 1,519 were clean and are not listed.**

![Files tab of a Classification scan execution listing files with findings, their severity, and classifiers](/images/accessanalyzer/26.1/classifiers/execution-files.webp)

| Column | What it shows |
|---|---|
| **Outcome** | **Findings**, **Error**, or **Skipped**. |
| **Path** | The file's full path. |
| **Type** | The file extension. |
| **Size** | The file size. |
| **Duration** | How long classifying the file took. |
| **Findings** | The number of findings in the file. |
| **Severity** | The highest severity among the file's findings. |
| **Classifiers** | The classifiers that reported a finding. |
| **Scanned** | When the run classified the file. |

A **◐** marker on a row means the file was classified only partly, because classification hit a time budget, a deadline, or the per-file match limit.

Use **Search paths** and the **Outcome**, **Severity**, and **Classifier** filters to narrow the list. Expand a row to see its findings, each with its severity, classifier, kind, and pattern. For an errored or skipped file, the expanded row shows the error the scan logged.

### Explain a finding

Click a finding to open its decision view. It draws how the classifier reached its verdict, from the file through each detector and its evidence to the severity that matched, and lists the **Summary**, **Conditions**, **Evidence**, and **Rule source** beside it.

![Decision view for a Spain SSN finding with masked evidence and the High severity it matched](/images/accessanalyzer/26.1/classifiers/finding-trace.webp)

The evidence shows each match masked: digits appear as `#`, letters as `x`, and punctuation as `*`, with up to 24 characters of context on each side. **Focus on result** hides the branches that didn't decide the result, and **Copy trace JSON** copies the full evaluation for troubleshooting.

### File list retention

Three settings on the **Classification** card of **Settings > Application** control what the **Files** tab keeps:

| Setting | Default | Details |
|---|---|---|
| **Decision traces** | On | When off, the run records findings without a decision view. |
| **Runs that keep their file list** | 3 | How many of a scan's latest runs keep their file lists, from 1 to 20. |
| **Days to keep file lists** | 90 | How long a run keeps its file list, from 7 to 90 days. |

When a run's file list is removed, its totals stay, and the **Files** tab reports **This run's file list was removed**.

## MIP labels tab

The **MIP labels** tab of a Classification scan's execution lists the files that a classifier chose a Microsoft Information Protection (MIP) sensitivity label for, and what happened to each one. To open it, go to **Configuration > Scans**, open the scan's executions, click **View details** in an execution's **Actions** menu, and then click **MIP labels**. Admins and Viewers can open it. [MIP labels](../../configuration/mip-labels/index.md) explains how a file gets a label.

A sentence before the table summarizes the run, such as **42 files would be encrypted with Highly Confidential. This was a dry run: no file was encrypted.** The counts in it are links that filter the table. While Access Analyzer is still labeling, the tab reads **`<N>` files are still being evaluated** and refreshes on its own.

| Column | What it shows |
|---|---|
| **File** | The file's path. |
| **Label** | The label chosen for the file. A sublabel shows as **`<parent>` / `<sublabel>`**. |
| **What happened** | The outcome; see [Label outcomes](#label-outcomes). |
| **When** | When Access Analyzer recorded the outcome. |

Use **Search paths…** and the two filters to narrow the list:

| Filter | Options |
|---|---|
| **Files from** | **This run**, the default, or **The whole source**. A differential run only looks at new or changed files, so choose **The whole source** to see every file's latest outcome. |
| **Files that** | **Would be encrypted**, the default, **Were encrypted**, **Kept the label they had**, **Are not Office files**, **Have a label that cannot be applied**, **Could not be read**, **Could not be checked**, **Were in use**, **Are too large to label**, **Were not written, no safety copy could be kept**, **Got a label that does not encrypt**, **Were skipped, encryption is off**, or **Every file with a label**. |

The tab opens on **Would be encrypted**, so a run that applied only labels that don't encrypt looks empty at first. Select **Got a label that does not encrypt** or **Every file with a label** to see its files.

Four of the **Files that** options list more than one outcome:

| Option | Outcomes it lists |
|---|---|
| **Kept the label they had** | **Already had this label**, **Kept a more sensitive label**, **Kept a label this app does not know**, and **Kept, the label would remove protection**. |
| **Have a label that cannot be applied** | **Label not ready in Microsoft yet**, **Not applied, the label lets users choose permissions**, and **Label no longer synced**. The problem is with the label, so it affects every file the label was chosen for. |
| **Were in use** | **Left as saved, it changed while being labeled** and **Left as it is, someone has it checked out or open**. |
| **Could not be read** | **Access denied**, **The file server refused access**, **File not found**, and **Could not be read**. |

### Label outcomes

| What happened | Meaning |
|---|---|
| **Labeled** | Access Analyzer applied a label that doesn't encrypt. |
| **Encrypted** | Access Analyzer applied a label that encrypts. |
| **Would be encrypted** | A dry run: the file passed every check, and nothing changed. |
| **Skipped, encryption is off** | The label encrypts, and **Labels that encrypt** is set to **Off**. |
| **Already had this label** | The file already carried the chosen label. |
| **Kept a more sensitive label** | The file has a label that Purview ranks higher, and the classifier doesn't replace more sensitive labels. |
| **Kept a label this app does not know** | The file has a label that isn't among the synced labels. |
| **Kept, the label would remove protection** | The file has a label that encrypts, and the chosen label doesn't. |
| **Not an Office file** | The file isn't a Word, Excel, or PowerPoint file, so no label was applied. |
| **Left as saved, it changed while being labeled** | On a File Server source, someone saved the file while Access Analyzer was labeling it. The next scan labels it. On SharePoint Online, Access Analyzer tries again instead. |
| **Left as it is, someone has it checked out or open** | On SharePoint Online, the file is checked out to someone, or open with a lock, so SharePoint refused the new version. Their draft isn't changed. A later scan that classifies the file labels it. |
| **Not checked: Rights Management not ready** | The label encrypts, and encryption isn't ready. See [Check that encryption is ready](../../configuration/mip-labels/labels-that-encrypt.md#check-that-encryption-is-ready). |
| **Access denied** | Azure Rights Management refused the app registration. For a file that's already encrypted, the app registration isn't a super user. |
| **The file server refused access** | The source's service account can't open or write the file on the file server. |
| **Too large to label** | The file is larger than the labeling worker has memory for. See [Supported sources and file types](../../configuration/mip-labels/index.md#supported-sources-and-file-types). |
| **Not written, no safety copy could be kept** | On a File Server source, Access Analyzer keeps a copy of the file on its own storage while it writes the label, and puts the original back if the write is cut short. It couldn't keep the copy, so it left the file alone. |
| **Label not ready in Microsoft yet** | The label encrypts, and its protection template hasn't reached Azure Rights Management. Microsoft can take up to 24 hours after you create or change the label in Purview. Run the scan again after that. |
| **Not applied, the label lets users choose permissions** | The label has people choose who can open the file when they apply it. An app can't make that choice, so choose another label in the classifier. |
| **File not found** | The file was moved or deleted after the scan classified it. |
| **Label no longer synced** | The chosen label isn't among the synced labels anymore. Sync the labels, or choose another label in the classifier. |
| **Could not be read** | Labeling failed for another reason, such as an Office file that a password encrypts. |

[Files that already have a label](../../configuration/mip-labels/apply-labels-with-classifiers.md#files-that-already-have-a-label) explains when a label is kept and how to change that.

### Encrypt the files from a dry run

Admins can encrypt the files that a dry run listed, without running the scan again.

1. On the **MIP labels** tab, keep **Files that** on **Would be encrypted**.
2. To encrypt every listed file, click **Encrypt all `<N>` files in this run**. To encrypt some, select their rows and click **Encrypt `<N>` files**.
3. In **Encrypt `<N>` files?**, click **Encrypt `<N>` files**.

A message confirms **Queued `<N>` files for encryption**. Each file is encrypted in place with its label, and only the people the label allows can open it afterwards.

:::warning
A file server has no version history to go back to. Encrypting a file on a File Server source can't be undone from Access Analyzer.
:::

The **Encrypt all** button isn't available while **Search paths…** holds text. Access Analyzer refuses the request in two cases:

| Message | Fix |
|---|---|
| "Labels that encrypt are off. Choose Dry run or Apply in Settings, under Classification, on the MIP labels tab, then encrypt these files." | Set the mode to **Dry run** or **Apply**. See [Choose what scans do with labels that encrypt](../../configuration/mip-labels/labels-that-encrypt.md#choose-what-scans-do-with-labels-that-encrypt). |
| "Rights Management has not accepted this app yet. Check encryption readiness in Settings, under Classification, on the MIP labels tab." | Fix the requirement the readiness check reports, and then click **Check now**. |

## Run a Scan Again

You can't retry an execution on its own. To collect again, run the scan:

1. Go to **Configuration > Scans**.
2. Open the scan's **Actions** menu and click **Run** (see [Row actions](index.md#row-actions)).

For each target source, Access Analyzer starts a fresh execution, resumes a paused one, or skips the source if an execution is still in progress. A Classification scan or an Active Directory Identity sync with its differential setting turned on collects only what changed since the last run; see [Scan types](scan-types.md).

## Retention

Access Analyzer deletes executions that ended as **Completed**, **Failed**, or **Cancelled** once they are 90 days old. This period is fixed. Access Analyzer never deletes **Completed with errors** or **Stopped** executions by age, so a partial or interrupted run stays visible for as long as you need it. Deleting a scan removes all of its executions at once, and removing a source from a scan's target removes that source's executions.
