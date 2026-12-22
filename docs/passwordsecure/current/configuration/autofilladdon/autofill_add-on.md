---
title: "Autofill Add-on"
description: "Learn how the Netwrix Password Secure Autofill Add-on enters login data in Windows applications and websites without revealing the password to the user."
sidebar_position: 60
---

# Autofill Add-on

## Autofill Add-on overview

The Autofill Add-on is responsible for the automatic entry of login data in applications. This
enables logins without knowledge of the password, which can be a particularly valuable tool in
combination with
[Password masking](/docs/passwordsecure/current/configuration/advancedview/permissionconceptandprotective/protectivemechanisms/password_masking.md).
The
[Authorization and protection mechanisms](/docs/passwordsecure/current/configuration/webapplication/authorization_and_protection_mechanisms.md)
is used to define which users should receive access.

However, the password remains hidden because it is entered by Netwrix Password Secure.

#### Requirements

The Autofill Add-on is installed together with the Netwrix Password Secure client and can then be
used by users (assuming they have sufficient permissions). A separate installation is thus not
necessary. A desktop link is created for both the client and also for the Autofill Add-on.

User rights

The right **Can create web applications** is required for creating new web applications\*

:::note
The agent can control multiple databases at the same time
:::

#### Functionality

The functionality of the Autofill Add-on is illustrated in the following diagram.

![Automatic entries diagram](/images/passwordsecure/9.2/configuration/autofill_add-on/installation_with_parameters_125-en.webp)

RDP and SSH
sessions(![1](/images/passwordsecure/9.2/configuration/autofill_add-on/1.webp)
) aren't automatically started via the Autofill Add-on. Applications are created for this purpose
in the Netwrix Password Secure client. The creation and use of these connections is explained in
detail in the corresponding section.

Automatically starting all other types of connection is the task of the **Autofill Add-on**. The
following types of connections exist:

- Entering login data in Windows applications: Alongside the previously mentioned RDP and SSH sessions,
  other Windows applications can also be automated
  (![2](/images/passwordsecure/9.2/configuration/autofill_add-on/2.webp)).
  A major difference is that the two previously mentioned connections are set up and “embedded” in a
  separate tab. Other applications, such as e.g. VMware, are directly started as usual. In these
  cases, the Autofill Add-on takes over the communication between the application server and the
  Windows applications.

:::note
For entering data on websites, the record must contain at least the following fields: User
name, password, URL.
:::

#### Conclusion

As the Autofill Add-on is directly connected to the application server, login data can also be
entered without the main client. Exceptions are the RDP and SSH connections. These are forced to
remain part of the client. The Autofill Add-on thus acts as a lean alternative for the use of the
client with the two limitations mentioned. All of the steps completed are still entered
in the logbook and are always traceable.
