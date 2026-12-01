---
title: "Version 8.16.1.29875"
description: "Password Secure 8.16.1.29875 release notes: new email notification for user password changes and fixes for certificate export and auto login."
sidebar_position: 130
---

# Version 8.16.1.29875

## New

#### Server

- Added email notification for user password change.

## Fixed

#### FullClient

- Connecting applications to passwords in edit view works again.
- Fixed an error in the auto login.
- The column settings are now correctly saved in the password module.

#### Server

- Certificate export works again.
- Fixed an error when deleting an Active Directory user.
- The "User Stats" report is creating properly.

#### Server Manager

- The ConnectionString in the database settings is now saved correctly.
- An error is now displayed when saving an incorrect PKCS label and serial number.
