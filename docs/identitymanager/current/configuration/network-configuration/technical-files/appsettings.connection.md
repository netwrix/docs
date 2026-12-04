---
title: "appsettings.connection"
description: "Find out where Identity Manager stores Agent Configuration set on screens such as the connector screen, in appsettings.connection.json, and its priority."
sidebar_position: 10
---

# appsettings.connection

## Define configuration through UI

On some configuration screens, such as the connector screen, it is possible to define some of the [Agent Configuration](../agent-configuration/index.md). This configuration is stored in the **appsettings.connection.json** file, located inside the [Application Settings](../agent-configuration/appsettings.md) work folder.

The **appsettings.connection.json** file has the exact same structure as the other [appsettings.agent](../agent-configuration/appsettings-agent.md) file.

This configuration file has the highest priority among others agent's configuration sources . See the [Agent Configuration](../agent-configuration/index.md) topic for additional information.

You should not modify this file manually.

