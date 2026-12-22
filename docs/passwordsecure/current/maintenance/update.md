---
title: "Update"
description: "Learn how to update Netwrix Password Secure, including the Server Manager, databases, client, and Web Application, plus backup and maintenance package checks."
sidebar_position: 10
---

# Update

## Reasons for regular updates

The development team is constantly working on the further development of the software. This doesn't
only involve fixing any problems but also primarily the development of new features to adapt the
software as best as possible to the requirements of the customers. Therefore, Netwrix recommends that 
you regularly install updates.

The documentation always refers to the latest version available. If Netwrix Password Secure deviates
from the documentation (e.g. in appearance or functional scope), it makes sense to first
update to the latest version.

:::note
Use the update check on the server or the client to install the latest version.
The update check on the client must be activated in the settings for users beforehand. Netwrix recommends
leaving the update check deactivated for normal users! Otherwise these users could independently
attempt to install updates. Since a new client can't connect to an old server, this results in the
user not being able to log in.
:::

## Requirements

The requirements should be checked or established before an update.

**CAUTION:** always check the Changelog for requirements or breaking changes before updating.

### Check the software maintenance package

The right to install updates is acquired with the software maintenance package. You must 
You are permitted to install all updates as long as the software maintenance package is
still active. If the software maintenance package has expired, you are only permitted to use those
versions that were released during the term of the software maintenance package. Therefore, you
should check whether the software maintenance package is still active before an update. This can be
checked on the Server Manager under
[License settings](/docs/passwordsecure/current/configuration/servermanager/mainmenu/license_settings.md).

### Creating a backup

An update always involves making a profound change to the existing software. A corresponding
[Backup management](/docs/passwordsecure/current/configuration/servermanager/mainmenu/backupsettings/backup_management.md)
should thus be created directly before the update to ensure that no data is lost if a serious
problem arises.

### Checking compatibility

An attempt is always made to design the Server Manager so that it is backwards compatible.
Unfortunately this isn't always possible. Therefore, you should always check which client version
the Server Manager is compatible with before an update. The version history for the relevant version
will provide this information.

**CAUTION:** If the password for logging in to the Server Manager on the database has been saved, it
is essential that it is noted down or temporarily saved elsewhere before an update.

### Latest installation files

The installation files can be downloaded from the
[customer information system](https://license.passwordsafe.de/kis). use the access
data that Password Secure sent to you by email to log in.

## Perform update

### Updating the Server Manager

The Server Manager is installed on top of the existing installation. The password from the
Server Manager should be made available at this point in any case. After the installation of the
Server Manager, the database is only accessible when it is activated. If the password is only in the
Netwrix Password Secure, it should be temporarily stored at this point.

:::note
If the service has not been ended in advance, the installation wizard will give you the
opportunity to do so. If the service is still not ended at this stage, the computer will then need
to be restarted. It is thus recommended that the Netwrix Password Secure services are ended before
the update.
:::

Further information on the installation wizard can be found in the section
[Installation Server Manager](/docs/passwordsecure/current/installation/installation_server_manager.md).

### Patch level update for the databases

The databases are usually deactivated after updating the Server Manager because they don't yet have
the corresponding patch level. This should be immediately checked. After logging in to the Server
Manager, the module “Databases” is immediately visible. If the databases have been deactivated, you
can reactivate them directly in the ribbon via the corresponding button. The patch level will be
updated during this process.

### Updating the client

The updates for the client are also installed over the existing installation. Further
information can be found in the section Installation of the client. The update can also
be performed using the installation parameters.

### Updating the Web Application

The application server must firstly be updated. A new Web Application
([Installation Web Application](/docs/passwordsecure/current/installation/installationwebapplication/installation_web_application.md)
is then created according to the instructions for the web server being used. The document directory
on the web server should now be completely emptied. The Web Application is then unzipped and copied
to the document directory on the corresponding web server.

**CAUTION:** If the Web Application is being operated on an IIS web server, a new config.bat is
generated for creating the new version. This must not be executed if the Web Application has already
been installed and it must be deleted without fail after a successful update.

:::note
If the Web Application is used, the module: `proxy_wstunnel` must be installed when using
Apache. With IIS the `WebSocket Protocol` becomes necessary. Further information can be found in the
chapter [Webserver](/docs/passwordsecure/current/installation/requirements/webserver/webserver.md). This applies to version 8.5.0.14896
or newer.
:::
