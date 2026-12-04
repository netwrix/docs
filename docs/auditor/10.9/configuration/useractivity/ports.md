---
title: "User Activity Ports"
description: "Review the protocols and ports Netwrix Auditor needs for User Activity monitoring, including TCP, UDP, and ICMP, between the server and monitored computers."
sidebar_position: 10
---

# User Activity Ports

Review a full list of protocols and ports required for monitoring User Activity.

- Allow outbound connections from the dynamic (ephemeral) local ports on the computer where Netwrix
  Auditor Server resides.
- Allow outbound connections to remote ports on the source and inbound connections to local ports on
  the target.

Tip for reading the table: For example, on any monitored computer (source), allow outbound
connections to remote 9004 TCP port. On the computer where Netwrix Auditor Server resides (target),
allow inbound connections to local 9004 TCP port.

| Port | Protocol | Source | Target | Purpose |
| ---- | -------- | ------ | ------ | ------- |
| 9004 | TCP | Monitored computer | Netwrix Auditor Server | User Activity Core Service registers with Netwrix Auditor Server |
| 9003 | TCP | Netwrix Auditor Server | Monitored computer | Netwrix Auditor Server communicates with User Activity Core Service (configuration, session data and video file transfer) |
| 135 | TCP | Netwrix Auditor Server | Monitored computer | RPC Endpoint Mapper, used by WMI (DCOM) to deploy User Activity Core Service |
| Dynamic RPC ports (default 49152–65535). See [Restrict the dynamic port range](#restrict-the-dynamic-port-range) | TCP | Netwrix Auditor Server | Monitored computer | WMI (DCOM) connections negotiated through the RPC Endpoint Mapper on port 135, used to deploy User Activity Core Service |
| 445 | TCP | Netwrix Auditor Server | Monitored computer | SMB: copies the User Activity Core Service installation package to the `ADMIN$` share, and remote registry access |
| 139 | TCP | Netwrix Auditor Server | Monitored computer | NetBIOS Session Service (SMB over NetBIOS). Required only if SMB over TCP port 445 isn't available |
| 137, 138 | UDP | Netwrix Auditor Server | Monitored computer | NetBIOS Name Service and Datagram Service. Required only if NetBIOS name resolution is used |
| – | ICMP (Echo Request) | Netwrix Auditor Server | Monitored computer | Availability check (ping) of the monitored computer |

## Restrict the dynamic port range

Only WMI uses the dynamic RPC ports, when Netwrix Auditor Server deploys User Activity Core
Service to a monitored computer. Netwrix Auditor doesn't use them for data collection afterwards.
The range isn't a Netwrix Auditor setting: the WMI service on the monitored computer picks a
free port from the Windows RPC dynamic range, which is `49152–65535` by default on Windows Server 2008
and later (`1025–5000` on earlier versions). If your security policy doesn't allow such a range,
use one of the following options.

- **Install User Activity Core Service manually.** If you install the service manually, Netwrix
  Auditor doesn't need to deploy it through WMI, so port 135 and the dynamic range aren't
  required for deployment. See the
  [Install for User Activity Core Service](/docs/auditor/10.9/install/useractivitycoreservice.md)
  topic.
- **Restrict the RPC port range** on the monitored computers by using the Windows registry. You
  don't need to change any Netwrix Auditor settings:

  1. Open `regedit` and navigate to `HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Rpc\Internet`
     (create the key if it is missing).
  2. Set the following values:

     | Value name | Type | Example data |
     | ---------- | ---- | ------------ |
     | `Ports` | `REG_MULTI_SZ` | `49152-49200` (the range you need) |
     | `PortsInternetAvailable` | `REG_SZ` | `Y` |
     | `UseInternetPorts` | `REG_SZ` | `Y` |

  3. Restart the computer, and allow TCP port 135 and the restricted range in the firewall.

  This setting affects all RPC-based services on the computer (such as DCOM and WMI), not only
  Netwrix Auditor. Size the range for all concurrent RPC listeners. 20–50 ports are typically enough
  for Netwrix Auditor alone.

- **Change the Windows dynamic port range.** Alternatively, run
  `netsh int ipv4 set dynamicport tcp start=50000 num=256` in an elevated command prompt. This
  applies to all applications on the computer, and Windows requires a range of at least 255 ports.
- **Restrict the DCOM ports.** Use Component Services (`dcomcnfg`) to limit the ports DCOM uses.
- **Use a fixed WMI port.** Run `winmgmt /standalonehost` on the monitored computer to move WMI to a
  separate host process, then allow inbound TCP port `24158` instead of the dynamic range. Port
  135 is still required.

For details, see the Microsoft articles
[KB929851](https://support.microsoft.com/kb/929851) (default dynamic port range) and
[Setting up a fixed port for WMI](https://learn.microsoft.com/en-us/windows/win32/wmisdk/setting-up-a-fixed-port-for-wmi).
