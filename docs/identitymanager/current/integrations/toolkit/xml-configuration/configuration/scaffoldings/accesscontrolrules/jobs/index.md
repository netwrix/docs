---
title: "Jobs"
description: "Find Identity Manager access control rules that grant a profile permissions to launch jobs, read job logs, and run provisioning and synchronization tasks."
sidebar_position: 10
---

# Jobs
- [GetJobLogAdministrationAccessControlRules](./getjoblogadministrationaccesscontrolrules.md)

Generates the permissions to read task and job instances logs in UI for a given profile.
- [JobAdministrationAccessControlRules](./jobadministrationaccesscontrolrules.md)

Scaffolding to access the job administration page.
- [JobOpenIdAccessControlRules](./jobopenidaccesscontrolrules.md)

Generates the minimal access control rules required to launch jobs for a profile linked to an OpenID client, except for rights on FulfillInternalWorkflows and custom API calls (to be added separately as needed).
- [JobTaskAdministrationAccessControlRules](./jobtaskadministrationaccesscontrolrules.md)

Generates all permissions for JobStep entity.
- [PendingAssignedResourceTypesAccessControlRules](./pendingassignedresourcetypesaccesscontrolrules.md)

Generates the access control rules which give to a profile the permissions to call the API Pending AssignedResourceTypes.
- [ProvisioningAccessControlRules](./provisioningaccesscontrolrules.md)

Generates the execution rights for Provisioning and Fulfillment tasks for a given profile.
- [ResourceChangesViewAccessControlRules](./resourcechangesviewaccesscontrolrules.md)

Generates the access control rules which gives to a profile the permissions to call the API ResourceChange, ResourceFileChange and ResourceLinkChange.
- [ResourceTypeMappingControlRules](./resourcetypemappingcontrolrules.md)

Generate rights to launch agent fulfillment.
- [RunJobAdministrationAccessControlRules](./runjobadministrationaccesscontrolrules.md)

Generates the permissions to launch jobs from UI for a given profile.
- [RunJobNotificationAccessControlRules](./runjobnotificationaccesscontrolrules.md)

Generates access control to send notification when job finish with an error state.
- [RunJobRepairAdministrationAccessControlRules](./runjobrepairadministrationaccesscontrolrules.md)

Generates the permissions to launch from UI jobs that are in state blocked after a Provisioning or a synchronization for a given profile.
- [RunJobRepairNotificationAccessControlRules](./runjobrepairnotificationaccesscontrolrules.md)

Generates access control to send notification when a relaunch job finish with an error state.
- [SynchronizationAccessControlRules](./synchronizationaccesscontrolrules.md)

Generates rights to launch synchronization task.
- [TaskAdministrationAccessControlRules](./taskadministrationaccesscontrolrules.md)

Generates all rights to have the access to job administration page.
- [TaskInstanceAdministrationAccessControlRules](./taskinstanceadministrationaccesscontrolrules.md)

Generates access control to update the task instances.
- [WorkflowFulfillmentControlRules](./workflowfulfillmentcontrolrules.md)

Generates the execution rights to launch Fulfillment workflow for a given profile.
