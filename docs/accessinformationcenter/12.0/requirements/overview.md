---
title: "Access Information Center Requirements"
description: "Check what must be in place before installing Access Information Center: Access Analyzer solutions, version compatibility, browsers, and screen resolution."
sidebar_position: 1
---

# Access Information Center Requirements

The Netwrix Access Information Center relies on collected and analyzed data in a Microsoft® SQL®
Server database. Netwrix Access Analyzer (formerly Enterprise Auditor) and specific solutions are prerequisites for
installing and using the Access Information Center.

The Access Information Center usually runs on the same server as Access Analyzer, but you can
install it on a remote server. See the
[Remote Access Information Center Console Server Requirements](server.md) topic for additional
information.

Meet the requirements in these topics before you install:

- [Permissions](permissions.md) – Database and Active Directory service account rights
- [Remote Access Information Center Console Server Requirements](server.md) – Server specifications when you install separately from Access Analyzer
- [Secure Sockets Layer Certificate](sslcertificate.md) – Certificate needed to enable SSL

## Access Analyzer Solutions

You must successfully execute the .Active Directory Inventory Solution before installing the
Access Information Center.

:::info
Successfully execute the other solutions that supply the data for Resource Audits, such as
File System or SharePoint.
:::


## Software Compatibility & Versions

The Access Information Center version must be compatible with the existing Access Analyzer
installation for proper functionality. If necessary,
[Netwrix Support](https://www.netwrix.com/support.html) can confirm whether the two product versions
are compatible.

**Latest Version Compatibility**

| Component                                             | Current Version |
| ----------------------------------------------------- | --------------- |
| Netwrix Access Analyzer (formerly Enterprise Auditor) | Ver. 12.0\*     |
| Netwrix Access Information Center                     | Ver. v12.0\*    |

See the [Upgrade Procedure](/docs/accessinformationcenter/12.0/install/upgrade.md) topic for additional information.

## Supported Browsers

Supported browsers for the Netwrix Access Information Center include:

- Google® Chrome®
- Microsoft® Edge®
- Mozilla® Firefox®

## Screen Resolution Requirement

Supported screen resolution of 1368 x 768 or greater.
