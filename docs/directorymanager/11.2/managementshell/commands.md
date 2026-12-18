---
title: "Directory Manager Management Shell Cmdlets"
description: "Find every Directory Manager Management Shell cmdlet by category, with a one-line summary and a link to its syntax, parameters, and examples."
keywords:
  - Management Shell cmdlets
  - PowerShell cmdlets
  - cmdlet list
  - Get-Command
sidebar_position: 10
---

# Directory Manager Management Shell Cmdlets

This page lists the Directory Manager Management Shell cmdlets by category. Each entry has a short summary and links to the cmdlet's syntax, parameters, and examples. Before you write a script, see [Before you script with the Management Shell](/docs/directorymanager/11.2/managementshell/beforeyouscript.md).

To list the cmdlets in the shell, run this command:

```powershell
Get-Command -Module Imanami.GroupID.Management
```

## Contact cmdlets

Use these cmdlets to get, create, change, and delete contacts in an identity store.

| Cmdlet | What it does |
| --- | --- |
| [Get-Contact](/docs/directorymanager/11.2/managementshell/contact/getcontact.md) | Retrieves contacts from the identity store. |
| [New-Contact](/docs/directorymanager/11.2/managementshell/contact/newcontact.md) | Creates a contact in the identity store. |
| [Remove-Contact](/docs/directorymanager/11.2/managementshell/contact/removecontact.md) | Deletes contacts from the identity store. |
| [Set-Contact](/docs/directorymanager/11.2/managementshell/contact/setcontact.md) | Changes the attributes of an existing contact. |

## Dynasty cmdlets

Use these cmdlets to create a Dynasty and to change the settings of an existing one.

| Cmdlet | What it does |
| --- | --- |
| [New-Dynasty](/docs/directorymanager/11.2/managementshell/dynasty/newdynasty.md) | Creates a Dynasty in the identity store. |
| [Set-Dynasty](/docs/directorymanager/11.2/managementshell/dynasty/setdynasty.md) | Changes the settings of an existing Dynasty. |

## General cmdlets

Use these cmdlets for session and product information, containers, deleted objects, replication, notifications, and other general tasks.

| Cmdlet | What it does |
| --- | --- |
| [Get-Computer](/docs/directorymanager/11.2/managementshell/general/getcomputer.md) | Retrieves computer objects from the connected identity store. |
| [Get-ConnectedStoreInformation](/docs/directorymanager/11.2/managementshell/general/getconnectedstoreinformation.md) | Gets information about the connected identity store. |
| [Get-ConnectedUser](/docs/directorymanager/11.2/managementshell/general/getconnecteduser.md) | Gets information about the user connected to the Management Shell session. |
| [Get-ConnectedUserRole](/docs/directorymanager/11.2/managementshell/general/getconnecteduserrole.md) | Gets the security roles of the connected user. |
| [Get-DatabaseName](/docs/directorymanager/11.2/managementshell/general/getdatabasename.md) | Gets the name of the Directory Manager database. |
| [Get-DatabaseServer](/docs/directorymanager/11.2/managementshell/general/getdatabaseserver.md) | Gets the name of the Directory Manager database server. |
| [Get-DataSource](/docs/directorymanager/11.2/managementshell/general/getdatasource.md) | Gets Directory Manager data sources. |
| [Get-GroupIdInformation](/docs/directorymanager/11.2/managementshell/general/getdirectorymanagerinformation.md) | Gets general information about Directory Manager. |
| [Get-GroupIdVersion](/docs/directorymanager/11.2/managementshell/general/getgroupidversion.md) | Gets the version of the Directory Manager Management Shell assembly. |
| [Get-ImanamiCommand](/docs/directorymanager/11.2/managementshell/general/getimanamicommand.md) | Gets information about Management Shell commands. |
| [Get-LastReplicationRunTime](/docs/directorymanager/11.2/managementshell/general/getlastreplicationruntime.md) | Gets the date and time of the last replication of the connected identity store. |
| [Get-ReplicationStatus](/docs/directorymanager/11.2/managementshell/general/getreplicationstatus.md) | Gets the replication status of one identity store or all identity stores. |
| [Get-TombstoneObject](/docs/directorymanager/11.2/managementshell/general/gettombstoneobject.md) | Gets information about deleted objects in the connected identity store. |
| [Invoke-Replication](/docs/directorymanager/11.2/managementshell/general/invokereplication.md) | Starts the replication process for one identity store or for all identity stores. |
| [New-Container](/docs/directorymanager/11.2/managementshell/general/newcontainer.md) | Creates organizational units in the directory. |
| [Remove-Container](/docs/directorymanager/11.2/managementshell/general/removecontainer.md) | Deletes an organizational unit from the directory. |
| [Restore-TombstoneObject](/docs/directorymanager/11.2/managementshell/general/restoretombstoneobject.md) | Restores a deleted group in the connected identity store. |
| [Send-Notification](/docs/directorymanager/11.2/managementshell/general/sendnotification.md) | Sends an email notification to a group, user, or other directory object, using a template file as the message body. |
| [Set-ModulePath](/docs/directorymanager/11.2/managementshell/general/setmodulepath.md) | Sets the service URLs that the Management Shell session uses from the appsettings.json file in a folder. |

