---
title: "Governance"
description: "Learn how Identity Manager identifies non-conforming assignments, lets users remove them or keep them as exceptions, and supports access certification."
sidebar_position: 30
---

# Governance

Identity Manager not only gives the right entitlements to the right identities, but also makes sure that, over time, every assignment still complies with the configured policy.

## Enforcing the Policy

By reading entitlement data from the managed systems, Identity Manager builds an exhaustive list of **existing** assignments for all identities in all managed systems.

Rules and roles define a policy. By definition, assignments not supported by a rule do not comply with the policy. These assignments are identified as **non-conforming** in order to be acted upon by knowledgeable users who can decide whether the assignment is warranted, such as security officers.

![**non-conforming** Assignments](/images/identitymanager/governance_nonconforming.webp)

A **non-conforming** assignment must be reviewed in Identity Manager by a knowledgeable user, and is therefore:

- either removed if Identity Manager correctly spotted it and the owner should indeed not possess
this permission;
- or kept as an **exception** if the configured rules do not apply to this particular case.

## Other Governance Tools

Identity Manager provides a set of governance tools to help enforce the policy, like access certification campaigns, risk management or reporting.

## Next Steps

Let's read some [Use Case Stories](./use-cases.md).

## Learn More

See the [Governance](../../admin/governance/index.md) topic for additional information.

See the [Generate Reports](../../admin/reporting.md) topic for additional information.

See the [Perform Access Certification](../../admin/access-certification/index.md) topic for additional information.

See the [Manage Risks](../../configuration/optimize/risk-management.md) topic for additional information.

