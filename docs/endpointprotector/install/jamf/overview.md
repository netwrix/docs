---
title: "Jamf"
description: "Learn how to use Jamf to deploy the Netwrix Endpoint Protector Client to multiple Macs running macOS 11 (Big Sur) or later."
sidebar_position: 40
---

# Jamf

Since the release of macOS 11.0 (Big Sur), significant changes have been made regarding system
extensions that now allow deploying endpoint security solutions without kernel-level access.

This affects the deployment of the Netwrix Endpoint Protector Client on all Macs that are using 11.0
operating systems or later. Companies can use third-party deployment tools such as Jamf as well as
other alternatives.

This guide explains how to use Jamf to deploy Endpoint Protector on multiple endpoints.

:::note
This is an optional document for Jamf. It isn't kept up-to-date with product changes and
may not accurately represent the current interface or features. For the latest information, consult
the official resources from the product vendor.

:::

:::note
On macOS 27 (Golden Gate), the user must approve the Bluetooth permission for the EPP Client. Deliver a managed prompt with a Jamf Blueprint. See [Granting the Bluetooth Permission on macOS 27](/docs/endpointprotector/install/jamf/bluetoothpermission.md).
:::
