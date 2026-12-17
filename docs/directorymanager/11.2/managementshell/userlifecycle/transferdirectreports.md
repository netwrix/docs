---
title: "Transfer-DirectReports"
description: "Learn how to use the Transfer-DirectReports commandlet in Directory Manager to transfer direct reports to a specified manager in the connected identity store."
sidebar_position: 50
---

# Transfer-DirectReports

Use the Transfer-DirectReports commandlet to transfer direct reports in the connected identity
store. Specify manager who will approve this transfer.

:::note
You can perform this function in directory according to your role and permissions.
:::


## Syntax

```
Transfer-DirectReports
-DirectReports <string[]>
-Manager <string>
[-IdentityStoreId <int>]
[-SecurityToken <CustomClaimsPrincipal>]
[-Credential <pscredential>]
[<CommonParameters>]
```

## Required Parameters

- DirectReports
- Manager

**Example**

The following command transfers two direct reports to Manager Robin.

```
Transfer-DirectReports -DirectReports "F Jafar","azram" -Manager "Robin"
```
