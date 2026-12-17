---
title: "Workflow Actions"
description: "Find which Data Classification workflow actions run when rule conditions match, and which actions each content source type supports, such as Exchange and SharePoint."
sidebar_position: 30
---

# Workflow Actions

Actions are automated operations that the product performs on documents when rule conditions match. There are two types of workflow actions:

- Generic actions available for any type of document. These are:

    - [Email Alert](/docs/dataclassification/5.8/configuration/workflows/actions/emailalert/emailalert.md)
    - [Migrate Document](/docs/dataclassification/5.8/configuration/workflows/actions/migratedocument/migratedocument.md)
    - [Apply Additional Classification](/docs/dataclassification/5.8/configuration/workflows/actions/classification.md)

- Source-specific actions

The product executes workflow actions at the final stage of the document processing.

## Available Actions by Source

This table lists the workflow actions available for each content source type.

| Content source type     | Available actions                                                                                                                                                                                                                                                                                                      |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Exchange                | [Email Alert](/docs/dataclassification/5.8/configuration/workflows/actions/emailalert/emailalert.md) [Migrate Document](/docs/dataclassification/5.8/configuration/workflows/actions/migratedocument/migratedocument.md) [Apply Additional Classification](/docs/dataclassification/5.8/configuration/workflows/actions/classification.md) [Advanced Actions for Exchange](/docs/dataclassification/5.8/configuration/workflows/actions/exchange.md)\*: delete email, move email                                                                                  |
| File System             | [Email Alert](/docs/dataclassification/5.8/configuration/workflows/actions/emailalert/emailalert.md) [Migrate Document](/docs/dataclassification/5.8/configuration/workflows/actions/migratedocument/migratedocument.md) [Apply Additional Classification](/docs/dataclassification/5.8/configuration/workflows/actions/classification.md) [Advanced Actions for File System](/docs/dataclassification/5.8/configuration/workflows/actions/files/files.md)\*: update permissions, add/remove MIP label                                                                  |
| Google Drive            | [Email Alert](/docs/dataclassification/5.8/configuration/workflows/actions/emailalert/emailalert.md) [Migrate Document](/docs/dataclassification/5.8/configuration/workflows/actions/migratedocument/migratedocument.md) [Apply Additional Classification](/docs/dataclassification/5.8/configuration/workflows/actions/classification.md)                                                                                                                                                                             |
| SharePoint              | [Email Alert](/docs/dataclassification/5.8/configuration/workflows/actions/emailalert/emailalert.md) [Migrate Document](/docs/dataclassification/5.8/configuration/workflows/actions/migratedocument/migratedocument.md) [Apply Additional Classification](/docs/dataclassification/5.8/configuration/workflows/actions/classification.md) [Advanced Actions for SharePoint](/docs/dataclassification/5.8/configuration/workflows/actions/sharepoint/sharepoint.md)\*: send classification value, filtered targeted meta update, write/remove O365 label, copy/move document |
| SQL and other databases | [Email Alert](/docs/dataclassification/5.8/configuration/workflows/actions/emailalert/emailalert.md) [Migrate Document](/docs/dataclassification/5.8/configuration/workflows/actions/migratedocument/migratedocument.md) [Apply Additional Classification](/docs/dataclassification/5.8/configuration/workflows/actions/classification.md)                                                                                                                                                                             |

\* — You can only configure these actions using the Advanced UI dialog window.
