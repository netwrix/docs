---
title: Sources
description: Add, edit, label, and delete the file and identity systems Access Analyzer collects from, and follow each source's discovery and classification.
---

Sources are the systems that Access Analyzer connects to and collects from. Each source is one system: a file server, an Active Directory domain, an Entra ID tenant, or a SharePoint Online tenant. Every source has a type and a connection (where the system is), and usually a service account (how Access Analyzer signs in to it). Each source also owns its own discovery and, for file servers and SharePoint Online, its own classification. Both run on their own after you add the source, and store what they collect for the dashboards and reports.

Manage sources at **Discovery > Sources**. Users with the Viewer role see the same list and source details without the add, import, edit, delete, and run controls; see [Users and roles](../../admin/users.md).

![Sources page listing file server, SharePoint Online, Active Directory, and Entra ID sources with their Discovery, Classification, and Freshness badges, and the Pause all sources switch](/images/accessanalyzer/26.1/sources/list.webp)

## Source Types

Four source types are available. The first column shows the name you select in the **Source type** list when you add a source.

| Source type | System | What discovery collects | Classification | Service account type |
|---|---|---|---|---|
| **File Server** | SMB file servers | Shares, folders, and files with their attributes; owners and permissions of shares and folders, plus file owners and permissions when **Enable File-Level Permission Scanning** is on | Reads file contents and runs classifiers against them | Username/password |
| **Active Directory** | One Active Directory domain | Users, groups, computers, managed service accounts, and direct group memberships, with the organizational unit path of each object | None | Username/password |
| **Entra ID** | One Microsoft Entra ID tenant | Users, groups, directory roles, group memberships and owners, and role assignments | None | Client ID/secret |
| **SharePoint Online** | One SharePoint Online tenant | Site collections, subsites, lists, libraries, folders, documents, OneDrive personal sites (while **Collect OneDrive** is on, the default), sharing settings, sharing links, permissions, and SharePoint groups | Reads document contents and runs classifiers against them | Client ID/certificate |

Each type has its own page with prerequisites, the fields to fill in, the discovery and classification options, and a reference list of every attribute it collects: [SMB file servers](smb-file-servers.md), [Active Directory](active-directory.md), [Entra ID](entra-id.md), and [SharePoint Online](microsoft-365.md). [Discovery and classification](../../admin/discovery-and-classification/index.md) explains how each source's runs start and how to follow and control them.

Identity sources do more than feed the identity reports. File Server discovery records who has access as security identifiers (SIDs); an Active Directory source for the same domain turns those SIDs into account and group names in the reports.

## Add a Source

Adding a source is a page in steps: **Connection**, **Discovery**, **Classification** (File Server and SharePoint Online only), and **Schedule**. The step bar at the top shows where you are, and **Back** returns to the previous step.

1. Go to **Discovery > Sources**.
2. Click **Add source**.
3. On the **Connection** step, in **Source type**, select the type. The list is alphabetical: Active Directory, Entra ID, File Server, SharePoint Online.

   ![Connection step of the Add source page with the Source type list open, listing Active Directory, Entra ID, File Server, and SharePoint Online](/images/accessanalyzer/26.1/sources/add-type-menu.webp)

