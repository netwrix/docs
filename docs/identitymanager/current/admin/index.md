---
title: "Administration"
description: "Operate Identity Manager day to day: generate reports, provision, review non-conforming assignments, run access certification, and manage workflows and jobs."
sidebar_position: 1
---

# Administration

Administration covers the day-to-day operation of Identity Manager. You can do the following:

- [Generate Reports](./reporting.md)

How to use Identity Manager's reporting modules to produce IGA reports for auditing and governance purposes.

- [Review Orphaned and Unused Accounts](./orphan-unused-account-review.md)

How to remediate license and security issues caused by orphaned and/or unused accounts.

- [Provision](./provisioning/index.md)

How to write to a managed system.

- [Review Provisioning](./provisioning/provisioning-review.md)

How to review provisioning orders before generation.

- [Provision Manually](./provisioning/manual-provisioning.md)

How to use Identity Managerto manually write to the managed systems.

- [Provision Automatically](./provisioning/automatic-provisioning.md)

How to use Identity Manager to automatically write to the managed systems.

- [Review Non-conforming Assignments](./non-conforming-assignment-review/index.md)

How to review non-conforming assignments, i.e. approve or decline the suggestions made by Identity Manager after every synchronization. The aim is to handle the differences between the values from the managed systems and those computed by Identity Manager's role model.

- [Reconcile a Role](./non-conforming-assignment-review/role-reconciliation.md)

How to review non-conforming permissions, i.e. approve or decline the role suggestions made by Identity Manager after every synchronization. The aim is to handle the differences between the navigation values from the managed systems and those computed by Identity Manager according to the role catalog.

- [Reconcile a Property](./non-conforming-assignment-review/property-reconciliation.md)

How to review unreconciled properties. The aim is to handle the differences between the property values from the managed systems and those computed by Identity Manager according to provisioning rules.

- [Review an Unauthorized Account](./non-conforming-assignment-review/unauthorized-account-review.md)

How to remediate unauthorized accounts. The aim is to review the accounts whose assignments don't comply with the rules of the role model.

- [Perform Access Certification](./access-certification/index.md)

How to certify existing access by reviewing a specific range of assigned permissions for auditing purposes.

- [Schedule a Certification Campaign](./access-certification/certification-campaign-scheduling.md)

How to create and schedule access certification campaigns, defining their scope.

- [Execute a Certification Campaign](./access-certification/certification-campaign-execution.md)

How to execute access certification campaigns, i.e. review specific entitlement assignments and deprovision inappropriate access.

- [Request Entitlement Assignment](./manual-assignment-request.md)

How to send a manual request to add, update, or remove an entitlement for an identity.

- [Review and Modify Assigned Roles](./assigned-roles.md)

How to review and modify user permissions grouped by roles, including multi-select operations.

## More administration topics

- [Update Identity Data](./identity-data-modification/index.md): change identity data for onboarding, offboarding, and position changes.
- [Plan Change Management](./change-management.md): anticipate the changes an Identity Manager rollout causes in the organization.
- [Governance](./governance/index.md): control entitlement assignments with reporting, certification campaigns, and risk management.
- [Workflows](./workflows/index.md): model business processes as workflows.
- [Tasks & Jobs](./tasks-jobs/index.md): orchestrate and schedule the executable files that perform IGA actions.
- [User Interface](./ui/index.md): customize menus, forms, display tables, and search bars.
- [Monitoring](./monitoring/index.md): set log levels and route logs to sinks such as Console, File, Splunk, and QRadar.
- [Simulation](./simulation/index.md): see how role and rule changes affect assignments before you confirm them.
- [Modules](./modules.md): configure integration modules for credential protection and logging.
