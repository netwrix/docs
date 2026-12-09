---
title: "Configure Secure WinRM Connection Window"
description: "Set up a secure WinRM connection for a selected host in Netwrix Privilege Secure by importing, pushing an NPS certificate, or generating a self-signed one."
sidebar_position: 30
---

# Configure Secure WinRM Connection Window

To configure secure WinRM connection for the selected host:

**Step 1 –** Navigate to the Resources page.

**Step 2 –** Select the resources to modify.

**Step 3 –** Click the **WinRM Config** button.

![winrmconfig](/images/privilegesecure/4.2/accessmanagement/admin/policy/window/resources/winrmconfig.webp)

**Step 4 –** Perform the following steps:

- Choose certificate source – Select the source to apply the certificate for the secure WinRm
connection to the host you want resource. The following options are available:

- Import certificate from host;
- Push NPS certificate to host;
- Generate a new self-signed certificate.

- Select a certificate – Provide a certificate thumbprint.

:::note
This option is applicable to the host and NPS certificates. If you selected a new
self-signed certificate option, it is generated automatically and imported to Netwrix Privilege
Secure.
:::


**Step 5 –** Click **Submit**.

Secure WinRM connection has been configured for the selected host.
