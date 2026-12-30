---
title: "Utilities Page"
description: "Download the Netwrix RSAT Extension, the Recovery Server Backup Installer, and the Netwrix Forest Recovery standalone application from the Recovery Console."
sidebar_position: 80
---

# Utilities Page

The Utilities page lets you download installers for the Identity Recovery components that run outside
the Recovery Console. All users who can sign in to the Recovery Console can open this page.

Click **Utilities** in the left pane to open the Utilities page.

![Utilities Page](/images/identityrecovery/3.1/product/utilities.png)

The page displays a card for each utility. Click **Download** on a card to download its installer.

- Netwrix RSAT Extension – Adds Identity Recovery rollback and recovery options to the Active
  Directory Users and Computers (ADUC) console. The installer is
  `NetwrixRecovery_RSAT_Extension.msi`. See the
  [Install the RSAT Extension](/docs/identityrecovery/3.1/install/installation.md) topic for additional
  information.
- Recovery Server Backup Installer – Installs the Netwrix Server Backup Configuration agent, which backs
  up domain controllers to protect against forest disaster scenarios. The installer is
  `NetwrixRecovery_Server_Backup_Installer.msi`. See the
  [Forest Page](/docs/identityrecovery/3.1/admin/forest/forest.md) topic for information on domain
  controller backups.
- Netwrix Forest Recovery – A standalone application for recovering a forest after a disaster, when the
  Identity Recovery installation is no longer available. It works directly with the forest backups and
  doesn't need Active Directory or any other authentication service to be available. Install it on any
  machine that can access the backups. The installer is `Netwrix_Forest_Recovery_Installer.msi`. See the
  [Recover a Forest](/docs/identityrecovery/3.1/admin/forest/recover.md) topic for information on forest
  recovery.

:::note
Identity Recovery installs the Netwrix Server Backup Configuration agent automatically when you
configure backup settings for a domain controller on the Forest page. Run the Recovery Server Backup
Installer on a domain controller only when network or configuration restrictions prevent the remote
installation, for example when firewall rules block the Server Message Block (SMB) file sharing or
remote procedure call (RPC) traffic that Identity Recovery uses to copy and run the installer.
:::

## Recover a Forest with the Standalone Application

Use the Netwrix Forest Recovery application to restore domain controllers from forest backups without the Recovery Console, including when no authentication mechanisms are available.

**Step 1 –** Open Netwrix Forest Recovery on a machine that can access the backup files and reach the target servers.

**Step 2 –** Click **Open Backup Data** and select the folder that contains the forest backups. The application reads the forest `.tree` files in that folder.

**Step 3 –** Select a domain to list its domain controllers.

**Step 4 –** Double-click a domain controller, or right-click it and select **Add to recovery playbook**.

**Step 5 –** Provide the restore settings:

- **Target server** – The server where you want to restore the domain controller
- **Account** and **Password** – The credentials of an account on the target server
- **Backup data** – The backup to restore
- **Encryption password** – The password for an encrypted backup
- **DSRM password** – The Directory Services Restore Mode password for the restored domain controller
- **FSMO Roles** – Select **Acquire all roles**, or select individual roles

Click **OK**.

**Step 6 –** Repeat Steps 3 through 5 for each domain controller that you want to restore.

**Step 7 –** Click **Start Forest Recovery**.

The Status column shows **Running** while an entry is restoring, and **Finished** or **Error** when it ends. Double-click an entry to see each step with its start time, end time, and status.

See the [Recover a Forest](/docs/identityrecovery/3.1/admin/forest/recover.md) topic for target server requirements.
