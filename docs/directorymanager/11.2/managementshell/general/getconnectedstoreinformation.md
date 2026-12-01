---
title: "Get-ConnectedStoreInformation"
description: "Get the connected identity store's name, last replication time, and messaging servers in the Directory Manager Management Shell."
sidebar_position: 20
---

# Get-ConnectedStoreInformation

The Get-ConnectedStoreInformation commandlet retrieves information about the identity store
connected to the current instance of the Management Shell.

## Syntax

```
Get-ConnectedStoreInformation
[<CommonParameters>]
```

## Required Parameter

- None

Example 1:

The example displays name of the connected identity store, the last replication time to
Elasticsearch, and messaging servers configured in the connected identity store.

```
Get-ConnectedStoreInformation
```
