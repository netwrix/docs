---
title: "ActivityInstanceActorTask"
description: "Update all the actors of workflow instances in Identity Manager, and check the required properties and the limit of 20 actors per activity instance."
sidebar_position: 10
---

# ActivityInstanceActorTask

Update all the actors of the workflows instances.

An activity Instance can have at most 20 actors.

## Examples

```

**<ActivityInstanceActorTask Agent="Local" OpenIdClient="Job" DisplayName_L1="Update Actors for workflows instances"/>**

```

## Properties

| Property                | Details                                                                                                                                                                                   |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Agent required          | **Type** String **Description** Identifier of the agent on which the job will be launched. **Warning:** all jobs containing the task must be launched on the same agent or on the server. |
| DisplayName_L1 required | **Type** String **Description** Display name of the task in language 1 (up to 16).                                                                                                        |
| OpenIdClient required   | **Type** String **Description** Connection client for the task.                                                                                                                           |
| Identifier optional     | **Type** String **Description** Unique identifier of the task.                                                                                                                            |
