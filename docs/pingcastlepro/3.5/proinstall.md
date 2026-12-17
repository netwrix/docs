---
description: "Install and configure PingCastle Pro, covering requirements, databases, Azure authentication, and quick or custom installation."
slug: /
sidebar_position: 5
---
# PingCastle Pro Installation and Configuration

## Description

PingCastle Pro is a tool that helps you improve and follow your overall Active Directory security level. The software is compatible with most existing configurations. The goal of the tool isn't perfection, but to provide reliable data that presents the situation to management for improvement over time.

# Requirements

**System Specifications**

The Operating systems supported are:

- For PingCastle scanning functions:

  - All operating systems starting from Windows 2000 or subsequent

- For PingCastle Pro:

  - All operating systems starting from Windows 10 22H2 / Windows 2012
    (with extended security updates) or subsequent, where the asp.net
    8.0 is supported

  - On demand, you can include any operating systems,
    including Linux, if supported by asp.net core 8.0

See the [Windows Lifecycle Fact Sheet](https://support.microsoft.com/en-us/help/13853/windows-lifecycle-fact-sheet)
for details regarding each Windows release lifecycle.

See the .NET 8.0 Supported Operating System documentation [here](https://learn.microsoft.com/en-us/dotnet/core/install/windows#supported-versions).

## Database

PingCastle Pro uses a database to store its data.

The current supported databases are:

- Any supported editions of SQL Server (including SQL Server Express)

- Any supported editions of PostGres

1.  Any database supported by \"Entity Framework Core 2\" (SQLite,
 MySQL, \...) may be supported on demand. Contact Netwrix for more
    information.

## External System Dependencies

PingCastle Basic and PingCastle Professional require \"dotnet framework
2.0\" or subsequent versions.

PingCastle Enterprise uses the "asp.net core 8.0 framework" but still relies on "dotnet standard 2.0".

1.  Netwrix recommends not exposing the web application directly. Use a reverse proxy such as IIS, Apache2, or Nginx.

## Third party authentication system

PingCastle relies on the Windows account to perform scans and doesn't
use third party authentication system.

PingCastle Pro requires Azure Active Directory (Azure AD) or a Windows Active Directory to
perform authentication. If Azure AD is used, the application must be
allowed to get the token from Azure AD (typically `login.microsoftonline.com`).

## License

PingCastle Pro is licensed based on the number of domains managed and
allows up to a maximum of five domains to be managed. The number of
domains include subdomains of a forest.

2.  The number of Domain Controllers aren't used for licensing, only
    domains.

**Example**

If you have `consto.com` with two subdomains called `uk.consto.com` and
`us.consto.com`, then you would require three licenses.

# Architecture

PingCastle uses a distributed architecture.

PingCastle Basic acts as a standalone agent. The program assesses the Active Directory and produces a report in two forms: an XML file and an HTML file. These two files provide two representations of the same data. By default, PingCastle filters the XML file to remove potential private data such as account names from this collected data. To deactivate this filter, run the program with the `--level Full` flag.

Then the data contained in the xml file is pushed into PingCastle Pro
directly via the API, or indirectly via an indirect import such as
email. In this case the data may be encrypted to ensure the
confidentiality of the data.

![](/images/pingcastlepro/3.5/proinstall/image3.webp)

PingCastle Pro then provides services around the data and stores it in the database.

# Minimal AzureAD Configuration

At the end of the procedure, you receive a **Tenant ID** and a **Client ID**.

**Connect to \"Azure Portal\" located at https://portal.azure.com**

![](/images/pingcastlepro/3.5/proinstall/image4.webp)

Then authenticate.

Select the App Registrations pane.

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image5.webp)

Click **New registration** from the toolbar at the top. A **Register an app** dialog opens.

![](/images/pingcastlepro/3.5/proinstall/image6.webp)

Add a name but also the redirect Uri.

:::note
The redirect URI must point to the fully qualified domain name (FQDN) of the server that is being accessed. It must start with HTTPS and end with `/signin-oidc`.
:::

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image7.webp)

Go to authentication and enable "Access tokens (used for implicit
flows".

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image8.webp)

After the app is created, open the app by clicking on its name and copy
ClientID and TenantID and keep it with you.

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image9.webp)

:::note
The permission can be granted implicitly by the first user
connecting to the application.
:::

# SQL Express installation

This chapter describe the installation of SQL Express.

