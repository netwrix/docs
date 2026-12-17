---
title: "High availability options"
description: "Choose a Privilege Secure high availability deployment, see what replicates, and back up, fail over to, and register a secondary server."
sidebar_position: 100
---

# High availability options

Netwrix Privilege Secure for Access Management (Privilege Secure) supports deployments that keep working when a server or database fails. This page describes the options, what each one replicates, and how to back up and recover a deployment.

## Choosing a deployment

| Option | Database | Failover | Complexity |
| --- | --- | --- | --- |
| Active-passive | PostgreSQL only. Uses the database that the installer provides. | Manual | Lowest. Two identical servers. |
| Active-active | PostgreSQL or SQL Server | No manual step | Higher. Needs an extra server for the database. |
| Cloud-native database | A PostgreSQL or SQL Server database that you provide and manage | Your responsibility | Depends on your database setup |

### Active-passive

Two identical servers run all Privilege Secure components. The database replicates from the primary server to the secondary server. When the primary server becomes unavailable, you start the failover manually. The secondary database is read-only until the failover.

After you establish the pair, sign in to the primary server for normal use.

### Active-active

Several application servers share one database. Failover needs no manual step, and you can add application servers for redundancy and scalability. Setup is more complex than active-passive, and the database runs on its own server.

### Cloud-native database

In this option, the database is a PostgreSQL or SQL Server server that you provide and manage. Its high availability and scaling are your responsibility, and it suits an active-active deployment. See [Database requirements](/docs/privilegesecure/26.12/requirements/database.md) for the supported database options.

## Set up high availability

The high availability (HA) manager tool (`NPS.HaMgr.exe`) is in the `Extras` folder of the product download. You run it on both servers to configure PostgreSQL replication for an active-passive pair.

For the full setup and upgrade procedures, use these Knowledge Base articles:

- [Configuring and Upgrading in High Availability Mode and Using Remote Services Configurations](/docs/kb/privilegesecure/high-availability-and-clustering/configuring-and-upgrading-in-high-availability-mode-and-using-remote-services-configurations)
- [How to Configure Encryption Keys in Multiple NPS Server Environments](/docs/kb/privilegesecure/high-availability-and-clustering/how-to-configure-encryption-keys-in-multiple-nps-server-environments)
- [How to Create a Service Mesh Between App Servers](/docs/kb/privilegesecure/high-availability-and-clustering/how-to-create-a-service-mesh-between-app-servers)
- [How to Configure a Multi-Server NPS Environment with a Shared Database Server](/docs/kb/privilegesecure/database-and-backend/how-to-configure-a-multi-server-nps-environment-with-a-shared-database-server)

The HA manager supports PostgreSQL 18, the version that the 26.12 installer provides. It finds the installed PostgreSQL version on each server and uses its Windows service, for example `postgresql-x64-18`. It also works with PostgreSQL 16 and 12. Run the same PostgreSQL major version on both servers of a pair. Replication copies the database files, so it doesn't work across major versions.

If the secondary setup fails, the HA manager reports the error and doesn't report the setup as complete. Read the error, fix the cause, and run the setup again.

{/* TODO verify: the exact message the HA manager shows when the secondary setup fails. */}

The servers in a pair must reach each other on the console port, 6500 by default, and on the PostgreSQL port. See [Ports](/docs/privilegesecure/26.12/requirements/ports.md).

The HA manager takes the PostgreSQL port from the database settings of the Privilege Secure configuration, which default to 5432. If none is set, it uses 5432. If your PostgreSQL instance listens on a different port, enter that port in the HA manager.

:::note
To upgrade a high availability pair, fail over and upgrade the secondary server, upgrade the primary server, and then re-establish replication. The Knowledge Base article gives the full order, including copying the configuration and encryption keys to the secondary. Follow it before you start. See also [Upgrade Privilege Secure](/docs/privilegesecure/26.12/install/upgrade.md).

An upgrade to 26.12 moves each server's database from PostgreSQL 16 to PostgreSQL 18. Complete the migration on both servers before you re-establish replication.
:::

{/* TODO verify: the supported order for the PostgreSQL 16 to 18 migration in an active-passive pair, for example whether the secondary is migrated or rebuilt from the primary with the HA manager. */}

## Set up replication between two servers

Use the HA manager to start replication from the primary server to the secondary server. Both servers run the same Privilege Secure version, and each has its own PostgreSQL instance.

1. On both servers, delete the contents of the `Archive` folder under the **PgDataDir** folder that the HA manager shows.
2. On the primary server, open `NPS.HaMgr.exe`.
3. Enter the primary server's address in **Primary IP** and the secondary server's address in **Secondary IP**.
4. If the HA manager reports that the secondary server isn't in `pg_hba.conf`, click **Update pg_hba.conf**, and then confirm the prompt. The HA manager edits the file for you.
5. Click **Install HA**.
6. On the secondary server, open the HA manager. Check that **Primary IP** is the primary server and **Secondary IP** is the secondary server.
7. When the HA manager asks whether to create a backup, click **No**. The secondary server then copies the database directly from the primary server. **Yes** first writes a ZIP backup of the current database to the **PgDataDir** folder, and **Cancel** stops the setup.
8. Wait until the copy finishes. The HA manager shows "Secondary setup complete". **Postgres Status** is **Running Primary** on the primary server and **Running Replica** on the secondary server.

To check the pair later, open the HA manager on either server and confirm that the replication status is active.

{/* TODO verify: the exact label of the replication status field and its active value, and why the Archive folder must be empty before the setup. */}

After a failover, the HA manager treats the server that you failed over to as a standalone primary. It keeps that server's address as **Primary IP** and clears **Secondary IP**. To restore the pair, set up replication again.

