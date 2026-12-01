---
title: "Configure Core Audit for Qumulo File Servers"
description: "Set up Qumulo file servers for auditing in Netwrix Auditor by connecting to Active Directory or LDAP and entering the Remote Syslog Address and port number."
sidebar_position: 20
---

# Configure Core Audit for Qumulo File Servers

To configure your Qumulo file servers for auditing, you need to connect your device to Active
Directory or LDAP (local names are supported) and then configure Remote Syslog Address and port
number via Web UI.

To configure Core Audit for Qumulo file servers

1. Log in to the Web UI.
2. Navigate to Cluster and click Audit.
3. Under the Configuration, provide the following:

    - Remote Syslog Address – Provide the IP address or hostname of the computer that listens for
      Syslog messages. It should be a third-party Syslog forward service or the machine where
      Netwrix Auditor is installed.
    - Port Number – use the default value (_514_).

    ![qumulo_web_ui](/images/auditor/10.7/configuration/fileservers/qumulo/qumulo_web_ui.webp)

When you see the green line “_Connected_”, the environment is ready.

See the Qumulo how-to article
[Qumulo Core Audit Logging](https://care.qumulo.com/hc/en-us/articles/360021454193-Qumulo-Core-Audit-Logging)
for detailed information about the Qumulo Web UI.
