---
title: "Database certificates"
description: "Learn what the psrDatabaseKey database certificate does in Password Secure, when it secures password transfer, and why it must move with the database."
sidebar_position: 20
---

# Database certificates

## Database certificate overview

A unique certificate is created for each database. This has the name **psrDatabaseKey**:

![installation_with_parameters_207](/images/passwordsecure/9.1/configuration/server_manager/certificates/installation_with_parameters_207.webp)

The database certificate **doesn't encrypt the database.** Rather, it's used for the encrypted
transfer of passwords from the client to the server in the following cases:

- Creation of a WebViewer via a task
- Creation of an AD profile protected by a master key
- Login of users imported from AD in Master Key mode

:::note
The database certificate can't be replaced by your own certificate.
:::

:::note
The expiry date for the database certificate isn't checked. The certificate thus doesn't need to be renewed.
:::

:::warning
If the database is being moved to another server, it's essential that the certificate
is also transferred.
:::

#### Exporting and importing the certificate

The section
[Certificates](/docs/passwordsecure/9.1/configuration/servermanager/certificates/certificates.md)
explains how to back up the certificate and link it again.

