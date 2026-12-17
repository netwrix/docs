---
title: "Upgrade Privilege Secure"
description: "Upgrade Privilege Secure to 26.12 from 26.03, 26.07, or an earlier 26.12 release, with the pre-upgrade checks and known issues."
sidebar_position: 110
---

# Upgrade Privilege Secure

Use this page to upgrade Netwrix Privilege Secure for Access Management (Privilege Secure) to 26.12. You can upgrade from these releases:

- 26.07
- 26.03
- An earlier 26.12 release

Each path uses the same installer, `NPS_Setup.exe`, and installs over the existing version. You don't uninstall the previous version first. The Setup Launcher moves PostgreSQL 16 data to PostgreSQL 18, and the installer updates the database schema.

:::warning
Don't cancel, close, or stop the installer during an upgrade. The upgrade updates both the application and the database, and it can take a long time when the database is large. Stopping it can damage the database and cause data loss.
:::

## Before you upgrade

Complete these checks on the application server before you start.

1. Back up the database. Also back up your encryption keys. The PostgreSQL 18 migration changes the database engine, so keep the backup until you confirm that the upgrade succeeded. See [Back up and recover](/docs/privilegesecure/26.12/install/high-availability.md#back-up-and-recover).
2. Install PowerShell 7.6 or later. The `NPS.exe` installer stops without it. See [Application server requirements](/docs/privilegesecure/26.12/requirements/application-server.md).
3. Back up the SAML templates. See [Back up the SAML templates](#back-up-the-saml-templates).
4. Record any changes you made to permanent command plans. The upgrade overwrites them. See [Permanent command plans](#permanent-command-plans).
5. Check the **NPS Rest URL** for a trailing slash. See [Check the NPS Rest URL](#check-the-nps-rest-url).
6. If you upgrade from a release earlier than 26.07.3, don't delete and re-create the default activity groups. See [Default activity groups](#default-activity-groups).
7. If you run a high availability pair or remote service nodes, read the [high availability upgrade article](/docs/kb/privilegesecure/high-availability-and-clustering/configuring-and-upgrading-in-high-availability-mode-and-using-remote-services-configurations) before you begin.
8. If the server still runs PostgreSQL 12, migrate it to PostgreSQL 16 first. See [Servers that still run PostgreSQL 12](#servers-that-still-run-postgresql-12).
9. If you upgrade from 26.03, check the resources list for resources with a null DNS name or duplicates. Remove the affected resources before you upgrade, and onboard and scan them again afterward. Otherwise they can appear as duplicates with the same IP address.

### Back up the SAML templates

The files `SamlRequestTemplate.xml` and `SamlSignoutTemplate.xml` are in the `Web` folder of the installation folder. They hold your SAML customizations.

An upgrade keeps these files only when you upgrade from 26.03.2 or later. When you upgrade from a release earlier than 26.03.2, the upgrade overwrites them, and single sign-on can stop working. Copy both files to a safe location before you upgrade, and copy them back afterward if the upgrade replaced them.

For more about SAML settings, see [SAML authentication](/docs/privilegesecure/26.12/configuration/authentication/saml.md).

### Permanent command plans

Starting in 26.07.3, each upgrade imports the built-in permanent command plans again. The import overwrites any edits you made to them. Before you upgrade, record your edits, and reapply them afterward. See [Command plans](/docs/privilegesecure/26.12/resources/platforms/command-plans.md).

### Check the NPS Rest URL

A trailing slash in the **NPS Rest URL** can cause HTTP 500 errors or sessions that stay in the Provisioning status. Open the **Services** page in **System Settings**, check the URL, and remove a trailing slash if there is one. For example, enter `https://<nps-server>:6500` and not `https://<nps-server>:6500/`. See [Set the NPS Rest URL and register services](/docs/privilegesecure/26.12/configuration/system-settings/services-url.md).

### Default activity groups

Privilege Secure creates two default activity groups: **Domain Administrator Access** and **Local Administrator Access**. If you upgrade from a release earlier than 26.07.3, don't delete these groups and then create new groups with the same names. The upgrade then fails with a duplicate key error. Release 26.07.3 fixes the problem. See [Troubleshoot installation and upgrade](/docs/privilegesecure/26.12/install/troubleshoot-installation.md).

## Upgrade the application server

1. Extract the Privilege Secure download zip file on the application server.
2. Run `NPS_Setup.exe` as an administrator. The Setup Launcher shows the installed version and the version you are installing.
3. If you use the bundled PostgreSQL database, complete [Upgrade PostgreSQL from 16 to 18](#upgrade-postgresql-from-16-to-18) first.
4. Click **Netwrix Privilege Secure Upgrade**.
5. When the launcher reports an existing installation, click **OK**.

   The launcher stops the services and uninstalls an old Stealthbits Privileged Activity Manager installation if one exists. It then starts the installer, which replaces the earlier version.

6. When the installer finishes, click **OK** to restart the server.
7. Clear the browser cache on the computers that use the Privilege Secure Console.
8. Open the console and sign in. The URL is `https://<nps-server>:6500`.
9. Check the **Service Nodes** page. If a node is offline, run **Register Services**. See [Set the NPS Rest URL and register services](/docs/privilegesecure/26.12/configuration/system-settings/services-url.md).

{/* TODO screenshot: the Setup Launcher in its upgrade state, with the Netwrix Privilege Secure Upgrade button visible. */}

The upgrade keeps the existing encryption key and creates one only when none exists. See [Encryption key management](/docs/privilegesecure/26.12/configuration/encryption-keys/encryption-keys.md).

Upgrade each remote service node with its own installer. See the [high availability upgrade article](/docs/kb/privilegesecure/high-availability-and-clustering/configuring-and-upgrading-in-high-availability-mode-and-using-remote-services-configurations).

### Permissions the upgrade needs

Run `NPS_Setup.exe` as an administrator on the application server. The installer writes to these locations, so the account needs full control of each:

- The installation folder, `C:\Program Files\Stealthbits\PAM` by default.
- The configuration folder, `C:\ProgramData\Stealthbits\PAM`.
- The PostgreSQL data folder, when you use the bundled database.

If you removed permissions on any of these folders or changed User Account Control (UAC) settings on the server, restore them before you upgrade. The upgrade can stop partway when it can't write to a folder.

{/* TODO verify: the complete list of folders the installer writes to, including the PostgreSQL data folder path on a PostgreSQL 18 server, and whether a custom installation path changes the list. */}

### What the upgrade keeps

- The SAML templates, when you upgrade from 26.03.2 or later.
- The IIS site bindings for the console. The upgrade doesn't remove the console's IIS site, so its bindings stay. After the new files are installed, the installer re-applies each binding that has a certificate. If a binding's certificate is no longer in the server's certificate stores, the installer skips it, so check that binding after the upgrade.
- The database connection settings and the JSON Web Token (JWT) settings. The installer doesn't overwrite these files, so a non-default database host stays.

### Upgrade PostgreSQL from 16 to 18

Privilege Secure 26.12 uses PostgreSQL 18. When the Setup Launcher finds PostgreSQL 16 on the server, it asks for two database steps before the application upgrade. The launcher hides the upgrade button until both steps finish. This migration can take from several minutes to many hours, depending on the size of the database. Plan downtime.

1. Click **Step 1 - Upgrade PostgreSQL to V18**. The launcher runs the PostgreSQL 18 installer.
2. When the button changes, click **Step 2 - Migrate PostgreSQL Data to V18**. Read the **Migrate Database?** warning, and click **Yes** to continue.
3. When the migration finishes, click **Netwrix Privilege Secure Upgrade**.

The migration stops the Privilege Secure services and IIS, copies the data to PostgreSQL 18, and starts PostgreSQL 18. When it succeeds, the launcher shows a green checkmark next to the **PostgreSQL Setup** button.

These points apply to the migration:

- The launcher shows the **Estimated Required Space**, which equals the size of the PostgreSQL 16 data folder. If the drive for the new data has less free space than that, the launcher shows "requires at least `<size>` free. Found `<size>` available. Migration blocked." and stops.
- Set the Windows regional format to **English (United States)** before you start. Otherwise the migration fails with the message "Locale is not supported by the target database".
- PostgreSQL 18 takes over the port that PostgreSQL 16 used, so the database settings of Privilege Secure don't change.
- The migration sets the PostgreSQL 16 service to **Disabled**. It doesn't uninstall PostgreSQL 16 or remove its data folder. Keep that data until you confirm that the upgrade succeeded.
- The migration switches local password authentication in `pg_hba.conf` to `scram-sha-256`.
- Migration logs are in `C:\ProgramData\Stealthbits\PAM\Log`. See [Troubleshoot installation and upgrade](/docs/privilegesecure/26.12/install/troubleshoot-installation.md).

{/* TODO verify: whether Netwrix supports removing PostgreSQL 16 and its data folder after a successful migration, and the recommended steps. */}

{/* TODO screenshot: the Setup Launcher with the Step 1 - Upgrade PostgreSQL to V18 button. */}

### Servers that still run PostgreSQL 12

The 26.12 Setup Launcher migrates only from PostgreSQL 16. It doesn't detect PostgreSQL 12 data. If the server still runs PostgreSQL 12, upgrade to 26.07 first, and complete its PostgreSQL 12 to 16 migration. Then upgrade to 26.12.

{/* TODO verify: the supported path for a server that still runs PostgreSQL 12, and whether the 26.07 Setup Launcher is the right tool for the first step. */}

To move to Microsoft SQL Server during an upgrade, contact Netwrix Support before you click **Switch to SQL Server**.

## Known issues

### The database schema is broken after the PostgreSQL upgrade

After a PostgreSQL major version migration, the database schema can be incomplete. To repair it, run `SbPAM.DbUpdater.exe` with no arguments on the application server as an administrator. The file is in the `DatabaseTools` folder of the installation folder, which is `C:\Program Files\Stealthbits\PAM\DatabaseTools` by default. The tool briefly stops the IIS web service (W3SVC) while it applies the pending schema updates, and starts it again afterward. A failed migration returns a nonzero exit code, but some errors still exit with 0, so don't rely on the exit code. To confirm the repair, check that the `PAM-DbUpdater` log in `C:\ProgramData\Stealthbits\PAM\Log` ends with "Migrations completed." and has no errors.

### The scheduled Active Directory sync fails after the upgrade

A scheduled Active Directory (AD) sync can show a **Failed** status after an upgrade, even when the sync itself works. The stored status comes from the last sync run. Changing the schedule doesn't clear it, so the **Failed** label stays until a new sync runs. To clear the status, run a synchronization:

1. Open the domain in **Resources**.
2. Select **Sync**.

The next scheduled run also clears the label. See [Run a synchronization](/docs/privilegesecure/26.12/resources/domains.md#run-a-synchronization).

## Upgrade the Remote Access Gateway separately

The Remote Access Gateway uses its own installer, so the application server upgrade doesn't upgrade it. See [Upgrade the Remote Access Gateway](/docs/privilegesecure/26.12/remote-access-gateway/install/upgrade.md).

Run the same release on the application server, the Remote Access Gateway gateway, and the portal. Upgrade all three in the same maintenance window. Don't leave one component on an earlier release, for example the portal on 26.12 while the gateway and application server stay on 26.07.

{/* TODO verify: with R&D that mixed releases of the portal, gateway, and application server aren't supported. */}

## Related topics

- [Install the application server](/docs/privilegesecure/26.12/install/install-application-server.md)
- [Troubleshoot installation and upgrade](/docs/privilegesecure/26.12/install/troubleshoot-installation.md)
- [High availability options](/docs/privilegesecure/26.12/install/high-availability.md)
