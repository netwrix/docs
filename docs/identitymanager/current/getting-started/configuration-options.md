---
title: "Configuration Options"
description: "Configure Netwrix Identity Manager through the UI or XML files, and set up the server and agents with JSON files."
sidebar_position: 60
---

# Configuration Options

There are several options for configuring Identity Manager.

## Application Configuration

### User Interface

Netwrix Identity Manager (formerly Usercube) strongly recommends that Identity Manager be configured, as much as possible, via the UI.

### XML files

For advanced users, if the UI is not enough, Identity Manager can also be configured via XML files. These XML files should be placed in a `Conf` folder directly inside the working directory.

### Database

Identity Manager's application configuration, whether it is made from the UI or the XML files, is stored in a database which should never be modified manually.

## Network Configuration

Identity Manager's server and agent(s) are configured via JSON files, mainly `appsettings.json` and `appsettings.agent.json`.

## Next Steps

You can now go further with:

- The [Set Up](../configuration/set-up/index.md) procedures to configure Identity Manager from an empty configuration via the UI,
following the step-by-step procedures;
- The [Toolkit for XML Configuration](../integrations/toolkit/index.md) to complete Identity Manager's
configuration in XML according to your needs;
- The [Install and Update](../install/index.md) section to install Identity Manager in a
production environment.

## Learn More

See the [Create a Working Directory](../install/production-ready/working-directory.md) topic for additional information.

See the [Set Up](../configuration/set-up/index.md) topic to learn how to configure Identity Manager from an empty configuration via the UI.

See how to [Export the Configuration](../integrations/toolkit/export-configuration.md) to XML files.

See how to [Deploy the Configuration](../integrations/toolkit/deploy-configuration.md).

See the [XML Configuration Schema](../integrations/toolkit/xml-configuration/index.md) topic for additional information.

See the [Network Configuration](../configuration/network-configuration/index.md) topic for additional information.

