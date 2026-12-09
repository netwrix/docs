---
title: "AssignedProfile"
description: "Learn how an assigned profile gives a user a profile and context in Identity Manager, and review its properties such as AccessState, StartDate, and EndDate."
sidebar_position: 4
---

An assigned profile allows or denies to a user a scope of responsibility in Identity Manager.

Each assigned profile gives one profile and one profile context to a user. A user can have up to 10 assigned profiles.

For a given user, all the assigned profiles are matched against all the configured access control rules to compute the user's permissions in Identity Manager.

An assigned profile can be assigned explicitly to someone, or generated automatically based on users' data via profile rules.

## Properties

|Property|Details|
|---|---|
| AccessState <span class="optionalAttribute">default value: 0</span> | **Type:** AccessState **Description:** Access state ("None"=0, "Requested"=4, "PendingApproval"=8, "PendingApproval1"=9, "PendingApproval2"=10, "Approved"=16, "Declined"=17 and "PolicyApproved"=18). |
| Context required | **Type:** Int64 **Description:** Identifier of the context. |
| Email optional | **Type:** String **Description:** If specified, email address used for notification instead of the user's address. |
| EndDate <span class="optionalAttribute">default value: 20790606</span> | **Type:** DateTime **Description:** Assignment end date. |
| IsDenied <span class="optionalAttribute">default value: false</span> | **Type:** Boolean **Description:** Profile denied to the user. |
| Profile required | **Type:** Int64 **Description:** Identifier of the profile. |
| StartDate <span class="optionalAttribute">default value: 19000101</span> | **Type:** DateTime **Description:** Assignment start date. |
| User required | **Type:** Int64 **Description:** Identifier of the user. |
