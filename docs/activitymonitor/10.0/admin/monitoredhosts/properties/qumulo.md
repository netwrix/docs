---
title: "Qumulo Tab"
description: "Edit a Qumulo host's cluster name, credentials, protocol, and HTTPS certificate options in Activity Monitor host Properties after adding it to monitored hosts."
sidebar_position: 130
---

# Qumulo Tab

The Qumulo tab lets you modify settings after you configure a Qumulo host. Once a
Qumulo host is added to the monitored hosts/services table, the configuration can be edited in the host
Properties.

![Qumulo Host Properties](/images/activitymonitor/9.0/admin/monitoredhosts/properties/qumulohostproperties.webp)

The configurable options are:

- Cluster name – Enter the name of the filer
- Username – Enter the user name for the Qumulo user
- Password – Enter the password for the user name
- Protocol – Select one of the following protocols from the dropdown menu:

    - Auto Detect
    - HTTPS
    - HTTPS, ignore certificate errors

- Connect – Click to connect using the selected protocol and validate the connection with Qumulo

![Trusted Server Certificate popup window](/images/activitymonitor/9.0/admin/monitoredhosts/add/trustedservercertificate.webp)-
HTTPS Options – Opens the Trusted server certificate window to customize the certificate
verification during a TLS session

- Import – Click to browse for a trusted server certificate
- Remove – Click to remove the selected trusted server certificate
- Enable hostname verification – Select this checkbox to ensure that the host name the product
  connects and matches the name in the certificate (CN name)
- Click **OK** to close the window and save the modifications.