## Group cmdlets

Use these cmdlets to work with groups, including their creation, changes, moves, expiration, renewal, and conversion.

| Cmdlet | What it does |
| --- | --- |
| [Convert-Group](/docs/directorymanager/11.2/managementshell/group/convertgroup.md) | Converts an unmanaged group to a Smart Group. |
| [Expire-Group](/docs/directorymanager/11.2/managementshell/group/expiregroup.md) | Expires one or more groups. |
| [Get-Group](/docs/directorymanager/11.2/managementshell/group/getgroup.md) | Retrieves groups from the connected identity store. |
| [Move-Group](/docs/directorymanager/11.2/managementshell/group/movegroup.md) | Moves a group to another container. |
| [New-Group](/docs/directorymanager/11.2/managementshell/group/newgroup.md) | Creates a new unmanaged group. |
| [Remove-Group](/docs/directorymanager/11.2/managementshell/group/remove-group.md) | Deletes one or more groups. |
| [Renew-Group](/docs/directorymanager/11.2/managementshell/group/renewgroup.md) | Renews one or more expired groups. |
| [Set-Group](/docs/directorymanager/11.2/managementshell/group/setgroup.md) | Changes the attributes and settings of an existing group. |

## Identity store cmdlets

Use these cmdlets to manage identity stores and their settings. Examples of settings are roles and logging.

