---
title: "Monitored Object Types, Actions, and Attributes"
description: "Find the object types, actions, and attributes Netwrix Auditor monitors for each data source, and compare which actions apply to which data sources."
sidebar_position: 10
---

# Monitored Object Types, Actions, and Attributes

Netwrix Auditor monitored object types, actions, attributes, and components for each data source are
located in the following topics:

- [Active Directory](/docs/auditor/10_9/configuration/activedirectory/overview)
- [AD FS](/docs/auditor/10_9/configuration/activedirectoryfederatedservices/overview)
- [Exchange](/docs/auditor/10_9/configuration/exchange/overview)
- [File Servers](/docs/auditor/10_9/configuration/fileservers/overview)

    - [Dell Data Storage](/docs/auditor/10_9/configuration/fileservers/delldatastorage/overview)
    - [Dell Isilon/PowerScale](/docs/auditor/10_9/configuration/fileservers/dellisilon/overview)
    - [NetApp Data ONTAP](/docs/auditor/10_9/configuration/fileservers/netappcmode/overview)
    - [Nutanix](/docs/auditor/10_9/configuration/fileservers/nutanix/overview)
    - [Qumulo](/docs/auditor/10_9/configuration/fileservers/qumulo/overview)
    - [Synology](/docs/auditor/10_9/configuration/fileservers/synology/overview)
    - [Windows File Servers](/docs/auditor/10_9/configuration/fileservers/windows/overview)

- [Group Policy](/docs/auditor/10_9/configuration/grouppolicy/overview)
- [Logon Activity](/docs/auditor/10_9/configuration/logonactivity/overview)
- [Microsoft 365](/docs/auditor/10_9/configuration/microsoft365/overview)

    - [Exchange Online](/docs/auditor/10_9/configuration/microsoft365/exchangeonline/overview)
    - [Microsoft Entra ID](/docs/auditor/10_9/configuration/microsoft365/microsoftentraid/overview)
    - [SharePoint Online](/docs/auditor/10_9/configuration/microsoft365/sharepointonline/overview)
    - [MS Teams](/docs/auditor/10_9/configuration/microsoft365/teams/overview)

- [Network Devices](/docs/auditor/10_9/configuration/networkdevices/overview)
- [Oracle Database](/docs/auditor/10_9/configuration/oracle/overview)
- [SharePoint](/docs/auditor/10_9/configuration/sharepoint/overview)
- [SQL Server](/docs/auditor/10_9/configuration/sqlserver/overview)
- [User Activity](/docs/auditor/10_9/configuration/useractivity/overview)
- [VMware](/docs/auditor/10_9/configuration/vmware/overview)
- [Windows Server](/docs/auditor/10_9/configuration/windowsserver/overview)

Review the list of actions audited and reported by Netwrix Auditor. Actions vary depending on the
data source and the object type.

| Action                                    | Active Directory | Active Directory Federation Services | Exchange / Exchange Online | File Servers | Group Policy | Logon Activity | Microsoft Entra ID (formerly Azure AD) | Oracle database | SharePoint / SharePoint Online | SQL Server | User Activity | VMware Servers | Windows Server |
| ----------------------------------------- | ---------------- | ------------------------------------ | ------------------------ | ------------ | ------------ | -------------- | -------------------------------------- | --------------- | ---------------------------- | ---------- | ------------- | -------------- | -------------- |
| Added                                     | +                | -                                    | +\*                      | +            | +            | –              | +                                      | +               | +                            | +          | –             | +              | +              |
| Removed                                   | +                | -                                    | +\*                      | +            | +            | –              | +                                      | +               | +                            | +          | –             | +              | +              |
| Modified                                  | +                | –                                    | +\*                      | +            | +            | –              | +                                      | +               | +                            | +          | –             | +              | +              |
| Add (failed attempt)                      | –                | –                                    | –                        | +            | –            | –              | –                                      | +               | –                            | –          | –             | –              | –              |
| Remove (failed attempt)                   | –                | –                                    | –                        | +            | –            | –              | –                                      | +               | –                            | –          | –             | –              | –              |
| Modify (failed attempt)                   | –                | –                                    | –                        | +            | –            | –              | –                                      | +               | –                            | –          | –             | –              | +              |
| Read                                      | –                | –                                    | +\*                      | +            | –            | –              | –                                      | +               | +                            | –          | –             | –              | –              |
| Read (failed attempt)                     | –                | –                                    | –                        | +            | –            | –              | –                                      | +               | –                            | –          | –             | –              | –              |
| Renamed                                   | –                | –                                    | –                        | +            | –            | –              | –                                      | +               | +\*\*                        | –          | –             | +              | –              |
| Moved                                     | –                | –                                    | +\*                      | +            | –            | –              | –                                      | –               | +                            | –          | –             | +              | –              |
| Rename (failed attempt)                   | –                | –                                    | –                        | +            | –            | –              | –                                      | +               | –                            | –          | –             | –              | –              |
| Move (failed attempt)                     | –                | –                                    | –                        | +            | –            | –              | –                                      | –               | –                            | –          | –             | –              | –              |
| Checked in                                | –                | –                                    | –                        | –            | –            | –              | –                                      | –               | +                            | –          | –             | –              | –              |
| Checked out                               | –                | –                                    | –                        | –            | –            | –              | –                                      | –               | +                            | –          | –             | –              | –              |
| Discard check out                         | –                | –                                    | –                        | –            | –            | –              | –                                      | –               | +                            | –          | –             | –              | –              |
| Successful logon                          | –                | +                                    | –                        | –            | –            | +              | +                                      | +               | –                            | +          | –             | +              | –              |
| Failed logon                              | –                | +                                    | –                        | –            | –            | +              | +                                      | +               | –                            | +          | –             | +\*\*\*        | –              |
| Logoff                                    | –                | –                                    | –                        | –            | –            | –              | –                                      | +               | –                            | –          | –             | –              | –              |
| Copied                                    | –                | –                                    | +\*                      | +            | –            | –              | –                                      | –               | +\*\*                        | –          | –             | –              | –              |
| Sent                                      | –                | –                                    | +\*                      | –            | –            | –              | –                                      | –               | –                            | –          | –             | –              | –              |
| Activated                                 | –                | –                                    | –                        | –            | –            | –              | –                                      | –               | –                            | –          | +             | –              | –              |
| Support for state-in-time data collection | +                | –                                    | +                        | +            | +            | -              | +                                      | -               | +                            | -          | -             | +              | +              |

\* —Auditor reports these actions when auditing non-owner mailbox access for Exchange or Exchange
Online.

\*\* — Auditor reports these actions for SharePoint Online only.

\*\*\* — Auditor will not collect data on _Failed Logon_ event for VMware in case of incorrect logon
attempt through VMware vCenter Single Sign-On; also, it will not collect logons using SSH.
