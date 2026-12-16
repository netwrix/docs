---
description: "Install PingCastleEnterprise with PingCastleEnterpriseInstaller.exe: follow the production or test steps, and set up SQL Server, HTTPS, and email."
sidebar_position: 1
sidebar_label: Installation guide
---
# Installing PingCastle Enterprise

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Installation

:::tip Scripted or Unattended Installs
For automated deployments, see [Silent Installation of PingCastle Enterprise](./silent.md).
:::

<Tabs>
  <TabItem value="production" label="Production Installation" default>

Follow these steps for a production-ready installation of PingCastle Enterprise.

### Prerequisites

1. Download PingCastleEnterpriseInstaller.exe
2. Windows Server (see [Requirements](../requirements/index.md) page)
3. SQL Server (Express, Standard, or Enterprise)

:::info
PingCastleEnterpriseInstaller.exe installs and configures IIS, Windows Authentication, and the ASP.NET 10.0 Hosting Bundle for you. You don't need to install these components manually before running the installer.
:::

### Installation Steps

#### Step 1 - Install SQL Server

Install SQL Server (Express, Standard, or Enterprise edition) based on your needs. See the [Database](../requirements/index.md#database) section for guidance on which edition to choose.

For SQL Express, visit [SQL Server Express Downloads](https://learn.microsoft.com/en-us/sql/database-engine/configure-windows/sql-server-express-localdb?view=sql-server-ver16).

#### Step 2 - Run PingCastleEnterpriseInstaller.exe (production)

The installer wizard walks you through prerequisite checks, licensing, and configuration screens in the following order.

:::note
Having trouble installing? See [Installer Logs](../troubleshooting/support-logs.md#installer-logs) for how to capture a verbose install log.
:::

1. **Prerequisite check**: the installer checks the server for IIS and the ASP.NET 10.0 Hosting Bundle. If either is missing, it offers to install them for you.

   :::warning
   Installing IIS or the ASP.NET 10.0 Hosting Bundle can require a server restart. If the installer prompts you to restart, restart the server and run the installer again to continue.
   :::

2. **License agreement**: review the license agreement and select the checkbox to accept it. You can't proceed until you accept.
3. **License key**: enter your license key, or browse to the license file Netwrix provides.

   :::info
   If the license key is missing, contact Netwrix support or your account manager.
   :::

4. **Install type**: choose **Simple** or **Custom**.
   - **Simple** (default): installs to `C:\Program Files\Netwrix\PingCastleEnterprise` and skips the directory picker.
   - **Custom**: choose your own install directory. You can't select a path inside a system directory, such as `Windows` or `System32`.
5. **Application pool identity**: choose the Windows identity the IIS application pool runs as.
   - **ApplicationPoolIdentity** (default, recommended): no credentials needed.
   - **Local System**.
   - **Custom account**: specify a domain or local account. This account needs local administrator rights to use the built-in task scheduler. If you're using Windows Authentication against a remote SQL Server, use a domain service account.
6. **Database connection**: choose one of two options.
   - **Let the installer create the database**: provide SQL Server connection details, and the installer creates the database and grants permissions automatically.
   - **Provide a custom connection string**: use an existing database by providing the complete connection string.

   :::note
   Uninstalling the software doesn't automatically remove the database.
   :::

   :::tip Remote SQL Server Setup
   If you're configuring a remote SQL Server (not on the local machine), see the [Remote Database Configuration](#remote-database-configuration) section for detailed setup instructions including SQL Authentication and Windows Authentication options.
   :::
7. **Authentication method**: enable **Windows Authentication**, **OpenID Connect**, **SAML2**, or a combination, and optionally disable local password login. See [Authentication](../configuration/settings/authentication.md#authentication) for full configuration details for each method.

   :::warning
   If you enable Windows Authentication, don't select a built-in privileged group such as `BUILTIN\Administrators` or "Domain Admins" as the restriction group. Windows strips these groups from the token it presents to the application, so authentication always fails for members of that group. Run `whoami /all` to confirm which groups appear in your token before choosing one.
   :::

8. **HTTPS configuration**: the installer enables HTTPS by default. Choose a certificate source:
   - **Self-signed** (default): the installer generates a 10-year self-signed certificate. Use this for proof-of-concept environments only.
   - **Existing certificate file**: provide a `.pfx` file and its password.
   - **Existing certificate from the certificate store**: select the certificate from a list.

   See [Configuring HTTPS](./https-setup.md#configuring-https) for guidance on using a CA-issued certificate in production.

9. **Email configuration**: choose **SMTP**, **Microsoft Graph**, or **None**. See [Email](../configuration/settings/email.md#email) for configuration details for each provider.
10. **Ready to install**: review your selections, then click **Install**. The installer applies your configuration and shows a progress bar. Click **Finish** to close the wizard.

:::note
- The installer removes the IIS Default Web Site to free up ports 80 and 443 for PingCastle Enterprise. If you need the Default Web Site for something else, plan accordingly before installing.

- On upgrades, the installer skips most of these screens and preserves your existing configuration.
:::

  </TabItem>
  <TabItem value="testpoc" label="Test/POC Installation">

For testing and proof-of-concept environments, you can streamline the installation process using automation tools such as Chocolatey.

:::warning
Use this simplified setup for **testing only**. For production environments, use the Production Installation tab for proper configuration and upgrade support.
:::

### Prerequisites

1. Download PingCastleEnterpriseInstaller.exe
2. Windows Server or Windows 10/11
3. Administrative PowerShell access

:::info
PingCastleEnterpriseInstaller.exe installs and configures IIS, Windows Authentication, and the ASP.NET 10.0 Hosting Bundle for you. You don't need to install these components manually before running the installer.
:::

### Installation Steps

#### Step 1 - Install SQL Server Express with Chocolatey

For test and POC systems, you can use [Chocolatey](https://chocolatey.org/) to automate SQL Server Express installation:

```powershell
# REQUIRES Administrative PowerShell
# Install Chocolatey (https://chocolatey.org/install)
Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))

# Install SQL Server Express (https://community.chocolatey.org/packages/sql-server-express)
choco install sql-server-express
```

#### Step 2 - Run PingCastleEnterpriseInstaller.exe (test/POC)

:::note
Having trouble installing? See [Installer Logs](../troubleshooting/support-logs.md#installer-logs) for how to capture a verbose install log.
:::

1. Run PingCastleEnterpriseInstaller.exe. The installer checks for IIS and the ASP.NET 10.0 Hosting Bundle and offers to install them if they're missing.

   :::warning
   Installing missing prerequisites can require a server restart. If prompted, restart the server and run the installer again to continue.
   :::

2. Accept the license agreement and enter your license key.
3. Choose the **Simple** install type to use the default install path, or **Custom** to pick your own directory.
4. Choose an application pool identity. **ApplicationPoolIdentity** (default) doesn't need credentials.
5. Configure the database connection, typically using the local SQL Express instance you installed in Step 1.
6. Choose your authentication method and, if you keep HTTPS enabled (the default), your certificate source.
7. Configure email settings, or select **None** to skip email configuration.
8. Review your selections and click **Install**.

:::tip
For a detailed description of each wizard screen, see the Production Installation tab.
:::

:::tip Remote SQL Server Setup
If you're configuring a remote SQL Server instead of using the local instance, see the [Remote Database Configuration](#remote-database-configuration) section for detailed setup instructions including SQL Authentication and Windows Authentication options.
:::

  </TabItem>
</Tabs>

## External Database Configuration

PingCastleEnterpriseInstaller.exe handles database creation and permissions automatically when it creates the database itself (see [Step 2 - Run PingCastleEnterpriseInstaller.exe (production)](#step-2---run-pingcastleenterpriseinstallerexe-production), database connection step). Use this section when connecting to an existing SQL Server database instead, such as a remote or pre-provisioned instance.

For the database account requirements and the SQL to grant permissions, see [Database](../requirements/index.md#database).

### Remote Database Configuration

<Tabs>
<TabItem value="local" label="SQL Authentication" default>

1. Create a local SQL Server account:
   - Use SQL Server authentication
   - Uncheck "User must change password at next login" (PingCastle Enterprise doesn't support automatic password rotation)
   - You can manually update the password later in the `appsettings.Production.json` file

![](/images/pingcastleenterprise/4.0/install/image18.webp)
![](/images/pingcastleenterprise/4.0/install/image19.webp)
![](/images/pingcastleenterprise/4.0/install/image20.webp)

2. Create a database and set the user you created as the owner.

3. Verify the credentials and server connectivity before proceeding.

![](/images/pingcastleenterprise/4.0/install/image21.webp)
![](/images/pingcastleenterprise/4.0/install/image22.webp)

:::tip TCP/IP Configuration
A common configuration issue is TCP/IP connectivity. SQL Server disables TCP/IP by default, so you must enable it manually in SQL Server Configuration Manager.
:::

![](/images/pingcastleenterprise/4.0/install/image23.webp)
![](/images/pingcastleenterprise/4.0/install/image24.webp)

4. During installation, specify a custom connection string:

```
Server=tcp:server.fqdn.com;Database=PingCastle;User Id=pingcastle;Password=pingcastle;Trusted_Connection=True;MultipleActiveResultSets=true
```

:::note
Installation doesn't create the database schema. Any connection issues will appear on first run. Check the Windows Event Log and the Serilog logs in the `logs` folder of the CloudAPI and PingCastle Enterprise installation directories for detailed error messages. You can update the connection string after installation by editing `appsettings.Production.json`. Remember to escape special characters in JSON strings (e.g., `\` becomes `\\`).
:::

![](/images/pingcastleenterprise/4.0/install/image25.webp)
![](/images/pingcastleenterprise/4.0/install/image26.webp)

</TabItem>
<TabItem value="windows" label="Windows Authentication">

1. Create a Windows user in your Active Directory.

2. In SQL Server, create a new Windows login for this user.

![](/images/pingcastleenterprise/4.0/install/image18.webp)
![](/images/pingcastleenterprise/4.0/install/image27.webp)

3. Create a database with the Windows user as the owner.

![](/images/pingcastleenterprise/4.0/install/image28.webp)

4. During installation, specify a custom connection string:

![](/images/pingcastleenterprise/4.0/install/image24.webp)

```
Server=tcp:server.fqdn.com;Database=PingCastle;Trusted_Connection=True;MultipleActiveResultSets=true
```

5. After installation, configure the IIS Application Pool to use the Windows user identity:
   - In IIS, select the PingCastle Enterprise application pool
   - Go to Advanced Settings
   - Under Identity, select "Custom account" and specify the Windows user credentials
   - Restart IIS

![](/images/pingcastleenterprise/4.0/install/image29.webp)
![](/images/pingcastleenterprise/4.0/install/image30.webp)

</TabItem>
</Tabs>
