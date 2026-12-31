---
title: "Upgrade Procedure"
description: "Learn how to upgrade Netwrix Identity Recovery to version 3.1 by running the setup file and updating the connection string settings afterward."
sidebar_position: 60
---

# Upgrade Procedure

This topic describes the steps needed to upgrade the Netwrix Identity Recovery database to version 3.1.

## Upgrade Recovery for Active Directory to v3.1

Run the `NetwrixRecovery_Setup.exe` on the Netwrix Identity Recovery server to upgrade
to the newer version of the product. See the [Install the Application](/docs/identityrecovery/3.1/install/application.md) topic for additional information.

:::note
The system updates the database to version 3.1. Don't uninstall or remove the existing database.
:::

:::note
When upgrading to v3.1, the system changes the connection string requirements. After the upgrade completes, run the Configuration Utility as an administrator, check the Trust Server Certificate box, and click Save to update the configuration. Restart the Netwrix Recovery Server service for this change to take effect.
:::

The upgrade keeps your existing configuration, including the database connection settings and the web
console host settings: the host name, port, and HTTPS certificate.

:::note
The installer doesn't let you replace a newer version with an older one. If a newer version of
Netwrix Identity Recovery is already installed, setup stops.
:::

Identity Recovery has now been upgraded to v3.1.
