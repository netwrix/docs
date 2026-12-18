---
title: Run History
description: Follow every discovery and classification run on the History page, open a run's steps, logs, files, and MIP labels, and see how long runs are kept.
sidebar_position: 3
---

A run is one pass of one process (discovery or classification) over one source. Because sources collect continuously, each source adds a run every time a process finishes and starts again. Each run has its own status, object count, duration, steps, and logs. The History page lists them all.

## The History Page

Go to **Discovery > History**. The page lists every run, newest first, and refreshes itself while runs are in progress, so a running run's status, progress, and duration update without a reload. The [source dialog](index.md#the-source-dialog) lists a source's newest runs, and its **View all runs** link opens History filtered to that source.

![History page listing discovery runs of several sources with their job type, source type, status, progress, duration, and start time](/images/accessanalyzer/26.1/discovery/history.webp)

| Column | What it shows |
|---|---|
| **Source** | The source the run collected from, or **Source deleted**. |
| **Job type** | **Discover** for a discovery run, **Classify** for a classification run. |
| **Source type** | The source's type, such as **File Server**. |
| **Status** | The run's status; see [Run statuses](#run-statuses). |
| **Progress** | How many objects the run has processed so far, or in total after it has finished. A classification run shows a bar and a count of files against an estimated total, such as **3 / 4 files · 0.8 per minute (est.)**. See [What counts as an object](#what-counts-as-an-object). |
| **Duration** | How long the run ran, or has been running. The duration includes time spent paused. |
| **Started** | When the run started. |

**Search by source…** matches the source name. The **Source**, **Job type**, **Status**, and **Source type** filters narrow the list. Sort by **Source**, **Job type**, **Status**, or **Started**. The table shows 10, 25, 50, or 100 rows per page.

For example, to see why a file server's classification keeps failing, select the source in **Source**, select **Classify** in **Job type** and **Failed** in **Status**, and click the newest row.

### The Run Dialog

Click a run's row to open its dialog. The dialog shows the run's status, type, source, source type, start time, duration, and object count; its **Steps**; and the **Logs** and **Performance** tabs. **Open full view** opens the [run page](#the-run-page), and a classification run adds **View files**, which opens the run page on its **Files** tab.

Each run lists its steps with a status, a duration, and start and end times. A discovery run has two: **Discovery**, which collects the data, and **Report refresh**, which brings it into the dashboards and reports. A run shows **Post-processing** while its report refresh runs.

When another run of the same source already has a report refresh going, a run's **Report refresh** step joins it instead of starting its own, and ends the way that refresh ends. The run fails if the joined refresh fails, or if it hasn't finished within 6 hours.

### What Counts as an Object

An object is one item the run counted. What counts depends on the process and the source type.

| Process | Source type | Each of these counts as one object |
|---|---|---|
| **Discovery** | **File Server** | A share, a folder, or a file. The share also stands for its top-level folder, so that folder doesn't count a second time. |
| **Discovery** | **SharePoint Online** | A site collection, a site, a list or library, a folder, or a file or list item. |
| **Classification** | **File Server** | A file the run processed, whether it was clean, had findings, or couldn't be read. Empty files, and files that the [classification settings](settings.md#which-files-qualify) leave out for size or extension, aren't part of the run, so they don't count. |
| **Classification** | **SharePoint Online** | A document the run checked. Documents it skips because they're empty, or because the [classification settings](settings.md#which-files-qualify) leave them out for size or extension, still count. |
| **Discovery** | **Active Directory** | A user, group, computer, or managed service account. Group memberships don't count separately. |
| **Discovery** | **Entra ID** | A user, a group, or another directory object the run reads. |

Permission entries never count as objects.

The count belongs to one run and starts from zero each time:

- File Server discovery reads everything in its scope on every run, so a run on a share that hasn't changed shows the same number.
- SharePoint Online discovery with **Differential scan** on, and Active Directory discovery with **Differential Scan** on, count only what changed since the previous run.
- Classification with **Differential scan** on, the default, counts only the files that are new or changed since classification last read them, so a run on a source where few files changed can show only a few files, or none.

While a run is in progress, the count rises in steps rather than one object at a time, because Access Analyzer records objects in batches. The final count appears when the run finishes.

The dashboards count differently: **Total Objects Scanned** on the [Data security dashboard](../dashboards-reports/dashboards/data-security.md) counts each object in the latest inventory once, however many runs read it.

## Run Statuses

| Status | Meaning |
|---|---|
| **Pending** | Created and waiting to start. |
| **Queued** | Waiting for capacity. See [How the interval sets the order](schedule-and-freshness.md#how-the-interval-sets-the-order). |
| **Running** | Collecting data. |
| **Pausing** | Pause requested; the run is saving its progress. |
| **Paused** | Paused by an Admin with **Pause run** or **Pause**. It stays paused until someone resumes or stops it. |
| **Paused · blackout** | Paused for a blackout window. It resumes when the window ends. |
| **Paused · manual run first** | Paused to make room for a manual run. It resumes on its own. |
| **Paused · all sources** | Paused by **Pause all sources**. It resumes when the switch is turned off. |
| **Resuming** | Resume requested; the run is continuing from its saved progress. |
| **Stopping** | Stop requested; the run is shutting down. |
| **Post-processing** | Collection is done and the report refresh is running. |
| **Completed** | Finished, and the run's data is in the reports. |
| **Failed** | The run ended without finishing. |
| **Stopped** | **Stop run** or **Stop** ended it, or Access Analyzer stopped the discovery run to free space for the other discovery runs. See [When discovery queue storage fills up](index.md#when-discovery-queue-storage-fills-up). |
| **Cancelled** | Ended before it could finish, such as a pending run that was stopped, or a run that was still in progress when Access Analyzer was upgraded. |

**Completed**, **Failed**, **Stopped**, and **Cancelled** are final; a run in one of those states never changes again.

There's no retry for a run. While automatic runs are on, the process starts its next run on its own after a failure, first after 1 minute and then after a longer wait with each failure in a row, up to 1 hour. To run again right away, click **Run now** in the source dialog. See [Run a process now](index.md#run-a-process-now).

## The Run Page

**Open full view** in the run dialog, and **View run** in the source dialog, open the run page. Its title names the process and the source, such as **Discovery of Finance file server**, and **Back to history** returns to the History page.

![Run page of a completed discovery run with its status, type, source, start time, duration, and object count, the Discovery and Report refresh steps, and the Logs and Performance tabs](/images/accessanalyzer/26.1/discovery/run-page.webp)

The page shows the same facts and steps as the run dialog. Click a step to show its own logs and performance. The tabs are:

- **Logs**: the log lines the run wrote. Search the messages, filter by level (**Error**, **Warning**, **Info**, **Debug**) and by source, show times in **UTC** or **Local**, wrap long lines, step from one error to the next, and click **Export logs** to download them. Only Admins can read logs; for Viewers the tab says **Logs available to administrators only**.
- **Performance**: charts of the run's throughput, such as the objects saved per minute.
- **Files**: classification runs only. See [Files tab](#files-tab).
- **MIP labels**: classification runs only. See [MIP labels tab](#mip-labels-tab).

While the run is in progress, Admins can click **Pause**, **Resume**, or **Stop** on the page. They act like **Pause run**, **Resume run**, and **Stop run** in the source dialog; see [Pause, resume, or stop a run](index.md#pause-resume-or-stop-a-run).

## Files tab

The **Files** tab of a classification run lists every file the run recorded with findings, an error, or a skip. Clean files are counted, not listed: the footer reads, for example, **4,407 files recorded. 1,519 were clean and are not listed.**

![Files tab of a classification run listing files with findings, their severity, and classifiers](/images/accessanalyzer/26.1/classifiers/execution-files.webp)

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

Use **Search paths** and the **Outcome**, **Severity**, and **Classifier** filters to narrow the list. Expand a row to see its findings, each with its severity, classifier, kind, and pattern. For an errored or skipped file, the expanded row shows the error the run logged.

### Explain a finding

Click a finding to open its decision view. It draws how the classifier reached its verdict, from the file through each detector and its evidence to the severity that matched, and lists the **Summary**, **Conditions**, **Evidence**, and **Rule source** beside it.

![Decision view for a Spain SSN finding with masked evidence and the High severity it matched](/images/accessanalyzer/26.1/classifiers/finding-trace.webp)

The evidence shows each match masked: digits appear as `#`, letters as `x`, and punctuation as `*`, with up to 24 characters of context on each side. **Focus on result** hides the branches that didn't decide the result, and **Copy trace JSON** copies the full evaluation for troubleshooting.

### File list retention

Three settings control what the **Files** tab keeps. **Decision traces** is under **Findings** on **Settings > Classification > General**, and the other two are under **Run file lists** on **Settings > Retention**:

| Setting | Default | Details |
|---|---|---|
| **Decision traces** | On | When off, the run records findings without a decision view. |
| **Runs that keep their file list** | 3 | How many of a source's latest classification runs keep their file lists, from 1 to 20. |
| **Keep file lists for** | 90 days | How long a run keeps its file list, from 7 to 90 days. |

These settings don't apply to a source's newest completed full classification pass, or to any run after it: those runs keep their file lists and findings until they're 90 days old. A differential run lists only the files it read, so the full pass holds the findings of every file that hasn't changed since.

When a run's file list is removed, its totals stay, and the **Files** tab reports **This run's file list was removed**.

## MIP labels tab

The **MIP labels** tab of a classification run lists the files that a classifier chose a Microsoft Information Protection (MIP) sensitivity label for, and what happened to each one. To open it, go to **Discovery > History**, select **Classify** in **Job type**, click the run's row, click **Open full view**, and then click **MIP labels**. Admins and Viewers can open it. [MIP labels](../../configuration/mip-labels/index.md) explains how a file gets a label.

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
| **Left as saved, it changed while being labeled** | On a File Server source, someone saved the file while Access Analyzer was labeling it. The next classification run labels it. On SharePoint Online, Access Analyzer tries again instead. |
| **Left as it is, someone has it checked out or open** | On SharePoint Online, the file is checked out to someone, or open with a lock, so SharePoint refused the new version. Their draft isn't changed. A later classification run that reads the file labels it. |
| **Not checked: Rights Management not ready** | The label encrypts, and encryption isn't ready. See [Check that encryption is ready](../../configuration/mip-labels/labels-that-encrypt.md#check-that-encryption-is-ready). |
| **Access denied** | Azure Rights Management refused the app registration. For a file that's already encrypted, the app registration isn't a super user. |
| **The file server refused access** | The source's service account can't open or write the file on the file server. |
| **Too large to label** | The file is larger than the labeling worker has memory for. See [Supported sources and file types](../../configuration/mip-labels/index.md#supported-sources-and-file-types). |
| **Not written, no safety copy could be kept** | On a File Server source, Access Analyzer keeps a copy of the file on its own storage while it writes the label, and puts the original back if the write is cut short. It couldn't keep the copy, so it left the file alone. |
| **Label not ready in Microsoft yet** | The label encrypts, and its protection template hasn't reached Azure Rights Management. Microsoft can take up to 24 hours after you create or change the label in Purview. The next classification run after that applies it. |
| **Not applied, the label lets users choose permissions** | The label has people choose who can open the file when they apply it. An app can't make that choice, so choose another label in the classifier. |
| **File not found** | The file was moved or deleted after classification read it. |
| **Label no longer synced** | The chosen label isn't among the synced labels anymore. Sync the labels, or choose another label in the classifier. |
| **Could not be read** | Labeling failed for another reason, such as an Office file that a password encrypts. |

[Files that already have a label](../../configuration/mip-labels/apply-labels-with-classifiers.md#files-that-already-have-a-label) explains when a label is kept and how to change that.

### Encrypt the files from a dry run

Admins can encrypt the files that a dry run listed, without running classification again.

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
| "Labels that encrypt are off. Choose Dry run or Apply in Settings, under Classification, on the MIP labels tab, then encrypt these files." | Set the mode to **Dry run** or **Apply**. See [Labels that encrypt](../../configuration/mip-labels/labels-that-encrypt.md). |
| "Rights Management has not accepted this app yet. Check encryption readiness in Settings, under Classification, on the MIP labels tab." | Fix the requirement the readiness check reports, and then click **Check now**. |

## Retention

Access Analyzer deletes runs that ended as **Completed**, **Failed**, **Stopped**, or **Cancelled** once they started more than 90 days ago. It always keeps each process's newest run, however old. Deleting a source deletes all of its runs.
