---
title: "Use Tagging"
description: "Learn how tagging in Netwrix Data Classification writes classification attributes back to content files and the steps to enable it."
sidebar_position: 40
---

# Use Tagging

## Overview

Tagging in Netwrix Data Classification means writing classification attributes back to the content
files. Tagging enables external systems (that is, not directly integrated with Netwrix Data
Classification) to use the automatically generated classifications for a variety of business
purposes, for example:

- Enriching the search experience
- Driving the application of DLP/Security labelling
- Enabling external workflow applications
- Applying IT policies to the classified objects

Tagging works as natively as possible with each source type. Therefore, each
integration varies in the way it writes classifications, with some overlaps.

Typically, to use tagging, you need to take the following steps:

1. Ensure you loaded an appropriate license to enable document tagging. For that, go to
   **System Configuration** →**Config → Licensing → Licensing Summary**.
2. Ensure that the credentials you plan to use for accessing the source system have the
   appropriate **Modify** permissions.
3. Ensure that you enabled tagging for the source objects— for that, select the **Write
   Classifications** option in the source settings.
4. Configure the source-specific settings to map the classifications results back to the source
   properties, as described in the related section.

:::note
If you are unsure of the correct source-specific settings to use, consider initially working with some sandbox data.
:::


You can **Pause** source processing while you are configuring the correct settings to ensure that no
tagging occurs with partial/incorrect configuration settings.

## Configure tagging for content sources

To learn how to set up tagging for the certain content sources, refer to related sections of these
chapters:

- [Box](/docs/dataclassification/5.8/contentconfigurationoverview/introduction/manage/managebox.md)
- [Database](/docs/dataclassification/5.8/contentconfigurationoverview/introduction/manage/managedatabase.md)
- [Manage File System](/docs/dataclassification/5.8/contentconfigurationoverview/introduction/manage/managefilesystem.md)
- [ Google Drive](/docs/dataclassification/5.8/contentconfigurationoverview/introduction/manage/managegoogledrive.md)
- [SharePoint](/docs/dataclassification/5.8/contentconfigurationoverview/introduction/manage/introduction/introduction.md)
