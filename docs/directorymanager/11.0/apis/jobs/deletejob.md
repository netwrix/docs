---
title: "Delete Jobs"
description: "Use the Directory Manager API to delete jobs specified in the endpoint URL with the DELETE method, and see the sample response syntax."
sidebar_position: 30
---

# Delete Jobs

After creating job, you can modify a job or even delete a job if it is no more required. Use this
API to delete job(s) specified in the end point URL.

See the
[Deleting a Job](/docs/directorymanager/11.0/welcome/synchronize/manage/job.md#deleting-a-job)
section of the [Manage a Job](/docs/directorymanager/11.0/welcome/synchronize/manage/job.md)
topic for additional information.

## Endpoint

https://demomachine:4443/GroupIDDataService/api/DataSyncJobs?jobids=1&jobids=2

## HTTP Method

DELETE

#### Sample Response Syntax

```
{
    "name": null,
    "type": 7,
    "status": 0,
    "message": null,
    "data": null,
    "identityStoreObject": null,
    "details": [],
    "currentDirectoryServer": null,
    "errorCode": null,
    "exceptionMessagesAttributeWise": null,
    "isResyncAble": true
}
```

See Also

- [Common Errors](/docs/directorymanager/11.0/apis/commonerrors.md)
- [Synchronize Jobs APIs](/docs/directorymanager/11.0/apis/jobs/jobsapis.md)
