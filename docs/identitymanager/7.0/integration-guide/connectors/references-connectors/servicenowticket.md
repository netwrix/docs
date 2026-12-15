---
title: "ServiceNowTicket"
description: "Configure the Identity Manager ServiceNow ticket connector to open incident and request tickets for manual provisioning in ServiceNow."
sidebar_position: 270
---

# ServiceNowTicket

This connector opens tickets in [ServiceNow](https://www.servicenow.com/) for manual provisioning.

This page is about [ServiceNow Ticket](../../../integration-guide/connectors/references-packages/servicenow-ticket).

![Package: Ticket/ServiceNow](/images/identitymanager/packages_servicenowticket_v603.webp)

## Overview

ServiceNow is a cloud-based company that provides software as a service (SaaS) for technical management support. The company specializes in IT service management (ITSM), IT operations management (ITOM), and IT business management (ITBM), allowing users to manage projects, teams, and customer interactions via a variety of apps and plugins. This section focuses on ServiceNow ticket creation for the fulfillment of resources that can't or shouldn't be performed with an existing fulfill. To learn about how to manage entities, see [ServiceNow](../../../integration-guide/connectors/references-connectors/servicenowentitymanagement)Entity Management.

## Prerequisites

Implementing this connector requires:

- reading first the
[appsettings.agent](../../../integration-guide/network-configuration/agent-configuration/appsettings-agent)documentation;
- a service account with the **snc_platform_rest_api_access** role, as well as reading and writing
permissions on the target ServiceNow instance;
- the version ServiceNow London or later;
- the appropriate configuration in ServiceNow of authentication, Basic, or OAuth.

## Export

This connector exports some of ServiceNow entities, see the export capabilities of the [ServiceNow](../../../integration-guide/connectors/references-connectors/servicenowentitymanagement)connector. Some entities can't be exported.

## Fulfill

This connector writes to ServiceNow to **create** incident and request tickets containing information to **create**, update, or delete a resource. It doesn't **create** nor update a resource directly.

Once created, the ticket is managed in ServiceNow, **not** in Identity Manager.

When the ticket is closed or canceled, Identity Manager updates the provisioning state of the resource accordingly. See the [Entitlement Assignment](../../../integration-guide/role-assignment/assignments-of-entitlements) topic for additional information.

See the fulfill capabilities of the [ServiceNow](../../../integration-guide/connectors/references-connectors/servicenowentitymanagement)connector.

> For example:
>
> ```
> *appsettings.agent.json*
> {
>   ...
>   "Connections": {
>     ...
>     "ServiceNowFulfillManual": {
>         "Server": "https://instance.service-now.com/api/now/table",
>         "Login": "login",
>         "Password": "password"
>     }
>   }
> }
> ```

## Authentication

### Password reset

See [Configure password reset](../../../integration-guide/network-configuration/agent-configuration/appsettings-agent) for how to configure password reset settings.

When setting a password for a ServiceNow user, the password attribute is set to the chosen value and the user's **password_needs_reset** attribute is set to `true`.

### Credential protection

Data protection can be ensured through:

- [Connection](../../../integration-guide/toolkit/xml-configuration/connectors/connection), configured in
the `appsettings.encrypted.agent.json` file;
- An [Connection](../../../integration-guide/toolkit/xml-configuration/connectors/connection) safe;

 | Attribute | Naming Convention for the Key in Azure Key Vault | 
 | --- | --- | 
 | Server | `Connections--<identifier>--Server` | 
 | Login | `Connections--<identifier>--Login` | 
 | Password | `Connections--<identifier>--Password` | 
 | ClientId | `Connections--<identifier>--ClientId` | 
 | ClientSecret | `Connections--<identifier>--ClientSecret` | 
 | OAuth2Url | `Connections--<identifier>--OAuth2Url` | 
 | TicketCookieDirectoryPath | `Connections--<identifier>--TicketCookieDirectoryPath` | 
 | ResponseSizeLimit | `Connections--<identifier>--ResponseSizeLimit` | 

- A [Connection](../../../integration-guide/toolkit/xml-configuration/connectors/connection) able to store
Active Directory's `Login`, `Password`, `Server`, `ClientId` and `ClientSecret`.

Protected attributes are stored inside a safe in <b>cyberark</b>, into an account whose identifier can be retrieved by Identity Manager from `*appsettings.<b>cyberark</b>.agent.json*`.

> For example:
>
> ```
> *appsettings.<b>cyberark</b>.agent.json*
> {
>   ...
>   "Connections": {
>     ...
>     "ServiceNowFulfillManual": {
>         "Login": "ServiceNowFulfillManual_<b>cyberark</b>Key",
>         "Password": "ServiceNowFulfillManual_<b>cyberark</b>Key",
>         "Server": "ServiceNowFulfillManual_<b>cyberark</b>Key",
>         "ClientId": "ServiceNowFulfillManual_<b>cyberark</b>Key",
>         "ClientSecret": "ServiceNowFulfillManual_<b>cyberark</b>Key"
>     }
>   }
> }
> ```

