---
title: "Nutanix Ports"
description: "Open a Nutanix port for inbound connections in Windows Firewall and see the TCP 9898 port Netwrix Auditor needs to monitor Nutanix Files."
sidebar_position: 10
---

# Nutanix Ports

To open a Nutanix port for inbound connections:

1. On a target computer, navigate to **Start** > **Control Panel** and select **Windows Firewall**.
2. In the Help Protect your computer with Windows Firewall page, click **Advanced settings** on the
   left.
3. In the Windows Firewall with Advanced Security dialog, select **Inbound Rules** on the left.
4. Click **New Rule**. In the New Inbound Rule wizard, complete the steps described in the following
   table.

| Option              | Setting                                                                                                  |
| ------------------- | -------------------------------------------------------------------------------------------------------- |
| Rule Type           | Port                                                                                                     |
| Protocols and Ports | - Does this rule applies to TCP or UDP—Select TCP - Specific local ports—Type required port, e.g., 9898. |
| Action              | Select Allow the connection                                                                              |
| Profile             | Applies to Domain                                                                                        |
| Rule name           | Rule name, for example Nutanix Files inbound rule.                                                       |

When you add the first item (_Nutanix SMB shares_) to the Nutanix monitoring plan, the wizard
suggests port **9898**. For each additional _Nutanix SMB shares_ item, specify a different TCP port
and open it for inbound connections following the same procedure.

### Protocols and Ports Required for Monitoring Nutanix Files

Review a full list of protocols and ports required for Netwrix Auditor for Nutanix Files.

- Allow outbound connections from the dynamic (1024 - 65535) local port on the computer where
  Netwrix Auditor Server resides.
- Allow outbound connections to the remote ports on the computer where Netwrix Auditor Server
  resides.

Tip for reading the table: For example, on the computer where Netwrix Auditor Server resides
(source), allow outbound connections to remote 9898 TCP port.

| Port | Protocol | Source                          | Target                 | Purpose                               |
| ---- | -------- | ------------------------------- | ---------------------- | ------------------------------------- |
| 9898 | TCP      | Monitored Nutanix Files devices | Netwrix Auditor Server | Getting events from monitored devices |

**NOTE:** You need to open the 9898 TCP port for inbound connections manually.

Later, you can specify any custom TCP port when editing your Nutanix Files monitoring plan. See the
[File Servers](/docs/auditor/10.9/configuration/monitoring-plans/fileservers/overview.md) (Nutanix section) for more
information.
