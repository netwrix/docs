---
description: "Learn how to create a new MSSQL database in Netwrix Password Secure with the database wizard, including server, name, template, and first user settings."
Title: "Creating databases"
Description: "Creating databases"
Sidebar_position: 40
---

# Creating databases

![installation_with_parameters_216](/images/passwordsecure/9.2/configuration/server_manager/creatingdatabase/installation_with_parameters_216.webp)

[https://www.youtube.com/embed/md7_VEdVuWM?rel=0](https://www.youtube.com/embed/md7_VEdVuWM?rel=0)[https://www.youtube.com/embed/md7_VEdVuWM?rel=0](https://www.youtube.com/embed/md7_VEdVuWM?rel=0)

## Databases overview

Databases contain all information on users, records, documents, etc. The changes to objects in
Netwrix Password Secure will also become part of the MSSQL database. The regular creation
Of backups to secure this data should always have the highest priority. The **MSSQL** relational
Database management system is used in Netwrix Password Secure version 9.

## Creating databases

The creation of databases is supported by the database wizard, which is started directly from the
Ribbon. The individual tabs of the wizard are explained in the following sections:

![database wizard](/images/passwordsecure/9.2/configuration/server_manager/creatingdatabase/installation_with_parameters_217-en.webp)

Database server

The first tab lets you manually select the database server. By default, the value defined in
The Advanced settings is preset. A user can also be entered or the service user can be selected
Instead.

Name

Enter the name of the new database here. Alternatively, you may select an existing database. A
Meaningful name makes it easier to differentiate between databases, especially when using multiple
Databases.

Data

Use this setting to define whether a template should be used. The template provides the
Database with ready-made forms and dashboard settings that make it easier to get started. The user
Can select from English and German templates. However, it is also possible to proceed without a
Template – you will then start with a completely empty database. If you have a backup from Password
Safe version 7, this can be migrated.

User

This setting is used to define the first user to be created – normally this is the administrator. If
A migration is active, the user can be deleted after migration.

#### Finishing the database wizard

Once a database has been created successfully, , provided it has been selected. If no data migration
Has been selected, the new database is created directly, and is displayed in the database
Overview.

![created new database](/images/passwordsecure/9.2/configuration/server_manager/creatingdatabase/installation_with_parameters_218-en.webp)
