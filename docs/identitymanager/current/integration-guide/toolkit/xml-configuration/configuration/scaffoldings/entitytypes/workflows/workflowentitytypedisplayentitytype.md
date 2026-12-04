---
title: "WorkflowEntityTypeDisplayEntityType"
description: "Set the required EntityType property to identify the entity type involved in scaffolding in Identity Manager, with an example and the generated XML."
sidebar_position: 7
---

 



## Examples


```xml
  <WorkflowEntityTypeDisplayEntityType EntityType="Directory_Country"/>
```


## Properties

|Property|Details|
|---|---|
| EntityType required | **Type:** String **Description:** Identifier of the entity type involved in the scaffolding. |



## Generated XML

Our example generates the following configuration:

```xml
<DisplayEntityType Identifier="Workflow_Directory_Country" />

```