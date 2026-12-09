---
title: "Panzura Tab"
description: "Set the agent server port, protect it with a username and password, and list allowed IPv4 or IPv6 hosts to monitor Panzura devices in Activity Monitor."
sidebar_position: 160
---

# Panzura Tab

The Panzura Tab provides features to configure settings for monitoring Panzura devices.

![Agent Properties - Panzura Tab](/images/activitymonitor/9.0/admin/agents/properties/panzuratab.webp)

The available options are:

- Agent server port (TCP) - Enter the agent server port. The default is 4497.
- Users can protect the port with a username and password. The credentials will be configured in
  Panzura

    - User name – Enter a custom user name or click **Generate** to create a random username and
      password
    - Password – Enter a custom password or use the generated password. Click **Copy** to copy the
      user name and password to the clipboard.

- IPv4 or IPv6 allowlist – IP Addresses of the remote hosts, which are allowed to connect to the API
  port, can be whitelisted by entering them in the box. IP Addresses should be entered as separate
  addresses with space, comma (,), semicolon (;), or a multi-line list. Leave the box blank to
  accept connections from any hosts.

Click **OK** to commit the modifications. Click **Cancel** to discard the modifications. The Agent
Properties window closes.
