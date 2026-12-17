---
title: "Get Power Automate Settings"
description: "Use the Directory Manager GET API to retrieve the Power Automate settings for an identity store linked to Power Automate, with the endpoint and sample response."
sidebar_position: 140
---

# Get Power Automate Settings

If you have linked an identity store to Power Automate in Directory Manager, you can retrieve the
Power Automate setting using this API.

## Endpoint

**https://machinename:4443/GroupIDDataService/api/IdentityStores/{identitystoreId}/Workflows/MsFlow/Settings**

## HTTP Methods

**GET**

#### Sample Response Syntax

```
{
    "msFlowID": 1,
    "msFlowUserID": "69d41d70-9b80-492d-aee8-56458db65582",
    "groupIDServiceUrl": "https://powerautomate-netwrix1.msappproxy.net/directorymanagerdataservice",
    "identityStoreID": 2,
    "isAuthenticated": false,
    "organizationalCode": "Netwrix",
    "region": "US",
    "tenantID": "69d41d70-9b80-492d-aee8-56458db65582"
}
```
