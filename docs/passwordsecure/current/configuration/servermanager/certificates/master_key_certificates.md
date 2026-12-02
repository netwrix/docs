---
title: "Master Key certificates"
description: "Password Secure creates a Master Key certificate for Active Directory Masterkey mode; move it along with the database when changing servers."
sidebar_position: 30
---

# Master Key certificates

#### Master Key certificate overview

If Active Directory is accessed via
[Masterkey mode](/docs/passwordsecure/current/configuration/advancedview/clientmodule/organisationalstructure/directoryservices/activedirectorylink/masterkey_mode.md),
a certificate will be created. This has the name

Active Directory: Domain:

![installation_with_parameters_208](/images/passwordsecure/9.2/configuration/server_manager/certificates/installation_with_parameters_208.webp)

:::note
The Master Key certificate can't be replaced by your own certificate.
:::

:::note
The certificates for Master Key mode have an expiry date. However, this isn't checked. The
certificate thus doesn't need to be renewed.
:::

**CAUTION:** If the database is being moved to another server, it is essential that the Master Key
certificate is also transferred.

#### Exporting and importing the certificate

The section certificates explains how to back up the certificate and link it again.
