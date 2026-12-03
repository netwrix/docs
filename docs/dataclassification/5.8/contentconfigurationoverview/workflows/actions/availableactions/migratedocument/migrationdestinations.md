---
title: "Configure destinations for Migration action"
description: "Set up migration sources and destinations in Netwrix Data Classification so workflows can use Migration, and add, edit, or delete configs."
sidebar_position: 10
---

# Configure destinations for Migration action

To use **Migration** as a workflow automated action, ensure you have migration sources and
destinations properly configured.

The product supports migration for the following sources:

- Databases
- Exchange (_.eml_ items)
- File Systems
- Google Drive
- SharePoint (2010+)

The product supports the following targets as destinations:

- Box
- CMIS
- Content Server
- File System
- Google Drive
- SharePoint

The following table describes the supported migration options.

| Source Type    | Source | Update Source Item | Move | Mark source Read Only | Structured Migration | Destination | Migration Config Type |
| -------------- | ------ | ------------------ | ---- | --------------------- | -------------------- | ----------- | --------------------- |
| Box            |        |                    |      |                       |                      |             |                       |
| CMIS           |        |                    |      |                       |                      |             |                       |
| Content Server |        |                    |      |                       |                      |             |                       |
| Dropbox        |        |                    |      |                       |                      |             |                       |
| Exchange       |        |                    |      |                       |                      |             |                       |
| File System    |        |                    |      |                       |                      |             |                       |
| Google Drive   |        |                    |      |                       |                      |             |                       |
| Http           |        |                    |      |                       |                      |             |                       |
| Salesforce     |        |                    |      |                       |                      |             |                       |
| SharePoint     |        |                    |      |                       |                      |             |                       |
| Sql            |        |                    |      |                       |                      |             |                       |

Add the migration location as a source.

**To configure migration destination**

Under the **Workflows** menu click **Configs**, then click **Migration Configs** on the right.

The three-gears icon in the tab header indicates migration providers that already have configured
destinations:

![migration_destination_ready_thumb_0_48](/images/dataclassification/5.8/admin/workflows/migration_destination_ready_thumb_0_48.webp)

Click the tab for the migration destination you need.

To add a new configuration, click Add.

To modify existing configuration, click Edit.

To remove a configuration from the list, click Delete.

If the type is ‘Source’, add the migration location as a source. With custom configs, you can specify a location without adding it as a source.
