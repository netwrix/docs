---
title: Scan SMB File Servers
description: Connect a Windows, NetApp, Dell PowerScale, or Nutanix Files server over SMB, set up discovery and classification, and find the results.
sidebar_position: 1
---

Connect one SMB file server to Access Analyzer and set up the two processes that matter for file data: discovery, which inventories shares, folders, and permissions, and classification, which classifies the files discovery found. Both start on their own after you add the source. At the end you'll have data in the Data security dashboard and the File system reports.

The UI calls the source type **File Server**. It covers Windows file servers, NetApp, Dell PowerScale (formerly Isilon), and Nutanix Files over SMB 2 or SMB 3.

## Before You Start

You need three things: an account that can read the shares, a network path to the server, and the Admin role in Access Analyzer.

**The account** - Access Analyzer only reads, so the account needs no write or administrator rights. Grant it four rights on the file server:

- **Read** share permission on every share to scan.
- **Read & execute** NTFS permission on the root folder of every share to scan, applied to **This folder, subfolders and files**. It covers listing folders, reading permissions, and the file contents that classification reads.
- Membership in the local **Access Control Assistance Operators** group (Windows Server only), so discovery can list the server's shares and read their share-level permissions.
- For a domain account, membership in the local **Backup Operators** group, so discovery can open folders whose permissions have no entry for the account. Without it, discovery records those folders without their owner or permissions, logs a warning, and skips their contents.

