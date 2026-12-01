---
title: "Update a Smart Group"
description: "Update a Smart Group in Directory Manager by sending a POST request to the Update endpoint with the group identity in the URL, plus a sample response."
sidebar_position: 200
---

# Update a Smart Group

This API updates a Smart Group, identity of which is provided in the endpoint URL.

## Endpoint

**https://machinename:4443/GroupIDDataService/api/IdentityStores/{identityStoreId}/Groups/SmartGroups/{GroupIdentity}/Update**

## HTTP Method

**POST**

#### Sample Response Syntax

```
{
    "currentDirectoryServer": null,
    "exceptionMessagesAttributeWise": null,
    "data": 4,
    "identityStoreObject": null,
    "name": "b3529c0e-e62e-44d7-ba1e-b89f610bd186",
    "errorCode": null,
    "details": [
    ],
    "type": 8,
    "message": null,
    "status": 0
}
```
