---
title: "Administration overview"
description: "Find the Privilege Secure administrator tasks for sessions, users, roles, credentials, auditing, and service health, and the pages that cover each one."
sidebar_position: 10
---

# Administration overview

Administration of Netwrix Privilege Secure for Access Management (Privilege Secure) is day-to-day work. They watch and control sessions, decide who can sign in to the console, delegate responsibilities through roles, keep credentials rotating, review the audit trail, and check that the services are healthy.

This section assumes you have installed the product and signed in to the console at `https://<nps-server>:6500` for the first time. See [Sign in to the console](/docs/privilegesecure/26.12/user-guide/sign-in.md).

## Roles and permissions

The built-in roles are Administrators, Users, Reviewers, and Auditors. You can assign a person more than one role, and the permissions are cumulative. If one of the roles is Administrator, you don't need to add an Auditors role, because administrators can already see all session history.

The product has no Approver role. The approvers for a session request are the users and groups named in an approval tier of the connection profile. See [Approval workflows](/docs/privilegesecure/26.12/configuration/access-policies/approval-workflows.md).

**Admin View Read Only** is a permission that lets auditors see the console without changing anything. See [Give auditors read-only console access](/docs/privilegesecure/26.12/admin/roles/admin-view-read-only.md).

For the full list of roles and what each can do, see [Roles and permissions](/docs/privilegesecure/26.12/admin/roles/roles.md).

## Administrative tasks

| Task | Where to start |
| --- | --- |
| Watch, lock, or end sessions in progress, and review past sessions | [Dashboard](/docs/privilegesecure/26.12/admin/sessions/dashboard.md) |
| Add users and groups, create local and application users, and check license use | [Users and groups](/docs/privilegesecure/26.12/admin/users-groups/users-groups.md) |
| Assign built-in roles or create a custom role | [Roles and permissions](/docs/privilegesecure/26.12/admin/roles/roles.md) |
| Manage, rotate, and verify credentials | [Credentials](/docs/privilegesecure/26.12/admin/credentials/overview.md) |
| Review the activity log, events, change history, log files, and reports | [Auditing and reporting overview](/docs/privilegesecure/26.12/admin/audit-reporting/audit-reporting.md) |
| Check service health and scheduled system jobs | [Monitor service nodes](/docs/privilegesecure/26.12/admin/service-nodes/service-nodes.md) |
| Add and maintain servers, domains, websites, and other resources | [Resources](/docs/privilegesecure/26.12/resources/overview.md) |
| Manage the Remote Access Gateway for sessions from outside the network | [Remote Access Gateway overview](/docs/privilegesecure/26.12/remote-access-gateway/overview.md) |

## Daily policy maintenance

Access policies and activities control what users can do. You set them up once and then adjust them as needs change. Maintain them on these pages:

- [Access policies](/docs/privilegesecure/26.12/configuration/access-policies/overview.md)
- [Activities](/docs/privilegesecure/26.12/configuration/activities/activities.md)
