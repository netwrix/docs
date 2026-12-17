---
title: "Install the application server"
description: "Install PostgreSQL 18 and Privilege Secure with the Netwrix Setup Launcher, or switch the database to SQL Server."
sidebar_position: 30
---

# Install the application server

The Netwrix Setup Launcher (`NPS_Setup.exe`) checks prerequisites, installs the bundled PostgreSQL 18 database, and installs or upgrades Netwrix Privilege Secure for Access Management (Privilege Secure) on the application server. Use it for a first installation on one server and for upgrades.

## Before you begin

- Review the [application server requirements](/docs/privilegesecure/26.12/requirements/application-server.md) and the [database requirements](/docs/privilegesecure/26.12/requirements/database.md).
- Sign in to the server with an account that has local administrator rights. The Setup Launcher stops with the message "Netwrix Setup Launcher must be run as Administrator" otherwise.
- Disable antivirus software on the server during the installation. The launcher recommends this.
- If you copied the download from another computer, ensure that Windows hasn't blocked it. Right-click the `privilegesecure-accessmanagement-<version>.zip` file, select **Properties**, select **Unblock** if it appears, and click **OK**. Do this before you extract the file, so the extracted files aren't blocked.
- Extract the downloaded `privilegesecure-accessmanagement-<version>.zip` file. Keep `NPS_Setup.exe` with the `Extras` folder.
- Install PowerShell 7.6 or later. See [Application server requirements](/docs/privilegesecure/26.12/requirements/application-server.md#software-to-install-before-you-run-the-installer).

:::warning
The Setup Launcher checks for PowerShell 7.6 or later, and the application installer stops without it. Download PowerShell from [aka.ms/powershell](https://aka.ms/powershell).
:::

If PowerShell 7.6 or later isn't installed when the launcher starts `NPS.exe`, the installer stops and shows the message "PowerShell 7.6 or later is required. Please install it from https://aka.ms/powershell". Install PowerShell, and then run the installer again.

## Install the application server with PostgreSQL

The launcher shows the steps for your situation on screen. For a first installation with PostgreSQL, the steps are:

1. Install any missing prerequisites.
2. Install the PostgreSQL database software.
3. Install Netwrix Privilege Secure.
4. Open a browser and run the setup wizard.

### Check the prerequisites

1. Right-click `NPS_Setup.exe` and select **Run as administrator**.
2. Click **Pre-requisites Setup**.
3. Review the grid. It lists the prerequisites, including Windows PowerShell 5.1 or later, .NET Framework 4.7.2, and PowerShell 7.6 or later, with a link to download each missing item.
4. Install anything that is missing, and then confirm that PowerShell 7.6 or later is installed.

{/* TODO screenshot: the Netwrix Setup Launcher main window with the four buttons */}
{/* TODO screenshot: the Pre-requisites Setup grid */}

### Install the PostgreSQL database

1. In the launcher, click **PostgreSQL Setup**. If the button reads **Install PostgreSQL18**, click that instead.
2. In the setup wizard, click **Install**.
3. Accept the license agreement and click **Next**.
4. Review the install folder and the data folder. To change a location, click **Browse**. Click **Next**.
5. When the installation finishes, click **Exit**.

The installer adds PostgreSQL 18 as the `postgresql-x64-18` Windows service. Check the install folder and the data folder in the setup wizard.

{/* TODO verify: on a fresh 26.12 installation, confirm the PostgreSQL 18 install folder and data folder. */}
{/* TODO screenshot: replace both wizard images with the PostgreSQL 18 setup wizard. The current images show the PostgreSQL 16 wizard. */}
![The Netwrix PostgreSQL setup wizard install page.](/images/privilegesecure/26.12/install/postgresql-wizard-install.webp)

![The Netwrix PostgreSQL setup wizard page with the install and data folders.](/images/privilegesecure/26.12/install/postgresql-wizard-folders.webp)

If PostgreSQL 18 is already on the server, the launcher shows a green checkmark next to the database button. If you start a new PostgreSQL installation anyway, the launcher warns you that PostgreSQL is already installed at a given location and asks you to confirm.

If you continue to the application without PostgreSQL, the launcher shows "PostgreSQL has not been detected on this host. In order to run Netwrix Privilege Secure PostgreSQL is required, are you sure you wish to continue the installation?"

:::warning
Install the database before you install the application.
:::

### Install the application

1. In the launcher, click **Netwrix Privilege Secure Setup**.
2. In the setup wizard, select the license agreement checkbox ("I agree to the license terms and conditions"). Click **Options**.
3. In **Install Folder**, keep the default `C:\Program Files\Stealthbits\PAM` or click **Browse** to change it. Click **OK**.
4. Click **Install**. The installation takes a few minutes.
5. When the installation finishes, click **Close**.
6. When the launcher shows "Reboot Server Now", click **OK** to restart the server.

{/* TODO screenshot: the Netwrix Privilege Secure Setup wizard license agreement, options, and completion pages */}

The installer creates the "SbPAM Web Service" site in IIS on HTTPS port 6500 and a Windows Firewall exception for that port. It also adds a desktop shortcut named **Netwrix Privilege Secure** that opens `https://localhost:6500`.

To continue, see [Run the setup wizard](/docs/privilegesecure/26.12/install/first-launch.md).

## Install the application without the launcher

Run `NPS.exe` from the `Extras` folder as an administrator and follow the steps in [Install the application](#install-the-application), starting at step 2. Install PostgreSQL first with `NetwrixPostgreSQL18.exe` from the same folder, or point Privilege Secure at an existing database with the Database Configuration Tool.

To install without the wizard, see [Install silently](/docs/privilegesecure/26.12/install/silent-install.md).

## Upgrade an existing installation

When the launcher detects an existing installation, the application button reads **Netwrix Privilege Secure Upgrade**. When the installed version matches the installer, it reads **Uninstall/Repair Netwrix Privilege Secure**. Before you upgrade, read [Upgrade Privilege Secure](/docs/privilegesecure/26.12/install/upgrade.md).

If the launcher finds an existing installation, it asks you to click **OK** to apply an upgrade. It then stops the Privilege Secure services and IIS, uninstalls the old version, and installs the new one. You don't uninstall the previous version first.

## Migrate PostgreSQL 16 to PostgreSQL 18

If the server runs PostgreSQL 16, the launcher shows two database steps before the upgrade. See [Upgrade PostgreSQL from 16 to 18](/docs/privilegesecure/26.12/install/upgrade.md#upgrade-postgresql-from-16-to-18).

## Switch to SQL Server

The launcher can switch Privilege Secure from PostgreSQL to a Microsoft SQL Server database that you provide. The launcher doesn't install SQL Server.

:::warning
SQL Server is an advanced configuration that requires additional support from Netwrix. Contact Netwrix Support before you switch.
:::

1. In the launcher, select the **Advanced** checkbox, and then click **Switch to SQL Server**.
2. In the **Switch Database** dialog, read the message "Switching the database will switch your active database configuration. Are you sure you wish to continue?" Click **Yes**.
3. If you need SQL Server software, click **Download SQL Server (if needed)**. This opens the Microsoft download page.
4. Install SQL Server, install Privilege Secure, and then point it at the SQL Server database with the Database Configuration Tool, which can also create the database.

The **Advanced** checkbox appears only when the launcher detects an installed Privilege Secure version 4.1 or later. It's hidden on a server without Privilege Secure and when the installed version matches the installer. The switch therefore applies to an existing installation. To go back, click **Switch to PostgreSQL**.

{/* TODO verify: how a first installation on a server without Privilege Secure chooses SQL Server, because the Advanced checkbox is hidden there. */}

To point an installed Privilege Secure at a local or remote database, use the Netwrix Privilege Secure Database Configuration Tool. The `NPS.DbCfg.msi` file in the `Extras` folder installs it. The tool lets you choose the active database and enter the type, host, port, name, user, and password. It also lets you test the connection and save.

By default, the database settings point to the local server: PostgreSQL on port 5432 or SQL Server on port 1433, with the database name `PAM`.

On a fresh installation, the Setup Launcher records port 5432 in the `Port` value under `HKEY_LOCAL_MACHINE\SOFTWARE\Stealthbits Technologies\PostgreSQL18`. When the launcher migrates PostgreSQL 16 to 18, PostgreSQL 18 keeps the port that PostgreSQL 16 used. A server that was earlier migrated from PostgreSQL 12 can use port 5437. To see the port your installation uses, check **System Settings** > **Database**.

{/* TODO verify: the port that the bundled PostgreSQL 18 installer configures on a fresh installation, and the port after a 16 to 18 migration on a server that earlier moved from PostgreSQL 12. */}

## If the installer can't reach the database

When the installer can't reach the database, for example a remote database, it still completes. It writes the error to `ImportActivities.log` in the `Logs` folder under `C:\ProgramData\Stealthbits\PAM`.

If the database wasn't reachable during installation, check the log and fix the connection. The installer doesn't import the activities again when you re-run or repair the same version. After the connection works, run the database updater yourself. Open a command prompt as an administrator in the `DatabaseTools` folder of the install folder, which is `C:\Program Files\Stealthbits\PAM` by default. Run these commands in order:

```
SbPAM.DbUpdater.exe
SbPAM.DbUpdater.exe import Data
```

The first command applies the database migrations. The second imports the default activities and other seed data. Contact Netwrix Support if the default activities are still missing.