:::note
Any edition of SQL Server is compatible.
:::

Download SQL Express 2019 here:

**https://www.microsoft.com/en-us/Download/details.aspx?id=101064**

Select "Basic"and let the installation proceed.

![](/images/pingcastlepro/3.5/proinstall/image10.webp)

![](/images/pingcastlepro/3.5/proinstall/image11.webp)

![](/images/pingcastlepro/3.5/proinstall/image12.webp)

# Quick Installation

PingCastle Pro supports a setup where the requirements and manipulations
have been minimized. This scenario is recommended for tests but not in
production because all IIS and SQL Server upgrade mechanisms aren't
supported.

## Requirements

It requires:

- IIS being installed (it is a Windows component)

- An SQL database such as SQL Express being installed

- The asp.net core 8.0 \"Hosting Bundle\" available at:

```
  https://dotnet.microsoft.com/en-us/download/dotnet/8.0
```

> ![A screenshot of a computer Description automatically generated](/images/pingcastlepro/3.5/proinstall/image13.webp)

1.  IIS should be installed before the ASP.NET 8.0 Hosting Bundle. If
    not, then the Hosting Bundle installation may be required to be
    repaired.

![A screenshot of a computer Description automatically generated](/images/pingcastlepro/3.5/proinstall/image14.webp)

## API Key and endpoint

Before starting the setup, provide the Tenant ID and Client ID of the application.

The Client Secret, Notification group, and SMTP configuration is
optional and can be modified later in the appsettings.Production.json
file.

## Procedure

The Windows Installer (MSI) file guides the installation of the software:

![](/images/pingcastlepro/3.5/proinstall/image15.webp)

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image16.webp)

After the license terms are accepted, the software requires a license key
which should have been distributed alongside the MSI files.

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image17.webp)

3.  If the license key is missing, reach out PingCastle support.

There are two options to configure the database:

- Using a connection string provided directly by the user

- Using a connection to a database: it implies the software will create
  the database on behalf of the user

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image18.webp)

Option which creates the database:

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image19.webp)

Option with the direct connection string:

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image20.webp)

Then the authentication configuration is asked.

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image21.webp)

For Windows, default group which is allowed to PingCastle is everyone.
To change the group, select the browse button. A new dialog appears.

2.  If you select "Domain admins" this group won't work. Indeed, it will
    be stripped in the restricted token and the user won't be seen as
    "Domain admins" even if it belongs to the group. Run whoami /all in
    a command prompt to see the groups presented to the application.

![](/images/pingcastlepro/3.5/proinstall/image22.webp)

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image23.webp)

For Azure, the tenantID and the client ID collected before has to be
entered here.

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image24.webp)

To send email notification, the SMTP configuration can be set. The email
addresses that will received the email notifications has to be entered
here as "destination email".

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image25.webp)

Then the setup is ready to perform its activity.

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image26.webp)

The setup configures automatically the website, the database, the
application and if the database is being created, grant the permission
to the database to IIS (application pool)

4.  When the software is removed, the setup doesn't remove the
    database.

# Post installation

To use Azure authentication, enable HTTPS.

Check that the PingCastlePro website is installed.

Sometimes, the PingCastlePro isn't started because the Default WebSite
is. not the back square at the right of the PingCastlePro
website.

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image27.webp)

If this happens, Stop the Default Web Site and Starts the PingCastlePro
website.

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image28.webp)

ensure you have a certificate installed. If this isn't the case, you
can create one with the Server Certificates configuration option.

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image29.webp)

Select "Create Self Signed Certificate" at the right to do so.

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image30.webp)

Then edit the binding of the website:

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image31.webp)

![](/images/pingcastlepro/3.5/proinstall/image32.webp)

Then add a HTTPS binding and be sure to select a SSL certificate, like
the one you create before.

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image33.webp)

# Custom installation

PingCastle Pro can be installed like a classic asp.net core application.

That means copy all the files in a directory, configure the proxy (IIS,
apache, Nginx), prepare a database and configure the application.

## Hosting

The application does work on any infrastructure supported by the asp.net
core 8.0 middleware.

Microsoft has procedures to install the dotnet core 2 framework:

- Linux installation\
  https://docs.microsoft.com/en-us/dotnet/core/linux-prerequisites?tabs=netcore2x

- Windows installation\
  https://docs.microsoft.com/en-us/dotnet/core/windows-prerequisites?tabs=netcore2x

