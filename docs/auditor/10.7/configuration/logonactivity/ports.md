---
title: "Logon Activity Ports"
description: "Review the protocols and ports Netwrix Auditor needs for Logon Activity monitoring, and configure Windows Firewall inbound rules on domain controllers."
sidebar_position: 10
---

# Logon Activity Ports

Review a full list of protocols and ports required for monitoring Logon Activity.

- Allow outbound connections from the dynamic (ephemeral) local ports on the computer where
  Netwrix Auditor Server resides.
- Allow outbound connections to remote ports on the source and inbound connections to local ports on
  the target.

Tip for reading the table: For example, on the computer where Netwrix Auditor Server resides
(source), allow outbound connections to remote 389 TCP port. On domain controllers in your domain
(target), allow inbound connections to local 389 TCP port.

| Port                       | Protocol | Source                 | Target             | Purpose                                                                 |
| -------------------------- | -------- | ---------------------- | ------------------ | ----------------------------------------------------------------------- |
| 389                        | TCP      | Netwrix Auditor Server | Domain controllers | LDAP DC query Account resolve (with LDAP packet encryption enabled)     |
| 53                         | TCP      | Netwrix Auditor Server | DNS Server         | DNS Client                                                              |
| 135 + dynamic RPC ports (default 49152–65535). See [Restrict the dynamic port range](#restrict-the-dynamic-port-range) | TCP      | Netwrix Auditor Server | Domain controllers | Windows Management Instrumentation Firewall configuration               |
| 135                        | TCP      | Netwrix Auditor Server | Domain controllers | Service Control Manager Remote Protocol (RPC) Core Service installation |
| 137 through 139            | UDP      | Netwrix Auditor Server | Domain controllers | Service Control Manager Remote Protocol (RPC) Core Service installation |
| 445                        | TCP      | Netwrix Auditor Server | Domain controllers | SMB 2.0/3.0                                                             |

## Configure Windows Firewall Inbound Connection Rules

For successful data collection, Netwrix Auditor may have to create inbound Firewall rules. If you do
not enable the Network traffic compression option, the product will try creating these rules
automatically and will notify you it fails to do so. In this case, you have to configure Windows
Firewall inbound rules manually.

**Step 1 –** On every domain controller, navigate to **Start → Control Panel** and select **Windows
Firewall**.

**Step 2 –** In the **Help Protect your computer with Windows Firewall** page, click **Advanced
settings** on the left.

**Step 3 –** In the Windows Firewall with Advanced Security dialog, select Inbound Rules on the
left.

![manualconfig_nla_inbound_connections2016](/images/1secure/configuration/logonactivity/manualconfig_nla_inbound_connections2016.webp)

**Step 4 –** Enable the following inbound connection rules:

- Remote Event Log Management (NP-In)
- Remote Event Log Management (RPC)
- Remote Event Log Management (RPC-EPMAP)

## Restrict the dynamic port range

The dynamic ports in the table are Windows RPC (DCOM/WMI and Event Log) ports. Netwrix Auditor does
not choose them: the RPC Endpoint Mapper (port 135) on the target computer hands out a free port
from the Windows RPC dynamic range, which is `49152–65535` by default on Windows Server 2008 and
later (`1025–5000` on earlier versions). If your security policy doesn't allow such a range, you can
restrict it on the target computers by using the Windows registry. You don't need to change any Netwrix Auditor
settings.

1. Open `regedit` and navigate to `HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Rpc\Internet` (create the
   key if it is missing).
2. Set the following values:

   | Value name | Type | Example data |
   | ---------- | ---- | ------------ |
   | `Ports` | `REG_MULTI_SZ` | `49152-49200` (the range you need) |
   | `PortsInternetAvailable` | `REG_SZ` | `Y` |
   | `UseInternetPorts` | `REG_SZ` | `Y` |

3. Restart the computer, and allow TCP port 135 and the restricted range in the firewall.

This setting affects all RPC-based services on the computer (such as DCOM and WMI), not only
Netwrix Auditor. Size the range for all concurrent RPC listeners. 20–50 ports are typically enough
for Netwrix Auditor alone. For details, see the Microsoft article
[KB929851](https://support.microsoft.com/kb/929851).
