---
title: "Forest Page"
description: "Forest Page"
sidebar_position: 50
---

# Forest Page

The Forest page allows administrators to:

- Configure and manage backups for domain controllers in a forest
- Carry out a forest recovery

>
> You must add a forest first. See the [Connect a Forest](/docs/identityrecovery/3.1/configuration/forest.md) topic for additional
> information.

You can view the domain controllers in the forest and verify whether backups are
enabled for the domain controllers. You can also view the forest tree, which
shows the structure of the forest and its domains.

Click **Forest** in the left pane to open the Forest page.

> ![Forest Configuration page](/images/identityrecovery/3.1/product/forest/forest.png)


The domains in the configured forests are shown in a hierarchal tree. The domain controllers for the
selected forest are shown in the adjacent pane, with information such as backup status and last
backup times.

Expand a forest to view the domains under it. When you select a domain, the adjacent pane displays
the domain controllers in that domain.

The adjacent pane displays the following information for a domain controller:

- Name – Name of the domain controller
- Operating System – Operating system for the domain controller, for example, Windows Server 2019
  Standard
- Agent Version – Version of the Netwrix Recovery Server Backup Agent installed on the domain
  controller. It shows **Unknown version** when the agent hasn't reported its version, and it's blank for a domain
  controller without a backup configuration. When the agent
  is older than the product version, or the version shows **Unknown version**, the text appears as a link. See
  the [Update the Server Backup Agent](#update-the-server-backup-agent) topic for additional
  information.
- Backup – Use the toggle button to enable or disable the backup for the domain controller. By
  default, it is disabled. When you enable it, the Server Backup Configuration wizard opens.
  See the
  [Add Backup Configurations for a Domain Controller](#add-backup-configurations-for-a-domain-controller)
  topic to configure backup settings for the domain controller.
- Last Backup Time – Date and time when the last backup occurred
- Actions – Displays the following icons:

    - Start Backup – Starts a backup of the server on demand
    - Edit Configuration – Launches the Server Backup Configuration wizard, enabling you to modify
      the backup configurations for the domain controller
    - Add Domain Controller to Restore Playbook – Adds the domain controller to the recovery
      playbook. See the [Create a Recovery Playbook](recover#create-a-recovery-playbook) topic for
      additional information.

        This is the only action displayed for a domain controller that has not been backed up.


## Add Backup Configurations for a Domain Controller

When you configure backup settings for a domain controller, the system automatically installs the
Netwrix Recovery Server Backup Agent on that domain controller.

:::note
Ensure that the domain controller has the firewall rules configured before configuring
backup settings for it. See the
[Firewall Rules for Forest Server Backups](/docs/identityrecovery/3.1/requirements/firewallrules.md) topic for additional
information.
:::

**Step 1 –** On the Forest page, select a forest to view the domain controllers in it. To locate a
domain controller in a specific domain, expand the forest in the left pane and select a domain. The
adjacent pane displays the domain controllers in that domain.

**Step 1 –** Enable the Backup toggle button for a domain controller to launch the Server Backup
Configuration wizard.

![Server Backup Configuration wizard - Server page](/images/identityrecovery/3.1/product/forest/backup/forest_backup_page1.png)

**Step 2 –** The read-only Server field displays the domain controller to back up, in the
following format: server.domain.com.

**Step 3 –** Specify an account to validate the server, install the Netwrix Recovery Server Backup Agent there, and perform server backups. This account must have read and write access
to a shared network location for storing the backups. (You will specify this network share location
on the Options page of this wizard.)

- In the Account field, enter the account that writes the domain controller backup data to the
  destination server's network share, in the format domain\account.
- Enter the password for the account in the Password field.

:::note
The backup data is first stored locally on the server and copied to the storage location
using this account.
:::

**Step 4 –** Click **Next**.

![Server Backup Configuration wizard - Schedule page](/images/identityrecovery/3.1/product/forest/backup/forest_backup_page2.png)

**Step 5 –** Select the days of the week in the Run the backup on section to indicate when
the system will run backups.

**Step 6 –** Select a start time (UTC) in the Start the backup at field to begin the backup. The
default time is 12:00 AM.

**Step 7 –** Click **Next**.

![Server Backup Configuration wizard - Options page](/images/identityrecovery/3.1/product/forest/backup/forest_backup_page3.png)

**Step 9 –** In the Specify where you would like to store the backup data field, enter a path to a
network share on the domain controller to store the backup data.

:::note
The path must be a network share. Don't provide the path to a local drive for storing the
backup. Doing so will prevent the system from restoring the domain using the playbook mechanism.
:::

**Step 10 –** Click **Next**.

![Server Backup Configuration wizard - Options page](/images/identityrecovery/3.1/product/forest/backup/forest_backup_page4.png)

**Step 11 –** To encrypt the file, select the **Encrypt the generated backup data** checkbox and
enter a password.

**Step 12 –** By default, backups are compressed. Clear the Compress the generated backup data
checkbox to uncompress the generated backup file.

**Step 13 –** Click **Next**.

![Server Backup Configuration wizard - Confirm page](/images/identityrecovery/3.1/product/forest/backup/forest_backup_page5.png)

**Step 14 –** The Confirm page displays a summary of the settings you provided on the pages of the
wizard. Use the Back button to return to a previous page and change any setting. Click **Complete**
to finish the wizard.

![Server Backup Configuration Saved](/images/identityrecovery/3.1/product/forest/backup/forest_backup_finished.png)

**Step 15 –** The system has saved the Server backup configuration. Click **OK**.

The domain controller will now be backed up according to the configured schedule. To start a
backup on demand, click the **Start Backup** icon in the Actions column for the domain controller.

## Backup Files

The backup of a domain controller is stored on a network share in the environment and includes all
essential data from the domain controller. With this data, you can restore the entire forest after a
disaster. The backup includes:

- The Active Directory database (ntds.dit)
- Log files
- System hive of the registry
- The sysvol container

The agent runs as the **Netwrix Recovery Server Backup Agent** Windows service (service name `NetwrixRecoveryServerBackup`). The service starts automatically and runs under the Local System account.

The agent saves the backup as a `.vhdx` file. By default, it captures the Active Directory data with a file snapshot of the domain controller's database, log, SYSVOL, and registry files. To choose a different capture method, set the `BackupMethod` attribute in the `RecoveryServer.config` file in the agent's installation folder:

- `1` – Runs the `ntdsutil` install from media (IFM) command from a generated PowerShell script
- `2` – Runs the `ntdsutil` IFM command directly
- `3` – Takes a file snapshot. The agent also uses this method when the attribute is absent.

## Disable Server Backup for a Domain Controller

If you don't want a domain controller to be backed up, disable the backup for it.

**Step 1 –** On the Forest page, select a forest to view the domain controllers in it. To locate a
domain controller in a specific domain, expand the forest in the left pane and select a domain. The
adjacent pane displays the domain controllers in that domain.

**Step 2 –** Disable the Backup toggle button for a domain controller to disable its backup.

When you disable the backup for a domain controller, the system discards all previously saved backup configurations.
However, any older backups remain.

To re-enable the backup for a domain controller, complete all steps of the Server Backup
Configuration wizard again.

## Domain Controller Backup History

You can view the backup history for a domain controller, which includes information on all previous
domain controller backups.

**Step 1 –** On the Forest page, select a forest to view the domain controllers in it. To locate a
domain controller in a specific domain, expand the forest in the left pane and select a domain. The
adjacent pane displays the domain controllers in that domain.

**Step 2 –** Click the arrow next to the name of a domain controller to expand it.

![Forest Server Backup History](/images/identityrecovery/3.1/product/forest/backup_history.png)

When you expand a domain controller, you can view a list of backups for it. Each backup displays
the following information:

- Backup Time – Date and time the backup was created
- Location – The network share path where the backup file is stored on the domain controller
- Size – The size of the backup file
- Status – Progress status of the backup; Queued, Running, or Finished
- Encrypted – Displays if the backup file is encrypted (True) or not encrypted (False)

## Forest Recovery

See the [Recover a Forest](/docs/identityrecovery/3.1/admin/forest/recover.md) topic for information on how to recover a forest.

## Update the Server Backup Agent

The Agent Version column shows the version of the Netwrix Recovery Server Backup Agent on the
domain controller. When the agent is older than the product version, or it hasn't reported its
version, the column shows a link. Update the agent from the Forest page.

**Step 1 –** On the Forest page, select a forest to view the domain controllers in it. To locate a
domain controller in a specific domain, expand the forest in the left pane and select a domain.

**Step 2 –** In the Agent Version column, click the version link for the domain controller.

**Step 3 –** In the confirmation prompt, "Are you sure you want to update this backup agent?",
confirm the update.

The console displays the message "The backup agent update has been started". The update continues
on the domain controller after the message appears.
