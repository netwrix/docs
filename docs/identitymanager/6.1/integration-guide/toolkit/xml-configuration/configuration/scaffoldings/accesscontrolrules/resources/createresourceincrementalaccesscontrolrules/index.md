---
title: "CreateResourceIncrementalAccessControlRules"
description: "Generate an access control rule in Identity Manager that gives a profile permission to query incrementally modified resources."
sidebar_position: 10
---

# CreateResourceIncrementalAccessControlRules

Generates the access control rule which gives to a profile the permission to query the resources
modified incrementally

## Examples

```

**<CreateResourceIncrementalAccessControlRules Profile="Administrator"/>**

```

## Properties

| Property         | Details                                                                                |
| ---------------- | -------------------------------------------------------------------------------------- |
| Profile required | **Type** String **Description** Identifier of the profile involved in the scaffolding. |

## Generated XML

Our example generates the following configuration:

```

<AccessControlRule Identifier="Administrator_Resource_Incremental" DisplayName_L1="Administrator Resource Incremental Query" EntityType="Resource" Profile="Administrator">  <Entry CanExecute="true" Permission="/Resources/Incremental/Query" /></AccessControlRule>

```
