---
title: "Monitored Object Types, Actions, and Attributes"
description: "Find the object types, actions, and attributes Netwrix Auditor monitors for each data source, and see which actions apply to each one."
sidebar_position: 10
---

# Monitored Object Types, Actions, and Attributes

The following topics list the Netwrix Auditor monitored object types, actions, attributes, and
components for each data source:

- [Active Directory](/docs/auditor/10.7/configuration/activedirectory/overview.md)
- [AD FS](/docs/auditor/10.7/configuration/activedirectoryfederatedservices/overview.md)
- [Exchange](/docs/auditor/10.7/configuration/exchange/overview.md)
- [File Servers](/docs/auditor/10.7/configuration/fileservers/overview.md)

    - [Dell Data Storage](/docs/auditor/10.7/configuration/fileservers/delldatastorage/overview.md)
    - [Dell Isilon/PowerScale](/docs/auditor/10.7/configuration/fileservers/dellisilon/overview.md)
    - [NetApp Data ONTAP](/docs/auditor/10.7/configuration/fileservers/netappcmode/overview.md)
    - [Nutanix](/docs/auditor/10.7/configuration/fileservers/nutanix/overview.md)
    - [Qumulo](/docs/auditor/10.7/configuration/fileservers/qumulo/overview.md)
    - [Synology](/docs/auditor/10.7/configuration/fileservers/synology/overview.md)
    - [Windows File Servers](/docs/auditor/10.7/configuration/fileservers/windows/overview.md)

- [Group Policy](/docs/auditor/10.7/configuration/grouppolicy/overview.md)
- [Logon Activity](/docs/auditor/10.7/configuration/logonactivity/overview.md)
- [Microsoft 365](/docs/auditor/10.7/configuration/microsoft365/overview.md)

    - [Exchange Online](/docs/auditor/10.7/configuration/microsoft365/exchangeonline/overview.md)
    - [Microsoft Entra ID](/docs/auditor/10.7/configuration/microsoft365/microsoftentraid/overview.md)
    - [SharePoint Online](/docs/auditor/10.7/configuration/microsoft365/sharepointonline/overview.md)
    - [MS Teams](/docs/auditor/10.7/configuration/microsoft365/teams/overview.md)

- [Network Devices](/docs/auditor/10.7/configuration/networkdevices/overview.md)
- [Oracle Database](/docs/auditor/10.7/configuration/oracle/overview.md)
- [SharePoint](/docs/auditor/10.7/configuration/sharepoint/overview.md)
- [SQL Server](/docs/auditor/10.7/configuration/sqlserver/overview.md)
- [User Activity](/docs/auditor/10.7/configuration/useractivity/overview.md)
- [VMware](/docs/auditor/10.7/configuration/vmware/overview.md)
- [Windows Server](/docs/auditor/10.7/configuration/windowsserver/overview.md)

Review the list of actions that Netwrix Auditor audits and reports. Actions vary depending on the
data source and the object type.

| Action                                    | Active Directory | Active Directory Federation Services | Exchange/Exchange Online | File Servers | Group Policy | Logon Activity | Microsoft Entra ID (formerly Azure AD) | Oracle database | SharePoint/SharePoint Online | SQL Server | User Activity | VMware Servers | Windows Server |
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

\* — Netwrix Auditor reports these actions when auditing non-owner mailbox access for Exchange or
Exchange Online.

\*\* — Netwrix Auditor reports these actions for SharePoint Online only.

\*\*\* — Auditor doesn't collect data on the _Failed Logon_ event for VMware for incorrect logon
attempts through VMware vCenter Single Sign-On, and it doesn't collect logons using SSH.