| Cmdlet | What it does |
| --- | --- |
| [Clear-MessagingServer](/docs/directorymanager/11.2/managementshell/identitystore/clearmessagingserver.md) | Removes the messaging server configuration from an identity store. |
| [Clear-Notifications](/docs/directorymanager/11.2/managementshell/identitystore/clearnotifications.md) | Removes notification settings from an identity store. |
| [Clear-SmtpServer](/docs/directorymanager/11.2/managementshell/identitystore/clearsmtpserver.md) | Removes the SMTP server settings and related notification settings of an identity store. |
| [Get-AvailableMessagingServers](/docs/directorymanager/11.2/managementshell/identitystore/getavailablemessagingservers.md) | Gets the messaging servers available for a messaging provider. |
| [Get-Client](/docs/directorymanager/11.2/managementshell/identitystore/getclient.md) | Gets Directory Manager clients. |
| [Get-ConnectedIdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getconnectedidentitystore.md) | Gets the connected identity store. |
| [Get-GroupLifecycleOptions](/docs/directorymanager/11.2/managementshell/identitystore/getgrouplifecycleoptions.md) | Gets the group lifecycle settings of an identity store. |
| [Get-GroupNamePrefixes](/docs/directorymanager/11.2/managementshell/identitystore/getgroupnameprefixes.md) | Gets the group name prefixes of an identity store. |
| [Get-History](/docs/directorymanager/11.2/managementshell/identitystore/gethistory.md) | Gets the history settings of an identity store. |
| [Get-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystore.md) | Gets information about one or more identity stores. |
| [Get-IdentityStoreAuthenticationTypes](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystoreauthenticationtypes.md) | Gets the authentication types of an identity store. |
| [Get-IdentityStoreNotificationConfigurations](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystorenotificationconfigurations.md) | Gets the notification settings of an identity store. |
| [Get-IdentityStoreRoles](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystoreroles.md) | Gets the security roles of an identity store. |
| [Get-LogSettings](/docs/directorymanager/11.2/managementshell/identitystore/getlogsettings.md) | Gets the logging levels of a client deployment. |
| [Get-MessagingServers](/docs/directorymanager/11.2/managementshell/identitystore/getmessagingservers.md) | Gets the messaging servers of the connected identity store. |
| [Get-Options](/docs/directorymanager/11.2/managementshell/identitystore/getoptions.md) | Gets configuration settings of the connected identity store. |
| [Get-OutOfBoundsSettings](/docs/directorymanager/11.2/managementshell/identitystore/getoutofboundssettings.md) | Gets the out-of-bounds settings of an identity store. |
| [Get-ProfileValidationSettings](/docs/directorymanager/11.2/managementshell/identitystore/getprofilevalidationsettings.md) | Gets the profile validation settings of an identity store. |
| [Get-RolePermissionNames](/docs/directorymanager/11.2/managementshell/identitystore/getrolepermissionnames.md) | Lists the names of the security role permissions. |
| [Get-SchemaAttributes](/docs/directorymanager/11.2/managementshell/identitystore/getschemaattributes.md) | Lists the names of the schema attributes of an identity store. |
| [Get-SecurityQuestions](/docs/directorymanager/11.2/managementshell/identitystore/getsecurityquestions.md) | Lists the security questions of an identity store or all questions in the question pool. |
| [Get-SmsConfiguration](/docs/directorymanager/11.2/managementshell/identitystore/getsmsconfiguration.md) | Gets the SMS configuration of an identity store. |
| [Get-SmsGateways](/docs/directorymanager/11.2/managementshell/identitystore/getsmsgateways.md) | Lists the SMS gateways configured in Directory Manager. |
| [Get-UserRole](/docs/directorymanager/11.2/managementshell/identitystore/getuserrole.md) | Gets the role names of a user in an identity store. |
| [New-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/newidentitystore.md) | Creates an identity store. |
| [Remove-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/removeidentitystore.md) | Deletes an identity store. |
| [Send-TestNotification](/docs/directorymanager/11.2/managementshell/identitystore/sendtestnotification.md) | Sends a test email with the SMTP settings that you specify. |
| [Set-GroupLifecycleOptions](/docs/directorymanager/11.2/managementshell/identitystore/setgrouplifecycleoptions.md) | Changes the group lifecycle settings of an identity store. |
| [Set-GroupNamePrefixes](/docs/directorymanager/11.2/managementshell/identitystore/setgroupnameprefixes.md) | Adds or removes group name prefixes of an identity store. |
| [Set-History](/docs/directorymanager/11.2/managementshell/identitystore/sethistory.md) | Changes the history settings of an identity store. |
| [Set-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/setidentitystore.md) | Changes the settings of an identity store. |
| [Set-IdentityStoreAuthenticationTypes](/docs/directorymanager/11.2/managementshell/identitystore/setidentitystoreauthenticationtypes.md) | Sets enrollment and enables or disables an authentication type for an identity store. |
| [Set-IdentityStoreRole](/docs/directorymanager/11.2/managementshell/identitystore/setidentitystorerole.md) | Changes a security role in an identity store. |
| [Set-LogSettings](/docs/directorymanager/11.2/managementshell/identitystore/setlogsettings.md) | Sets the file and Windows logging levels. |
| [Set-MessagingServer](/docs/directorymanager/11.2/managementshell/identitystore/setmessagingserver.md) | Configures the messaging server of an identity store. |
| [Set-Notifications](/docs/directorymanager/11.2/managementshell/identitystore/setnotifications.md) | Changes the notification settings of an identity store. |
| [Set-Options](/docs/directorymanager/11.2/managementshell/identitystore/setoptions.md) | Changes configuration settings of the connected identity store. |
| [Set-OutOfBoundsSettings](/docs/directorymanager/11.2/managementshell/identitystore/setoutofboundssettings.md) | Changes the out-of-bounds settings of an identity store. |
| [Set-ProfileValidationSettings](/docs/directorymanager/11.2/managementshell/identitystore/setprofilevalidationsettings.md) | Changes the profile validation settings of an identity store. |
| [Set-SecurityQuestions](/docs/directorymanager/11.2/managementshell/identitystore/setsecurityquestions.md) | Adds or removes security questions of an identity store. |
| [Set-SmsConfiguration](/docs/directorymanager/11.2/managementshell/identitystore/setsmsconfiguration.md) | Sets the SMS gateway and SMS message text of an identity store. |
| [Set-SmtpServer](/docs/directorymanager/11.2/managementshell/identitystore/setsmtpserver.md) | Sets the SMTP server settings of an identity store. |

