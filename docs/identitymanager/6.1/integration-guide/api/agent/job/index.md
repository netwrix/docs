---
title: "Job"
description: "Run a job in Identity Manager with the RunJob POST endpoint, using the job id, an optional jobLogLevel override, and the required api-version parameter."
sidebar_position: 10
---

# Job

### /api/Job/Job/RunJob/`{id}`

#### Post

##### Summary:

Run Job.

##### Parameters:

| Name        | Description                             | Required | Type | Reference                                                                              |
| ----------- | --------------------------------------- | -------- | ---- | -------------------------------------------------------------------------------------- |
| id          | Identifier of the Job to run automaton. | True     |      |                                                                                        |
| jobLogLevel | Override the serilog LogLevel.          | False    |      | [LogLevel](/docs/identitymanager/6.1/integration-guide/api/agent/index.md) |
| api-version | The requested API version               | True     |      |                                                                                        |

##### Responses:

| Code | Description                             | Reference |
| ---- | --------------------------------------- | --------- |
| 200  | The result of the job to run automaton. |           |
