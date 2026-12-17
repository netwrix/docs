---
title: "Version 8.16.4.30125"
description: "Password Secure update adds an object type filter to role and user search, Entra ID role reimport, and several fixes."
sidebar_position: 110
---

# Version 8.16.4.30125

## New

#### FullClient

- The object type filter option has been added to the role and user search dialog.

#### Web Application

- The object type filter option has been added to the role and user search dialog.

#### Server

- The Entra ID provisioning is now able to reimport roles.

## Fixed

#### FullClient

- The column editor shows all available columns again.

#### Web Application

- The CSV-Import in the Web Application now only refreshes once after the task has been cancelled or
  finished.
- "Assigned Roles" displays selected roles correctly again when creating a new user.

#### SSO Client

- The Autologin after a session timeout works again.

#### Basic view

- Tags are properly created when using a predefined right again.