## Identity store connection cmdlets

Use these cmdlets to sign in to an identity store and to get a token.

| Cmdlet | What it does |
| --- | --- |
| [Connect-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystoreconnection/connectidentitystore.md) | Connects the Management Shell session to a Directory Manager identity store. |
| [Get-Token](/docs/directorymanager/11.2/managementshell/identitystoreconnection/gettoken.md) | Gets a bearer token from Directory Manager and returns it as a string. |

## Mailbox cmdlets

Use these cmdlets to get, create, change, and delete mailboxes.

| Cmdlet | What it does |
| --- | --- |
| [Get-MailBox](/docs/directorymanager/11.2/managementshell/mailbox/getmailbox.md) | Gets users that have a mailbox in the connected identity store. |
| [New-MailBox](/docs/directorymanager/11.2/managementshell/mailbox/newmailbox.md) | Creates a mailbox-enabled user account in the connected identity store. |
| [Remove-MailBox](/docs/directorymanager/11.2/managementshell/mailbox/removemailbox.md) | Deletes mailbox-enabled user accounts from the connected identity store. |
| [Set-MailBox](/docs/directorymanager/11.2/managementshell/mailbox/setmailbox.md) | Changes the properties of a user that has a mailbox. |

## Mail-enable and disable groups cmdlets

Use these cmdlets to mail-enable or mail-disable distribution groups.

| Cmdlet | What it does |
| --- | --- |
| [Disable-DistributionGroup](/docs/directorymanager/11.2/managementshell/mailenableddisabledgroups/disabledistributiongroup.md) | Mail-disables a distribution group. |
| [Enable-DistributionGroup](/docs/directorymanager/11.2/managementshell/mailenableddisabledgroups/enabledistributiongroup.md) | Mail-enables a distribution group. |

## Membership cmdlets

Use these cmdlets to work with group members and directory objects.

| Cmdlet | What it does |
| --- | --- |
| [Add-GroupMember](/docs/directorymanager/11.2/managementshell/membership/addgroupmember.md) | Adds an object to the perpetual or temporary membership of a group. |
| [Get-GroupMember](/docs/directorymanager/11.2/managementshell/membership/getgroupmember.md) | Retrieves the members of a group. |
| [Get-Object](/docs/directorymanager/11.2/managementshell/membership/getobject.md) | Retrieves directory objects that match your criteria. |
| [Remove-GroupMember](/docs/directorymanager/11.2/managementshell/membership/removegroupmember.md) | Removes a member from a group. |
| [Set-Object](/docs/directorymanager/11.2/managementshell/membership/setobject.md) | Changes attributes of a user, group, or contact. |

## Scheduling cmdlets

Use these cmdlets to work with schedules and their targets.

