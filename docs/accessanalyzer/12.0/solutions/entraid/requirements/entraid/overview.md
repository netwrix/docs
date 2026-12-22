---
title: "Microsoft Entra ID Tenant Target Requirements"
description: "Review Netwrix Access Analyzer requirements for scanning Microsoft Entra ID, including app registration, Entra roles permissions, and TCP ports 80 and 443."
sidebar_position: 10
---

# Microsoft Entra ID Tenant Target Requirements

Netwrix Access Analyzer (formerly Enterprise Auditor) can execute scans on Microsoft Entra ID,
formerly Azure Active Directory.

## Auditing Permissions

Register Access Analyzer as a web application in the targeted Microsoft Entra ID so it can scan the
environment. This generates the Client ID (App ID) and Key
(App Key) needed for the Connection Profile credentials and the Custom Attributes Import Wizard
page.

See the [Microsoft Entra ID Auditing Configuration](/docs/accessanalyzer/12.0/solutions/entraid/requirements/entraid/access.md) topic for additional information.

## Entra Roles Permissions

To collect Microsoft Entra roles information from the Microsoft Entra tenant, you must assign
additional permissions to the registered application. This includes creating a custom role with the
required resource manager permissions.

See the
[Microsoft Entra Roles Auditing Configuration](/docs/accessanalyzer/12.0/solutions/entraid/requirements/entraid/entraroles.md)
topic for additional information.

## Auditing Port Requirements

The following firewall ports are needed by the AzureADInventory and Entra Data Collectors:

- TCP 80 and 443
