---
title: "Navigate the Console"
description: "Use the Identity Recovery console header and left navigation pane to reach Active Directory, Entra ID, Okta, Audit Logs, and Configuration."
sidebar_position: 10
---

# Navigate the Console

The Recovery Console displays navigation options in the:

- Application header
- Left navigation pane

![Navigation Options in the Recovery Console](/images/identityrecovery/3.1/product/dashboard.png)

## Application Header

The application header contains the following icons in the top right corner:

- Help Center – Click the **?** icon to open the
  [](https://helpcenter.netwrix.com/)[Netwrix Technical Knowledge Center](https://helpcenter.netwrix.com/)
  for the Identity Recovery documentation
- User Profile – Click the profile icon to display the following options:

    - Settings – Click it to open the Settings dialog. See the [Change User Settings](#change-user-settings)
      section for additional information.
    - Manage 2FA – Click it to open the MFA page, where you can set up multi-factor authentication for
      your Identity Recovery account. See the
      [Configure Multi-Factor Authentication](/docs/identityrecovery/3.1/configuration/configuremfa.md) topic for additional information.
    - Log out – Click it to sign out of the Recovery Console

## Change User Settings

You can change the theme, language, and display name that the Recovery Console uses for your account.

**Step 1 –** In the application header, click the profile icon and select **Settings**.

**Step 2 –** Set the options that you want to change:

- Theme – Select **Light** or **Dark**. The default is Light. The console applies the theme right away so that you can preview it.
- Language – Select English, French, German, or Spanish. The default is English.
- Display Name – Enter the name to show for your account. The profile icon displays its first letter.

**Step 3 –** Click **Save**. The console reloads with the new settings. To close the dialog without saving, click **Cancel**.

## Navigation Pane

The navigation pane contains the following links:

- [Home Page](/docs/identityrecovery/3.1/admin/home.md) – The Home page displays charts that summarize the objects and backups in Identity Recovery.
- [Active Directory Page](/docs/identityrecovery/3.1/admin/activedirectory/overview.md) – The Active Directory page lists the domains configured in Identity Recovery. You can roll back and recover objects on this page.
- [Entra ID Page](/docs/identityrecovery/3.1/admin/entraid/overview.md) – The Entra ID page lists the Entra tenants configured in Identity Recovery. You can roll back and recover objects on this page.
- [Okta Page](/docs/identityrecovery/3.1/admin/okta/overview.md) – The Okta page lists the Okta tenants configured in Identity Recovery. You can roll back objects on this page.
- [Forest Page](/docs/identityrecovery/3.1/admin/forest/forest.md) – The Forest page displays your Active Directory forest with its domains and domain controllers. Administrators can set up backup configurations for domain
  controllers as well as recover the forest from those backups.
- [Audit Logs Page](/docs/identityrecovery/3.1/admin/audit.md) – The Audit Logs page provides an audit trail of the actions performed by users in Identity Recovery. To open it, click **Auditing** in the left pane. Only users with the Administrator role see **Auditing**.
- [Configuration Interface](/docs/identityrecovery/3.1/configuration/overview.md) – The Configuration interface lets you configure domains, forests, Entra ID and Okta tenants, Azure Storage,
  user access, notifications, integrations, data retention policy, and licensing for Identity Recovery.
  Each tab is documented in its own topic.

    :::note
    Only users with Administrator rights have access to the Configuration interface.
    :::

    - [Domains Page](/docs/identityrecovery/3.1/configuration/domain.md) – The Domains tab lists the domains that Identity Recovery backs up. It displays the backup schedule settings for each
      added domain. You can also add and configure new domains.
    - [Connect a Forest](/docs/identityrecovery/3.1/configuration/forest.md) – The Forest tab lets you add a forest so that Identity Recovery can back it up and recover it.
    - [Azure Storage Page](/docs/identityrecovery/3.1/configuration/azurestorage.md) – The Azure Storage tab lists the storage containers in Azure Storage.
    - [Connect Entra ID](/docs/identityrecovery/3.1/configuration/entraid.md) – The Entra ID tab lets you add Entra tenants for Identity Recovery to back up and view their backup schedules.
    - [Connect Okta](/docs/identityrecovery/3.1/configuration/okta.md) – The Okta tab lets you add Okta tenants for Identity Recovery to back up and view their backup schedules.
    - [Users and Roles Page](/docs/identityrecovery/3.1/configuration/roles.md) – The Users and Roles tab displays the accounts with access to Identity Recovery.
    - [Notifications Page](/docs/identityrecovery/3.1/configuration/notifications.md) – The Notifications tab lets you configure notifications, which are required to send an email when a collection (backup) job completes.
    - [Netwrix Integrations Page](/docs/identityrecovery/3.1/configuration/integration.md) – The Netwrix Integrations tab lets you configure access to the data in other Netwrix products. Identity Recovery supports only Netwrix Threat Prevention.
    - [Data Retention Policy Page](/docs/identityrecovery/3.1/configuration/dataretention.md) – The Data Retention Policy tab provides settings for deleting backup data for domains and domain controllers older than X days, and for deleting backup data for tombstone objects that have been purged.
    - [Licensing Page](/docs/identityrecovery/3.1/configuration/licensing.md) – The Licensing tab provides an overview of the organization's license status and the ability to import a license file.

- [Utilities Page](/docs/identityrecovery/3.1/admin/utilities.md) – The Utilities page lets you download the Netwrix RSAT Extension, the Recovery Server Backup Installer, and the Netwrix Forest Recovery standalone application.
