---
title: "Upgrade Password Reset"
description: "Upgrade from Password Reset V3.x or V2.x to V3.3, back up the database and customized Web Interface files, and move database files after upgrading."
sidebar_position: 40
---

# Upgrade Password Reset

## Upgrading From NPR V3.x

Some planning is needed to ensure a smooth upgrade from NPR V3.x. A trial run on a lab network is
recommended if you have not installed NPR before.

### Before You Begin

The database files aren't overwritten during an upgrade, but you should still create a backup
before upgrading. See the
[Backing up the Database](/docs/passwordreset/3.3/admin/database/working_with_the_database.md#backing-up-the-database) topic for additional
information.

**The Web Interface files are overwritten during an upgrade. You must backup any customized Web
Interface files before upgrading**. The Web Interface files are installed in the
`\Inetpub\wwwroot\pwreset\` folder by default.

:::note
A full backup of the NPR servers is recommended. Rolling back to the previous version
is possible if the upgrade can't be completed.
You may need to restart Windows after upgrading.
:::

If Password Reset was originally installed by someone else and you don't have their installation
notes, then read the Installation topic before you begin. Also ensure you know the password for
the Password Reset Server service account as you will need it during the upgrade.

### Upgrading to V3.3

Start the Password Reset Setup wizard (APR330.exe) and follow the prompts. The Setup wizard
uninstalls the previous version, so there is no need to manually uninstall it.

If the Password Reset Server and Web Interface are installed on different servers, then upgrade all
servers before using the new version. The Password Reset Server and Web Interface are only tested
with matching versions.

Restore any customized Web Interface files after upgrading. Don't restore APR.dll from the backup
as it belongs to the previous version. You should keep a copy of the original Web Interface files
and compare them with the files from the previous version using a file comparison tool. Any changes
between versions should be merged into your customized files.

The Password Reset V3.30 data console doesn't read the VerificationCode or EnrollRecord columns
from the User table on SQL Server. Access to these columns can be denied for Data Console users
after upgrading all instances of the Data Console. See the
[Using the Data Console](/docs/passwordreset/3.3/admin/data-console/using_the_data_console.md) topic for additional information.

## Upgrading From NPR V2.x

As this is a major upgrade with many changes, some planning is needed to ensure a smooth upgrade. A
trial run on a lab network is recommended, especially if you are customizing the user interface. See
the [Editing the HTML Templates](/docs/passwordreset/3.3/configuration/html-templates.md) topic for additional information.

:::warning
Due to a protocol upgrade, Netwrix Password Reset v3.3 isn't compatible with Netwrix
Password Policy Enforcer v8.x and earlier versions. If you are using Netwrix Password Reset with any
of those older Netwrix Password Policy Enforcer versions, consider upgrading Netwrix Password
Policy Enforcer first to a current version, and only then upgrade Netwrix Password Reset to v3.3 (or
later).
:::

### Before You Begin

**Step 1 –** Backup the NPR V2.x servers.

**Step 2 –** Close the Data Console if it is open.

**Step 3 –** Stop the Netwrix Password Reset service and backing up the database. See the
[Backing up the Database](/docs/passwordreset/3.3/admin/database/working_with_the_database.md#backing-up-the-database) topic for additional
information.

### Upgrading to V3.23

**Step 1 –** Follow the steps for either Single Server Installation or Multiple Server Installation.
If the Web Interface is on a different server, then upgrade it as well.

**Step 2 –** Open the Data Console, and check the Audit Log and User tabs to ensure the data was
imported.

**Step 3 –** Open NPR in a web browser and test the Enroll, Reset, and Change features.

**Step 4 –** Install your new license key if you have a perpetual license.

**Step 5 –** Update the Client license key if you have a perpetual license.

## Other Tasks

**Move Database files**

The database files are created in the installation folder when NPR is first installed. The default
installation folder for NPR V2.x was below the Program Files (x86) folder, but in NPR V3.3 it is
below the Program Files folder. The database files aren't moved automatically during an upgrade, so
you should move them to the new installation folder (or a different folder) after upgrading.

Follow the steps below to move the database files to the `\Program Files\Netwrix Password Reset\`
folder.

**Step 1 –** Close the Data Console if it is open.

**Step 2 –** Stop the Netwrix Password Reset service.

**Step 3 –** Move apr.sdf and aprlog.sdf from the \Program Files (x86)\Netwrix Password Reset\
folder to the \Program Files\Netwrix Password Reset\ folder.

**Step 4 –** Open the Configuration Console.

**Step 5 –** Click the **General** tab.

**Step 6 –** Click **Change...**

**Step 7 –** Click **Browse...** and then browse to the \Program Files\Netwrix Password Reset\
folder.

**Step 8 –** Click **OK** twice, and then click **Apply**.

**Step 9 –** Start the Netwrix Password Reset service.

**Step 10 –** Update the backup script to copy from the new folder. See the
[Backing up the Database](/docs/passwordreset/3.3/admin/database/working_with_the_database.md#backing-up-the-database) topic for additional
information.

Configure Password Reset Client to use IE11 emulation mode

Older versions of the Password Reset Client display pages in Internet Explorer 7 emulation mode.
This mode can't display the new HTML templates correctly. You can upgrade the Password Reset Client
to the latest version, or configure existing installations to use IE 11 mode. This only works on
Windows Vista and later with IE 9 or later.

Follow the steps below to configure the Password Reset Client to use IE 11 mode.

**Step 1 –** Start the Registry Editor (regedit.exe).

**Step 2 –** Expand the **HKEY_LOCAL_MACHINE**, **SOFTWARE**, **Microsoft**, **Internet Explorer**,
**MAIN**, **FeatureControl**, and **FEATURE_BROWSER_EMULATION** registry keys.

**Step 3 –** Create a new DWORD value called **LogonUI.exe**, and set it to 2AF8 (hex).

Create this registry value on all the Password Reset Client computers. IE 11 mode can be requested
even if the computer is running an older version of IE.