[SMB file servers](../../configuration/sources/smb-file-servers.md#required-rights) explains each right and gives a PowerShell example that grants all four.

**The network** - The Access Analyzer server, or the agent that runs the source's discovery and classification, needs TCP 445 to the file server. The connection uses SMB 2 or 3 with signing; Access Analyzer doesn't support SMB 1. Authentication uses NT LAN Manager version 2 (NTLMv2), not Kerberos.

| Direction | Port | Purpose |
|-----------|------|---------|
| Access Analyzer or agent to file server | TCP 445 | SMB for share enumeration, permission collection, and file content |

Keep **Port** at 445 unless the file server listens on another port. Discovery and classification both use the port you enter.

**Names in reports** - Discovery records permissions as security identifiers (SIDs). To see account and group names in reports, and to expand group membership, add the domain as an Active Directory source so that its discovery collects the domain's accounts and groups. The [Scan Active Directory](./active-directory.md) guide covers it; you can do it before or after this guide.

## 1. Create the Service Account

File Server sources use a **Username/password** service account.

1. Go to **Configuration > Service accounts** and click **Add service account**.
2. In **Name**, enter a unique name, for example `svc-fileserver-scan`.
3. Leave **Service account type** set to **Username/password**.
4. In **Username**, enter the account as `DOMAIN\username`.
5. In **Password**, enter the password.
6. Click **Add service account**.

![Add service account drawer with the Username/password type selected](/images/accessanalyzer/26.1/service-accounts/add-username-password.webp)

:::tip

The field accepts `username@domain` too, but classification reads only the `DOMAIN\username` form. Use that form for any account whose source runs classification, which every new File Server source does by default.

:::

The [Username and password](../../configuration/service-accounts/username-password.md) page has the full field reference.

## 2. Add the Source

The **Add source** page has four steps for a File Server source: **Connection**, **Discovery**, **Classification**, and **Schedule**. Click **Next** to move from one step to the next. Access Analyzer saves nothing until you click **Add source** on the last step.

### Connection

1. Go to **Discovery > Sources** and click **Add source**.
2. In **Source type**, select **File Server**.
3. Under **Details**, enter a **Name** for the source, for example `Finance file server`.
4. Optionally, add a **Description** and **Labels**. A label is a `key=value` pair such as `env=production`; labels organize your sources, and the Sources page can filter by them.
5. Under **Connection**, in **Host**, enter the hostname or IP address of the server, for example `fileserver.example.com`.
6. Leave **Port** at 445.
7. In **Domain**, enter the Windows domain or workgroup name. Access Analyzer uses it only when the username doesn't carry a domain, so leave it empty if the service account's username is in the `DOMAIN\username` form.
8. Under **Access**, in **Service account**, select the service account you created earlier.
9. Click **Test connection**. Access Analyzer opens an SMB session and enumerates the shares. Success shows a **Connection successful** message; failure shows a **Connection failed** alert with the reason.
10. Click **Next**.

![Connection step of the Add source page with File Server selected, showing the Details, Connection, and Access sections](/images/accessanalyzer/26.1/sources/add-file-server.webp)

If a deployed [agent](../../configuration/agents/index.md) carries a label, the step also shows **Agent**. Leave it at **Any agent** unless some agents can't reach the file server; see [Agent](../../admin/discovery-and-classification/settings.md#agent).

To add many servers at once, [import sources from a CSV file](../../configuration/sources/import-sources.md) instead. Field details and the connection checks are on the [SMB file servers](../../configuration/sources/smb-file-servers.md) source page.

### Discovery

Discovery inventories the server's shares, folders, and files, with their owners and permissions. Classification works from the inventory that discovery builds, so there's nothing for it to classify until a discovery run has ended.

1. On the **Discovery** step, leave the settings at their defaults for a first run: **Workers** 32, **Exclude system shares** on (discovery skips administrative and system shares such as `C$`, `ADMIN$`, and `SYSVOL`), **Exclude hidden shares** off, **Maximum scan depth** 50, and **Enable File-Level Permission Scanning** off, which means discovery collects permissions for shares and folders but not for individual files.
2. Click **Next**.

![Discovery step of the Add source page for a File Server source, with the Workers, share, depth, and file-level permission settings](/images/accessanalyzer/26.1/discovery/discovery-step-file-server.webp)

Change these settings later, after you've seen a first run. For example, to collect only two shares, enter `Finance` and `HR` in **Include shares**. While automatic discovery is on, a change like this one restarts a discovery run in progress, so saving it during a run asks **Save and restart discovery?** first; see [Change settings while a run is in progress](../../admin/discovery-and-classification/index.md#change-settings-while-a-run-is-in-progress). [File Server discovery settings](../../admin/discovery-and-classification/settings.md#file-server-discovery-settings) explains each setting.

### Classification

Classification runs classifiers against the files in discovery's inventory. By default it classifies only the file types on **Include list** and skips files larger than 10 MB; both settings are on **Settings > Classification > Files** with **File server** selected in **Source type**; see [Classification settings](../../configuration/settings/application.md#file-server-scanning-and-sharepoint-scanning).

1. On the **Classification** step, under **Classifiers**, select **Specific classifiers**. The default, **All published classifiers**, runs every published classifier, including ones published later.
2. Select the classifiers to run, such as **Credit Cards**, **ABA Routing Number**, and **AWS Connection Strings**. To find every classifier for a regulation, pick it in the regulation filter first.
3. Leave the File Server settings at their defaults: **Workers** empty, which uses **Classification workers** under **Limits > Advanced** on **Settings > Classification > General**, **Differential scan** on, so that runs after the first read only the files that changed, and **Exclude system shares** on.
4. Click **Next**.

![Classification step of the Add source page with the three classifier choices and the File Server classification settings](/images/accessanalyzer/26.1/discovery/classification-step.webp)

:::note

The **Classification** step lists only published classifiers. Every built-in classifier is published on a fresh install; see [Classifiers](../../configuration/classifiers/index.md#published-and-unpublished-classifiers).

:::

[File Server classification settings](../../admin/discovery-and-classification/settings.md#file-server-classification-settings) explains each setting, and [Classifiers](../../configuration/classifiers/index.md) describes the built-in classifiers and how to build your own.

### Schedule

There's no start time or frequency to pick. With automatic runs on, each process starts its next run as soon as its previous run and that run's report refresh have finished.

1. On the **Schedule** step, leave **Enable automatic discovery** and **Enable automatic classification** on. Both are on for a new source.
2. Leave **Refresh at least every** at 5 days for each process. When the server can't run every source at once, the processes nearest the end of their interval go first.
3. Optionally, under **Classification**, turn on **Enable blackout schedule** to keep classification, which reads file content, out of business hours. A new window covers **Mon** to **Fri**, from 08:00 to 18:00.
4. Click **Add source**.

![Schedule step of the Add source page with the automatic switch, the refresh interval, and the blackout schedule switch for discovery and classification](/images/accessanalyzer/26.1/discovery/schedule-step.webp)

Access Analyzer saves the source and returns to the Sources page. [Schedule and data freshness](../../admin/discovery-and-classification/schedule-and-freshness.md) explains the refresh interval and blackout schedules.

## 3. Follow the First Runs

There's no scan to create or start. With **Enable automatic discovery** on, discovery of the new source starts on its own, and classification starts after the first discovery run that ends without failing.

On the Sources page, click the source's row to open its dialog. The **Discovery** card shows the process's state and the run's progress, such as **Running · 1,200 objects so far**, and **View run** under **Current run** opens the run. Until the first discovery run has ended, the **Classification** card reads **Waiting**.

![Discovery card in the source dialog with the automatic switch, the running state, the current run, data freshness, and the Run now, Pause run, and Stop run buttons](/images/accessanalyzer/26.1/discovery/source-dialog-process.webp)

To see every run in one list, go to **Discovery > History**. The list refreshes on its own. A discovery run shows **Discover** in the **Job type** column, and a classification run shows **Classify**. The status moves from **Pending** to **Running**, shows **Post-processing** while the run's report refresh brings its data into the dashboards and reports, and ends at **Completed** or **Failed**. If the server is busy with other sources, a run can wait as **Queued · #2** first. The **Progress** and **Duration** columns fill in as the run works.

![History page listing discovery runs of several sources with their job type, source type, status, progress, duration, and start time](/images/accessanalyzer/26.1/discovery/history.webp)

For example, to list only this server's runs, select it in the **Source** filter. Click a run's row to see its steps and logs, and click **Open full view** to open the run page.

If a run ends as **Failed**, open the run page and check the **Logs** tab. For a failed run, the tab shows errors and warnings and opens at the first error. While automatic runs are on, the process starts a new run on its own, first after 1 minute. After you fix the cause, click **Run now** on the source's **Discovery** card to run again right away.

Folders the account has no rights to don't fail the run. Discovery records them without their owner or permissions, logs a warning, and skips their contents. Select **Warning** on the **Logs** tab to find the paths, then fix the permissions or add the account to **Backup Operators**. The next discovery run collects them, or click **Run now** to collect them right away.

[Run history](../../admin/discovery-and-classification/history.md) lists every status, and [Pause, resume, or stop a run](../../admin/discovery-and-classification/index.md#pause-resume-or-stop-a-run) covers the run controls.

## 4. Check the Dashboards and Reports

Dashboards and reports don't refresh on their own. Open one and click **Refresh** after a run completes.

**Dashboards > Data security** fills in after the first discovery run: **Total Data Repositories**, **Total Objects Scanned**, **Permissions Analyzed**, **File Server Objects by Host**, and **Data Source Inventory**. After the first classification run, **Sensitive Data Findings** and **Sensitive Data by Source** show counts too. The **Data Source** filter narrows the view by source type, **File Servers** or **SharePoint Online**, not to a single server.

![Data security dashboard with file server data](/images/accessanalyzer/26.1/dashboards-reports/data-security-dashboard.webp)

**Reports > Data**, on the **File system** tab, has the reports that matter for file servers:

| Report | Needs | What it shows |
|--------|-------|---------------|
| **Open Access** | Discovery | Shares that Everyone or Domain Users can reach without restriction |
| **High Risk ACLs** | Discovery | Shares and folders with overly permissive ACLs |
| **Broken Inheritance** | Discovery | Folders with broken inheritance and explicit permissions |
| **Share Audit** | Discovery | Effective permissions on one share; select a **Share** in the filters first |
| **Sensitive Data Overview** | Classification | Findings across the classified locations, filtered by host, share, pattern group, or pattern |

**Activity Investigation** appears in the same tab but stays empty until you connect [Netwrix Activity Monitor](../../integrations/netwrix-activity-monitor.md). **Reports > Compliance** arranges the same reports by framework, so the **GDPR** or **PCI DSS** tabs populate from discovery and classification as well.

If the permission reports show SIDs instead of names, follow [Scan Active Directory](./active-directory.md) and let discovery of the domain complete. [Data reports](../../admin/dashboards-reports/reports/data.md) describes every report and its filters.
