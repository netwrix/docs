---
title: "Get My Membership Count"
description: "Use the Directory Manager GET API to let an authenticated user retrieve the number of groups they are a member of, with endpoint, sample request, and response."
sidebar_position: 120
---

# Get My Membership Count

Using this API, the authenticated user can get the number of groups the user is a member of.

## Endpoint

https://demomachine:4443/GroupIDDataService/api/IdentityStores/{identitystoreId}/Users/{userIdentity}/Groups/Membership/count?sortOrder=1&pageNo=1&pageSize=8&displayAdditionalGroups=true&calculateTotal=true&searchMode=0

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
    "count": 32
}
```

See Also

- Common Errors
- [User APIs](/docs/directorymanager/11.0/apis/user/userapis.md)
- Group APIs
