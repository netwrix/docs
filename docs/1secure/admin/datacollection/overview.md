---
title: "Data Collecting Account"
description: "Learn what the Netwrix 1Secure data collecting account is, which data sources it supports, and how to set it up with a dedicated service account or gMSA."
sidebar_position: 10
---

# Data Collecting Account

The data collecting account is a service account that Netwrix 1Secure uses to collect audit data
from the monitored items (domains, OUs, servers, etc.). Netwrix recommends creating a dedicated
service account for that purpose. Depending on the data source and connector, the account must meet
the corresponding requirements (see the following table).

You can use group Managed Service Account (gMSA) as data collecting account. See the
[Using Group Managed Service Account (gMSA)](/docs/1secure/admin/datacollection/gmsa.md) topic for additional information.

:::note
For a Computer source, the data collecting account must be a member of the local Administrators group on
the Netwrix Cloud Agent host. This requirement applies to both regular domain accounts and gMSAs. See the
[Computer Auditing](/docs/1secure/admin/datacollection/computer/overview.md) topic for all the required
permissions.
:::

The following data sources are supported:

| Data source       | Provided connectors                               | Required rights and permissions:                                                                                                    |
| ----------------- | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Active Directory  | Active Directory Activity Active Directory Logons | [Active Directory Auditing](/docs/1secure/admin/datacollection/activedirectoryauditing/activedirectoryauditing.md) [Logon Activity Auditing](/docs/1secure/admin/datacollection/logonactivity/overview.md) |
| Azure AD          | Azure AD Activity Azure AD Logons                 | [Microsoft Entra ID Auditing](/docs/1secure/admin/datacollection/entraid.md)                                                                                        |
| Computer          | File Server Activity                              | [Computer Auditing](/docs/1secure/admin/datacollection/computer/overview.md)                                                                                        |
| SharePoint Online | SharePoint Online Activity                        | [SharePoint Online Auditing](/docs/1secure/admin/datacollection/sharepointonline.md)                                                                                |
| Exchange Online   | Exchange Online Activity                          | [Exchange Online Auditing](/docs/1secure/admin/datacollection/exchangeonline.md)                                                                                    |

## Data Collection Workflow
The Netwrix 1Secure data collection workflow is as follows:

**Step 1 –** Add organizations. See the [Add Organizations](/docs/1secure/admin/organizations/addorganizations.md) topic for additional information.

**Step 2 –** Install the agent. See the [Install Agent](/docs/1secure/install/installagent.md) topic for additional information.

After you add the organization and select the domain, Netwrix 1Secure starts collecting audit data from the managed Active Directory, Azure AD domain, computer, Exchange Online, or SharePoint Online source.