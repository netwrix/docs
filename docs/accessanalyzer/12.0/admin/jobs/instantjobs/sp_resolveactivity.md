---
title: "SP_ResolveActivity Job"
description: "Learn how the SP_ResolveActivity Job resolves SharePoint activity data against SharePoint Access scan data, plus its runtime details and output."
sidebar_position: 80
---

# SP_ResolveActivity Job

The SP_ResolveActivity Job resolves SharePoint activity data in the Access Analyzer database. It
maps activity resources, trustees, web applications, and site collections to the entries collected
by the SharePoint Access scans, then updates the resource and trustee IDs on activity events and
group membership changes. It is available through the Instant Job Library under the SharePoint
library. See the
[Instant Job Wizard](/docs/accessanalyzer/12.0/admin/jobs/instantjobs/overview.md) topic for
instructions to add this instant job into the Jobs tree.

Runtime Details:

- Dependencies – Run the SharePoint Access scan and the SharePoint Activity scan, and import both
  into the Access Analyzer database, before running this job
- Target Hosts – SharePoint host whose activity data you want to resolve
- Scheduling – Run as needed, after each SharePoint Access scan import
- History Retention – Not supported and should be turned off
- Multi-console Support – Not supported
- Additional Notes – The job doesn't run any analysis or action tasks. It only runs the
  Resolve Activity query task

:::note
The job resolves activity only when the data in the Access Analyzer database was imported from the
SharePoint Access scan stored for the host. If the scan data doesn't match, the job
skips every stage and reports each as **Skipped**. Run the SharePoint Access scan and import it
again, then re-run the job.
:::

## Query for the SP_ResolveActivity Job

The SP_ResolveActivity Job uses the SharePointAccess Data Collector for the following query:

- Resolve Activity – Resolves SharePoint activity resources

Navigate to the **Jobs** > **SP_ResolveActivity** > **Configure** node and select **Queries** to
view the query.

:::warning
Don't modify the query. It is preconfigured for this job.
:::

## Output of the SP_ResolveActivity Job

The job returns one row for each resolution stage. The stages run in the following order:

| Stage | What it resolves |
| --- | --- |
| SA_SPAC_ActivityResources | Activity resources mapped to the resources collected by the SharePoint Access scans |
| SA_SPAC_ActivityTrustees | Activity trustees mapped to the trustees collected by the SharePoint Access scans |
| SA_SPAC_ActivityWebApplications | Web applications referenced by activity |
| SA_SPAC_ActivitySiteCollections | Site collections referenced by activity |
| SA_SPAC_ActivityEvents.ResourceID | Resource IDs on activity events |
| SA_SPAC_ActivityEvents.TrusteeID | Trustee IDs on activity events |
| SA_SPAC_GroupMembershipChanges.GroupTrusteeID | Group trustee IDs on group membership changes |
| SA_SPAC_GroupMembershipChanges.MemberTrusteeID | Member trustee IDs on group membership changes |

Each row has the following columns:

| Column | Description |
| --- | --- |
| Stage | The resolution stage |
| Resolved | The number of rows resolved by this run for the stage |
| Unresolved | The number of rows still unresolved after the run. A value of `-1` means the count couldn't be measured |
| Status | **Success**, **Failed**, **Aborted** (the job was canceled), or **Skipped** |
