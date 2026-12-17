---
title: "Outlook Mail Archive"
description: "Set up the Outlook Mail Archive source in Data Classification to crawl and classify PST file content, add mailboxes, and choose an image processing mode."
sidebar_position: 80
---

# Outlook Mail Archive

Use the Outlook Mail Archive source configuration screen to enable the crawling and
classification of content stored in PST files:

:::note
If you want to make other configuration changes before collection of the source occurs
ensure you tick the checkbox Pause source on creation.
:::


![add_outlook](/images/dataclassification/5.7/admin/sources/exchangemailbox/add_outlook.webp)

Multiple mailboxes can be added at one time via the "+" button. Collection will process all folders
/ emails / attachments within the mailbox - associating the attachment text with the respective
email.

Select documents' images processing mode:

- Disabled – documents' images will not be processed.
- Default – defaults to the source settings if configuring a path or the global setting if
  configured on a source.
- Normal – images are processed with normal quality settings.
- Enhanced – upscale images further to allow more.

Folders / Items can be excluded from processing via the Exchange Exclusions management screen.
