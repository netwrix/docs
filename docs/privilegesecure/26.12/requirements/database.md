---
title: "Database requirements"
description: "Choose between the bundled PostgreSQL 18 database and a customer-provided SQL Server database for Privilege Secure, and check the supported versions and ports."
sidebar_position: 30
---

# Database requirements

Netwrix Privilege Secure for Access Management (Privilege Secure) stores its data in a database. PostgreSQL is the primary supported database. Use the PostgreSQL 18 database that the installer provides unless Netwrix Support has agreed to another option.

| Database | Provided by | Default port | Support |
| --- | --- | --- | --- |
| PostgreSQL 18 (bundled installer) | Netwrix | 5432 | Primary supported database |
| Microsoft SQL Server | You | 1433 | Contact Netwrix Support first |

If you want to use Microsoft SQL Server, or move an existing installation from PostgreSQL to SQL Server, contact Netwrix Support before you start. Support reviews your environment and guides the migration.

A server that was migrated from an earlier PostgreSQL version can use a different port. See [Database ports](/docs/privilegesecure/26.12/requirements/ports.md#database).

## PostgreSQL

Privilege Secure 26.12 requires PostgreSQL 18 for the bundled database. The product zip file includes the PostgreSQL 18 installer, `NetwrixPostgreSQL18.exe`. Run it from the Setup Launcher before you install Privilege Secure. See [Install the application server](/docs/privilegesecure/26.12/install/install-application-server.md).

When you upgrade from 26.07 or 26.03, the Setup Launcher migrates the bundled database from PostgreSQL 16 to PostgreSQL 18. See [Upgrade PostgreSQL from 16 to 18](/docs/privilegesecure/26.12/install/upgrade.md#upgrade-postgresql-from-16-to-18).

{/* TODO verify: the minimum PostgreSQL version that Netwrix supports for a PostgreSQL database that you provide, and whether 26.12 still supports PostgreSQL 16 there. */}

Follow these guidelines for PostgreSQL versions:

- You can apply minor updates within PostgreSQL 18. Back up the database first.
- Move to a different major PostgreSQL version only through the Setup Launcher during a Privilege Secure upgrade. Don't upgrade the major version yourself.

## SQL Server

You provide SQL Server. The Setup Launcher doesn't install it. SQL Server uses port 1433 by default.

:::note
A SQL Server deployment is an advanced configuration that requires additional support from Netwrix. Contact Netwrix Support before you choose SQL Server, and before you migrate an existing PostgreSQL installation to SQL Server. Don't start the migration on your own.
:::

Privilege Secure supports Microsoft SQL Server 2022.

{/* TODO verify: the minimum supported SQL Server version for 26.12, and whether later versions such as SQL Server 2025 are supported. */}

## High availability

- An active-passive configuration is available only with PostgreSQL. It uses the bundled PostgreSQL database and needs manual failover.
- An active-active configuration supports both PostgreSQL and SQL Server. It needs an additional server for the database and requires no manual failover.
- A customer-provided PostgreSQL or SQL Server database suits an active-active configuration.

For setup, see [High availability options](/docs/privilegesecure/26.12/install/high-availability.md).

## Next steps

- See [Ports](/docs/privilegesecure/26.12/requirements/ports.md) for the database ports to open between servers.
- See [Application server requirements](/docs/privilegesecure/26.12/requirements/application-server.md).
