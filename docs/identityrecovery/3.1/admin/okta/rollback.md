---
title: "Rollback Objects"
description: "Learn how to revert an Okta object to its previous state in Identity Recovery by selecting it in a tenant and running the Object Rollback wizard."
sidebar_position: 10
---

# Rollback Objects

You can revert an Okta object to its previous state.

**Step 1 –** Click Okta in the left pane to open the
[Okta Page](/docs/identityrecovery/3.1/admin/okta/overview.md).

**Step 2 –** Select and expand a tenant in the left pane and locate the object you want to rollback.

**Step 3 –** Do one of the following:

- Select the object to rollback and click the **Rollback** button.
- Right-click the object and select **Rollback** on the shortcut menu.

The Object Rollback wizard opens.

![Object Rollback wizard - Object Backup page](/images/identityrecovery/3.1/product/okta/rollback/okta_rollback_page1.png)

**Step 4 –** On the Object Backups page, select the backup to roll back to in the list of backup dates on the left. The newest backup is selected by default. If the object has no backups, the wizard doesn't open and a "No backups are available" message appears.

**Step 5 –** In the list of attributes on the right, select the checkbox for each attribute you want to roll back. The list shows the attribute name, its current value, and its backup value. Select **Only show attributes that have changed** to hide attributes whose current value matches the backup. You must select a backup and at least one attribute to continue. Click **Next**.

**Step 6 –** The Confirm page displays a summary of the settings you provided on the pages of the
wizard. Use the Back button to return to a previous page and change any setting. Click **Done**
to finish the wizard.

![Object Rollback wizard - Confirm page](/images/identityrecovery/3.1/product/okta/rollback/okta_rollback_page2.png)


**Step 7 –** The system displays a message confirming the rollback is complete. Click **OK**.

![Object Rollback Sucessful message](/images/identityrecovery/3.1/product/okta/rollback/okta_rollback_finished.png)

The rollback is complete.

## What a rollback changes

For each attribute you select, Identity Recovery sends a separate request to the Okta API to set that attribute of the object to its backup value. If Okta rejects a request, Identity Recovery displays the error, and the other selected attributes can still change. Identity Recovery authenticates the request with the API token stored for the tenant on the Okta tab of the Configuration page. See the [Connect Okta](/docs/identityrecovery/3.1/configuration/okta.md) topic for how to add a tenant and its API key. Attributes you don't select aren't changed.
