---
title: "Architecture Overview"
description: "Learn how Identity Manager works with a server, at least one agent, and a database, and how it can be installed as SaaS or on-premises."
sidebar_position: 5
---

# Architecture Overview

Identity Manager is built to work via a specific architecture made of a **server**, an **agent** and a **database**.

## Server, Agent, and Database

Identity Manager works via:

- a **server** which operates computation, stores all applicative data in the **database**, and serves a web
User Interface;
- at least one **agent** which operates data flows to/from the managed systems.

The managed systems' credentials are used only by the **agent** and are never disclosed to the **server**.

The **agent** can call the **server**, but the **server** **cannot** call the **agent**. The data flows' initiatives are always from the **agent**.

## Installation Types

Identity Manager can be installed:

- **SaaS** so that the **server** dwells in the cloud and is provided as a service;

    ![Architecture: **SaaS**](/images/identitymanager/architecture_saas.webp)

- **on-premises** so that the **server** is installed on an isolated network within the company.

    ![Architecture: **on-premises**](/images/identitymanager/architecture_onprem.webp)

## Next Steps

Let's learn about Identity Manager [Configuration](../configuration-options.md).

## Learn More

Learn more on Identity Manager's Architecture.

See the [Network Configuration](../../configuration/network-configuration/index.md) topic for additional information.

