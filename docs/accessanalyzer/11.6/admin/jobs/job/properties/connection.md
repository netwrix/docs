---
title: "Connection Tab"
description: "Use the Connection tab in Access Analyzer job properties to set the Connection Profile: default settings, the system default, or another profile."
sidebar_position: 70
---

# Connection Tab

The Connection tab is for configuring the Connection Profile. Choose to use the default settings
(the global configuration or configuration set via broken inheritance at a job group level), to use
the system default (the account being used to run Enterprise Auditor), or to select another
Connection Profile.

:::note
As a best practice, set the Connection Profile at the same level where you set the job’s
host list. For example, if you set the host list under the job group’s **Settings** node, configure
the Connection Profile there. If you set the host list under the **[Job]** >
**Configure** node, configure the Connection Profile there.
:::


![Connection tab of the Jop Properties](/images/accessanalyzer/11.6/admin/jobs/job/properties/viewxml.webp)

Select the option you want to identify the required Connection Profile for the job. See the
[Connection Node](/docs/accessanalyzer/11.6/admin/jobs/group/settings/connection.md)
topic for additional information for the three connection options.

Click **OK** to save configuration changes and close the Job Properties window. Click **Cancel** if
you didn't make changes.
