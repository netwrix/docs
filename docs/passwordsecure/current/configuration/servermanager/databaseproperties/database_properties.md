---
title: "Database properties"
description: "Open Password Secure database properties to edit General settings, Syslog, and Database firewall, plus web client and offline access options."
sidebar_position: 60
---

# Database properties

The properties of a database can be opened by double-clicking on the database. No log in to the
database is required.

![installation_with_parameters_225](/images/passwordsecure/9.2/configuration/server_manager/database_properties/installation_with_parameters_225.webp)

#### Properties

The following options can be edited:

- [General settings](/docs/passwordsecure/current/configuration/advancedview/mainmenufc/general_settings.md)
- [Syslog](/docs/passwordsecure/current/configuration/servermanager/databaseproperties/syslog.md)
- [Database firewall](/docs/passwordsecure/current/configuration/servermanager/databaseproperties/database_firewall.md)

General Settings

The following can be defined in the General Settings:

- **Database server** – here the SQL instance can be specified again.
- **SystemTask check interval** – specifies the time interval in which the check interval for
  SystemTasks should run (**default set to 60 minutes**)
- **Enable offline access** – Activate/deactivate the Offline Add-on
- **Activate access via web client** – Activate/deactivate the web client (**active by default**)
- **Allow mobile synchronization** – Activate/deactivate synchronization with mobile devices
- **Lock clients if login is incorrect (IP address)** – Lock IP if login is incorrect
- **Enable real-time update** – Enables/disables real-time update between clients **(default is
  active)**
