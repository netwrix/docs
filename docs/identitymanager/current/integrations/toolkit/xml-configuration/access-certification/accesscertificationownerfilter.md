---
title: "AccessCertificationOwnerFilter"
description: "Learn how to filter entitlement assignments by owner, dimension, and risk score to set the scope of an Identity Manager Access Certification Campaign."
sidebar_position: 3
---

When running an Access Certification Campaign, this object defines the scope of assignments of entitlements to certify for a given Access Certification Campaign. It filters based on the attributes of entitlements owner.

## Properties

|Property|Details|
|---|---|
| Campaign required | **Type:** Int64 **Description:** The associated campaign. |
| D0 optional | **Type:** Int64 **Description:** Identifier of the dimension 0 (up to 3V in [base32hex](../../parameter-names.md)) that filters the owners targeted by the access certification campaign. |
| IndividualOwner optional | **Type:** Int64 **Description:** If set, filters on the owner. |
| L0 <span class="optionalAttribute">default value: false</span> | **Type:** Boolean **Description:** `true` to include all the hierarchy beneath the dimension 0. **Note:** this setting can be used only if the corresponding [dimension](../metadata/dimension.md) was declared with `IsHierarchical` set to `true` and with a `ParentProperty`. |
| MinimalRiskScore optional | **Type:** Int32 **Description:** If set, filters only owners above given risk. |
| OwnerLastModificationDate optional | **Type:** DateTime **Description:** Date such that the identities to be certified will be those for which the value of the `OwnerLastModificationDateBinding` property was modified since then. **Note:** must be set together with `OwnerLastModificationDateBinding`. |
| OwnerLastModificationDateBinding optional | **Type:** Int64 **Description:** Binding of the property whose owner will be part of the campaign's targets, if the property's value was modified since `OwnerLastModificationDate`. **Note:** must be set together with `OwnerLastModificationDate`. **Note:** the properties calculated by Identity Manager can't be used. |
| TargetedRisk optional | **Type:** Int64 **Description:** If set, filters on the owner risk. |
