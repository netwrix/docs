---
title: "SP_ResolveActivity Job"
description: "Learn how the SP_ResolveActivity Job resolves SharePoint activity data against SharePoint Access scan data, plus its runtime details and output."
sidebar_position: 80
---

# SP_ResolveActivity Job

The SP_ResolveActivity Job links SharePoint activity data in the Access Analyzer database to the
resources and trustees collected by the SharePoint Access scans. It maps activity resources,
trustees, web applications, and site collections to the entries those scans collected, then updates
the resource and trustee IDs on activity events and group membership changes.

Run this job when SharePoint activity data doesn't link to the resources and trustees from the
SharePoint Access scans, for example when you imported activity before the access scan data.

The job is available through the Instant Job Library under the SharePoint library. See the
[Instant Job Wizard](/docs/accessanalyzer/12.0/admin/jobs/instantjobs/overview.md) topic for
instructions to add this instant job into the Jobs tree.

Runtime Details:

- Dependencies – Run the SharePoint Access scan and the SharePoint Activity scan, and import both
  into the Access Analyzer database with the **Bulk Import Access Scan Results** and **Bulk Import
  SharePoint Activity Scan Results** categories of the SharePoint Access Analyzer (SPAA) Data
  Collector before running this job. See the
  [SPAA: Category](/docs/accessanalyzer/12.0/admin/datacollector/spaa/category.md) topic for more
  information.
- Target Hosts – SharePoint host whose activity data you want to resolve
- Scheduling – Run as needed, after each SharePoint Access scan or SharePoint Activity scan import
- History Retention – Not supported. Turn it off
- Multi-console Support – Not supported
- Additional Notes – The job doesn't run any analysis or action tasks. It only runs the
  Resolve Activity Resources query task

:::note
The job resolves activity only when the SharePoint Access data in the Access Analyzer database was
imported from the host's current scan data on the Access Analyzer console. If that scan data was
replaced or reset after the last import, the job reports every stage as **Skipped** and changes
nothing. This protects against linking activity to the wrong resources and trustees. To fix this,
run the **Bulk Import Access Scan Results** category for the host, and then run this job again. If
the host has no scan data, run the SharePoint Access scan first.
:::

## Query for the SP_ResolveActivity Job

The SP_ResolveActivity Job uses the
[SharePointAccess Data Collector](/docs/accessanalyzer/12.0/admin/datacollector/spaa/overview.md)
for the following query:

- Resolve Activity Resources – Resolves SharePoint activity resources, trustees, web applications,
  site collections, and group membership changes against the SharePoint Access scan data

Navigate to the **Jobs** > **SP_ResolveActivity** > **Configure** node and select **Queries** to
view the query. In the SharePoint Access Auditor Data Collector Wizard (the wizard for the
SharePointAccess Data Collector), select **Maintenance** on the **Category** page, and then select **Resolve Activity Resources**.

:::warning
Don't modify the query. It comes preconfigured for this job.
:::

## Output of the SP_ResolveActivity Job

The job writes one row for each resolution stage to the **DEFAULT** table under the job's
**Results** node. Each stage is named after the database table, or
table and column, that it updates. See the
[Standard Reference Tables & Views for the SPAA Data Collector](/docs/accessanalyzer/12.0/admin/datacollector/spaa/standardtables.md)
topic for more information on the SA_SPAC_ActivityEvents table. The stages run in the following
order:

| Stage | What it resolves |
| --- | --- |
| SA_SPAC_ActivityResources | Activity resources mapped to the resources collected by the SharePoint Access scans |
| SA_SPAC_ActivityTrustees | Activity trustees mapped to the trustees collected by the SharePoint Access scans |
| SA_SPAC_ActivityWebApplications | Web applications referenced by activity, mapped to the web applications collected by the SharePoint Access scans |
| SA_SPAC_ActivitySiteCollections | Site collections referenced by activity, mapped to the site collections collected by the SharePoint Access scans |
| SA_SPAC_ActivityEvents.ResourceID | Resource IDs on activity events |
| SA_SPAC_ActivityEvents.TrusteeID | Trustee IDs on activity events |
| SA_SPAC_GroupMembershipChanges.GroupTrusteeID | Group trustee IDs on group membership changes |
| SA_SPAC_GroupMembershipChanges.MemberTrusteeID | Member trustee IDs on group membership changes |

Each row has the following columns:

| Column | Description |
| --- | --- |
| Stage | The resolution stage |
| Resolved | The number of rows this run resolved for the stage |
| Unresolved | The number of rows still unresolved after the run. A value of `-1` means the job didn't measure the count |
| Status | **Success**, **Failed**, **Aborted** (the job was canceled), or **Skipped** |

If a stage reports **Failed**, the job logs the errors and warnings. To review them, select the
**Jobs** > **SP_ResolveActivity** > **Status** > **Messages** table, or click **View Log** on the
job's page. See the [Status](/docs/accessanalyzer/12.0/admin/jobs/job/status.md) topic for more
information. After you fix the cause, run the job again.
