---
title: "Object Rollback"
description: "Learn how to roll back an Active Directory object to a previous Identity Recovery backup state from the ADUC console, including prerequisites and wizard steps."
sidebar_position: 10
---

# Object Rollback

With the Rollback feature in the Active Directory Users and Computers (ADUC) console, you can revert
an Active Directory object to a previous state of a Identity Recovery backup.

## Prerequisites

Before you can rollback or recover an object using ADUC, you must meet the following prerequisites:

- You must register the RSAT Extension on the Recovery Application Server to add the Rollback and
  Restore options to the ADUC console. See the
  [Register/Unregister the RSAT Extension](/docs/identityrecovery/3.1/install/configurationutility.md#registerunregister-the-rsat-extension)
  topic for additional information.
- At least one backup of the domain must be available in the Identity Recovery Console.
  See the [Domains Page](/docs/identityrecovery/3.1/configuration/domain.md) topic for additional information.

## Rollback an Object Using ADUC

:::note
Repeat these steps as needed after a multi-select for rolling back multiple objects.
:::

**Step 1 –** Open ADUC and select one or more objects to rollback. Right-click the objects and
select **Rollback** on the menu.

![Rollback selection in ADUC](/images/identityrecovery/3.1/rsatextension/aducrollback.webp)

The Object Rollback wizard opens.

![Object Rollback wizard - Object Backups Page](/images/identityrecovery/3.1/rsatextension/objectbackups.webp)

**Step 2 –** On the Object Backups page, select a backup date and then select the object and
attributes to rollback. This page consists of two sections:

- Objects – Lists the objects selected for rollback
- Backups – Lists the backups with their respective details

    - Backup Date – Select the timestamp of the backup to use for the rollback. Multiple
      backups may be available for a single day depending on the configured schedule.
    - Attribute List – Select the attributes to roll back. The table shows the current value and
      backup value, and highlights in blue any attribute where the two values differ.
    - Only show attributes that have changed – Select this option to display only blue highlighted
      attributes that were changed when the selected backup was performed

You can click different backup dates to see attribute values for each of those points in time.
However, you can select attributes for rollback from only one backup date.

Click **Next**.

![Object Rollback wizard - Domain Controller Page](/images/identityrecovery/3.1/rsatextension/domiancontroller.webp)

**Step 3 –** On the Domain Controller page, select the Domain Controller to run the rollback action.
This page consists of two sections:

- Domain Controller

    - Use the current domain controller
    - Use any writable domain controller
    - Use the selected domain controller – Select a domain controller from the dropdown menu

- Details – Provides information about the selected domain controller

Click **Next**.

![Object Rollback wizard - Alternate Credentials Page](/images/identityrecovery/3.1/rsatextension/alternatecredentials.webp)

**Step 4 –** The account performing the operation must have Domain Admin privileges to access the
domain tree area where the object resides. On the Alternate Credentials page:

- If the account specified during domain configuration has Domain Admin privileges, click **Next**.
- If the domain account doesn't have Domain Admin privileges, select the **Use alternate
  credentials for the rollback operation** checkbox and enter an account with Domain Admin
  privileges, then click **Next**.

For a Least Privilege Access Model to provision an Active Directory security group with the
permissions necessary to perform backups, rollbacks, and recovery, see the
[Least Privilege Access Model](/docs/identityrecovery/3.1/requirements/targetdomain.md#least-privilege-access-model) topic.

![Object Rollback wizard - Confirm Page](/images/identityrecovery/3.1/rsatextension/confirm.webp)

**Step 5 –** On the Confirm page, review the object information, changes, and the domain controller
selection. Click **Finish** to rollback the object.

![Successful Rollback window](/images/identityrecovery/3.1/rsatextension/rollbacksuccessful.webp)

**Step 6 –** The Rollback window displays the action status. Click **Close** to exit.

You have successfully rolled back the ADUC object to a previous state.
