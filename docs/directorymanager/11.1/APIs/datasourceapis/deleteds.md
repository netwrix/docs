---
title: "Delete a Data Source"
description: "Use the Directory Manager API to delete a data source with a DELETE request, and see how it corrupts Synchronize jobs and queries."
sidebar_position: 20
---

# Delete a Data Source

Use this API to delete a specified data source.

:::note
Deleting a data source corrupts all Synchronize jobs, membership queries, and search queries
using that data source.
:::


## Endpoint

**https://machinename:4443/GroupIDDataService/api/DataSource/{dataSourceId}**

## HTTP Method

**DELETE**

#### Sample Response Syntax

```
{
    "name": null,
    "type": 6,
    "status": 0,
    "message": null,
    "data": true,
    "identityStoreObject": null,
    "details": [],
    "currentDirectoryServer": null,
    "errorCode": null,
    "exceptionMessagesAttributeWise": null,
    "isResyncAble": true
}
```
