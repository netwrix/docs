---
title: "First factor"
description: "Set up a first factor other than the standard password in Password Secure, using a smartcard in the Advanced view or Fido2 in the Web Application."
sidebar_position: 40
---

# First factor

## First factor overview

It is a process that regulates access to the system.

## Requirements

With the user setting **Edit first factor** you have the possibility to define another factor for
authentication than the standard password.

![Edit first factor](/images/passwordsecure/9.2/configuration/advanced_view/clientmodule/organisationalstructures/firstfactor/first_factor_1-en.webp)

## Factors

### Smartcard (only on Advanced view)

The configuration is done via the user setting **First factor**.

![Smartcard 1st factor](/images/passwordsecure/9.2/configuration/advanced_view/clientmodule/organisationalstructures/firstfactor/first_factor_2-en.webp)

:::note
This option is only valid for users in master key mode
:::

**CAUTION:** Be Aware" The smartcard logon tries to determine whether the certificate belongs to the
user to be logged on based on the applicant in the smartcard certificate. This is done using regex,
the default regex `^{username}[.@\\/-_:]({domain})$` or `^({domain})[.@\\/-_:]({username})$` is
applied to the applicant. In this case, `{username}` is replaced with the user to be registered and
`{domain}` is replaced with the domain in the AD profile in the regex and if the regex query is
positive, the user is registered. If the format of your applicant in your certificates isn't
compatible with these two regex queries, you must set a custom regex query in the Server Manager.
`{username}` for username and `{domain}` for the AD domain SHOULD be present in the
regex query. If the domain must be explicitly specified, it must be written in capital letters.

In addition, the smartcard certificate must of course also be valid on the server.

## Fido2 (only at the Web Application)

## Requirement

For Fido2 it is mandatory that
SMTP ([Advanced settings](/docs/passwordsecure/current/configuration/servermanager/mainmenu/advanced_settings.md)) is configured.
In addition, an e-mail address must be stored for the AD users.

Furthermore, the URL of the Web Application must be stored in the Server Manager:

![Edit WebClient URL](/images/passwordsecure/9.2/configuration/advanced_view/clientmodule/organisationalstructures/firstfactor/first_factor_3-en.webp)

### Configuration

The configuration is done via the user setting **First Factor**.

![FIDO2](/images/passwordsecure/9.2/configuration/advanced_view/clientmodule/organisationalstructures/firstfactor/first_factor_4-en.webp)

As soon as an AD user logs on to the Web Application, he gets the following prompt

![prompt](/images/passwordsecure/9.2/configuration/advanced_view/clientmodule/organisationalstructures/firstfactor/first_factor_5-en.webp)

After clicking on **Setup Fido2 access** in the mail, Fido2 is configured.
