---
title: "EasyVista Ticket"
description: "Learn how the EasyVista Ticket connector in Identity Manager creates incident and request tickets in EasyVista for manual provisioning of resources."
sidebar_position: 60
---

# EasyVista Ticket

This connector opens tickets in [EasyVista](https://wiki.easyvista.com/xwiki/bin/view/Documentation/?language=en) for manual provisioning.

This page is about [EasyVista Ticket](../references-packages/easyvistaticket.md).

![Package: Ticket/EasyVista](/images/identitymanager/packages_easyvistaticket_v603.webp)

## Overview

EasyVista is an IT Service Manager that provides a service to organize IT resources in a company by using tickets. This allows users to manage projects, materials and teams through a customizable interface.

This connector focuses on the creation of EasyVista tickets for editing manually EasyVista resources.

## Prerequisites

Implementing this connector requires:

- Reading first the
[appsettings.agent](../../network-configuration/agent-configuration/appsettings-agent.md);
- An EasyVista account with reading/writing permissions on the target instance.

## Export

This connector exports some of EasyVista entities, see the export capabilities of the [EasyVista](../references-packages/easyvista.md) connector. Some entities cannot be exported.

## Fulfill

This connector writes to EasyVista to **create** incident and request tickets containing information to **create**, update or delete a resource. It does **not** **create** a resource directly.

Once created, the ticket is managed in EasyVista, **not** in Identity Manager.

When the ticket is closed or canceled, Identity Manager updates the provisioning state of the resource accordingly. See the [Entitlement Assignment](../../role-assignment/assignments-of-entitlements.md) topic to find out more on how to configure password reset settings.

See the fulfill capabilities of the [EasyVista](./easyvista.md) connector.

> For example:
>
> ```
> *appsettings.agent.json*
> "EasyVistaManual": {
>   "Server": "https://example.easyvista.com/",
>   "Login": "username",
>   "Password": "password",
>   "Account": "11111"
> },
>
> ```

## Authentication

### Password reset

See the [appsettings.agent](../../network-configuration/agent-configuration/appsettings-agent.md) topic to find out more on how to configure password reset settings.

### Credential protection

Data protection can be ensured through:

- [RSA Encryption](../../network-configuration/agent-configuration/rsa-encryption.md),
configured in the `appsettings.encrypted.agent.json` file;
- An [Connection](../../../integrations/toolkit/xml-configuration/connectors/connection.md) safe;

- a
[CyberArk's AAM Credential Providers ](../../network-configuration/agent-configuration/cyberark-application-access-manager-credential-providers.md) able to store EasyVista's `Login`, `Password`, `Account` and `Server`.

