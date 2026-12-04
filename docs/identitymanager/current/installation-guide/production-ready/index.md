---
title: "Production-Ready Installation Guide"
description: "Follow this guide to install Identity Manager for production, from choosing the database, Agent, and authentication setup to running the Server with IIS."
sidebar_position: 40
---

# Production-Ready Installation

This guide leads the reader through the steps to install Identity Manager for production purposes.

**1.\_\_**Before proceeding\_\_, you should go through the [Overview](../../installation-guide/overview) and [Requirements](../../installation-guide/requirements) sections to make fundamental decisions about Identity Manager setup, including:

- Whether to install the database within the Identity Manager Server or on a separated workstation.
- How many Agents will be installed?
- If only one Agent is installed, whether to install it as an integrated agent or a separate agent.
- What end-user authentication methods are to be used?
- What hosting environment is used for the Agent and the Server?

**2.** You should **get the following archives ready**:

- Identity Manager runtime: `runtime_<version>.zip`
- Identity Manager database scheme: `Usercube.sql` from the `SQL_<version>.zip`

**3.** This guide is **based on the following choices**:

- Identity Manager Server running with IIS
- Identity Manager Database connection with Windows authentication

This guide will allow you to **extrapolate** less common configurations and will provide links to the relevant [Network Configuration](../../integration-guide/network-configuration) sections.

Our examples use the fabled [Contoso Corporation](https://docs.microsoft.com/en-us/microsoft-365/enterprise/contoso-overview?view=o365-worldwide) as target organization.

## What's Next?

The first step consists in [Create a Working Directory](../../installation-guide/production-ready/working-directory).

