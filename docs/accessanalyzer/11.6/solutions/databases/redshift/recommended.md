---
title: "Recommended Configuration for the Redshift Solution"
description: "Learn how to assign the host list and Connection Profile at the 0.Collection job group, and set the run order, for the Access Analyzer Redshift Solution."
sidebar_position: 10
---

# Recommended Configuration for the Redshift Solution

The Redshift Solution is configured to inherit settings from the global Settings node. However, it
is best practice to assign the host list and the Connection Profile at the data collection level,
the 0.Collection Job Group. After these are assigned to the job group, it can be run directly or
scheduled.

**Dependencies**

- For Sensitive Data Discovery Auditing – Sensitive Data Discovery Add-On installed on the
  Enterprise Auditor Console server

**Targeted Hosts**

The Redshift Job Group has been configured to inherit the host list assignment from the collection
group level.

The host list assignment should be assigned under the **Redshift** > **0.Collection** >
**Settings** > **Host List Assignment** node. The **Local host** box is checked by default.

**Connection Profile**

The SQL Data Collector requires a specific set of permissions. See the Permissions section for
necessary permissions. The account used can be either an Active Directory account or a SQL account.
After the account has been provisioned, create a custom Connection Profile containing the credentials
for the targeted environment. See the
[SQL Custom Connection Profile & Default Dynamic Host List](/docs/accessanalyzer/11.6/admin/datacollector/sql/configurejob.md)
topic for additional information.

The Connection Profile should be assigned under the **Redshift** > **0.Collection** > **Settings** >
**Connection** node. It is set to **Use the Default Profile**, as configured at the global settings
level. However, since this may not be the Connection Profile with the necessary permissions for the
assigned hosts, click the radio button for the **Select one of the following user defined profiles**
option and select the appropriate Connection Profile dropdown menu.

See the
[Connection](/docs/accessanalyzer/11.6/admin/settings/connection/overview.md)
topic for additional information.

**Schedule Frequency**

This job group can be scheduled to run as desired.

**Run Order**

The 0.Collection Jobs must be run first and in order. The other Redshift sub-job groups can be run
in any order, together or individually, after running the 0.Collection Job Group.

:::info
Run the solution at the top level.

:::
