---
title: MIP labels
description: How Access Analyzer applies and reads Microsoft Information Protection sensitivity labels during classification, and what it supports.
---

Microsoft Information Protection (MIP) sensitivity labels are the labels your organization defines in Microsoft Purview, such as **Confidential** or **Highly Confidential**. With MIP labeling on, classification can label the files where it finds sensitive data, so the label follows the file wherever Microsoft 365 enforces it.

MIP labeling adds three things to classification:

- **Apply labels.** Each classifier can name a label for each severity. When the classifier reports a finding at that severity, Access Analyzer applies the label to the file.
- **Read labels.** Classification of a File Server source records the sensitivity label that's already on each Office file it classifies. The **Sensitive data** dashboard of the **File servers** reports lists the files with a label. Classification of a SharePoint Online source doesn't record the labels it finds.
- **Classify protected files.** Classification can open files that a label encrypted and classify their content, once Azure Rights Management accepts the app registration.

MIP labeling is off by default. You need the Admin role to turn it on, change its settings, and choose labels in classifiers.

## How labeling works

1. You turn on MIP labeling and connect a Microsoft Purview account with the certificate of an app registration in your Microsoft Entra tenant. See [Connect to Microsoft Purview](connect-to-microsoft-purview.md).
2. You sync the labels from Purview, and then choose a label for a severity in one or more classifiers. See [Apply labels with classifiers](apply-labels-with-classifiers.md).
3. The source's next classification run classifies each file it reads as usual. When a classifier with a label for the severity it found reports a finding, Access Analyzer applies that label to the file.
4. The **MIP labels** tab of the classification run lists what happened to each file. Go to **Discovery > History**, click the run's row, click **Open full view**, and then click **MIP labels**. See [MIP labels tab](../../admin/discovery-and-classification/history.md#mip-labels-tab).

:::warning
A label that doesn't encrypt is applied on the next classification run, with no preview. Labels that encrypt are skipped until you choose otherwise, and you can preview them with a dry run first. See [Labels that encrypt](labels-that-encrypt.md).
:::

:::note
Neither [Pause all sources](../../admin/discovery-and-classification/index.md#pause-all-sources) nor a source's [blackout schedule](../../admin/discovery-and-classification/schedule-and-freshness.md#blackout-schedules) holds label writes. The writes that a classification run queued, and the encryption you start from the **MIP labels** tab, go on through both. Turning MIP labeling off is the only way to stop them: a waiting write that finds labeling off ends without writing the label, and doesn't resume when you turn labeling back on.
:::

### When classification reads every file again

With **Differential scan** on, the default, classification reads only the files that changed since it last read them, so on its own it would never label a file that hasn't changed. While MIP labeling is on with an authenticated Purview account, a change to what labeling writes makes each source's next classification run read every file once:

- Turning MIP labeling on.
- Changing whether a label replaces the label a file already has, or the mode for labels that encrypt.
- Changing the labels a classifier chooses for its severities.
- A label sync that changes a label's priority, or whether a label is active, can be applied, or protects files.

On a SharePoint Online source, that run downloads every document again. The run after it is differential again. Turning MIP labeling off doesn't force such a run, and neither does an upgrade.

For example, after you add the **Confidential** label to the High severity of a classifier, each source's next classification run reads every file and labels the ones that classifier finds at High, including files that haven't changed in years.

## Supported sources and file types

Access Analyzer applies labels on **File Server** and **SharePoint Online** sources. Other source types have no classification, so they get no labels.

| Source type | Files that get a label | How the label is written |
|---|---|---|
| **File Server** | Word, Excel, and PowerPoint files, including their macro-enabled and template variants | In place over SMB, with the source's service account. The file keeps its owner and permissions. |
| **SharePoint Online** | Word, Excel, and PowerPoint files by default. With the **Microsoft Graph** method, PDFs are labeled too. | As a new version of the file. See [Choose how labels are written to SharePoint](apply-labels-with-classifiers.md#choose-how-labels-are-written-to-sharepoint). |

Access Analyzer identifies an Office file by its content, not by its file extension. These files don't get a label:

- Files in any other format, including the older `.doc`, `.xls`, and `.ppt` formats. The **MIP labels** tab lists them as **Not an Office file**.
- Files that classification skips because of their size. Classification reads files up to **Maximum file size**, 10 MB by default, so a larger file gets no label until you raise that limit on **Settings > Classification > Files**. See [Classification settings](../settings/application.md#file-server-scanning-and-sharepoint-scanning).
- Files that are too large for the labeling worker's memory. With the default worker size, that's about 50 MB for a label that doesn't encrypt and about 30 MB for a label that encrypts. The **MIP labels** tab lists them as **Too large to label**.
- Office files that a password encrypts.

## What you need

- The Admin role in Access Analyzer.
- An app registration in your Microsoft Entra tenant, with a certificate and the Microsoft Graph permissions that [Connect to Microsoft Purview](connect-to-microsoft-purview.md#before-you-begin) lists.
- For File Server sources, a service account that can modify the files. Access Analyzer writes each label with the source's own service account.
- For File Server sources, a network path from the Access Analyzer server to the file server over SMB. The server writes each label itself, also for a source whose runs go to another agent.
- For labels that encrypt, and to classify protected files, the Azure Rights Management requirements in [Labels that encrypt](labels-that-encrypt.md#requirements).

Access Analyzer connects to one Purview account for the whole installation.
