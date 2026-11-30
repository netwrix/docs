---
title: "Active Directory"
description: "Learn how to deploy the Netwrix Endpoint Protector Client with Active Directory using 32-bit and 64-bit MSI installers, Group Policy objects, and WMI filters."
sidebar_position: 30
---

# Active Directory

Netwrix Endpoint Protector Client software is delivered as a Microsoft Installer file (MSI) for deployment using Active Directory or third-party software. Endpoint Protector
comes in two versions: 32-bit and 64-bit targeted installers, as the driver contained within the
application can only be built and installed separately for each of the two operating system types.

Endpoint Protector Client installer has two versions resulting to two different Group Policy objects
being created in the Active Directory; each having set parameters to install each of the two
clients. The two Group Policy objects will then be filtered using Windows Management Instrumentation
filters to be applied only on the computers for which they are created.

The Group Policy objects will be later linked to each Organization Unit on which you want to perform
the deployment. This document presents a basic and functional overview of the deployment strategy of
Endpoint Protector Client software. You can modify and adjust these techniques for your environment.

:::note
This document is provided as an optional reference for Active Directory deployment method
configuration. It isn't regularly updated and may not reflect the current state of the product or
its interface. For the most current information, refer to the official resources provided by
the product vendor.

:::
