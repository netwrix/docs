---
title: Classifiers
description: How Access Analyzer uses classifiers, patterns, lists, and checksums to find sensitive data during classification, and where you manage them.
---

A classifier decides whether a file holds one kind of sensitive data, such as credit card numbers, a national ID, or your own employee badge numbers, and how severe the finding is. When classification reads a file, it extracts the text and runs every classifier the source selects against it. Each classifier that fires records a finding on the file with a severity of **Critical**, **High**, **Medium**, or **Low**.

A classifier is built from smaller parts, all managed on the Classifiers page:

| Part | What it is | Example |
|---|---|---|
| **Pattern** | A regular expression or a keyword list that finds candidate values in the text. | `\bEMP-\d{6}\b` finds values shaped like an employee badge number. |
| **List** | A set of words or phrases that filters and patterns read, such as the labels that tend to appear next to a value. | **employee id**, **badge**, and **staff number**. |
| **Checksum** | A check-digit rule that a candidate value must pass. | **Luhn (payment cards)** rejects most digit strings that only look like card numbers. |
| **Classifier** | Detectors that use patterns, filters that keep only the matches worth reporting, and severity rules that decide how serious the finding is. | **Credit Cards** reports a card number that passes the Luhn check and sits near a card label. |

Access Analyzer ships built-in classifiers, together with the patterns, lists, and checksums they use. You can publish or unpublish any classifier, change a built-in classifier by copying it, and build new classifiers of your own.

To manage classifiers, go to **Classification > Classifiers**. The page is available to the Admin role; see [Users and roles](../../admin/users.md).

## The Classifiers page

The page has four tabs:

