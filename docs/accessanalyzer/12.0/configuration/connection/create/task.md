---
title: "Task for User Credentials"
description: "Find the domain, user name, and password fields Access Analyzer needs for Task (Local) and Task (Domain) accounts in User Credentials."
sidebar_position: 50
---

# Task for User Credentials

The information in this section applies to Select Account Type > Task (Local) or Task (Domain) in
the User Credentials window.

| ![User Credentials - Task (Local)](/images/accessanalyzer/12.0/admin/settings/connection/profile/tasklocal.webp)  | ![User Credentials - Task (Domain)](/images/accessanalyzer/12.0/admin/settings/connection/profile/taskdomain.webp)       |
|:---------------------------------------------------------------------------------------------------------------------------:|:----------------------------------------------------------------------------------------------------------------------------------:|
| *Task (Local)*                                                                                                              | *Task (Domain)*                                                                                                                    |

The required credentials for Task (Local) and Task (Domain) are:

- Domain
    - Local – Not a field for this type of credential, defaults to `<TASK>`
    - Domain – dropdown menu with available trusted domains displays. Either enter the short domain
      name in the textbox or select a domain from the menu.
- User name – Enter the user name
- Password Storage: Application – Uses the configured Profile Security setting as selected at the
  **Settings > Application** node
- Password – Enter the password
- Confirm – Re-enter the password