## Create a test copy of a deployment

You can turn a production pair, NPS1 as the primary server and NPS2 as the secondary server, into a test copy, NPS3, that has its own full database. The procedure ends with NPS1 and NPS2 paired again and NPS3 independent. Replace the example names with your server names and addresses.

Before you start:

- All the servers must be in a workgroup, not in a domain. A clone of a domain-joined server has the same security identifier (SID) as the original. Changing it takes a Sysprep, and this procedure doesn't cover that case.
- The encryption keys on NPS1 and NPS2 are identical. The clone has the same keys as NPS1. See [Encryption keys](/docs/privilegesecure/26.12/configuration/encryption-keys/encryption-keys.md).
- Keep NPS3 off the production network until you change its name and address.

1. On NPS2, open the HA manager and click **Failover**. NPS2 becomes a standalone primary, so both databases are primary and no longer replicate.
2. In the HA manager on both servers, check **Postgres Status** and the server addresses.
3. Shut down NPS1, clone it in your hypervisor, and name the clone NPS3.
4. On NPS3, change the computer name and the IP address. Disconnect NPS3 from the production network, or disable its Action and Scheduler services, until you finish.
5. Start NPS3 and NPS1.
6. Set up replication from NPS1 to NPS3. Follow [Set up replication between two servers](#set-up-replication-between-two-servers), with NPS1 as **Primary IP** and NPS3 as **Secondary IP**.
7. On NPS3, open the HA manager and click **Failover**. NPS3 breaks the connection to NPS1 and its database becomes primary.
8. Shut down NPS3, or keep it isolated from production.
9. Set up replication from NPS1 to NPS2 the same way, with NPS1 as **Primary IP** and NPS2 as **Secondary IP**.
10. On NPS1 and NPS2, sign in to the Privilege Secure Console. Select **System Settings** > **Services** and click **Register Services**. Under **Service Nodes**, confirm that both servers are online.

{/* TODO verify: that NPS1 and NPS2 both run as independent primaries after step 1, and that the former secondary's address needs no manual change. */}

## Back up and recover

Plan backups around four items:

| Item | Included in high availability replication |
| --- | --- |
| PostgreSQL database | Yes |
| RDP and SSH session recordings | No. Recordings are stored on the proxy servers. |
| Configuration files | No |
| Encryption keys | No |

High availability replicates the database only. Back up recordings, configuration files, and encryption keys separately, and keep the encryption keys with your other secrets. Keep a copy of the keys that matches each database backup.

Include these folders in your file-level backups:

- Session recordings: `C:\ProgramData\Stealthbits\PAM\ProxyService\iolog` on each proxy server
- Configuration files: `C:\ProgramData\Stealthbits\PAM`

### Fail over to the secondary server

Failover is manual.

1. On the secondary server, open the HA manager tool and click **Failover**. Confirm the prompt. The prompt names the server that becomes the primary.

   The HA manager starts PostgreSQL if it is stopped, and then promotes the replica to primary. It writes the local host and PostgreSQL port into the database settings file, `appsettings.db.json`, in the `Database` folder under `C:\ProgramData\Stealthbits\PAM`. It then restarts the `SbPAMProxy` service.

2. On the new primary server, run `iisreset`. The HA manager doesn't restart the **SbPAM Web Service** site in IIS, so the web service doesn't use the new database settings until you do.
3. If the Action Service runs on another server, point it at the new primary server. Run the following command on that server, and enter the password when prompted:

   ```
   ActionService.exe -register -u <domain>\<nps-admin> -url https://<new-primary-server>:6500
   ```

   See [Additional services](/docs/privilegesecure/26.12/install/additional-services.md) for the `-register` options.
4. Confirm that you can sign in to the Privilege Secure Console on the new primary server.

### Related procedures

These Knowledge Base articles cover recovery tasks. Review each one against your version before you follow it.

- [Exporting and Importing the Database to a New Server](/docs/kb/privilegesecure/database-and-backend/exporting-and-importing-the-database-to-a-new-server)
- [Moving the PostgreSQL Data Directory (PGDATA_DIR) to a New Location](/docs/kb/privilegesecure/database-and-backend/moving-the-postgresql-data-directory-pgdatadir-to-a-new-location)
- [Netwrix Privilege Secure: Performing an In-Place Postgres Upgrade](/docs/kb/privilegesecure/database-and-backend/netwrix-privilege-secure-performing-an-in-place-postgres-upgrade)
- [Index Was Outside the Bounds of the Array Error](/docs/kb/privilegesecure/high-availability-and-clustering/index-was-outside-the-bounds-of-array-error)

For how encryption keys protect stored secrets, and how to rotate them, see [Encryption keys](/docs/privilegesecure/26.12/configuration/encryption-keys/encryption-keys.md).

## Register the secondary node after an upgrade

After an upgrade, the primary Privilege Secure Console can show no nodes for the secondary server. To register the secondary server's services:

1. Sign in to the Privilege Secure Console on the secondary server.
2. Select **System Settings** > **Services** to open the page that holds the **NPS Rest URL** setting. See [Set the NPS Rest URL and register services](/docs/privilegesecure/26.12/configuration/system-settings/services-url.md).
3. Enter the fully qualified domain name (FQDN) URL of the secondary server, for example `https://<secondary-server-fqdn>:6500`. Don't add a trailing slash.
4. Click **Register Services**.

The secondary node then appears in the primary console.

## Related topics

- [Service Nodes](/docs/privilegesecure/26.12/admin/service-nodes/service-nodes.md)
- [Architecture](/docs/privilegesecure/26.12/getting-started/architecture.md)
