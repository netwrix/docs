---
title: "0-FS_Nasuni Job"
description: "Add the 0-FS_Nasuni job in Access Analyzer to target Nasuni Edge Appliances and collect system information, volume data, and share data."
sidebar_position: 30
---

# 0-FS_Nasuni Job

The 0-FS_Nasuni job is required to target Nasuni Edge Appliances. The job can be added from
the Access Analyzer Instant Job Library. See the
[Instant Job Wizard](/docs/accessanalyzer/12.0/admin/jobs/instantjobs/overview.md) topic to add this instant job to
the 0.Collection job group.

:::warning
Rename the job after it has been added to the 0.Collection job group
from **FS_Nasuni** to **0-FS_Nasuni**, so that it runs immediately after the 0-Create Schema job.
:::


:::tip
Remember, the 0-FS_Nasuni job must be assigned a custom host list containing all on-premise Nasuni
Edge Appliances and cloud filers, and a custom Connection Profile containing the API Access Key and
Passcode for each on-premise Nasuni Edge Appliance and cloud filer in the target environment. Nasuni
API key names are case sensitive. When providing them, ensure they are entered in the exact same
case as generated.
:::


## Queries for the 0-FS_Nasuni Job

The queries for the 0-FS_Nasuni job use the PowerShell Data collector to gather system information,
volume data, and share data from the Nasuni environment.

:::warning
Don't modify the queries. The queries are preconfigured for this job.
:::


![Queries for the 0-FS_Nasuni Job](/images/accessanalyzer/12.0/solutions/filesystem/collection/fsnasuniquery.webp)

The queries for the 0-FS_Nasuni job are:

- SysInfo – Collects Nasuni system information
- Volumes – Collects Nasuni volume information
- Shares – Collects Nasuni CIFS/SMB share information
