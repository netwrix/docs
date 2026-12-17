---
title: "Delete a Contact"
description: "Use the Directory Manager API to delete a specified contact from an identity store, with the endpoint, DELETE method, and sample response."
sidebar_position: 20
---

# Delete a Contact

Using this API you can delete a specified contact from the specified identity store.

:::note
The contact object type isn't supported in a Microsoft Entra ID based identity store.
:::


## Endpoint

**https://machinename:4443/GroupIDDataService/api/IdentityStores/{identitystoreId}/Contacts/{userIdentity}**

## HTTP Method

**DELETE**

#### Sample Response Syntax

```
{
    "name": null,
    "type": 0,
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
```
