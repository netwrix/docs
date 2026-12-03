---
title: "Renew a Group"
description: "Use the Directory Manager API to renew a group with a POST request to the endpoint URL, and see the sample response syntax."
sidebar_position: 160
---

# Renew a Group

Use this API to renew the group specified in the endpoint URL.

## Endpoint

**https://machinename:4443/GroupIDDataService/api/IdentityStores/{identityStoreId}/Groups/{groupIdentity}/Renew?ReplicationRequired=true**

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
