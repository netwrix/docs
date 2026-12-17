---
title: "Password Policy Enforcer Web"
description: "Let users change their Windows domain password from a web browser, with optional Password Policy Enforcer integration to enforce password policies."
sidebar_position: 10
---

# Password Policy Enforcer Web

Password Policy Enforcer Web lets users change their Windows domain password from a web browser. It can optionally integrate with Password Policy Enforcer to enforce customizable password
policies and help users set compliant passwords.

To set up Password Policy Enforcer Web, see [Install Password Policy Enforcer Web](../install/installationweb.md) and [Configure Password Policy Enforcer Web](../configuration/webconfiguration.md). [Launch Password Policy Enforcer Web](using_web.md) explains how users change their password.

Password Policy Enforcer Web communicates directly with the domain controllers, so it works best
when both the web server and domain controllers are on the same network. If you need to put the web
server in a DMZ for extra security, then consider using Netwrix Password Reset instead of Password
Policy Enforcer Web.

Password Reset also lets users change their password from a web browser, but it has many other
features, including working in a DMZ without any domain controllers. Use Password Reset
if you need to:

- Let users reset a forgotten password or unlock their account by answering questions about
  themselves, such as their date of birth, first pet's name, etc. Users can access Password Reset
  from a web browser, or from the Windows Logon and Unlock screens if you install the Password Reset Client.
- Send e-mail alerts to users whenever someone uses their account in the password management system.
- Keep a detailed, searchable audit log of all user activity.
- Separate the web server from he internal network for extra security.

See the [Netwrix Help Center](https://helpcenter.netwrix.com/) page for documentation on the
Password Reset product.
