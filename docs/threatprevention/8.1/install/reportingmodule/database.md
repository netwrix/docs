---
title: "Install the PostgreSQL Database Application"
description: "Learn how to run the Netwrix PostgreSQL Setup wizard for Threat Prevention, choose install and data folders, and finish before installing the application."
sidebar_position: 10
---

# Install the PostgreSQL Database Application

You can install the PostgreSQL database application on the same server as the application or a
different server. If you install it on a different server, you must provide the location of the
database server while installing the application.

To install the PostgreSQL database application:

:::warning
You must install the PostgreSQL database application before the application.
:::


:::note
These steps assume you have launched the installer through the Netwrix Setup Launcher
`(Netwrix_Setup.exe`). If you aren't using the launcher, right-click `NetwrixPostgreSQL14.exe`
and select Run as administrator. Then skip to Step 2.
:::


![Netwrix Setup Launcher](/images/threatprevention/8.1/install/reportingmodule/setuplauncher.webp)

**Step 1 –** Click PostgreSQL Setup. The Netwrix PostgreSQL Setup wizard opens.

![Netwrix PostgreSQL Setup wizard](/images/threatprevention/8.1/install/upgrade/install.webp)

**Step 2 –** Click Install.

![Netwrix PostgreSQL Setup wizard on the EULA page](/images/threatprevention/8.1/install/reportingmodule/eula_1.webp)

**Step 3 –** Read the End User License Agreement and select the I accept the license agreement
checkbox. Click Next.

![Netwrix PostgreSQL Setup wizard on the Folder Location page](/images/threatprevention/8.1/install/reportingmodule/folder.webp)

**Step 4 –** By default, the wizard sets the installation directories to:

- Install Folder – C:\Program Files\Stealthbits\PostgresSQL14
- Data Folder – C:\ProgramData\Stealthbits\PostgresSQL14

Optionally, enter a new path or use the **Browse** buttons to modify as desired. Click Next.

![Netwrix PostgreSQL Setup wizard on the Successfully Installed page](/images/threatprevention/8.1/install/reportingmodule/completed.webp)

**Step 5 –** The installation begins and the installer displays a Setup Progress window. Click Exit
when the installation is successful. The Netwrix PostgreSQL Setup wizard closes.

![postgresqlcheck](/images/threatprevention/8.1/install/reportingmodule/postgresqlcheck.webp)

The PostgreSQL database application is now installed. Nest you can install the Netwrix Threat
Manager Reporting Module application. See the
[Install the Netwrix Threat Manager Reporting Module](/docs/threatprevention/8.1/install/reportingmodule/application.md) topic for additional
information.
