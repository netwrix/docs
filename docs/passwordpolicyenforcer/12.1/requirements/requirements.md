---
title: "Password Policy Enforcer System Requirements"
description: "Check the supported Windows versions, disk space, memory, and runtime requirements for Password Policy Enforcer server, console, mailer, and client."
sidebar_position: 10
---

# Password Policy Enforcer System Requirements

Check these requirements before you [install](../install/installationserver.md) or [upgrade](../install/upgrading.md) Password Policy Enforcer (PPE).

## All components

- Windows Server 2016, 2019, 2022, and 2025
- Windows 10 and 11
- 50 megabytes free disk space
- 10 megabytes free RAM (75 megabytes if using [Argon2](../policies/rules/history_rule.md) hashes)

:::note
The disk space requirement doesn't include the compromised database. If you want to block known compromised passwords, then add 30 gigabytes of disk space. You can keep the database locally or on a network share. The initial download and extraction temporarily requires approximately 100 gigabytes. Subsequent updates are significantly smaller as they only contain new records. These estimates will increase over time as the database grows.
:::

## Configuration Console

The Configuration Console has some additional requirements:

- [.NET Desktop Runtime 10.0 or later](https://aka.ms/dotnet/10.0/windowsdesktop-runtime-win-x64.exe)
- [PowerShell 7.4 or later](https://github.com/powershell/powershell/releases) if you intend to use the [cmdlets](../integrations/cmdlets/cmdlets.md)

## Mailer Service

The Mailer Service requires the [.NET Desktop Runtime 10.0 or later](https://aka.ms/dotnet/10.0/windowsdesktop-runtime-win-x64.exe).

## Password Policy Client

The Password Policy Client works on all the operating systems listed in [All components](#all-components).
