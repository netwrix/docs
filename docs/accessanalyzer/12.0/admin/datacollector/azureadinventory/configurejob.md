---
title: "Microsoft Entra ID Connection Profile & Host List"
description: "Create the Connection Profile and custom host list that the AzureADInventory Data Collector needs to scan Microsoft Entra ID tenants in Access Analyzer."
sidebar_position: 20
---

# Microsoft Entra ID Connection Profile & Host List

The AzureADInventory Data Collector requires you to create a custom Connection Profile and host
list, and assign them to the job or job group conducting the data collection. The host inventory
option during host list creation requires you to configure the Connection Profile first.

## Connection Profile

To create the Connection Profile, you need the Client ID and Key generated when you registered
Access Analyzer as a web application with Microsoft Entra ID. See the
[Microsoft Entra ID Auditing Configuration](/docs/accessanalyzer/12.0/solutions/entraid/requirements/entraid/access.md) for additional
information.

Create a Connection Profile and set the following information on the User Credentials window:

- Select Account Type – Azure Active Directory
- Client ID – Application (client) ID of the Access Analyzer application registered with Microsoft
  Entra ID. See the
  [Identify the Client ID](/docs/accessanalyzer/12.0/solutions/entraid/requirements/entraid/access.md#identify-the-client-id) topic for
  additional information.
- Password Storage – Application (Uses the configured Profile Security setting as selected at the
  **Settings** > **Application** node. See the [Application](/docs/accessanalyzer/12.0/configuration/application/overview.md)
  topic for additional information.)
- Key – Client secret value for the Access Analyzer application registered with Microsoft Entra ID.
  See the
  [Generate the Client Secret Key](/docs/accessanalyzer/12.0/solutions/entraid/requirements/entraid/access.md#generate-the-client-secret-key)
  topic for additional information.

After you create the Connection Profile, create the custom host list. See the
[Connection](/docs/accessanalyzer/12.0/configuration/connection/overview.md) topic for additional information.

## Custom Host List

The custom host list should include:

- All Microsoft Entra ID tenants to be targeted. If there are multiple tenants, the Connection
  Profile should contain a credential for each.
- The host name must be the domain name of the tenant, for example `company.onmicrosoft.com`. See
  the [Identify the Client ID](/docs/accessanalyzer/12.0/solutions/entraid/requirements/entraid/access.md#identify-the-client-id) topic
  for additional information.

See the [Add Hosts](/docs/accessanalyzer/12.0/admin/hostmanagement/actions/add.md) topic for instructions on creating a custom
static host list.
