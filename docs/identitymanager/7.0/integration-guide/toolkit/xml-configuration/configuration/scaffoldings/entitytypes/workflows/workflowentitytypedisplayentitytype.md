---
title: "WorkflowEntityTypeDisplayEntityType"
description: "In Identity Manager, set the required EntityType property to identify the entity type in scaffolding, with an example and generated XML."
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

This example generates the following configuration:

```xml
<DisplayEntityType Identifier="Workflow_Directory_Country" />

```