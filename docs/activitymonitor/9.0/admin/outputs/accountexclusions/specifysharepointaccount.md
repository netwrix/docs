---
title: "Specify Account Window"
description: "Learn how to specify a SharePoint account in Activity Monitor by selecting system accounts or entering custom accounts by user name or SID."
sidebar_position: 10
---

# Specify Account Window

This window opens when you need to specify a SharePoint account in a field.

![Specify Account popup window](/images/activitymonitor/9.0/admin/outputs/window/sharepointspecifyaccount.webp)

There are two options for specifying an account:

- SharePoint System Accounts – Check the boxes for the system accounts you want: SHAREPOINT\system,
  -1, S-1-0-0 (Null SID)
- Custom – Enter the account in the textbox. Multiple accounts can be added using a semicolon (;).

    - For System Service Accounts – Enter the SID for system service accounts
    - For Local User Accounts – Enter either the user name or SID for the local account

Click **OK**. The Specify account window closes, and the system adds the account to the field.
