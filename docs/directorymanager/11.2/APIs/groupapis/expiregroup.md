---
title: "Expire a Group"
description: "Directory Manager API that expires a group using the POST method and the group identity in the endpoint URL, with sample response syntax."
sidebar_position: 70
---

# Expire a Group

This API expires the group whose identity is provided in the endpoint URL.

## Endpoint

**https://machinename:4443/GroupIDDataService/api/IdentityStores/{identityStoreId}/Groups/{groupIdentity}/Expire?ReplicationRequired=true**

## HTTP Method

**POST**

#### Sample Response Syntax

```
{
    "currentDirectoryServer": null,
    "exceptionMessagesAttributeWise": null,
    "data": null,
    "identityStoreObject": null,
    "name": null,
    "errorCode": null,
    "details": [
    ],
    "type": 0,
    "message": null,
    "status": 0
}
```
