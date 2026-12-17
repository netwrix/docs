---
title: "Create Users"
description: "Configure the Access Analyzer Active Directory action to create users on a target, setting the OU, name fields, logon names, password, and account options."
sidebar_position: 50
---

# Create Users

Use the Create Users page to create users on the selected target.

![Active Directory Action Module Wizard Create Users page](/images/accessanalyzer/12.0/admin/action/activedirectory/operations/createusers.webp)

Use the following options to configure the action:

- Insert field – Use the dropdown list to select a field (column) from the source table. Then,
  click the blue arrow to insert the item into the selected box.
- OU – The organizational unit in which to create the user

    - Create target OU location if it doesn't already exist - Select this checkbox to create the
      target OU.

- First Name – The first name of the user being created
- Initials – The initials of the user being created
- Last Name – The last name of the user being created
- Full Name – The full name of the user being created. This field is required.
- User logon name – The user logon name and domain for the user being created
- User logon name (pre Windows 2000) – The domain and user logon name for the user being created
- Password – The password for the user being created. This field is required.

Optionally, select from the following checkboxes:

- User must change password at next logon – Require the user to change the password at the next
  logon
- User can't change password
- Password never expires
- Account is disabled
