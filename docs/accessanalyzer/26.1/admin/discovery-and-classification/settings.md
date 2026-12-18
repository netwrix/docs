---
title: Discovery and Classification Settings
description: What discovery and classification collect on each source type, every setting on the Discovery and Classification steps, and the reports they feed.
sidebar_position: 1
---

Each source keeps its own discovery and classification settings. You set them on the **Discovery** and **Classification** steps of the source page, when you add the source or click **Edit source** in its dialog. The source type decides what each process collects and which settings the steps offer.

| Source type | Discovery collects | Classification |
|---|---|---|
| **File Server** | Shares, folders, files, and the permissions on them | Sensitive data that classifiers find inside file content |
| **SharePoint Online** | Site collections, sites, lists, folders, documents, and the permissions on them | Sensitive data that classifiers find inside document content |
| **Active Directory** | Users, groups, computers, managed service accounts, and group memberships | None |
| **Entra ID** | Users, groups, directory roles, memberships, owners, and role assignments | None |

A new source starts on the default settings. **Reset to defaults** on a step puts every setting on that step back. Settings you don't touch keep their defaults.

While a process's automatic runs are on, a setting that changes what the process collects shows **Changing this restarts a run in progress**. Saving such a change while a run is in progress asks **Save and restart discovery?** or **Save and restart classification?**, and the run starts over with the new scope. Other settings apply to a run in progress at once. See [Change settings while a run is in progress](index.md#change-settings-while-a-run-is-in-progress).

## Discovery

Discovery builds the inventory of what exists and who can reach it. On a File Server source that means the shares, the folders and files beneath them, and the permissions on shares and folders, with file-level permissions as an option. On a SharePoint Online source it means site collections, sites, lists, folders, and documents, plus the users and groups that hold permissions on them, and users' OneDrive personal sites while **Collect OneDrive** is on. On an Active Directory or Entra ID source, discovery collects the directory's identities.

The inventory is also what classification works from, so a source's classification starts only after one of its discovery runs has ended.

![Discovery step of the Add source page for a File Server source, with the Workers, share, depth, and file-level permission settings](/images/accessanalyzer/26.1/discovery/discovery-step-file-server.webp)

### File Server Discovery Settings

| Setting | Default | Meaning |
|---|---|---|
| **Workers** | 32 | Concurrent workers, from 1 to 64. Each worker opens its own SMB connection to the file server. More workers finish sooner but open more connections and use more network bandwidth, which can overload the file server. Lower the value for smaller file servers. |
| **Exclude system shares** | On | Skips Windows administrative and system shares: `ADMIN$`, `PRINT$`, `FAX$`, `SYSVOL`, `NETLOGON`, and drive-letter shares such as `C$`. Discovery always skips `IPC$`. |
| **Exclude hidden shares** | Off | Skips hidden shares: shares whose names end in `$` but that aren't system shares, such as `Finance$`. |
| **Include shares** | Empty | Share names to collect. When the list has entries, discovery skips share discovery, collects only the shares you name, and ignores **Exclude shares**, **Exclude system shares**, and **Exclude hidden shares**. Leave it empty to collect every share the account can reach. |
| **Exclude shares** | Empty | Share names to skip, matched exactly, including case. The list doesn't accept wildcards. Discovery ignores this list when **Include shares** lists shares. |
| **Maximum scan depth** | 50 | How many folder levels below the share root to record. The minimum is 1. This guards against endless recursion. At 1, discovery records the folders and files directly in each share but doesn't open those folders. |
| **Enable File-Level Permission Scanning** | Off | Collects the owner and permissions of individual files as well as folders. |

All of these settings except **Workers** and **Enable File-Level Permission Scanning** change what discovery collects, so changing one restarts a run in progress.

