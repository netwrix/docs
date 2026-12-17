---
title: "Get-Computer"
description: "Retrieve computer object information, such as a domain controller or exchange server, from the connected identity store in Directory Manager."
sidebar_position: 10
---

# Get-Computer

The Get-Computer commandlet retrieves the information about a computer object from the connected
identity store. The computer can be a domain controller or an exchange server or just a simple
client connected to the domain.

## Syntax

```
Get-Computer
[-Identity <string>]
[<CommonParameters>]
```

## Required Parameter

- None

Example 1:

This example retrieves a computer with a name _arsalanahmadsvm_.

```
Get-computer -Identity arslanahmadsvm
```
