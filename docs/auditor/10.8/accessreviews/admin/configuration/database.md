---
title: "Database Page"
description: "Change the SQL Server name, database name, and service account settings for Access Reviews on the Database page, including how to update the SQL password."
sidebar_position: 40
---

# Database Page

The Access Reviews application must have access to the SQL Server hosting the database. It is
configured during installation. If you need to modify these settings after installation, you can do so on the Database Page of the Configuration interface.

![Configuration interface showing the Database page](/images/auditor/10.7/access/reviews/admin/configuration/database.webp)

SQL Server database information:

- Server Name – Host name of the SQL Server serving the database in one of the following formats:

    - No named instance: [SQLHostName]

        - Example: NT-SQL02

    - Named instance: [SQLHostName]\[SQLInstanceName]

        - Example: NT-SQL02\Netwrix

    - No named instance with non-standard port: [SQLHostName],[PortNumber]

        - Example: NT-SQL02,1392

    - Named instance with non-standard port: [SQLHostName]\[SQLInstanceName],[PortNumber]

        - Example: NT-SQL02\Netwrix,1392

- Database – Name of the SQL database

Database service account information:

- Use the windows account running this service — Local System, or computer account (NT
  AUTHORITY\SYSTEM)
- Use the following SQL account – Uses SQL Authentication to the database. Provide the properly
  provisioned SQL credentials for the database

_Remember,_ click **Save** when any changes are made to this page.

## Update the Database Service Account Password

To update the Database service account password, follow these steps. These steps only apply for the SQL
Authentication option:

**Step 1 –** On the Database page, enter the new password in the correct field.

**Step 2 –** Click **Save**. Then click **OK** to confirm.

The Database service account password has been updated.
