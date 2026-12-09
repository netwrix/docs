---
title: "SP_ResolveActivity Job"
description: "Run the SP_ResolveActivity instant job in Access Analyzer to link imported SharePoint activity to the resources and trustees from SharePoint Access scans."
sidebar_position: 80
---

# SP_ResolveActivity Job

The SP_ResolveActivity instant job links SharePoint activity data in the Access Analyzer database to
the resources and trustees collected by the SharePoint Access scans. It maps activity resources,
trustees, web applications, and site collections to the entries those scans collected, then updates
the resource and trustee IDs on activity events and group membership changes.

Run this job after you import both the SharePoint Access and SharePoint Activity scan results, and
again after each later import of either one. Also run it whenever SharePoint activity data doesn't
link to the resources and trustees from the SharePoint Access scans, for example when you imported
activity before the access scan data. The symptom is `NULL` resource or trustee IDs in the
SA_SPAC_ActivityEvents and SA_SPAC_GroupMembershipChanges tables. To check, run the following
queries against the Access Analyzer database in SQL Server Management Studio. They count the rows
with `NULL` IDs in each table:

```sql
SELECT COUNT(*) FROM SA_SPAC_ActivityEvents
WHERE ResourceID IS NULL OR TrusteeID IS NULL;

SELECT COUNT(*) FROM SA_SPAC_GroupMembershipChanges
WHERE GroupTrusteeID IS NULL OR MemberTrusteeID IS NULL;
```

The job is available through the Instant Job Library under the SharePoint library. See the
[Instant Job Wizard](/docs/accessanalyzer/12.0/admin/jobs/instantjobs/overview.md) topic for
instructions to add this instant job into the Jobs tree.

Runtime Details:

- Dependencies – Run the following jobs before running this job:
    1. The
       [2-SPAA_SystemScans Job](/docs/accessanalyzer/12.0/solutions/sharepoint/collection/2-spaa_systemscans.md)
       or the
       [1-SPSEEK_SystemScans Job](/docs/accessanalyzer/12.0/solutions/sharepoint/collection/1-spseek_systemscans.md)
    2. The
       [3-SPAC_SystemScans Job](/docs/accessanalyzer/12.0/solutions/sharepoint/collection/3-spac_systemscans.md)
    3. The
       [5-SPAA_BulkImport Job](/docs/accessanalyzer/12.0/solutions/sharepoint/collection/5-spaa_bulkimport.md)
       or the
       [4-SPSEEK_BulkImport Job](/docs/accessanalyzer/12.0/solutions/sharepoint/collection/4-spseek_bulkimport.md)
    4. The
       [6-SPAC_BulkImport Job](/docs/accessanalyzer/12.0/solutions/sharepoint/collection/6-spac_bulkimport.md)

  The 5-SPAA_BulkImport and 6-SPAC_BulkImport Jobs use the **Bulk Import Access Scan Results** and
  **Bulk Import SharePoint Activity Scan Results** categories of the SharePoint Access Auditing
  (SPAA) Data Collector. See the
  [SPAA: Category](/docs/accessanalyzer/12.0/admin/datacollector/spaa/category.md) topic for more
  information.
- Target Hosts – One or more SharePoint hosts whose activity data you want to resolve. Assign them
  on the job's **Configure** > **Hosts** node
- Scheduling – Run as needed, after each import by the 5-SPAA_BulkImport Job, the
  4-SPSEEK_BulkImport Job, or the 6-SPAC_BulkImport Job
- History Retention – Not supported. Turn it off
- Multi-console Support – Not supported
- Additional Notes – The job runs only the Resolve SharePoint Activity Resources query task, with
  no analysis or action tasks

