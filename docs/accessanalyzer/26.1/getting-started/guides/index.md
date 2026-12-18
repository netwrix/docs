---
title: Guides
description: One guide per platform, taking a new administrator from an empty install to the first populated dashboard or report.
---

Each guide covers one platform from start to finish: the service account, the source with its discovery and classification settings, the first runs, and where the results appear. Follow a guide once, right after [installing Access Analyzer](../../install/index.md). After that, the reference sections for [Discovery and classification](../../admin/discovery-and-classification/index.md), [Sources](../../configuration/sources/index.md), and [Dashboards and reports](../../admin/dashboards-reports/index.md) cover the day-to-day detail.

Before you start, ensure you can sign in to Access Analyzer with the [Admin role](../../admin/users.md).

| Guide | Source type label | Service account type | Processes the source runs | Where results appear |
|-------|-------------------|----------------------|---------------------------|----------------------|
| [Scan SMB file servers](./smb-file-servers.md) | **File Server** | **Username/password** | Discovery, then classification | Data security dashboard, File system reports |
| [Scan Active Directory](./active-directory.md) | **Active Directory** | **Username/password** | Discovery | Active Directory dashboard, Active Directory identity reports |
| [Scan Entra ID](./entra-id.md) | **Entra ID** | **Client ID/secret** | Discovery | Entra ID identity reports |
| [Scan SharePoint Online](./sharepoint-online.md) | **SharePoint Online** | **Client ID/certificate** | Discovery, then classification | Data security dashboard, SharePoint reports |

There's no scan to create in any guide. Adding the source sets up its processes, and with automatic runs on, the default, they start on their own.

The guides are independent, but they work best in pairs. File system permission reports show account and group names only after discovery of an Active Directory source has completed for the domain, so follow the Active Directory guide alongside the SMB file servers guide. SharePoint permission reports expand group membership using the latest discovery run of an Entra ID source for the same tenant; without it, Access Analyzer calculates permissions from SharePoint data alone. Pair the SharePoint Online guide with the Entra ID guide.
