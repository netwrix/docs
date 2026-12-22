---
title: "Configuration"
description: "Set up Identity Manager after installation by connecting managed systems, synchronizing identities, defining the role model, and configuring provisioning."
sidebar_position: 1
---

# Configuration

After you install Identity Manager, configure it to match your organization. Configuration covers the one-time or infrequent setup that has to happen before the day-to-day tasks in [Administration](../admin/index.md): connecting systems, loading identities, defining roles, and setting up provisioning.

You can configure most settings through the UI. For advanced needs, complete the configuration in XML with the [Toolkit for XML Configuration](../integrations/toolkit/index.md).

## Step-by-step procedures

Start with [Set Up](./set-up/index.md). It guides you through a standard setup based on the IGA Core Solution: load identities, connect a managed system, synchronize data, create provisioning rules, and build the role catalog. When the solution runs, use [Optimize](./optimize/index.md) to improve it through automation and model changes.

## Configuration topics

- [Network Configuration](./network-configuration/index.md): write network settings in JSON configuration files or environment variables, and manage several environments.
- [Connectors](./connectors/index.md): link Identity Manager to managed systems for synchronization and provisioning.
- [Identity Management](./identity-management/index.md): create the identity repository and track joiners, movers, and leavers.
- [Synchronization](./synchronization/index.md): synchronize data from managed systems and use thresholds to anticipate changes.
- [Provisioning](./provisioning/index.md): anticipate changes caused by provisioning and implement provisioning.
- [Role Model](./role-model/index.md): define single roles, composite roles, and assignment rules.
- [Role Assignment](./role-assignment/index.md): detect missing or non-conforming assignments after the role model is set.
- [Role Mining](./role-mining.md): analyze role assignments to suggest assignment rules.
- [Profiles & Permissions](./profiles-permissions/index.md): create and assign profiles and restrict users' rights.
- [Notifications](./notifications/index.md): send notification emails when an action is expected or a job ends with an error.
