---
title: "Install the Application"
description: "Learn how to run the Identity Recovery Setup wizard step by step, from the SQL Server and service account settings to the web host and HTTPS options."
sidebar_position: 10
---

# Install the Application

The Identity Recovery installation package installs the following components:

- Netwrix Recovery Server
- Netwrix Recovery Web Console – Installed on the Recovery Application Server and used to perform
  the operations the application offers
- Remote Server Administration Tools (RSAT) Extension – Installed on the Recovery Application Server automatically. You can manually
  install it on a remote machine to add the object rollback and restore functions to the Active
  Directory Users and Computers console on that machine.
- Recovery Configuration Utility – Installed on the Recovery Application Server and used to register
  the RSAT Extension on the server. It also provides the option to update the SQL database password.

During a fresh installation, you can modify both or either the application installation
directory and the SQL Server database location. The application installation directory can be
modified through the Destination Folder page in the Identity Recovery Setup Wizard.

:::note
You must install `msoledbsql.msi` on the machine before you install the Recovery Application Server. This allows the Recovery
Application Server to connect with the SQL Server. If you don't install it, the installer fails on
the SQL Server Configuration page. Download the
[Microsoft OLE DB Driver for SQL Server](https://www.microsoft.com/en-us/download/details.aspx?id=56730)
directly from Microsoft.
:::

:::note
The Identity Recovery setup checks for the .NET 10 Desktop Runtime. If the runtime isn't installed, the setup installs it.
:::


**Step 1 –** Run the `NetwrixRecovery_Setup.exe` executable as an administrator to launch the
Identity Recovery Setup wizard.

![Recovery for Active Directory Setup wizard - Initial EULA page](/images/identityrecovery/3.1/product/installers/product-installer.png)

**Step 2 –** On the Netwrix Identity Recovery page, read the End User License Agreement.
Then check the checkbox to agree to the license terms and conditions, and click **Install**.

The Setup Progress page displays the setup progress bar and then the Welcome page is displayed.

![Installation Welcome Page](/images/identityrecovery/3.1/product/installers/installer_page1.png)

**Step 3 –** On the Welcome page of the Identity Recovery Setup wizard, click Next to
begin the installation.

![Installation Destination Folder Page](/images/identityrecovery/3.1/product/installers/installer_page2.png)

**Step 4 –** On the Destination Folder page, confirm the destination path where the wizard will
install Identity Recovery. The default installation location is:

C:\Program Files\Netwrix\Identity Recovery\


![Installation License File Page](/images/identityrecovery/3.1/product/installers/installer_page3.png)

**Step 5 –** On the License File page, select the licensing option for your installation.

- Trial license – Use the 14-day license key that comes packaged with the Identity Recovery installation
- License file – Map to a customer license key file by clicking **Browse** and selecting the license
  file with the name ending in **.key**

Click Next.

![Installation SQL Server Configuration](/images/identityrecovery/3.1/product/installers/installer_page4.png)

**Step 6 –** On the SQL Server Configuration page, specify the SQL server and credentials to use for
database communication.

- SQL Server – Enter the SQL Server fully-qualified DNS location name or IP address of the SQL
  Server machine.
- Choose between Windows Authentication or SQL Server Authentication credentials. If SQL Server
  Authentication is selected, provide the login credentials for the provisioned account. Ensure that
  this account has access to read and write to the tables with permissions to execute stored
  procedures.

:::note
Windows authentication will use the credentials of the account running the installer. Once Identity Recovery creates the database, Windows authentication will use the credentials of the account you specify for the Identity Recovery service on the Netwrix Recovery Server Configuration page of the wizard.
:::


Click **Next**.

![Installation SQL Server Database Name](/images/identityrecovery/3.1/product/installers/installer_page5.png)

**Step 7 –** On the SQL Server Database page, specify the SQL Server database to use. Use the
default database name or provide a unique, descriptive name in the box. Click **Next** to continue.

![serverconfiguration](/images/identityrecovery/3.1/product/installers/installer_page6.png)

**Step 8 –** On the Netwrix Recovery Server Configuration page, enter the port and credentials to be
used for running the application server.

- Port – The default port number for the Netwrix Recovery server is 9001. This port is used to
  communicate from the Netwrix Recovery server and the domain. Modify the port, if needed.

- Service Account – Enter the service account [DOMAIN\USERNAME] and password credentials used to
  start and run the Recovery Console service. Ensure that this service account has the Log On As A
  Service right in the Local Security Policies on the server where the console is installed.

Click **Next**.

![Installation Admin Role Page](/images/identityrecovery/3.1/product/installers/installer_page7.png)

**Step 9 –** On the Administrator Role page, specify the administrator account to use. By default,
this is set to the Domain Admins account from the domain the product is being installed into.

- Account – Enter a user account or group [DOMAIN\ACCOUNT] that will be the default Identity Recovery administrator. Use the Browse option to search for a specific account. This account will be locked and can't be modified after installation.

    The specified user or group will be responsible for configuring the applcation and managing
    users' access to the console.

Click **Next**.

![Installation Web Host Configuration](/images/identityrecovery/3.1/product/installers/installer_page8.png)

**Step 10 –** On the Web Host page, specify the web host configuration for the Identity Recovery Console.

- Server – The host name of the web console. The default is `localhost`. The name can contain only letters and digits; installation fails if it contains periods, hyphens, or other characters. The installer uses the Server,
  Port, and Use HTTPS values to build the address for the **Netwrix Recovery Web Console** desktop and
  Start menu shortcuts.
- Port – The port for the web console. The default is 3005. Use the default port number or provide a
  unique one.
- Use HTTPS – To enable HTTPS encryption, select the Use HTTPS checkbox. This displays the
  Certificate section on the page. Click **Select certificate...**. The Certificates window is
  displayed.

![Installation Certificates Window](/images/identityrecovery/3.1/install/certificates.webp)

- The Certificates window displays installed certificates on either the local machine or the current
  user. Select the certificate you want and click **Use Selected Certificate**. This fills in the Subject Name, Store Name, and Location fields in the Certificate section of the Web
  Host page. These fields are read-only. To use a different certificate, click **Select certificate...**
  again.

Click **Next**. Identity Recovery is ready to install.

![Installation Ready to Install](/images/identityrecovery/3.1/product/installers/installer_page9.png)

**Step 11 –** Click **Install** to begin the installation process.

![completed](/images/identityrecovery/3.1/product/installers/installer_page10.png)

**Step 12 –** The installation process begins and the Setup wizard displays the installation
progress. Depending on the Active Directory size, installation may take time to complete. When
installation is complete, click Finish to exit the wizard.

The installer doesn't automatically open the Recovery Console web page after installation. The
Recovery Console icon is located on the desktop. See the [First Launch](/docs/identityrecovery/3.1/install/firstlaunch.md) topic for the next step.

## Edit web console settings after installation

The installer saves the web console settings in the `appsettings.json` file in the `Web` folder of the
installation directory. The default location is
`C:\Program Files\Netwrix\Identity Recovery\Web\appsettings.json`. To change a setting, open the file
in a text editor as an administrator, edit it, save it, and restart the **Netwrix Recovery Web Console**
service.

### Edit the listener endpoints

The `Kestrel` section of `appsettings.json` defines the address and port that the web console listens on.
The installer keeps one endpoint in this section, based on your choice on the Web Host page:

- `Http` – Used when you don't select **Use HTTPS**. Its `Url` value is
  `http://<server>:<port>`, for example `http://localhost:3005`.
- `HttpsInlineCertStore` – Used when you select **Use HTTPS**. Its `Url` value is
  `https://<server>:<port>`. Its `Certificate` section has the `Subject`, `Store`, and `Location` of the
  certificate that secures the connection.

The following example shows an HTTPS endpoint on the default port:

```json
"Kestrel": {
  "Endpoints": {
    "HttpsInlineCertStore": {
      "Url": "https://<server>:3005",
      "Certificate": {
        "Subject": "<certificate-subject-name>",
        "Store": "My",
        "Location": "LocalMachine"
      }
    }
  }
}
```

To change the host name or port, edit the `Url` value. To switch from HTTP to HTTPS, replace the `Http`
endpoint with an `HttpsInlineCertStore` endpoint like the one above. The shortcuts that the installer
created keep the address you set during installation, so use the new address to open the Recovery Console
after you change it.

### Replace the HTTPS certificate

**Step 1 –** Ensure the new certificate is in the certificate store of the Recovery Application Server
and has an associated private key.

**Step 2 –** Open `appsettings.json` and go to the `Certificate` section of the `HttpsInlineCertStore`
endpoint.

**Step 3 –** Update the `Subject`, `Store`, and `Location` values to match the new certificate.

**Step 4 –** Save the file and restart the **Netwrix Recovery Web Console** service.

### Configure session timeouts

Two optional settings control how the Recovery Console handles an idle session. Add them at the top level
of `appsettings.json`, next to the existing settings. Both values are in minutes.

- `InactivityTimeout` – The time without mouse movement or key presses after which the Recovery Console
  signs the user out. The default is 15 minutes. If the value isn't a whole number, the default applies.
- `KeepAliveTimer` – How often the Recovery Console sends a keep-alive request to the web server while a
  page is open. The default is 5 minutes. If the value isn't a whole number, the interval is 1 minute.

The following example sets the sign-out time to 30 minutes and keeps the default keep-alive interval:

```json
"InactivityTimeout": 30
```

## Change the Recovery server port

The Netwrix Recovery Server listens on the port you set on the Netwrix Recovery Server Configuration page
during installation. The default is 9001. The installer saves the port in the `Port` attribute of the
`TaskServer` element in the `TaskServer.config` file in the installation directory. If the attribute is
empty or missing, the default applies.

**Step 1 –** Stop the **Netwrix Recovery Server** service. Windows also stops the **Netwrix Recovery Web Console** service, which depends on it.

**Step 2 –** Open `TaskServer.config` in a text editor as an administrator and change the value of the
`Port` attribute on the `TaskServer` element.

**Step 3 –** Save the file, then start the **Netwrix Recovery Server** service and the **Netwrix Recovery Web Console** service.

**Step 4 –** The server creates an inbound Windows Firewall rule for the new port when it starts. Update any other firewall rules, such as those on network firewalls, to allow the new port. See the
[Firewall Rules for Forest Server Backups](/docs/identityrecovery/3.1/requirements/firewallrules.md) topic
for additional information.

The RSAT Extension on a remote machine and the Netwrix Recovery Server Backup Agent on a domain controller
connect to the Recovery server on the port you set when you install them. Set the new port for these
components too.