Microsoft has procedures to set up the hosting of the application that
are referenced bellow:

> Host ASP.NET Core on Windows with IIS\
> https://docs.microsoft.com/en-us/aspnet/core/host-and-deploy/iis/?tabs=aspnetcore2x
>
> Host ASP.NET Core on Linux with Nginx\
> https://docs.microsoft.com/en-us/aspnet/core/host-and-deploy/linux-nginx?tabs=aspnetcore2x
>
> Host ASP.NET Core on Linux with Apache\
> https://docs.microsoft.com/en-us/aspnet/core/host-and-deploy/linux-apache

5.  Upload quota may be changed to allow large file upload in the
    Interoperability mode

:::note
For IIS, a \"Default Web Site\" is installed by default and may conflict with the PingCastle Pro application.
:::

The solution is to stop the default website and configure it to not
start automatically.

![](/images/pingcastlepro/3.5/proinstall/image34.webp)

## Database

Configuring the backup of the database is under the responsibility of
the customer.

PingCastle Pro requires a user account on this database. By default,
PingCastle Pro creates the tables at the initial run and can add or
modify existing tables when a software update is designed. If this
default pattern is used, the database user MUST be owner of the
database.

PingCastle Pro supports limited privileges on the database (only read /
modify / delete data is required) on demand. In this case, a Sql script
is provided to apply database change before a software update is
applied.

When run on IIS, PingCastle run in an application pool which needs to be
granted privileges on the database.

:::note
The application pool uses a special Windows account that needs to be created manually.
:::

The following SQL can grant these permissions:

```sql
If not Exists (select loginname from master.dbo.syslogins
where loginname = 'IIS APPPOOL\PingCastlePro')
Begin
CREATE LOGIN [IIS APPPOOL\PingCastlePro] FROM WINDOWS;
End
use PingCastlePro;
exec sp_addrolemember 'db_owner', 'IIS APPPOOL\PingCastlePro';
```

Here is for example some commands for PostGres on Ubuntu 17:

```bash
sudo apt-get install postgresql postgresql-contrib
sudo /etc/init.d/postgresql start
```

:::note
By default no password for the user postgres
:::

```bash
sudo -u postgres createuser pingcastle
sudo -u postgres psql
alter user pingcastle with password 'pingcastle';
sudo -u postgres createdb -O pingcastle pingcastle
```

6.  On PostGres the collation (sort) doesn't take some special
    characters in account, which puts the \[Default\] container at
    different position that the start of the list of entities

## Using a Database hosted on another server

**Configure SQL Server with a local DB account**

You first need to create a local account inside Sql Server.

![](/images/pingcastlepro/3.5/proinstall/image35.webp)

Select SQL Server authentication.

Be sure to uncheck "user must change password at the next login" as
PingCastleEnterprise doesn't support password rotation. (you can change
later the password inside the application.Production.json file)

![Une image contenant texte, capture d'écran, logiciel, Icône d'ordinateur Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image36.webp)

Then create a database.

![](/images/pingcastlepro/3.5/proinstall/image37.webp)

**Then create a database**

![](/images/pingcastlepro/3.5/proinstall/image38.webp)

Set the owner as the user you created earlier.

Verify that the credentials are correct and that the server is available
before continuing.

