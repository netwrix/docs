---
title: "Enterprise Auditor Initial Configuration"
description: "Configure the Enterprise Auditor Console after installation: set up the SQL Server database, the schedule service account, and usage statistics in the wizard."
sidebar_position: 30
---

# Enterprise Auditor Initial Configuration

After the Enterprise Auditor installation process finishes, and before performing actions within
Enterprise Auditor, configure the initial settings for the Enterprise Auditor Console.

![Newrix Access Governance shortcut](/images/accessanalyzer/11.6/install/application/shortcut.webp)

**Step 1 –** Launch the Enterprise Auditor application. The installation wizard places the
Enterprise Auditor icon on the desktop.

![Configuration Wizard Welcome page](/images/accessanalyzer/11.6/install/application/welcome_2.webp)

**Step 2 –** On the Welcome page of the Enterprise Auditor Configuration Wizard, click **Next** to
continue.

![Configuration Wizard Version Selection page](/images/accessanalyzer/11.6/install/application/versionselection.webp)

**Step 3 –** On the Version Selection page, select the **I have no previous versions to migrate data
from** and click **Next** to continue.

:::note
If you are upgrading from a previous version of Enterprise Auditor, select **Choose a
StealthAUDIT root folder path to copy from**. See the
[Enterprise Auditor Console Upgrade](/docs/accessanalyzer/11.6/install/application/upgrade/overview.md)
topic for additional information.
:::


![SQL Server Settings page](/images/accessanalyzer/11.6/install/application/sqlserver.webp)

**Step 4 –** Configure the options on the SQL Server Settings page.

- Server name – Enter the database server host name (NetBIOS name, FQDN, or IP Address)
- Instance name – If the SQL Server is configured to use an instance name, provide the instance name
  in the text box. If not, leave this text box blank.

    - To change the instance port number, provide the instance name in the format
      `<Instance name>,<Port>`. For example, if using the default **MSSQLSERVER** instance and port
      **12345**, the instance name should be entered as `MSSQLSERVER,12345`.

- Command timeout [number] minutes – Number of minutes before Enterprise Auditor halts any SQL
  queries running for that amount of time. This prevents SQL queries from running excessively long.
  The default is 1440 minutes.
- Windows authentication – Uses the account used to open the Enterprise Auditor Console. This
  option will use Windows NT Authentication to authenticate to the SQL Server. It also requires the
  Schedule Service Account to have proper permissions on the SQL database.
- SQL Server authentication – Uses an account created within the SQL Server.

    - User name and password – If SQL Server authentication is selected, provide the **User name**
      and **Password** for the SQL account.
    - Specify a new password below – Specify a new password for the SQL server.

- Use existing database – Confirm that the SQL Server connection succeeded by selecting the
  radio button for **Use existing database** and clicking the dropdown arrow. If a listing of
  databases appears, the connection succeeded. Select this option to use a
  pre-existing database. Then select a database from the dropdown menu of available databases.
- Create new database – Select this option to create a new database during the configuration of the
  storage profile. Enter a unique, descriptive name for the new database. If multiple databases
  might exist for Enterprise Auditor, then the default name of Enterprise Auditor isn't
  recommended.

See the
[Securing the Enterprise Auditor Database](/docs/accessanalyzer/11.6/install/application/database/database.md#securing-the-enterprise-auditor-database)
topic for additional information on creating a SQL Server database for Enterprise Auditor.

**Step 5 –** Click **Next**.

- If you use SQL Server authentication, Enterprise Auditor displays the Options page next. Skip to
  Step 7.
- If you use Windows Server authentication, Enterprise Auditor enables the **Schedule Account**
  page for configuration. Continue to Step 6.

![Schedule Account Configuration page](/images/accessanalyzer/11.6/install/application/scheduleaccount.webp)

**Step 6 –** (Windows Authentication Only) Configure the schedule service account on the Scheduling
page. The account configured here must be an Active Directory account and must have rights to the
Enterprise Auditor Console server’s local Task folders as well as sufficient rights to the
Enterprise Auditor database.

You can select one of two options:

- Skip this step, I will configure a schedule service account later – Select this radio button to
  skip this step and configure the schedule service account later
- Use the following service for account – Select this radio button to configure the schedule service
  account and enter the following information:

    - Domain – The domain for the service account
    - User name – The user name for the service account
    - Password – The password for the service account
    - Confirm – Re-enter the password for the service account

![Configuration wizard Options page](/images/accessanalyzer/11.6/install/application/options.webp)

**Step 7 –** On the Options page, select whether to send usage statistics to Netwrix to help
improve the product. After you set the Usage Statistics option as desired, click **Next** to
continue.

- If selected, usage statistics are collected and sent to Netwrix

    - Upon startup of the Enterprise Auditor console, the system checks whether it sent usage
      statistics in the last 7 days. If not, stored procedures run against the
      Enterprise Auditor database and gather data about job runs, access times, and environmental
      details like resource counts, user counts, number of exceptions, and so on. Enterprise Auditor
      then sends this data back to Netwrix to help identify usage trends and common problem areas,
      which Netwrix uses to improve the product.
    - Enterprise Auditor includes only anonymous statistic-level data. It doesn't collect or send
      private company or personal data to Netwrix.

- If cleared, no usage statistics are collected or sent to Netwrix

![Progress page when upgrade process has completed](/images/accessanalyzer/11.6/install/application/completed_1.webp)

**Step 8 –** After the Enterprise Auditor Configuration Wizard finishes configuring your
installation, click **Finish** to open the Enterprise Auditor Console.

:::note
To view the log for the setup process, click **View Log** to open it. If you need to view
the log after exiting the wizard, it is located in the installation directory at
`..\STEALTHbits\StealthAUDIT\SADatabase\Logs`. See the
[Troubleshooting](/docs/accessanalyzer/11.6/admin/maintenance/troubleshooting.md)
topic for more information about logs.
:::


![Netwrix Acces Governance Settings Node](/images/accessanalyzer/11.6/install/application/settingsnode.webp)

The Enterprise Auditor Console is now ready for custom configuration and use. There are a few
additional steps to complete to begin collecting data, such as configuring a Connection
Profile and a Schedule Service account as well as discovering hosts and setting up host lists. See
the [Getting Started](/docs/accessanalyzer/11.6/gettingstarted.md)
topic for additional information.
