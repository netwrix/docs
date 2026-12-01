---
title: "Discovery service certificates"
description: "Learn how Password Secure creates a certificate for the discovery service, why it can't be replaced or renewed, and why to transfer it when moving the database."
sidebar_position: 40
---

# Discovery service certificates

## Discovery service certificate overview

If a discovery service is created, a corresponding certificate is also created:

![installation_with_parameters_202](/images/passwordsecure/9.1/configuration/server_manager/certificates/installation_with_parameters_202.webp)

:::note
The discovery service certificate can't be replaced by your own certificate.
:::

:::note
The certificates for the discovery service have an expiry date. However, this isn't checked. The certificate thus doesn't need to be renewed.
:::

:::warning
If the database is being moved to another server, it's **essential that the discovery
service certificate is also transferred.**
:::

#### Exporting and importing the certificate

The section
[Certificates](/docs/passwordsecure/9.1/configuration/servermanager/certificates/certificates.md)explains
how to back up the certificate and link it again.

