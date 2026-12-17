---
title: "Heartbeat"
description: "Learn how the Netwrix Password Secure heartbeat checks that passwords match login data on target systems, with manual and automatic testing and results."
sidebar_position: 50
---

# Heartbeat

## Heartbeat overview

The heartbeat checks whether passwords in Netwrix Password Secure match the login data on the
relevant systems. This process ensures that the passwords don't differ from one another.

## Requirements

The heartbeat is only available for passwords that are linked to a properly functioning Password
Reset.

### Supported script types

The passwords for the following script types can be tested:

- Windows user
- MSSQL user
- Active Directory users
- Linux user

Further information can be found in the section Scripts.

## Testing using heartbeat

The testing process using the heartbeat can be executed via various methods.

## Testing via Password Reset

The heartbeat is always performed before the first resetting process using a Password Reset. After
the script has run, the testing process is performed again. Further information on this process
can also be found in the section [Rollback](/docs/passwordsecure/current/configuration/advancedview/clientmodule/passwordreset/rollback.md).

### Manual testing

The heartbeat can be executed in the ribbon for the password module by clicking on **Check login
data**. The marked password is always tested.

### Automatic testing via the password settings

It is also possible to configure the heartbeat to run cyclically. It can be configured either via
the [User settings](/docs/passwordsecure/current/configuration/advancedview/mainmenufc/usersettings/user_settings.md) or directly in the
[Password settings](/docs/passwordsecure/current/configuration/advancedview/clientmodule/passwords/password_settings.md).

## Results of the tests

The results of the test can be viewed in the **passwords module**.

![result heartbeat](/images/passwordsecure/9.2/configuration/advanced_view/clientmodule/passwordreset/heartbeat/heartbeat_1-en.webp)

The date when it was last executed can be seen at the top of the
[Reading pane](/docs/passwordsecure/current/configuration/advancedview/operationandsetup/reading_pane.md). The success of the testing
process is indicated alongside using a coloured icon. Further information can be displayed by moving
the mouse over the icon.

The icon has three different versions. These have the following meanings:

The last test was successful. The password is correct The test couldn't be performed. For example,
the password couldn't be reached. The last test was completed. However, the password is different
to the one on the target system.

## Filtering the results

The filter can be configured using the filter group **Status of the login data** so that the tested
records can be selected.

![Filter heartbeat status](/images/passwordsecure/9.2/configuration/advanced_view/clientmodule/passwordreset/heartbeat/heartbeat_2-en.webp)
