---
title: "Get My Expiring Groups Count"
description: "Use this Directory Manager GET API to retrieve the number of expiring groups for the authenticated user, with request and response syntax samples."
sidebar_position: 80
---

# Get My Expiring Groups Count

This API retrieves the number of expiring groups of the authenticate user.

## Endpoint

https://demomachine:4443/GroupIDDataService/api/IdentityStores/{identitystoreId}/Users/{userIdentity}/Groups/Expiring/count?includeAdditionalOwnershipGroups=true&includeNestedOwnershipGroups=true&searchMode=0

## HTTP Method

GET

#### Sample Request Syntax

```
{
  "includeAdditionalOwnershipGroups": true,
  "includeNestedOwnershipGroups": true
}
```

#### Sample Response Syntax

```
{
  "count": 1
}
```

See Also

- Common Errors
- [User APIs](/docs/directorymanager/11.0/apis/user/userapis.md)
- Group APIs
