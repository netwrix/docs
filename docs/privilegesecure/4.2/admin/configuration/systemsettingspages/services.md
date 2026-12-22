---
title: "Services Page"
description: "Use the Netwrix Privilege Secure Services page to set the NPS Rest URL, register services on the Web Service host, and fix services showing offline."
sidebar_position: 70
---

# Services Page

The Services page is accessible from the Navigation pane under Configuration > System Settings.
Configure and register services on the Web Service host.

After a website certificate is installed in IIS, update the Netwrix Privilege
Secure web services to ensure they are calling the correct URL. If the Web Services are set to the
wrong address, the services shows offline in the Services Node area.

![Service Settings page](/images/privilegesecure/4.2/accessmanagement/admin/configuration/page/servicessettingspage.webp)

:::note
ensure that the web certificate is updated in IIS before setting a new value in
Netwrix Privilege Secure. ensure the Binding Hostname in IIS, the certificate
Subject, and the NPS Rest URL value in the Services page exactly match.
:::

The Services Settings page has the following features:

- NPS Rest URL — The full qualified domain name (FQDN) of the new IIS web certificate
- Ignore HTTPS Certificate Errors — When checked, the console ignores any HTTPS certificate
errors (not recommended for production environments)
- Register Services — Applies the new URL value to the Netwrix Privilege Secure web services and
re-registers them
- Save button (only visible when editing) — Saves changes
- Cancel button (only visible when editing) — Discards changes
