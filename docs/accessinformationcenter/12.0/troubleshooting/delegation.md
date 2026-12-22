---
title: "Service Account Delegation"
description: "Delegate control in Active Directory Users and Computers so the Access Information Center service account can read and write group members in managed OUs."
sidebar_position: 10
---

# Service Account Delegation

Use delegation to grant the Active Directory service account the minimal rights to
allow the Access Information Center to commit changes in Active Directory. Apply delegation to the
OUs housing the security and distribution list groups to be managed to grant the rights of Allow
Read Members and Allow Write Members to the service account. See the
[Commit Active Directory Changes](/docs/accessinformationcenter/12.0/configuration/additionalconfig/commitchanges.md) topic for best practices for
group and resource management through the Access Information Center.

To apply delegation to the OUs you want:

![Active Directory Users and Computers showing right-click menu](/images/accessinformationcenter/12.0/admin/troubleshooting/delegatecontrol.webp)

**Step 1 –** In Active Directory Users and Computers, right-click the OU housing the groups to be
managed. Select **Delegate Control**. The Delegation of Control Wizard opens.

![Delegation of Control wizard showing the Users or Groups page](/images/accessinformationcenter/12.0/admin/troubleshooting/delegatecontrolwizarduser.webp)

**Step 2 –** Navigate to the Users or Groups page. Click **Add**. Enter the Active Directory service
account. Click **Next**.

![Delegation of Control wizard showing the Tasks to Delegate page](/images/accessinformationcenter/12.0/admin/troubleshooting/delegatecontrolwizardtask.webp)

**Step 3 –** Navigate to the Tasks to Delegate page. Select the **Delegate the following tasks**
option and check the **Modify the membership of a group** task.

**Step 4 –** Navigate through the remaining wizard pages, and click **Finish**. The Delegation of
Control Wizard closes.

This delegation grants the Active Directory service account Special Permissions to the OU, allowing
the Read Members and Write Members rights.
