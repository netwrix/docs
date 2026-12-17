---
title: "Get Filenames by Type"
description: "Use the Directory Manager API to get source file names on local servers or in cloud for a data source type, such as Excel in OneDrive."
sidebar_position: 80
---

# Get Filenames by Type

Use this API to get source file names residing on local servers or in cloud for a specific type
of data sources. For example, retrieve file names for Excel data sources stored in OneDrive.

## Endpoint

**https://machinename:4443/GroupIDDataService/api/DataSource/GetFilesNameByType**

## HTTP Method

**GET**

#### Sample Request Syntax

```
{
    "type": 1,
    "configurationValues": {
        "FileServer": "OneDrive",
        "ServiceAccounUserName": "sqatestautomation@5cjshm.onmicrosoft.com",
        "ServiceAccountPassword": "password123",
        "ApplicationId": "5556091a-8f10-41ed-88cd-41c43e8c3041",
        "TenantId": "60a911a6-e22c-44f1-90f2-fa8d846eb070"
    }
}
```

#### Sample Response Syntax

```
[
    "User5.xls"
]
```
