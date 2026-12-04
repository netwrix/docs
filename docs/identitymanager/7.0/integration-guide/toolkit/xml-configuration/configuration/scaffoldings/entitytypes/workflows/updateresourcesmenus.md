---
title: "UpdateResourcesMenus"
description: "Set the required EntityType property, the identifier of the entity type used in scaffolding, in Identity Manager and see the XML configuration it generates."
sidebar_position: 3
---

 



## Examples


```xml
  <UpdateResourcesMenus EntityType="HR_Person"/>
```


## Properties

|Property|Details|
|---|---|
| EntityType required | **Type:** String **Description:** Identifier of the entity type involved in the scaffolding. |



## Generated XML

This example generates the following configuration:

```xml
<MenuItem Identifier="View_HR_Person" DisplayName_L1="HR - User" DisplayName_L2="RH - Collaborateur">
  <MenuItem Identifier="View_HR_Person_UpdateResources" DisplayName_L1="Modify Permissions" DisplayName_L2="Demander des droits" IconCode="Edit" Workflow="HR_Person_UpdateResources" />
</MenuItem>

```