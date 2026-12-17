---
title: "Approve a Request"
description: "Use the Directory Manager API to approve a specified workflow request with a POST call, with the endpoint, sample request syntax, and sample response syntax."
sidebar_position: 20
---

# Approve a Request

Using this API you can approve a specified workflow request.

## Endpoint

**https://machinename4443/GroupIDDataService/api/IdentityStores/{identitystoreId}/Workflows/Approve**

## HTTP Methods

**POST**

#### Sample Request Syntax

```
{
    "workflowRequestID": 3
}
```

#### Sample Response Syntax

```
{
    "name": null,
    "type": 0,
    "status": 0,
    "message": null,
    "data": "",
    "identityStoreObject": null,
    "details": [
        {
            "name": "department",
            "type": 8,
            "status": 0,
            "message": null,
            "data": "",
            "identityStoreObject": null,
            "details": [],
            "currentDirectoryServer": null,
            "errorCode": null,
            "exceptionMessagesAttributeWise": null,
            "isResyncAble": true
        }
    ],
    "currentDirectoryServer": null,
    "errorCode": null,
    "exceptionMessagesAttributeWise": null,
    "isResyncAble": true
}
```