Enter a share name and press Enter, or enter a comma, to add it to a share list. You can also paste several names separated by commas or line breaks. A list skips a name it already holds, ignoring case. The share settings take share names only; there is no setting for individual folder paths. See [SMB file servers](../../configuration/sources/smb-file-servers.md#discovery) for how discovery treats each kind of share.

### SharePoint Online Discovery Settings

| Setting | Default | Meaning |
|---|---|---|
| **Workers** | 3 | Concurrent workers, from 1 to 32. The best value is 3 times the number of service accounts the source uses, because each service account has its own SharePoint request budget. Give a service account whose app registration has [service prioritization in SharePoint](https://learn.microsoft.com/en-us/sharepoint/sharepoint-prioritization) 24 workers. |
| **Differential scan** | On | Collects only what changed since the last successful run, from the SharePoint change log: new, changed, moved, and deleted objects, and every permission, group membership, and sharing link change. Discovery runs in full the first time, when its scope settings change, when the last successful run is more than 50 days old, and when its saved state is missing. It collects in full any site collection it hasn't collected before. Turn it off to collect everything on every run. |
| **Include site collections** | **Include all site collections** | Under **URL scope**. Select **Include specific site collections** and enter exact site collection URLs, such as `https://contoso.sharepoint.com/sites/marketing`, to collect only those. Wildcards aren't accepted here. |
| **Exclude site collections** | Empty | Site collections to skip. Supports the `*` wildcard, for example `*.sharepoint.com/sites/archive`. |
| **Exclude URLs** | Empty | URL patterns for sites, lists, folders, and documents to skip inside the collected site collections. Supports the `*` wildcard. A pattern without a wildcard matches only the object at exactly that URL, so end the pattern with `/*` to skip a site or library and everything in it, as in `*.sharepoint.com/sites/archive/*`. |
| **Collect OneDrive** | On | Includes users' OneDrive personal sites. |
| **Include hidden items** | Off | Also collects what SharePoint hides or uses to run its sites, such as system site collections, hidden lists, system lists, and page and template files. Off by default, so the results show user content and real exposure. |
| **Include hidden object URLs** | Empty | URL patterns of hidden items to collect in full even while **Include hidden items** is off, such as one hidden list or system site collection. Supports the `*` wildcard. |

Every setting except **Workers** and **Differential scan** changes what discovery collects, so changing one restarts a run in progress. Exclude rules take precedence over include rules. See [SharePoint Online](../../configuration/sources/microsoft-365.md#discovery) for the content discovery always skips.

### Active Directory Discovery Settings

| Setting | Default | Meaning |
|---|---|---|
| **Differential Scan** | On | Collects only objects that changed since the last successful run, based on the domain controller's update sequence number (USN). Discovery reads the whole domain anyway when it has no saved state, a different domain controller answers, or a collection that the other settings turn on hasn't completed yet. Ended memberships clear only on a full run, so turn it off to force a full collection. See [Differential and full syncs](../../configuration/sources/active-directory.md#differential-and-full-syncs). |
| **Collect permissions** | On | Reads the security descriptor of every user, group, computer, managed service account, organizational unit, container, and the domain head, so the permission reports can show who holds which rights on which object. |
| **Collect topology** | On | Reads the forest topology and policy data that the domain reports use: sites, subnets, site links, domain controllers, trusts, group policy objects and their links, and certificate templates and certification authorities. The bind account needs read access to the configuration partition. |
| **Collect group policy settings** | On | Reads the settings of each group policy object from the SYSVOL share of the domain controller, over TCP port 445. Needs **Collect topology** on. |
| **Workers** | 16 | Concurrent workers, from 1 to 16. Each worker opens its own LDAP connection to the domain controller. Lower the value to reduce the load on the domain controller. |

### Entra ID Discovery Settings

| Setting | Default | Meaning |
|---|---|---|
| **Workers** | 8 | Concurrent workers, from 1 to 16. The collections run as separate work items and share the tenant's Microsoft Graph throttling limits. Entra ID has no differential mode: every run reads the whole tenant. |

### Reports Fed by Discovery

Discovery of File Server and SharePoint Online sources feeds the reports in the **Permissions** category on **Reports > Data**: for File Server, **Broken Inheritance**, **High Risk ACLs**, **Open Access**, and **Share Audit**; for SharePoint Online, **Shared Links**, **High-Risk ACLs**, and **Open Access**. Both feed the [Data security dashboard](../dashboards-reports/dashboards/data-security.md), and [Data reports](../dashboards-reports/reports/data.md) describes each report.

Discovery of Active Directory sources feeds the **AD Users** report and the [Active Directory dashboard](../dashboards-reports/dashboards/active-directory.md). Discovery of Entra ID sources feeds the **Entra Users** and **Entra Groups** reports. [Identity reports](../dashboards-reports/reports/identity.md) describes all three.

## Classification

Classification opens files, reads their content, and runs [classifiers](../../configuration/classifiers/index.md) against it. For each file it records which classifiers reported a finding, at what severity, and which patterns matched; it doesn't store the matched text itself.

![Classification step of the Add source page with the three classifier choices and the File Server classification settings](/images/accessanalyzer/26.1/discovery/classification-step.webp)

### Which Files Qualify

Classification picks its files from the inventory that discovery built, so it starts only after a discovery run of the source has ended. On a new source, the first classification run follows the first discovery run.

It doesn't read every inventoried file. The **Lists and limits** settings on **Settings > Classification > Files**, described in [Classification settings](../../configuration/settings/application.md#file-server-scanning-and-sharepoint-scanning), decide which files qualify. Select **File server** or **SharePoint** in **Source type** to see each source type's settings. Each source type has the same four settings:

| Setting | Default | Meaning |
|---|---|---|
| **File type filter** | Include list | **Include list** classifies only the file types on **Include list**. **Exclude list** classifies everything except the file types on **Exclude list**. |
| **Include list** | 134 extensions | Documents, spreadsheets, presentations, email, text, source code, configuration, credential, certificate, key, database, and archive files, such as `.docx`, `.xlsx`, `.pdf`, `.msg`, `.txt`, and `.zip`. If the list is empty, classification uses **Exclude list**. |
| **Exclude list** | 69 extensions (File server), 74 (SharePoint) | File types skipped while **File type filter** is set to **Exclude list**: media, images, fonts, disk images, and executables such as `.mp4`, `.jpg`, `.iso`, and `.exe`. The SharePoint list adds web files such as `.aspx` and `.css`. |
| **Maximum file size** | 10 MB | Largest file to classify, from 1 to 100 MB. Classification also skips empty files. |

Changes to these settings reach the scanning service within five minutes and apply to runs that start after that. Runs already in progress keep the values they started with.

### Classifiers

The **Classifiers** choice at the top of the **Classification** step decides which classifiers each run uses:

- **All published classifiers**, the default for a new source, runs every published classifier, including ones published later.
- **Specific classifiers** runs only the classifiers you pick. Type in **Search classifiers…** or pick a regulation to narrow the list.
- **Classifiers matching labels** runs every published classifier that has all of the labels you enter under **Classifier labels**. The labels are checked each time a run starts, so a classifier that gains them later runs automatically. When none match yet, the step says **No classifiers match these labels yet**.

The step lists only published classifiers. [Classifiers](../../configuration/classifiers/index.md) describes the classifiers themselves.

The step has no setting for Microsoft Information Protection (MIP) sensitivity labels. Classification applies the labels its classifiers choose whenever MIP labeling is on and a Purview account is authenticated; see [MIP labels](../../configuration/mip-labels/index.md). Classification of a File Server source also records the label that's already on each Office file it classifies.

### File Server Classification Settings

| Setting | Default | Meaning |
|---|---|---|
| **Workers** | Empty | Files downloaded and classified at once, from 1 to 50. Leave it empty to use **Classification workers** under **Limits > Advanced** on **Settings > Classification > General**. The run lowers the count to what its memory holds. |
| **Include shares** | Empty | Share names to classify, matched ignoring case. When the list has entries, classification reads only those shares and ignores the other share settings. Leave it empty to classify every share discovery collected. |
| **Exclude shares** | Empty | Share names to skip, matched ignoring case. Classification ignores this list when **Include shares** lists shares. |
| **Exclude system shares** | On | Skips the same system shares as the discovery setting, such as `ADMIN$` and `C$`. Ignored when **Include shares** lists shares. |
| **Exclude hidden shares** | Off | Skips hidden shares, such as `Finance$`. Ignored when **Include shares** lists shares. |
| **Differential scan** | On | Reads only files that changed since classification last read them. |

### SharePoint Online Classification Settings

| Setting | Default | Meaning |
|---|---|---|
| **Workers** | Empty | Documents downloaded and classified at once, from 1 to 50. Leave it empty to use **Classification workers** under **Limits > Advanced** on **Settings > Classification > General**. More workers can finish sooner but draw more on each service account's SharePoint request budget, so SharePoint may throttle the run. |
| **Include site collections** | **Include all site collections** | Under **URL scope**. Select **Include specific site collections** and enter exact site collection URLs to classify only their documents. Wildcards aren't accepted here. |
| **Exclude site collections** | Empty | Site collections whose documents to skip. Supports the `*` wildcard. |
| **Exclude URLs** | Empty | URL patterns for sites, lists, folders, and documents to skip. Supports the `*` wildcard; a pattern without a wildcard matches only the object at exactly that URL. |
| **Differential scan** | On | Reads only documents that changed since classification last read them, based on the content hash SharePoint keeps for each file. |

With **Differential scan** on, the first classification run of a source still reads every qualifying file, because classification hasn't read anything yet. Later runs read only what changed. Turn it off to read every qualifying file on every run.

### Reports Fed by Classification

Classification feeds both **Sensitive Data Overview** reports, one for file systems and one for SharePoint, and the sensitive-data variant of **Share Audit**, all listed in [Data reports](../dashboards-reports/reports/data.md). Findings also appear on the [Data security dashboard](../dashboards-reports/dashboards/data-security.md).

## Agent

On the **Connection** step, **Agent** picks where the source's discovery, classification, and connection tests run: **Any agent**, or one agent label. The field appears once a deployed agent carries a label. Pin a label only when some agents can't reach the source. See [Agent labels](../../configuration/agents/agent-labels.md).
