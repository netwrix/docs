---
title: "Review Prolonged Entitlements"
description: "Learn how to let a manager review prolonged entitlements in Identity Manager by adding access control rules for single and composite roles in a grace period."
sidebar_position: 30
---

# Review Prolonged Entitlements

This guide shows how to allow a manager to review the permissions prolonged by a grace period.

## Overview

Consider an entitlement given via a role which is defined with a grace period. Consider that this role is assigned automatically to some users by a rule of the role model. If this rule changes and the users are supposed to lose the role, then they keep it for the time defined by the grace period, and the role's workflow state switches from `Automatic` to `Prolonged`. Then a manager must access these entitlements in the **Role Review** screen, to either approve or decline the role prolongation. See the [Single Role](../../integration-guide/toolkit/xml-configuration/provisioning/singlerole) topic for additional information.

## Assign the Right to Review Prolonged Entitlements

The right to review prolonged entitlements is given by adding the appropriate `AccessControlRule` on a profile. A profile should get the right to review prolonged entitlements given for both single and composite roles. Technically speaking, you must create one access control rule for assigned single roles, and another one for assigned composite roles. In this case, access is given to the workflow state 27, which is the workflow state `Prolonged` linked with the grace period.

```
 <AccessControlRule Profile="GracePeriodManager" EntityType="AssignedCompositeRole" Identifier="Manager_GracePeriod_CompositeRole" DisplayName_L1="Manager - Review Grace Period">    <Filter Binding="WorkflowState" Value="27"/>    <Entry CanExecute="true" Permission="/Custom/ProvisioningPolicy/ReviewRoles/Directory_User"/> </AccessControlRule> <AccessControlRule Profile="GracePeriodManager" EntityType="AssignedSingleRole" Identifier="Manager_GracePeriod_SingleRole" DisplayName_L1="Manager - Review Grace Period">    <Filter Binding="WorkflowState" Value="27"/>    <Entry CanExecute="true" Permission="/Custom/ProvisioningPolicy/ReviewRoles/Directory_User"/> </AccessControlRule>
```

