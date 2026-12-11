---
title: "NetApp Tab"
description: "Change the NetApp device settings in Activity Monitor, including the protocol, the connection to NetApp, and the trusted server certificate options for HTTPS."
sidebar_position: 100
---

# NetApp Tab

The NetApp tab on a host’s Properties window lets you modify the settings you entered when you added the NetApp host to the monitored hosts/services table.

![Host Properties NetApp Tab](/images/activitymonitor/9.0/admin/monitoredhosts/properties/netapptab.webp)

Modify the targeted NetApp device by specifying a NetApp device to be monitored for activity and
credentials to access it with the Data ONTAP API.

- Protocol – Select from the following options in the dropdown list:
    - Auto Detect
    - HTTPS
    - HTTPS, ignore certificate errors
    - HTTP
- Connect – Click to connect using the selected protocol and validate the connection with NetApp

![Trusted Server Certificate popup window](/images/activitymonitor/9.0/admin/monitoredhosts/add/trustedservercertificate.webp)-
HTTPS Options – Opens the Trusted server certificate window to customize the certificate
verification during a TLS session

- Import – Click to browse for a trusted server certificate
- Remove – Click to remove the selected trusted server certificate
- Enable hostname verification – Select this checkbox to ensure that the host name the product
  connects and matches the name in the certificate (CN name)
- Click **OK** to close the window and save the modifications.