4. Under **Details**, enter a **Name** and, if you want, a **Description** and **Labels**.
5. Under **Connection**, fill in the fields for the type. Each type's page, linked under [Source types](#source-types), lists them.
6. Under **Access**, select the **Service account**. A SharePoint Online source takes one or more **Service accounts**.
7. Click **Test connection**, and wait for **Connection successful**.
8. Click **Next**.
9. On the **Discovery** step, keep the default settings or change them. [Discovery and classification settings](../../admin/discovery-and-classification/settings.md#discovery) lists them.
10. Click **Next**.
11. For a File Server or SharePoint Online source, on the **Classification** step, choose the **Classifiers** and keep or change the settings, then click **Next**. See [Classification](../../admin/discovery-and-classification/settings.md#classification).
12. On the **Schedule** step, keep **Enable automatic discovery** and **Enable automatic classification** on, and set **Refresh at least every**. See [Schedule and data freshness](../../admin/discovery-and-classification/schedule-and-freshness.md).
13. Click **Add source**.

For example, to add the file server `fs01.example.com`, select **File Server**, name it `Finance file server`, enter `fs01.example.com` in **Host**, select the domain account that can read its shares, test the connection, keep the defaults on the next steps, and click **Add source**. Discovery of `fs01.example.com` starts on its own, and classification follows after the first discovery run has ended.

The **Name** is required, can be up to 128 characters, and must be unique across all sources regardless of case. Saving a name that's already taken shows **A source with this name already exists**. **Description** is optional. **Labels** are optional `key=value` pairs; see [Labels](labels.md).

**Service account** lists the service accounts that suit the source type, with **None** first. You can save a source without a service account, but **Test connection** stays unavailable until you select one, with the hint **Select a service account to test the connection.** A service account of the wrong type shows **Wrong service account type for `<source type>`** with the credential it lacks.

**Test connection** becomes available when you've filled every required connection field and selected a service account. A successful test shows **Connection successful**. A failed test shows **Connection failed** with the error text from the connection attempt. Test again after you change a connection field or the service account.

Once an agent carries a label, the **Connection** step also shows **Agent**, which picks where the source's discovery, classification, and connection tests run. See [Agent](../../admin/discovery-and-classification/settings.md#agent).

Leaving the page with unsaved changes asks you to confirm first.

To add many sources at once, use [Import sources from a CSV file](import-sources.md).

## Edit a Source

1. Go to **Discovery > Sources**.
2. Click the source's row to open its dialog.
3. Click **Edit source**. The page opens on the **Connection** step, and you can open every step from the step bar.
4. Change what you need. **Source type** is locked: to move a system to a different type, add a new source.
5. Click **Save changes**.

For example, to stop classifying a file server's `Archive` share, open the source, click **Edit source**, go to the **Classification** step, enter `Archive` in **Exclude shares**, and click **Save changes**.

![Discovery step of the source page for a File Server source](/images/accessanalyzer/26.1/discovery/discovery-step-file-server.webp)

Changing the field that identifies the system, such as **Host**, **Domain** (Active Directory), **Tenant ID**, or **SharePoint domain**, shows the warning **Data collected so far won't follow this change**. Data already collected stays with the old target, and later discovery and classification runs store data under the new one. If you only want a different display name, change **Name** instead.

If a run is in progress, a change to a setting that decides what the process collects starts the run over, after you confirm **Save and restart discovery?** or **Save and restart classification?**. Other changes apply to the run in progress. See [Change settings while a run is in progress](../../admin/discovery-and-classification/index.md#change-settings-while-a-run-is-in-progress).

## Delete a Source

1. Click the source's row to open its dialog.
2. Click **Delete source**.
3. In **Delete this source?**, click **Delete source**.

Deleting can't be undone. Access Analyzer stops the source's discovery and classification, ends any run in progress, and deletes the source with its run history. If a run doesn't stop in time, the deletion fails; try again after the run has stopped.

## Work With Several Sources at Once

Select rows with the checkboxes to open the bulk action bar. It shows the number of selected rows, such as **1 selected**, a **Clear** link, and three actions. The selection survives paging but clears when you change the search, filters, or sort order.

![Sources page with one row selected and the bulk action bar showing 1 selected, Clear, Attach service account, Update labels, and Delete](/images/accessanalyzer/26.1/sources/list-row-selected.webp)

- **Attach service account** assigns one service account to the selected sources in one step. See [Attach a service account to several sources](#attach-a-service-account-to-several-sources).
- **Update labels** edits, removes, or adds labels on every selected source in one list. See [Labels](labels.md#update-labels-on-several-sources).
- **Delete** removes the selected sources. The dialog lists each source and warns: "This can't be undone. Discovery and classification of the sources stop, and their run history is deleted." After you confirm, if every source is deleted, the dialog closes and a message confirms **N sources deleted**. If any delete fails, **Deletion results** shows **Deleted** for each removed source, or the reason it stayed, such as **Run still stopping** or **Source not found**. Sources that stayed remain selected so you can try again.

### Attach a Service Account to Several Sources

1. On the Sources page, select the sources with the row checkboxes.
2. In the bulk action bar, click **Attach service account**. The dialog title shows how many sources you selected.
3. In **Service account**, select the account. The account replaces whatever service account each source uses.
4. Check the list of selected sources. A source whose type needs a different kind of service account shows **Incompatible**, and the dialog leaves it unchanged.
5. Click **Attach to N sources**, where N is the number of compatible sources.

For example, after you create a new `corp-file-servers` account, select every File Server source, click **Attach service account**, select `corp-file-servers`, and click **Attach to N sources**.

A service account fits a source when it holds the credentials the source's type uses; see [Source types](#source-types). The button stays disabled until at least one selected source can use the account. **Attach service account** is unavailable, with the tooltip **No service account fits the selected sources**, when none of your service accounts fits any selected source.

When every attempt succeeds, a notification confirms how many sources got the account and how many it skipped because they need a different account type. Otherwise, the dialog switches to **Service account results** and lists each source as **Attached**, or with the reason it wasn't, such as **Incompatible account type**.

## The Sources Page

The list shows one row per source. Click a row to open the [source dialog](../../admin/discovery-and-classification/index.md#the-source-dialog), with each process's state and controls, the source's recent runs, and its details.

| Column | Contents |
|---|---|
| **Name** | The name you gave the source. Sortable; the default sort. |
| **Type** | The source type, with a people icon for identity sources and a folder icon for data sources. Sortable. |
| **Connection** | The system the source points at: the host and port for a file server, such as `fs01.example.com:445`; the domain controller followed by the domain in parentheses for Active Directory, such as `dc01.example.com (example.com)`; the tenant ID for Entra ID; or the SharePoint domain for SharePoint Online. |
| **Service account** | The service account the source signs in with, or a dash when the source has none. |
| **Discovery** | **On**, **Off**, **Failing**, or **Paused**. See [Follow a source's processes](../../admin/discovery-and-classification/index.md#follow-a-sources-processes). |
| **Classification** | The same badges for classification, or a dash for a type that doesn't classify. |
| **Freshness** | **Fresh**, **Overdue**, or **Behind**, or a dash when both processes are off. See [Freshness badges and warnings](../../admin/discovery-and-classification/schedule-and-freshness.md#freshness-badges-and-warnings). |
| **Labels** | The source's labels as `key=value` chips. |
| **Updated** | When the source last changed. Sortable. |

The toolbar filters the list:

- **Search sources…** matches the source name, the connection target, and the labels. Searching for `example.com` finds every source whose host or SharePoint domain contains that text.
- **Type** narrows the list to the source types you select.
- **Service account** narrows the list to the sources that use any of the service accounts you select. Select **No service account** to find sources that have none.
- **Labels** shows only sources that carry every label you pick. Selecting `env=production` and `team=finance` shows the sources that have both.
- **Freshness** shows only sources with a process that's **Overdue** or **Behind**.
- **Clear filters** resets the search and every filter.

**Pause all sources**, at the top right of the page, holds discovery and classification on every source. See [Pause all sources](../../admin/discovery-and-classification/index.md#pause-all-sources).

The list shows 25 rows per page by default; you can switch to 10, 50, or 100.

When no source exists yet, the page shows **No sources yet** with a prompt to add one or import several from a CSV file.
