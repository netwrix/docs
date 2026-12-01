---
description: "Learn how to update Netwrix Password Secure, including the Server Manager, databases, client, and Web Application, and what to check and back up first."
Title: "Update"
Description: "Update"
Sidebar_position: 10
---

# Update

## Reasons for regular updates

The development team is constantly working on the further development of the software. This doesn't
Only involve fixing any problems but also primarily the development of new features to adapt the
Software as best as possible to the requirements of the customers. Therefore, Netwrix recommends that
You regularly install updates.

The documentation always refers to the latest version available. If Netwrix Password Secure deviates
From the documentation (e.g. In appearance or also its functional scope), it makes sense to firstly
Update to the latest version.

:::note
The update check on the server or the client lets you install the latest version.
The update check on the client must be activated in the settings for users beforehand. Netwrix recommends
Leaving the update check deactivated for normal users. Otherwise these users could independently
Attempt to install updates. Since a new client can't connect to an old server, this results in the
User not being able to log in.
:::

## Requirements

The requirements should be checked or established before an update.

:::warning
Always check the Changelog for requirements or breaking changes before updating.
:::

### Check the software maintenance package

The right to install updates is acquired with the software maintenance package. You can install all updates as long as the software maintenance package is
Still active. If the software maintenance package has expired, you are only permitted to use those
Versions that were released during the term of the software maintenance package. Therefore, you
Should check whether the software maintenance package is still active before an update. This can be
Easily checked on the Server Manager under
[License settings](/docs/passwordsecure/9.2/configuration/servermanager/mainmenu/license_settings.md).

### Creating a backup

An update always involves making a profound change to the existing software. A corresponding
[Backup management](/docs/passwordsecure/9.2/configuration/servermanager/mainmenu/backupsettings/backup_management.md)
Should thus be created directly before the update to ensure that no data is lost if a serious
Problem arises.

### Checking compatibility

An attempt is always made to design the Server Manager so that it is backwards compatible.
Unfortunately this isn't always possible. Therefore, you should always check which client version
The Server Manager is compatible with before an update. The version history for the relevant version
Provides this information.

:::warning
If the password for logging in to the Server Manager on the database has been saved, it
Is essential that it is noted down or temporarily saved elsewhere before an update.
:::

### Latest installation files

The installation files can be downloaded from the
[customer information system](https://license.passwordsafe.de/kis). use the access
Data sent to you by email to log in.

## Perform update

### Updating the Server Manager

The Server Manager is installed on top of the existing installation. The password from the
Server Manager should be made available at this point in any case. After the installation of the
Server Manager, the database is only accessible when it is activated. If the password is only in the
Netwrix Password Secure, it should be temporarily stored at this point.

:::note
If the service has not been ended in advance, the installation wizard will give you the
Opportunity to do so. If the service is still not ended at this stage, the computer will then need
To be restarted. It is thus recommended that the Netwrix Password Secure services are ended before
The update.
:::

Further information on the installation wizard can be found in the section
[Installation Server Manager](/docs/passwordsecure/9.2/installation/installation_server_manager.md).

### Patch level update for the databases

The databases are usually deactivated after updating the Server Manager because they don't yet have
The corresponding patch level. This should be immediately checked. After logging in to the Server
Manager, the module “Databases” is immediately visible. If the databases have been deactivated, you
Can reactivate them directly in the ribbon via the corresponding button. The patch level will be
Updated during this process.

### Updating the client

The updates for the client are also installed over the existing installation. Further
Information can be found in the section Installation of the client. The update can also
Be performed using the installation parameters.

### Updating the Web Application

The application server must firstly be updated. A new Web Application
([Installation Web Application](/docs/passwordsecure/9.2/installation/installationwebapplication/installation_web_application.md)
Is then created according to the instructions for the web server being used. The document directory
On the web server should now be completely emptied. The Web Application is then unzipped and copied
To the document directory on the corresponding web server.

:::warning
If the Web Application is being operated on an IIS web server, a new config.bat is
Generated for creating the new version. This must not be executed if the Web Application has already
Been installed and it must be deleted without fail after a successful update.
:::

:::note
If the Web Application is used, the module: `proxy_wstunnel` must be installed when using
Apache. With IIS the `WebSocket Protocol` becomes necessary. Further information can be found in the
Chapter [Webserver](/docs/passwordsecure/9.2/installation/requirements/webserver/webserver.md). This applies to version 8.5.0.14896
Or newer.
:::
