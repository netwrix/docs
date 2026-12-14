---
title: "Nasuni Credentials for a Connection Profile"
description: "Add the Active Directory Account credential that the 0-FS_Nasuni job uses to scan Nasuni Edge Appliances to a Connection Profile in Netwrix Enterprise Auditor."
sidebar_position: 120
---

# Nasuni Credentials for a Connection Profile

The 0-FS_Nasuni job needs a credential in its Connection Profile to scan Nasuni Edge Appliances. This topic describes how to add the matching credential to the Connection Profile in Netwrix Enterprise Auditor.

## Prerequisites

- The 0-FS_Nasuni job is added to the 0.Collection job group. See the
  [0-FS_Nasuni Job](/docs/accessanalyzer/11.6/solutions/filesystem/collection/0-fs_nasuni.md) topic.
- The job is assigned a custom host list that contains all on-premise Nasuni Edge Appliances and
  cloud filers.
- The Netwrix service account is set as an Administrative User on each target filer. See the
  [Nasuni Target Requirements](/docs/accessanalyzer/11.6/requirements/filesystem/filesystems/nasuni/overview.md#add-the-service-account-as-an-administrative-user-on-the-nasuni-filer) topic.

{/* TODO: confirm how the NMC service account relates to the Nasuni API Key Name and Passcode described in the Nasuni Edge Appliance Access & Sensitive Data Auditing Configuration topic */}

## Add the Credential to the Connection Profile

**Step 1 –** In the Enterprise Auditor Console, open the Connection Profile assigned to the
0-FS_Nasuni job. See the
[Create a Connection Profile](/docs/accessanalyzer/11.6/admin/settings/connection/create/create.md) topic for instructions.

**Step 2 –** Click **Add User credential**. The User Credentials window opens.

**Step 3 –** Set **Select Account Type** to **Active Directory Account**.

![User Credentials window with Active Directory Account selected](/images/accessanalyzer/11.6/admin/settings/connection/profile/activedirectoryaccount.webp)

**Step 4 –** Enter the following values:

- Domain – Enter the domain of the service account you set as an Administrative User on the
  filer. See the [Prerequisites](#prerequisites) section.
- User name – Enter the user name of the account you set up on the filer. This field is case
  sensitive and must exactly match the user name set as the **Administrative User** in the filer's
  **General CIFS Settings**.
- Password – Enter the password of the account. Re-enter it in the **Confirm** field.

For example, for the account `CORP\svc-netwrix`, enter `CORP` in **Domain** and `svc-netwrix` in
**User name**.

For the other fields, see the
[Active Directory Account for User Credentials](/docs/accessanalyzer/11.6/admin/settings/connection/create/activedirectory.md) topic.

**Step 5 –** Click **OK**, then click **Save** and **OK** to confirm the changes to the
Connection Profile.

**Step 6 –** Assign the Connection Profile to the 0-FS_Nasuni job. See the
[Connection Tab](/docs/accessanalyzer/11.6/admin/jobs/job/properties/connection.md) topic.
