---
title: "Schedules"
description: "Learn how GroupID schedules automate jobs for an identity store, including group life cycle, history retention, reports, and Synchronize jobs."
sidebar_position: 60
---

# Schedules

The scheduling feature in GroupID enables you to perform several operations by creating scheduled
jobs for an identity store. These schedules auto run at the specified day, time, and frequency.

## Schedules for Active Directory, Google Workspae, and Generic LDAP Identity Stores

You can define the following schedules for an identity store:

- A
  [Group Usage Service Schedule](/docs/directorymanager/11.0/signin/schedule/groupusageservice.md)
  monitors group usage and time stamps groups with the date and time they were last used.
- A
  [Group Life Cycle Schedule](/docs/directorymanager/11.0/signin/schedule/grouplifecycle.md)
  expires and deletes groups according to their expiry policy. It executes the Group Lifecycle
  policy for the identity store.
- A
  [History Retention Schedule](/docs/directorymanager/11.0/signin/schedule/historyretention.md)
  archives identity store history data in GroupID.
- A
  [GroupID Entitlement Schedule](/docs/directorymanager/11.0/signin/schedule/entitlement.md)
  replicates object permissions on file servers and SharePoint sites for an Active Directory and
  Microsoft Entra ID identity store respectively.
- An
  [Entitlement Scope Schedule](/docs/directorymanager/11.0/signin/schedule/entitlementscope.md)
  replicates changes made to object permissions on file servers and SharePoint sites using GroupID.
- An
  [Entitlement Temporary Permissions Schedule](/docs/directorymanager/11.0/signin/schedule/entitlementtemporarypermissions.md)
  updates the temporary permissions for objects on file servers and SharePoint sites.
- A
  [Managed By Life Cycle Schedule](/docs/directorymanager/11.0/signin/schedule/managedbylifecycle.md)
  manages the temporary additional owners for groups and temporary additional managers for users.
- A
  [Membership Life Cycle Schedule](/docs/directorymanager/11.0/signin/schedule/membershiplifecycle.md)
  updates the temporary membership of groups.
- An
  [Orphan Group Update Schedule](/docs/directorymanager/11.0/signin/schedule/orphangroupupdate.md)
  sets the primary owner for an orphan group.
- A [Reports Schedule](/docs/directorymanager/11.0/signin/schedule/reports.md)can
  automatically generate reports that you link with the schedule.
- A
  [Schema Replication Schedule](/docs/directorymanager/11.0/signin/schedule/schemareplication.md)
  replicates the schema of an identity provider to the GroupID database.
- A
  [Smart Group Update Schedule](/docs/directorymanager/11.0/signin/schedule/smartgroupupdate.md)updates
  Smart Groups and Dynasties.
- A [Synchronize Schedule](/docs/directorymanager/11.0/signin/schedule/synchronize.md)
  can execute Synchronize jobs and job groups at a set frequency.
- A
  [User Life Cycle Schedule](/docs/directorymanager/11.0/signin/schedule/userlifecycle.md)
  disables users who do not validate their profiles within a given period, based on the settings
  defined for user profile validation.
- A
  [Workflow Acceleration Schedule](/docs/directorymanager/11.0/signin/schedule/workflowacceleration.md)
  forwards workflow requests to approvers and auto approves requests according to workflow approver
  acceleration rules.

NOTE: Role members with the _Manage Scheduling_ permission in an identity store can create and
manage scheduled jobs. See the
[Modify Role Permissions](/docs/directorymanager/11.0/signin/securityrole/manage.md#modify-role-permissions)
topic.

Schedules are saved in the GroupID database. The GroupIDSchedulerService, created in the
GroupIDSite11 site in native IIS is responsible for initiating schedule runs.

## Schedules for Microsoft Entra ID Identity Store

The following schedules are automatically created when their associated configurations are done in
an identity store.

- Entitlement
  ([GroupID Entitlement Schedule](/docs/directorymanager/11.0/signin/schedule/entitlement.md),
  [Entitlement Scope Schedule](/docs/directorymanager/11.0/signin/schedule/entitlementscope.md),
  [Entitlement Temporary Permissions Schedule](/docs/directorymanager/11.0/signin/schedule/entitlementtemporarypermissions.md))
- [User Life Cycle Schedule](/docs/directorymanager/11.0/signin/schedule/userlifecycle.md)
- [History Retention Schedule](/docs/directorymanager/11.0/signin/schedule/historyretention.md)
- [Workflow Acceleration Schedule](/docs/directorymanager/11.0/signin/schedule/workflowacceleration.md)

In a Microsoft Entra ID identity provider, the Entra ID user must be logged into the Admin Center
while making configurations of these schedules. The schedules are then run in the context of the
logged in user. The following dialog box displays the username of the logged-in user when you
configure a schedule:

![entraidscheduleauthenticate](/images/directorymanager/11.0/admincenter/schedule/entraidscheduleauthenticate.webp)

Use the Login with a different user option to provide the credentials of another account to run the
schedule in the identity store is not available for a Microsoft Entra ID identity store.

NOTE: The existing schedules will continue to work. The SAML provider authentication does not apply
on them.

**See Also**

- [Manage Schedules](/docs/directorymanager/11.0/signin/schedule/manage.md)
- [Scheduler Service](/docs/directorymanager/11.0/signin/service/schedulerservice.md)