![Une image contenant texte, capture d'écran, nombre, affichage Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image39.webp)

In SQL Server configuration, a typical mistake is to use tcp connection.
TCP/IP needs to be enabled manually in SQL Server as it is disabled by
default.

![Une image contenant texte, capture d'écran, Police, logiciel Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image40.webp)

At the installation step, indicate that you want to use an ad-hoc
connection string.

![](/images/pingcastlepro/3.5/proinstall/image41.webp)

Specify the following:

```
Server=tcp:server.fqdn.com;Database=PingCastle;User Id=pingcastle;password=pingcastle;Trusted_Connection=True;MultipleActiveResultSets=true
```

The server doesn't create the database at installation time. Any issues appear on first run. Check the event log for the full error message. You can
change the connection string after installation by editing `appsettings.production.json`. Special characters in the connection string must be escaped because the value is inside a JSON string.

![Une image contenant texte, capture d'écran, Police Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image42.webp)

![Une image contenant texte, Police, nombre, logiciel Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image43.webp)

**Configure SQL Server with an Active Directory user**

You need to first create this Windows user.

![](/images/pingcastlepro/3.5/proinstall/image35.webp)

You have to create a new Windows login. Go to create a new login.

Then select the Windows user you created.

![Une image contenant texte, capture d'écran, logiciel, nombre Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image44.webp)

You can then create a database with the Windows user as the owner of the
database:

![Une image contenant texte, logiciel, capture d'écran, nombre Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image45.webp)

At the installation step, indicate that you want to use an ad-hoc
connection string.

![](/images/pingcastlepro/3.5/proinstall/image41.webp)

Specify the following:

```
Server=tcp:server.fqdn.com;Database=PingCastle;Trusted_Connection=True;MultipleActiveResultSets=true
```

The installation continues.

After the installation, another steep need to be done: you need to
change the Application Pool identity.\
Go to IIS and select the application pool. Go to the advanced settings

![Une image contenant texte, Appareils électroniques, capture d'écran, logiciel Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image46.webp)

Go to Identity and select the custom user account:

![Une image contenant texte, capture d'écran, affichage, logiciel Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image47.webp)

Restart IIS.

## Configuration of PingCastle Pro

The settings are located in the appsettings.Production.json located at
the root of the application folder.

![](/images/pingcastlepro/3.5/proinstall/image48.webp)

Two settings are needed for the application: the database and the
license information.

To change the database type, change the \"database\" settings. 
the following values are supported:

- sqlserver

- postgres

To connect to the database a \"connection string\" must be used and
provided in the \"DefaultConnection\" parameter.

7.  The connection string are stored in json and must be properly
    escaped like \"\\\" into \"\\\\\". Same for double quotes.

For the license, the parameter is stored in the \"License\" setting.

Here are some connection string examples:

**Sql Local DB**

```json
"Server=(localdb)\\mssqllocaldb;Database=aspnet-PingCastlePro-9521AD04-BA3A-41DC-A454-F2BD464E9391;Trusted_Connection=True;MultipleActiveResultSets=true"
```

**PostGres**

```json
"DefaultConnection": "Server=localhost;username=pingcastle;password=pingcastle;database=pingcastle"
```

**Email**

PingCastle requires a configuration to be able to send emails.

It is located in the appsettings.Production.json file.

![](/images/pingcastlepro/3.5/proinstall/image49.webp)

The Email is the address used to send email,.

The login and password is the credential use to connect to the smtp
server. This isn't mandatory.

The host and port is the address of the smtp server.

The email functionality is used send notification such as weekly
reports.

## Azure hosting

PingCastle Pro is known to work with Azure. In that case a managed
application has to be created and a database.

Then the configuration of the application needs to be replicated into
the Azure Configuration page.

The minimal required fields to be configured are: database, license, and
the connection string, named as "DefaultConnection".

![](/images/pingcastlepro/3.5/proinstall/image50.webp)

# Initial startup

At the first run of the application, the database is created. If there
is an error with the database (missing right, invalid connection string)
or hosting, the next screen doesn't appear.

For Azure configuration, the application asks you to connect using
Azure.

![](/images/pingcastlepro/3.5/proinstall/image51.webp)

**It then display the welcome screen**

![](/images/pingcastlepro/3.5/proinstall/image52.webp)

# Initial configuration

For more details see the user documentation.

## Encryption

PingCastle Pro comes by default with the PingCastle default encryption
key.

If you decided to add a custom ciphering key, you can add it in Advanced
-\> Decryption

## Bulk Import of existing reports

You can import existing report using the bulk import functionality. It
is a feature of the command line client. You need to create an API key
(Agents page) and use the application URL to use this feature.

## Agents

You can configure PingCastle program to send their report to the
program.

You need to set up an API key for an agent using the Advanced -\> Agent
feature.

Then use the command switches `--api-endpoint <endpoint>` and
`--api-key <key>` in the health check mode.

You can upload existing reports stored in the current directory with the
command:

```bash
pingcastle.exe --upload-all-reports --api-endpoint https://endpoint.com --api-key abdsnhvdsklLksf
```

# Post Installation - Scheduler

**Quick installation**

PingCastle allows the possibility to the administrator of the
application to schedule scans. It is useful when the solution is
installed in a central forest and the need is to scan all child domains.

By default, PingCastle is running as a limited user. It can't access
the network nor modify system settings. To use the scheduler,
permissions need to be changed.

The easiest way is to change the user from Application to LocalSystem.

Open the IIS console and go to the application pools settings. Go to
advanced settings.

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image53.webp)

Find the Identity setting and change ApplicationPoolIdentity to
LocalSystem.

![](/images/pingcastlepro/3.5/proinstall/image54.webp)

![Une image contenant texte Description générée automatiquement](/images/pingcastlepro/3.5/proinstall/image55.webp)

Then restart the application pool.

If you are using a custom identity for the application pool (to access a
database hosted in another server), you have to promote this user as
local admin. This is a Windows restriction of the permission model and
the access to the task scheduler can't be delegated.

## Custom installation

:::note
PingCastle uses a folder named "PingCastle" in the task scheduler. The COM API exposes the security descriptor, which the native PowerShell API doesn't.
:::

If you want PingCastle to be able to start or stop tasks but not being
able to edit them (it requires that the account is local admin), you
need to delegate the permission to start and run tasks. You can perform
the following actions as admin in powershell:

```powershell
# connect to the task scheduler service
$scheduleObject = New-Object -ComObject schedule.service
$scheduleObject.connect()
$rootFolder = $scheduleObject.GetFolder("")
$PingCastleFolder = $rootFolder.GetFolder("PingCastle")
$PingCastleFolder.GetTasks(1) | Foreach-Object {
    $sddl = $_.GetSecurityDescriptor(1+2+4+8)
    # add full control to the task
    $sddl += "(A;S-1-XXX-XXX-XXX;FA;;;SY)"
    $_.SetSecurityDescriptor($sddl, 0)
}
```

8.  ;S-1-XXX-XXX-XXX need to be replaced by the SID of the account
    running the PingCastle web application.

## Task edition

Tasks can be modified outside of the PingCastle application. To be
listed here, the application checks that this is a weekly schedule on
one selected day and that the action is matching classical command line
options. That means that \--server can be modified, or additional
parameters added (for example \--log-console). The identity running the
scheduled task can also be modified (default is system)

However if the task is edited within the web application, customization
will be overwritten.

# PingCastle "agent" deployment

To avoid any hole in security architecture, it was chosen to allow
PingCastle to run scans outside the web application. That means that in
this case the local domains have to push their information into
PingCastle Enterprise.

## Program

Run the latest official version of PingCastle. The
PingCastle.exe program delivered in the same directory than the
PingCastleEnterprise is suitable for use.

:::note
PingCastle Enterprise supports running the PingCastle audit program at a higher or lower version. If new features have been added, they will not be visible unless the PingCastle Enterprise program is updated, but no data will be lost in the mean time.
:::

## Schedule

The best way to schedule it is to run your own scheduler. Indeed, you
may have purchased a batch product which is looking for failure or
dependencies.

As an alternative, there is the documentation at the last page of
PingCastle documentation (the audit program) to run it using the Windows
scheduler.

The recommended frequency is every week, using a normal user account
(not privileged) running on a batch server (not a DC).

**Command**

You need to create an API key with the upload right (the \"Agent\" page
as admin).

You need to test the command line before scheduling it.

The typical command line is:

```bash
PingCastle --healthcheck (optional --server <other domain>) --level Full --api-endpoint https://youservername --api-key yourapikey --out run_logs.txt
```

The typical pitfalls are enabling TLS1.2 for the server but not
installing the TLS1.2 client package on the server running the audit.

# Troubleshooting

Netwrix recommends starting the application manually to view any problem such
as:

- TCP port already used

- connection string invalid

The method to run the application manually is to run the command:

```bash
dotnet.exe PingCastlePro.dll
```

**(dotnet.exe is stored by default on c:\\program files\\dotnet)**

Additionnally, you can choose to open the application on the network by
specifying the \--server.urls parameter:

```bash
dotnet.exe PingCastlePro.dll --server.urls=http://*:8080
```

However, if there is a permission problem in the database, this method
won\'t display an error because the database will be connected under the
user context and not the system context. Typically on Windows, the IIS
service connect under IIS APPPool\\AppName. To grant rights to the application pool account on SQL Server, see [How to add the ApplicationPoolIdentity to a SQL Server login](https://blogs.msdn.microsoft.com/ericparvin/2015/04/14/how-to-add-the-applicationpoolidentity-to-a-sql-server-login).

Then depending on the platform additional logs can be stored.

On Windows, the web.config file at the root can be edited to generate
debug logs. The event viewer is also a place where debugging data can be
stored.

On Linux, the command `service <name-of-service> status` can indicate if
the service is running or not. If an error prohibit the start of the
service, the log is shown.

![](/images/pingcastlepro/3.5/proinstall/image56.webp)

When no log is available, the program can be run manually outside of the
service scope to have a more detailed error message.

Example:

![](/images/pingcastlepro/3.5/proinstall/image57.webp)

Here are a couple of well-known errors, their description and their
solution

## Incorrect version of the asp.net core middleware

Here are the messages displayed when running under a service:

![](/images/pingcastlepro/3.5/proinstall/image58.webp)

![](/images/pingcastlepro/3.5/proinstall/image59.webp)

![](/images/pingcastlepro/3.5/proinstall/image60.webp)

And the message when running on the command line:

![C:\Users\Adiant\AppData\Local\Temp\dotnet_pingastleenterprise.dll.webp](/images/pingcastlepro/3.5/proinstall/image61.webp)

![](/images/pingcastlepro/3.5/proinstall/image62.webp)Solution:

identify the correct version of the framework and install it. Don't
forget to install the IIS middleware is you are installing on IIS.

:::note
The last error was related to the missing KB KB2533623
:::

## Error at the application startup

When the application is unable to start, the following message are
shown:

![C:\Users\Adiant\AppData\Local\Temp\brower_error.webp](/images/pingcastlepro/3.5/proinstall/image63.webp)

![C:\Users\Adiant\AppData\Local\Temp\event1000.webp](/images/pingcastlepro/3.5/proinstall/image64.webp)

A more detailed message are shown in the event log or directly on the
command line:

![C:\Users\Adiant\AppData\Local\Temp\event1026.webp](/images/pingcastlepro/3.5/proinstall/image65.webp)

In this case, the license was invalid and need to be replaced in the
file appsettings.Production.json.

## Accurate permissions on the database

When the database doesn\'t contain the table needed, the application
tries to create them. If the permissions aren't granted, a message will
be generated and the application will not be able to start.

![C:\Users\Adiant\AppData\Local\Temp\sql_auth_error.webp](/images/pingcastlepro/3.5/proinstall/image66.webp)

Solution:

Grant the right to create tables in the database or run a SQL script to
create this table. This script is available on demand.

The inability to create tables is a symptom of insufficient permissions. If the application pool identity can't add or remove records in the database, the application can't start.

If you are running PingCastle from another SQL Server, the default
identity used by the application pool will not be granted access.

Be sure you can connect from another computer than your SQL
database server. Indeed, by default you have a firewall preventing
remote connection and that the database may not be exposed. Be sure that
it is available through TCP. (in the following case, remote access is
forbidden because TCP/IP is disabled)

![](/images/pingcastlepro/3.5/proinstall/image67.webp)

You have 2 solutions to grant PingCastle an identity allowed on SQL
Server:

- Changing the application pool identity to match an active directory
  user which are granted permissions to the database

![](/images/pingcastlepro/3.5/proinstall/image68.webp)

![](/images/pingcastlepro/3.5/proinstall/image69.webp)

![](/images/pingcastlepro/3.5/proinstall/image70.webp)

- You can use a SQL Server local account and specify its login password
  in the connection string

Edit the application.setting file and locate the connection string. Then
add `;User ID=sa;Password=pass123`

![](/images/pingcastlepro/3.5/proinstall/image71.webp)

![](/images/pingcastlepro/3.5/proinstall/image72.webp)

## Enable Debug Logging

1.  Log in to the PingCastle Pro Server.

2.  Locate the appsettings.json file.

3.  This is usually located at: C:\\PingCastlePro

4.  Edit the **Appsettings.json** file so the Logging section matches the following:

```json
"Logging": {
    "IncludeScopes": false,
    "LogLevel": {
        "Default": "Debug",
        "System": "Information",
        "Microsoft": "Information"
    }
}
```

5.  From the same directory, open the **web.config** file and edit the
    **aspNetCore** tag so **stdoutLogEnabled=true**.

**Example**

```xml
<aspNetCore processPath="dotnet" arguments=".\PingCastlePro.dll" stdoutLogEnabled="true" stdoutLogFile=".\logs\stdout" hostingModel="InProcess" />
```

6.  Open PowerShell as Administrator and type in **IISRESET** to restart
    the web services.

7.  Log in and perform actions in the PingCastle Pro web portal. Check
    C:\\PingCastlePro\\logs\\ to ensure logs are being written.
