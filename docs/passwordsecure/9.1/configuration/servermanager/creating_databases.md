---
title: "Creating databases"
description: "Use the database wizard in Netwrix Password Secure to create a database by choosing the database server, the name, a template or migration, and the first user."
sidebar_position: 40
---

# Creating databases

![installation_with_parameters_216](/images/passwordsecure/9.1/configuration/server_manager/creatingdatabase/installation_with_parameters_216.webp)

[https://www.youtube.com/embed/md7_VEdVuWM?rel=0](https://www.youtube.com/embed/md7_VEdVuWM?rel=0)[https://www.youtube.com/embed/md7_VEdVuWM?rel=0](https://www.youtube.com/embed/md7_VEdVuWM?rel=0)

## Databases overview

Databases contain all information on users, records, documents, etc. The changes to objects in
Netwrix Password Secure also become part of the MSSQL database. the regular creation
of backups to secure this data should always have the highest priority. The **MSSQL** relational
database management system is used in Netwrix Password Secure version 8.

## Creating databases

The creation of databases is supported by the database wizard, which is started directly from the
ribbon. The individual tabs of the wizard are explained below:

![database wizard](/images/passwordsecure/9.1/configuration/server_manager/creatingdatabase/installation_with_parameters_217-en.webp)

**Database server**

The first tab lets you manually select the database server. By default, the value defined in
the Advanced settings is preset. A user can also be entered or the service user can be selected
instead.

**Name**

Enter the name of the new database here. Alternatively, you may select an existing database. A
meaningful name makes it easier to differentiate between databases, especially when using multiple
databases.

**Data**

This setting lets you define whether a template should be used. The template provides the
database with ready-made forms and dashboard settings that make it easier to get started. The user
can select from English and German templates. However, it is also possible to proceed without a
template – you will then start with a completely empty database. If you have a backup from Password
Safe version 7, this can be migrated.

**User**

This setting is used to define the first user to be created – normally this is the administrator. If
a migration is active, the user can be deleted after migration.

#### Finishing the database wizard

Once a database has been created successfully, , provided it has been selected. If no data migration
has been selected, the new database is created directly, and is displayed in the database
overview.

![created new database](/images/passwordsecure/9.1/configuration/server_manager/creatingdatabase/installation_with_parameters_218-en.webp)
