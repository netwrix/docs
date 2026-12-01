---
title: "Unenroll a User"
description: "Learn how to unenroll a user account from one or more authentication types, such as YubiKey, using the Helpdesk page in Directory Manager Admin Center."
sidebar_position: 60
---

# Unenroll a User

Users are enrolled in an identity store using one or more authentication types. You can unenroll a
user account for any of the authentication types the account is enrolled with.

For example, if a user's account is enrolled with the Security Questions, Email, and YubiKey
authentication types, you can unenroll the account for YubiKey. As a result, the account continues
to be enrolled with Security Questions and Email.

## Unenroll a User for an Authentication Type

1. In Admin Center, click **Helpdesk** in the left pane.
2. The **Helpdesk** page opens to the **Helpdesk Operations** tab. Locate your required user. To
   search for a user, see the[Search Users](/docs/directorymanager/11.1/admincenter/helpdesk/operation/search.md) topic.
3. Click the ellipsis button for the user and select **Unenroll Account**.  
   The **Unenroll Account** dialog box displays the authentication types the user account is
   enrolled with.
4. Select the checkboxes for the authentication types you want to unenroll the user account with.
5. Click **Unenroll** and then **Unenroll** on the confirmation dialog box.