| Cmdlet | What it does |
| --- | --- |
| [Get-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/getschedule.md) | Retrieves schedules from the connected identity store. |
| [Get-TargetSchedules](/docs/directorymanager/11.2/managementshell/scheduling/gettargetschedule.md) | Gets the schedules that run on a group or organizational unit. |
| [Invoke-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/invokeschedule.md) | Runs a schedule now. |
| [New-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/newschedule.md) | Creates a schedule. |
| [Remove-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/removeschedule.md) | Deletes a schedule. |
| [Set-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/setschedule.md) | Changes the settings of a schedule. |
| [Stop-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/stopschedule.md) | Stops a running schedule. |

## Smart group cmdlets

Use these cmdlets to work with Smart Groups and to update or upgrade groups.

| Cmdlet | What it does |
| --- | --- |
| [ConvertTo-StaticGroup](/docs/directorymanager/11.2/managementshell/smartgroup/converttostaticgroup.md) | Converts managed groups to static groups. |
| [Get-SmartGroup](/docs/directorymanager/11.2/managementshell/smartgroup/getsmartgroup.md) | Gets Smart Groups, Dynasties, and Password Expiry groups. |
| [New-SmartGroup](/docs/directorymanager/11.2/managementshell/smartgroup/newsmartgroup.md) | Creates a Smart Group or a Password Expiry group. |
| [Set-SmartGroup](/docs/directorymanager/11.2/managementshell/smartgroup/setsmartgroup.md) | Changes the settings of a Smart Group or Password Expiry group. |
| [Update-Group](/docs/directorymanager/11.2/managementshell/smartgroup/updategroup.md) | Starts a membership update for a Smart Group, Dynasty, or Password Expiry group. |
| [Upgrade-Group](/docs/directorymanager/11.2/managementshell/smartgroup/upgradegroup.md) | Upgrades groups from an earlier version of the product. |

## User cmdlets

Use these cmdlets to work with users and to get their enrollment information.

| Cmdlet | What it does |
| --- | --- |
| [Get-User](/docs/directorymanager/11.2/managementshell/user/getuser.md) | Gets users from an identity store. |
| [Get-UserEnrollment](/docs/directorymanager/11.2/managementshell/user/getuserenrollment.md) | Gets the enrollment information of a user. |
| [New-User](/docs/directorymanager/11.2/managementshell/user/newuser.md) | Creates a new user in the directory. |
| [Remove-User](/docs/directorymanager/11.2/managementshell/user/removeuser.md) | Deletes users from the directory. |
| [Set-User](/docs/directorymanager/11.2/managementshell/user/setuser.md) | Changes the attributes of an existing user. |

## User lifecycle cmdlets

Use these cmdlets for user lifecycle tasks, such as extending and reinstating users and handling direct reports.

| Cmdlet | What it does |
| --- | --- |
| [Extend-User](/docs/directorymanager/11.2/managementshell/userlifecycle/extenduser.md) | Extends the user lifecycle of an expired user. |
| [Get-Status](/docs/directorymanager/11.2/managementshell/userlifecycle/getstatus.md) | Gets a user's profile validation status. |
| [Reinstate-User](/docs/directorymanager/11.2/managementshell/userlifecycle/reinstateuser.md) | Re-enables a disabled user. |
| [Terminate-DirectReports](/docs/directorymanager/11.2/managementshell/userlifecycle/terminatedirectreports.md) | Terminates direct reports of a manager. |
| [Transfer-DirectReports](/docs/directorymanager/11.2/managementshell/userlifecycle/transferdirectreports.md) | Starts the transfer of a manager's direct reports. |

## Workflow cmdlets

Use these cmdlets to get, create, and remove workflows.

| Cmdlet | What it does |
| --- | --- |
| [Get-Workflow](/docs/directorymanager/11.2/managementshell/workflow/getworkflow.md) | Gets the workflows of an identity store. |
| [New-Workflow](/docs/directorymanager/11.2/managementshell/workflow/newworkflow.md) | Creates a workflow in the connected identity store. |
| [Remove-Workflow](/docs/directorymanager/11.2/managementshell/workflow/removeworkflow.md) | Deletes workflows by name from the connected identity store. |
