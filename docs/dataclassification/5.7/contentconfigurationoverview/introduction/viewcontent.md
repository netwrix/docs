---
title: "View Results"
description: "View data processing statistics, crawled content, document status, and classifications for a source in Data Classification."
sidebar_position: 70
---

# View Results

## Data Processing Statistics

Select the source from the list on the **Sources** - **General** tab, and click the **Reports**
("chart") icon to view data processing statistics for that source.

## Content Crawling and Classification Results

Click a source row in the list of sources on the **General** tab to view the crawled data,
including the number of processed documents/URLs (_Documents_ column), the size of the crawled
content (_Size_), status, etc.

To browse the whole structure of the crawled content, click the items in the list. It is also
possible to filter the list by any field.

![pages_thumb_0_0](/images/dataclassification/5.7/admin/sources/pages_thumb_0_0.webp)

- Each document has an associated status (shown as the ID). Click the numeric ID to read the status
  description:

![status](/images/dataclassification/5.7/admin/sources/status.webp)

- Click the "Info" icon for the document/item to view its **Properties**, including summary,
  classifications (if any), etc.:

![classifications](/images/dataclassification/5.7/admin/sources/classifications.webp)

- For content sources that support writing the classifications back to the source system, i.e.
  "_tagging_" (writing classifications to SharePoint managed metadata fields):
    - a tick will also be displayed if tagging was successful
    - a cross displayed if tagging failed

See the related content source description for details.
