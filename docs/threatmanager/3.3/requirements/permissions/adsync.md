---
title: "Permissions for Active Directory Sync"
description: "Review the Active Directory permissions Threat Manager needs for Active Directory Sync to read users, groups, computers, GMSAs, and deleted objects."
sidebar_position: 10
---

# Permissions for Active Directory Sync

The credential Threat Manager uses for Active Directory Sync requires the following permissions.
See the
[Active Directory Sync Page](/docs/threatmanager/3.3/configuration/integrations/activedirectorysync.md) topic for
additional information about syncing the configured Active Directory domains in Threat Manager.

| Object Type | Function                                                                                                | Access Requirements                                                      |
| ----------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Group       | Retrieve all deleted groups                                                                             | Read Access to group objects under the Deleted Objects Container         |
| Group       | Retrieve all groups                                                                                     | Read Access to all group objects in the domain                           |
| User        | Retrieve all deleted users                                                                              | Read Access to user objects under the Deleted Objects Container          |
| User        | Retrieve all users                                                                                      | Read all user objects from the domain                                    |
| Computer    | Retrieve all deleted computer objects                                                                   | Read all computer objects under the Deleted Objects Container            |
| Computer    | Retrieve all computer objects                                                                           | Read all computer objects in the domain                                  |
| Group       | Used specifically for groups that have large memberships that the query automatically truncates         | Read Access to memberof for all group objects in the domain              |
| GMSA        | Retrieve all Group Managed Service Accounts                                                             | Read access to all msDS-groupmanagedserviceaccount objects in the domain |
| Secret      | Retrieve all DPAPI master backup keys (Secret objects)                                                  | Read access to all secret objects in Active Directory                    |