:::note
The job resolves activity only after the results of the host's latest SharePoint Access scan are
imported into the Access Analyzer database. If the latest scan's results haven't been imported, the
job reports every stage as **Skipped** and changes nothing. Skipping the stages prevents the job from
linking activity to the wrong resources and trustees. The job checks each target host separately, so
a host with a missing import is skipped without affecting the other hosts. To fix this, run the
5-SPAA_BulkImport Job or the 4-SPSEEK_BulkImport Job for the host, and then run this job again. If
the host has no scan data, run the 2-SPAA_SystemScans Job or the 1-SPSEEK_SystemScans Job first,
and then the matching bulk import job.
:::

## Query for the SP_ResolveActivity Job

The SP_ResolveActivity Job uses the
[SPAA Data Collector](/docs/accessanalyzer/12.0/admin/datacollector/spaa/overview.md)
for the following query:

- Resolve SharePoint Activity Resources – Resolves SharePoint activity resources, trustees, web
  applications, site collections, and group membership changes against the SharePoint Access scan
  data

Navigate to the **Jobs** > **SP_ResolveActivity** > **Configure** node and select **Queries** to
view the query. To see its settings, select the query and click **Query Properties**, and then click
**Configure** on the **Data Source** tab to open the SPAA Data Collector Wizard. The **Category**
page shows the query as **Resolve SharePoint Activity Resources** under **Maintenance**.

:::warning
Don't modify the query. It comes preconfigured for this job.
:::

## Output of the SP_ResolveActivity Job

The job writes one row for each resolution stage for each target host to the **DEFAULT** table under
the job's **Results** node. Each stage name is the database table, or table and column, that the stage
updates. See the
[Standard Reference Tables & Views for the SPAA Data Collector](/docs/accessanalyzer/12.0/admin/datacollector/spaa/standardtables.md)
topic for more information on the SharePoint activity tables.

Each row has the following columns:

| Column | Description |
| --- | --- |
| Stage | The resolution stage |
| Resolved | The number of rows this run resolved for the stage |
| Unresolved | The number of rows still unresolved after the run. A value of `-1` means the job couldn't count the unresolved rows for that stage |
| Status | **Success**, **Failed**, **Aborted**, or **Skipped** |

The **Stage** column shows one of the following stages, in the order they run:

| Stage | What it resolves |
| --- | --- |
| SA_SPAC_ActivityResources | Activity resources mapped to the resources collected by the SharePoint Access scans |
| SA_SPAC_ActivityTrustees | Activity trustees mapped to the trustees collected by the SharePoint Access scans |
| SA_SPAC_ActivityWebApplications | Web applications referenced by activity, mapped to the web applications collected by the SharePoint Access scans |
| SA_SPAC_ActivitySiteCollections | Site collections referenced by activity, mapped to the site collections collected by the SharePoint Access scans |
| SA_SPAC_ActivityEvents.ResourceID | Resource IDs on activity events, set from the resolved activity resources |
| SA_SPAC_ActivityEvents.TrusteeID | Trustee IDs on activity events, set from the resolved activity trustees |
| SA_SPAC_GroupMembershipChanges.GroupTrusteeID | Group trustee IDs on group membership changes, set from the resolved activity trustees |
| SA_SPAC_GroupMembershipChanges.MemberTrusteeID | Member trustee IDs on group membership changes, set from the resolved activity trustees |

The **Status** values mean the following:

- **Success** – The stage finished. Check **Unresolved** for rows the job couldn't match
- **Failed** – The stage stopped with an error
- **Aborted** – You canceled the job
- **Skipped** – The stage didn't run, either because you haven't imported the host's most recent
  SharePoint Access scan results or because an earlier stage failed

If **Unresolved** shows `-1` or a stage reports **Failed**, the job logs the cause. To review the
errors and warnings, select the **Jobs** > **SP_ResolveActivity** > **Status** > **Messages**
table, or select the **SP_ResolveActivity** job in the Jobs tree and click **View Log**. See the
[Status](/docs/accessanalyzer/12.0/admin/jobs/job/status.md) and
[Jobs](/docs/accessanalyzer/12.0/admin/jobs/job/overview.md) topics for more information. After
you fix the cause, run the job again.