- **Classifiers** lists every classifier. See [The Classifiers tab](#the-classifiers-tab).
- **Patterns** lists the regular expressions and keyword lists that detectors use. See [Patterns](patterns.md).
- **Lists** holds the word lists that filters and patterns read. See [Lists](lists.md).
- **Checksums** holds the check-digit rules that filters can require. See [Checksums](checksums.md).

The selected tab is part of the page address, so you can bookmark a tab or share a link to it.

## The Classifiers tab

![Classifiers tab listing built-in classifiers with their regulations and Published switches](/images/accessanalyzer/26.1/classifiers/classifiers-list.webp)

The toolbar has a **Search classifiers** field and four filters, followed by **Import** and **New classifier**:

| Filter | Options |
|---|---|
| **Type** | **All types**, **Built-in**, or **Custom**. |
| **Regulation** | **All regulations**, or a regulation at least one classifier supports, such as **GDPR** (General Data Protection Regulation), **HIPAA** (Health Insurance Portability and Accountability Act), or **PCI DSS** (Payment Card Industry Data Security Standard). |
| **Publish status** | **All statuses**, **Published**, or **Unpublished**. |
| **Filter by labels** | Classifiers that carry the labels you pick. |

**Search classifiers** matches names, descriptions, regulations, labels, and the names of the patterns a classifier uses.

The table has these columns:

| Column | What it shows |
|---|---|
| **Name** | The classifier name. Click it to open the classifier in the builder. |
| **Description** | What the classifier finds and the data categories it covers. |
| **Type** | **Built-in** for classifiers that ship with the product, **Your copy** for an edited copy of a built-in, or **Custom**. |
| **Regulations** | Up to three regulations the classifier supports, then a **+N** chip for the rest. |
| **Labels** | Key and value labels you attached to the classifier. |
| **Published** | A switch that controls whether classification can run the classifier. |
| **Actions** | The row menu. See [Row actions](#row-actions). |

The per-country IBAN (International Bank Account Number) classifiers share one row, **Bank account numbers (IBAN)**, and its **Published** switch shows on only when every country's classifier is published.

Select rows to apply **Edit labels** to several classifiers at once.

### Row actions

| Classifier | Actions |
|---|---|
| Built-in | **Open** shows it read-only in the builder. **Edit a copy** creates your copy, or **Open your copy** opens the copy you already made. **Edit labels**. |
| Your copy or custom | **Edit**, **Try it**, **Edit labels**, **Export**, and **Delete**. Your copy of a built-in also has **Restore the built-in**. |

![Actions menu for a built-in classifier with Open, Edit a copy, and Edit labels](/images/accessanalyzer/26.1/classifiers/classifier-actions.webp)

**Try it** tests a saved classifier on sample text; see [Test a classifier](build-a-classifier.md#test-a-classifier). It stays unavailable for about two minutes after a save, until classification can run the new version. **Export** downloads the classifier as a JSON file that **Import** on another installation accepts. An import file can be up to 2 MB and hold up to 50 classifiers.

When you delete a classifier, classification stops running it from the next run. Findings it already recorded stay. A warning names the sources that pick the classifier by name or by label, such as "1 source stops classifying with it from the next run: Finance file server.", and adds "Classification of a source left with no classifiers fails until you choose one."

## Published and unpublished classifiers

Only published classifiers are offered on a source's **Classification** step, and only published classifiers run. A classifier you build is published when you save it, so there's no separate publish step. Turn a classifier's **Published** switch off to stop classification from running it without deleting it, for example while you rework a custom classifier, or when a built-in classifier finds data your organization doesn't track. The switch saves as soon as you change it, and a message confirms it: **`<name>` is published** or **`<name>` is unpublished**. When unpublishing affects sources that pick the classifier by name or by label, a warning names the sources, which stop running the classifier from their next run.

A source set to **All published classifiers** picks up any classifier you publish later, and a source set to **Classifiers matching labels** picks up one that carries its labels. Both drop any classifier you unpublish. A source set to **Specific classifiers** runs only the ones in its list. See [How a source picks its classifiers](#how-a-source-picks-its-classifiers).

## Built-in and custom classifiers

The rules of a built-in classifier are read-only. When you open one, a banner reads "This classifier ships with the product, so its rules are read-only". With Microsoft Information Protection (MIP) labeling on, you can still choose the MIP label each severity of a built-in classifier applies; see [Apply labels with classifiers](../mip-labels/apply-labels-with-classifiers.md#built-in-classifiers).

To change a built-in classifier, open its **Actions** menu and click **Edit a copy**, or click **Edit a copy** in the builder. Access Analyzer creates a copy with the same rules, marked **Your copy**, and a message confirms that the copy now runs in place of the built-in classifier. Sources that select the built-in classifier run your copy instead, with no change to the sources. To go back to the shipped version, click **Restore the built-in** in the copy's **Actions** menu; this deletes your copy.

Custom classifiers are yours to create, test, edit, and delete. See [Build a classifier](build-a-classifier.md).

## How a source picks its classifiers

Each File Server and SharePoint Online source chooses its classifiers on the **Classification** step of the source page, under **Classifiers**:

- **All published classifiers**, the default for a new source, runs every published classifier, including ones published later.
- **Specific classifiers** runs exactly the classifiers you select. The list stays fixed until you edit the source.
- **Classifiers matching labels** runs every published classifier that has all of the labels you enter under **Classifier labels**. Access Analyzer evaluates the labels each time a run starts, so a classifier you label or publish later runs automatically.

![Classification step of the Add source page with the three classifier choices and the File Server classification settings](/images/accessanalyzer/26.1/discovery/classification-step.webp)

The step lists only published classifiers. With **Specific classifiers**, use **Search classifiers…** and the regulation filter to narrow the list. With **Classifiers matching labels**, the step lists the classifiers that match today; you can save labels that match nothing yet, and a run uses whatever published classifiers match when it starts. For the other settings on the step, see [Discovery and classification settings](../../admin/discovery-and-classification/settings.md#classifiers).

:::note
Access Analyzer converts pattern groups from earlier versions into classifiers automatically. Each group becomes a custom classifier with the group's name, the group's patterns get a `group=<name>` label, and a source whose classification selected the group runs the new classifier.
:::

## What classification reads {#what-a-scan-classifies}

Classification extracts text from Excel workbooks, Word documents, Portable Document Format (PDF) files, plain text files, images, and scanned PDFs. It can't read encrypted Office documents.

Classification skips files above the size limit. The default limit is 10 MB for both File Server and SharePoint Online sources, adjustable between 1 and 100 MB. Each source type also has an include list of file types to classify, used by default, and an exclude list of media, binaries, fonts, and similar files, used when the include list is off or empty. These settings are on **Settings > Classification > Files**, one set for each source type; see [Classification settings](../settings/application.md#file-server-scanning-and-sharepoint-scanning).

## Where findings appear

Each classification run lists the files it read on its **Files** tab, with the outcome, severity, and classifiers for every file with findings. Each finding opens a decision view that explains how the classifier reached its verdict. See [Files tab](../../admin/discovery-and-classification/history.md#files-tab).

Findings never store the matched values. The decision view shows each match and up to 24 characters around it masked: digits appear as `#`, letters as `x`, and punctuation as `*`, so you can see the shape of the evidence without the data itself. Only the pattern's own fixed text, such as the `AKIA` prefix of an AWS access key, stays readable.

When a classifier has a MIP label for the severity it found, Access Analyzer also applies that label to the file. The run's **MIP labels** tab lists those files. See [MIP labels](../mip-labels/index.md).

The **Sensitive Data Overview** reports and the [Data security dashboard](../../admin/dashboards-reports/dashboards/data-security.md) summarize findings across your sources. See [Dashboards and reports](../../admin/dashboards-reports/index.md).
