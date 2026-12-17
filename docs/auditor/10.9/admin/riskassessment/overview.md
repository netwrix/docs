---
title: "IT Risk Assessment Overview"
description: "Use the Netwrix Auditor Risk assessment dashboard to find overly broad access rights, loose password policies, and stale accounts, and set up monitoring plans."
sidebar_position: 90
---

# IT Risk Assessment Overview

To help you identify configuration gaps in your environment and understand their impact on overall
security, Netwrix Auditor offers a dashboard with a number of metrics and detailed reports on IT
risk assessment. They pinpoint the weak points in your IT infrastructure such as overly broad
assignment of access rights, loose password policies, and stale accounts. This information will help
you to take corrective measures in the required area to keep IT risks within acceptable levels.

To access the Risk Assessment dashboard, click the Risk assessment tile in the main window of
Netwrix Auditor. For details about using the dashboard, see
[IT Risk Assessment Dashboard](/docs/auditor/10.9/admin/riskassessment/dashboard.md).

For details about metrics calculation, see [How Risk Levels Are Estimated](/docs/auditor/10.9/admin/riskassessment/levels.md).

For details about how hybrid account data is collected and merged across Active Directory and Entra ID for inactive user risk metrics, see [Hybrid Account Data for Inactive User Risks](/docs/auditor/10.9/admin/riskassessment/hybrid-accounts.md).

For details about the Entra ID risk for privileged role assignments, see [Users with Privileged Role Assignments Risk](/docs/auditor/10.9/admin/riskassessment/privileged-role-assignments.md).

## Providing Data for Risk Assessment

To provide data for metrics and reports that belong to different categories, you will need to
configure monitoring plans that will process related data sources. These monitoring plans must
include at least one item. See the following table for the certain reports:

| Category                                                                | Report name                                   | Collect data from   |
| ----------------------------------------------------------------------- | --------------------------------------------- | ------------------- |
| Users and Computers                                                     | User accounts with "Password never expires"   | AD domain           |
| User accounts with "Password not required"                              | AD domain                                     |                     |
| Disabled computer accounts                                              | AD domain                                     |                     |
| Inactive user accounts (hybrid + on-premises)                           | AD domain                                     |                     |
| Inactive user accounts (hybrid + cloud)                                 | Microsoft Entra ID                            |                     |
| Inactive computer accounts                                              | AD domain                                     |                     |
| Servers with Guest account enabled                                      | Windows Server                                |                     |
| Servers that have local user accounts with "Password never expires"     | Windows Server                                |                     |
| Permissions                                                             | User accounts with administrative permissions | AD domain           |
| Administrative groups                                                   | AD domain                                     |                     |
| Administrative group membership sprawl                                  | Windows Server                                |                     |
| Empty security group                                                    | AD domain                                     |                     |
| Empty Entra ID security groups                                          | Microsoft Entra ID                            |                     |
| Users with privileged role assignments                                  | Microsoft Entra ID                            |                     |
| Site collections with the "Get a link" feature enabled                  | SharePoint farm                               |                     |
| Sites with the "Anonymous access" feature enabled                       | SharePoint farm                               |                     |
| Site collections with broken inheritance                                | SharePoint farm                               |                     |
| Sites with broken inheritance                                           | SharePoint farm                               |                     |
| Data                                                                    | Files and folders accessible by Everyone      | Windows File Server |
| Sensitive data shared with Everyone \*                                  | Windows File Server                           |                     |
| File and folder names containing sensitive data                         | Windows File Server                           |                     |
| Potentially harmful files on file shares                                | Windows File Server                           |                     |
| Direct permissions on files and folders                                 | Windows File Server                           |                     |
| Direct permissions to sensitive files \*                                | Windows File Server                           |                     |
| Documents and list items accessible by Everyone and Authenticated Users | SharePoint farm                               |                     |
| Files shared with external users                                        | Windows File Server                           |                     |
| Files shared with anonymous users                                       | Windows File Server                           |                     |
| Documents and list items accessible by Everyone                         | Windows File Server                           |                     |
| Files that can be modified by external users or anonymous users         | Windows File Server                           |                     |
| Infrastructure                                                          | Servers with inappropriate operating systems  | Windows Server      |
| Servers with under-governed Windows Update configurations               | Windows Server                                |                     |
| Servers with unauthorized antivirus software                            | Windows Server                                |                     |

**NOTE:** Risks marked with (\*) require both pre-configured NDC SQL database connection and NDC API
connection. To check configuration status, go to Settings > Sensitive Data Discovery. See
[Sensitive Data Discovery ](/docs/auditor/10.9/admin/settings/sensitivedatadiscovery.md)for more information.

**NOTE:** Right after you set up the integration, the detailed reports might be empty, while the
risk indicator is already completed. Wait until Netwrix Auditor gets all the information it needs
from Netwrix Data Classification.

## Required Monitoring Plan Settings

To provide data needed for risk assessment, you must set up the related monitoring plan to store
data to the audit database.

Also, all risk metrics and related reports require you to collect state-in-time data.
You can select the relevant option when creating a new monitoring plan, as described in the
[Create a New Monitoring Plan](/docs/auditor/10.9/configuration/monitoring-plans/create.md) section. For the existing plan, see
the following procedure.

To verify the necessary settings of the existing plan

1. Select the monitoring plan you need and click the **Edit** button.
2. In the right pane of the dialog displayed, select Edit settings from the Monitoring plan section.
3. Go to the Audit Database section and ensure that Disable security intelligence ... checkbox is
   cleared. This will instruct Netwrix Auditor to store data to both Long-Term Archive and audit
   database:
   ![edit_mp_store_data_to_db_thumb_0_0](/images/auditor/10.9/admin/riskassessment/edit_mp_store_data_to_db_thumb_0_0.webp)
4. Save the settings and return to the window with the monitoring plan details. Ensure you have
   at least one monitored item in the plan. If necessary, add an item.
5. Select the data source you need (for example, Active Directory) and click Edit data source from
   the Data source section on the right.
   ![edit_mp_open_ds_settings_thumb_0_0](/images/auditor/10.9/admin/riskassessment/edit_mp_open_ds_settings_thumb_0_0.webp)
6. Ensure that:
    1. Monitor this data source and collect activity data is switched ON.
    2. Collect data for state-in-time reports is switched ON.
7. Save the settings and close the dialog.

![edit_data_source_sit](/images/auditor/10.9/admin/riskassessment/edit_data_source_sit.webp)
