---
title: "MySQL"
description: "Learn how to export data from a MySQL database with the Identity Manager MySQL package, including the MySql.Data.dll download and Runtime folder setup."
sidebar_position: 200
---

# MySQL

Export data from a MySQL database.

| Package Characteristics | Value                                     |
| ----------------------- | ----------------------------------------- |
| Display Name            | Database/MySQL                            |
| Identifier              | Usercube.SQL.MySQL@0000001                |
| Export                  | Usercube-Export-Sql.dll                   |
| Fulfill                 | NONE                                      |
| Has Incremental Mode    | False                                     |
| Publisher               | Usercube                                  |
| ProviderClassFullName   | MySql.Data.MySqlClient.MySqlClientFactory |
| ProviderDllName         | MySql.Data.dll                            |

To use this package, `MySql.Data.dll` needs to be
[downloaded from the MySQL website](https://dev.mysql.com/downloads/connector/net/) (selecting the
**.NET & Mono** operating system) and copied to the `Runtime` folder.

You can click on the **Archives** tab to find other versions.
