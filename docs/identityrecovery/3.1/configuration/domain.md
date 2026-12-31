---
title: "Domains Page"
description: "View backup status for each domain in Identity Recovery, run a backup on demand, and add, edit, or delete domain configurations and backup schedules."
sidebar_position: 10
---

# Domains Page

The Domains page lists the domains that Identity Recovery backs up. It
displays the backup schedule settings for each added domain. You can also add and configure new
domains.

Click **Configuration** in the left pane. Then click the **Domains** tab on the Configuration page
to open the Domains page.

![Domains Page](/images/identityrecovery/3.1/product/configuration/active_directory/active_directory_configuration.png)

The table displays the following information:

- Domain – Fully-qualified name of the domain
- Last Collection Time – The most recent time the collection (backup) occurred
- Duration – The time the collection took to complete
- Status – Collection state as idle, waiting, error, or success
- Details – Information about any errors that occurred during the last backup
- Actions – Displays the icons used to collect, edit, and delete the respective domain

    - Run backup – Click the **Play** icon to start a new collection (backup) on the respective
      domain if you need a collection outside the configured schedule
    - Edit configuration – Click the **Edit** icon for a domain to open the Edit Domain
      Configuration wizard and edit the domain's settings. See the Edit Domain
      Configuration topic for additional information.
    - Delete configuration – Click the Delete icon for a domain to delete it

To add a domain, click the **Add domain configuration** button. See the Add a Domain topic for
additional information.

### Add a Domain

To add a domain, provide domain details and configure the backup schedule. For a list of the
supported Windows Servers, see the [Target Domains](/docs/identityrecovery/3.1/requirements/targetdomain.md) topic.

**Step 1 –** Click the **Add domain configuration** button on the Domains page to launch the Add
Domain Configuration wizard.

![Add Domain Configuration wizard - Domain page](/images/identityrecovery/3.1/product/configuration/active_directory/active_directory_configuration_page1.png)

**Step 2 –** Enter a domain [example.domain.com] in the Domain field.

**Step 3 –** Enter the account username [DOMAIN\USERNAME] you'll use for backups, rollbacks, and
recoveries in the Account field.

**Step 4 –** Enter the password for the account in the Password field.

:::note
The account must have Domain Admin privileged access to read and write object data
to back up, rollback, and restore objects in Active Directory. If the account has read-only rights,
it can back up the domain but can't rollback or restore objects. In this
case, you must provide alternate credentials with read and write access to objects on the
Credentials page of the Object Rollback and Object Restore wizards. See the
[Rollback Objects](/docs/identityrecovery/3.1/admin/activedirectory/rollback.md) and
[Recover an Object](/docs/identityrecovery/3.1/admin/activedirectory/recover.md#recover-an-object) topics for information on the wizards.
:::

For a Least Privilege Access Model to provision an Active Directory security group with the
permissions necessary to perform backups, rollbacks, and recovery, see the
[Least Privilege Access Model](/docs/identityrecovery/3.1/requirements/targetdomain.md#least-privilege-access-model)
topic.

**Step 5 –** Click **Next**. Identity Recovery validates the domain and the account. By default, it then
replaces the domain name you typed with the DNS name of the domain that it validated. To keep the name
exactly as you typed it, see [Keep the typed domain name](#keep-the-typed-domain-name).

![Add Domain Configuration wizard - Backup Schedule page](/images/identityrecovery/3.1/product/configuration/active_directory/active_directory_configuration_page2.png)

**Step 6 –** In the Run the backup on section, select the days of the week when you want backups to run.

**Step 7 –** Select a start time (UTC) in the Start the backup at field to begin the backup. The
default time is 12:00 AM.

**Step 8 –** In the Repeat every field, enter a frequency, in minutes, to set the time between the
start of each domain backup. Consider the size of the environment when configuring this option.
Click **Next**.

:::note
If you change the start time from the default and select a frequency (in minutes), the backups
will run at your desired frequency but skip from midnight until the selected start time.
:::

![Add Domain Configuration wizard - Options page](/images/identityrecovery/3.1/product/configuration/active_directory/active_directory_configuration_page3.png)

**Step 9 –** (_Optional_) Select the **Collect GPOs** checkbox to enable GPO rollback and recovery.
This setting requires Group Policy Management Console (GPMC). If you don't want to collect GPOs, skip
to Step 10.

**Step 10 –** If you select the Collect GPOs checkbox, you can now specify the save location for the GPO backup in the Store the Group Policy Object backups in the following location field.

:::note
The path must be a network share. Don't provide the path to a local drive for storing the
backup.
:::

**Step 11 –** Click **Next**.

![Add Domain Configuration wizard - Notification page](/images/identityrecovery/3.1/product/configuration/active_directory/active_directory_configuration_page4.png)

**Step 12 –** To set notifications, select the Send email notifications checkbox and enter the
email address of one or more users and/or groups to receive the job start and end notifications. Use
a semicolon (;) to separate multiple recipients. See the [Notifications Page](/docs/identityrecovery/3.1/configuration/notifications.md)
topic for additional information.

If you don't want notifications, skip this step.

**Step 13 –** Click **Next**.

![Add Domain Configuration wizard - Confirm page](/images/identityrecovery/3.1/product/configuration/active_directory/active_directory_configuration_page5.png)

**Step 14 –** The Confirm page displays a summary of the settings you provided on the pages of the
wizard. Use the Back button to return to a previous page and change any setting. Click **Done**
to finish the wizard.

Identity Recovery adds the new domain backup configuration to the Domains page.

Backups will begin as scheduled. On the first scheduled instance, Identity Recovery performs a complete backup of the domain. Then, subsequent backups only include the incremental changes that occurred since the previous backup.

### Edit Domain Configuration

Editing a domain follows the same steps as adding one.

**Step 1 –** On the Domains page, click the **Edit configuration** icon for a domain. The Edit
Domain Configuration wizard opens.

**Step 2 –** Modify the settings you want for the domain backup configuration

**Step 3 –** The Confirm page displays a summary of the settings you provided on the pages of the wizard. Use the Back button to return to a previous page and change any setting. Click **Done** to finish the wizard.

The domain configuration is updated and backups will resume as scheduled.

### Keep the typed domain name

When you click **Next** on the first page of the Add Domain Configuration wizard, the Recovery Web Console
validates the domain and then saves the validated DNS name of the domain in place of the name you
entered. To save the name you entered instead, add the `UpdateWithValidatedDomainName` setting to the
`appsettings.json` file of the web console.

**Step 1 –** On the Recovery Application Server, open `appsettings.json` in a text editor as an
administrator. The file is in the `Web` folder of the installation directory. The default location is
`C:\Program Files\Netwrix\Identity Recovery\Web\appsettings.json`.

**Step 2 –** Add the following setting at the top level of the file, next to the existing settings:

```json
"UpdateWithValidatedDomainName": "false"
```

**Step 3 –** Save the file and restart the **Netwrix Recovery Web Console** service.

If the setting is missing or set to `true`, Identity Recovery saves the validated name. Any other value
keeps the name you typed.
