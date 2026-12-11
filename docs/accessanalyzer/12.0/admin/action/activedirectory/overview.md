---
title: "Active Directory Action Module"
description: "Use the Access Analyzer Active Directory Action Module to make bulk changes to AD objects, such as deleting users or changing group memberships."
sidebar_position: 20
---

# Active Directory Action Module

Use the Active Directory Action Module to make bulk changes to objects in Microsoft Active Directory
(AD) such as deleting users or changing group memberships. It is available with a special Access
Analyzer license.

:::warning
Be careful when using this action module. Apply only the required changes, and only to the target
systems you want to change. Actions perform their functions on all rows in a table.
:::


Access Analyzer action modules contain one or more selectable operations. Each operation performs
its function on a single object per row from the source table defined in the action.

## Source Table Configuration

Individual action modules, including the Active Directory Action Module, may have their own
requirements for the type of data contained in the columns in the source table. To take action on an
Active Directory object, group, user, or computer, the source table columns must contain values that
uniquely identify each Active Directory object referenced. Active Directory objects correspond to
rows in a Access Analyzer source table. Active Directory object attributes correspond to columns.
After scoping the source table, use the Target page to specify the field that identifies the
target objects along with the field type to indicate the type of data contained in the field.

The Operations page lists the operations that the Active Directory Action Module can perform. Each operation may have its own source table column requirements as follows:

| Operation                                       | Requirements                                                                                                                                                                                                                                                                                                                                                 |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Clear/Set SID History                           | Column containing SID History information                                                                                                                                                                                                                                                                                                                    |
| Computer Details                                | No specific columns required                                                                                                                                                                                                                                                                                                                                 |
| Disable/Enable Computers                        | No specific columns required                                                                                                                                                                                                                                                                                                                                 |
| Create Groups                                   | No specific columns required                                                                                                                                                                                                                                                                                                                                 |
| Create Users                                    | Column containing the user logon name <br /><br />**_RECOMMENDED:_** Include columns containing the following information in the source table: <ul><li>First Name</li><li>Last name</li><li>Initials</li><li>Full name</li><li>Password</li><li>OU in which to create the user (This can also be created on the Create Users page)</li></ul> |
| Delete Objects (Users, Groups, Computers, etc.) | No specific columns required                                                                                                                                                                                                                                                                                                                                 |
| Disable/Enable Users                            | No specific columns required                                                                                                                                                                                                                                                                                                                                 |
| Group Details                                   | No specific columns required                                                                                                                                                                                                                                                                                                                                 |
| Group Membership                                | Column containing the target group OU or the target group NT style name                                                                                                                                                                                                                                                                                      |
| Groups Remove All Members                       | No specific columns required                                                                                                                                                                                                                                                                                                                                 |
| Move Objects                                    | Column containing an OU (Alternatively, type in the OU or click the ellipsis (…) to select an OU)                                                                                                                                                                                                                                                            |
| Set/Reset Users Password                        | No specific columns required                                                                                                                                                                                                                                                                                                                                 |
| Unlock Users                                    | No specific columns required                                                                                                                                                                                                                                                                                                                                 |
| User Details                                    | No specific columns required                                                                                                                                                                                                                                                                                                                                 |



## Configuration

The Active Directory Action module is configured through the Active Directory Action Module Wizard,
which contains the following wizard pages:

- Welcome
- [Active Directory Action Target](/docs/accessanalyzer/12.0/admin/action/activedirectory/target.md)
- [Active Directory Action Operations](/docs/accessanalyzer/12.0/admin/action/activedirectory/operations/operations.md)
- [Active Directory Action Options](/docs/accessanalyzer/12.0/admin/action/activedirectory/options.md)
- [Active Directory Action Summary](/docs/accessanalyzer/12.0/admin/action/activedirectory/summary.md)

The Welcome page displays first in the Active Directory Action Module Wizard. Review the
introductory and caution information about the Active Directory Action Module.

![Active Directory Action Module Wizard Welcome page](/images/accessanalyzer/12.0/admin/action/activedirectory/welcome.webp)

The navigation pane contains links to the pages in the wizard. Several operations have
associated configuration pages.

:::note
Operations added on the Operations page affect the list of pages in the navigation pane.
:::
