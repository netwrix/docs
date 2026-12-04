---
title: "Review Non-conforming Assignments"
description: "Approve or decline Identity Manager suggestions after synchronization for non-conforming roles, unreconciled properties, and unauthorized accounts."
sidebar_position: 30
---

# Review Non-conforming Assignments

How to review non-conforming assignments, i.e. approve or decline the suggestions made by Identity Manager after every synchronization. The aim is to handle the differences between the values from the managed systems and those computed by Identity Manager's role model.

## Overview

Integrators must review three main types of non-conforming entitlement assignments:

- **Non-conforming roles**: Identity Manager finds roles assigned to users in the managed systems that
no rule in the role model can justify.
- **Unreconciled properties**: Identity Manager's role model computes property values that are different
from the values in the managed systems.
- **Unauthorized accounts**: no rule from the role model can justify their actual assignment to an
identity.

**Unreconciled properties**, **Unauthorized accounts** and **Non-conforming roles** are part of [Non-Conforming Assignments](../../configuration/role-assignment/nonconformingdetection.md). The global aim of the review is to handle the gaps between the [Existing Assignments](../../configuration/role-assignment/existingassignmentsdeduction.md) (real values) and the [Conforming Assignments](../../configuration/role-assignment/conformingassignmentcomputation.md) (theoretical values computed by Identity Manager from the role model rules).

A high number of non-conforming assignments can come from an issue in configuration rules.

**Non-conforming roles** and **Unauthorized accounts** can be mass reviewed through [Automate the Review of Non-conforming Assignments](../../configuration/optimize/non-conforming-assignment-review-automation.md). See the [Automate the Review of Non-conforming Assignments](../../configuration/optimize/non-conforming-assignment-review-automation.md) topic for additional information.

## Participants and Artifacts

This operation should be performed in cooperation with application owners who are in charge of applications' entitlements (technical side), and/or managers who know their team's entitlements (functional side).

 | Input | Output | 
 | --- | --- | 
 | [Provision](../provisioning/index.md) (required) | Complying assignments | 

### **pre-existing** assignments vs. non-conforming assignments

The assignments specified as non-conforming during the very first execution of the role model are called **pre-existing** assignments. **pre-existing** assignments are tagged differently from other non-conforming assignments by the [Save **pre-existing** Access Rights Task](../../integrations/toolkit/xml-configuration/jobs/tasks/server/savepreexistingaccessrightstask.md) because they can indicate that:

- The rules are not optimal yet.
- Data in the managed system needs more cleanup.

Obviously, **pre-existing** assignments can also prove to be exceptions to the rules, like non-conforming assignments, and need to be validated as such.

## Review Non-conforming Assignments

While there can be dependencies between the review of **Non-conforming roles** and **Unreconciled properties**, there are no absolute requirements regarding the sequential order of the non-conforming assignment review:

- Review [Reconcile a Role](./role-reconciliation.md).
- Review [Reconcile a Property](./property-reconciliation.md).
- [Review an Unauthorized Account](./unauthorized-account-review.md).

[Manage Risks](../../configuration/optimize/risk-management.md) can be defined to highlight the most sensitive accounts/permissions, in order to establish a priority order in the review of non-conforming assignments.

