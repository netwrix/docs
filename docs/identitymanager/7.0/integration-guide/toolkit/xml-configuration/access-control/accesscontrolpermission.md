---
title: "AccessControlPermission"
description: "AccessControlPermission defines access permissions to an Identity Manager feature, with nested permissions, inheritance, and the BlockInheritance property."
sidebar_position: 1
---

AccessControlPermission identifies the access permissions to a specific Identity Manager feature.

The permissions have a filesystem like structure. The **/** is the root permission.
There can be nested permissions like */a/b/c*. Like for files, access rights can be inherited from the parent permissions.

The available permissions are built automatically by the product.
There are predefined permissions for all the features provided with the product.
The other permissions are generated from the configured Entity Types, Workflows, and Reports.

Each connected user has access to all the permissions from the Profile Rules he belongs to.

## Properties

|Property|Details|
|---|---|
| BlockInheritance <span class="optionalAttribute">default value: false</span> | **Type:** Boolean **Description:** Disable the possibility to inherit descendants permissions. |
| Identifier required | **Type:** String **Description:** Identifier of the permission. |
