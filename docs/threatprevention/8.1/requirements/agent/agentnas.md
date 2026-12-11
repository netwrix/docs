---
title: "NAS Device Support"
description: "Learn how Threat Prevention supports NAS devices through Activity Monitor proxy servers, and see the supported Windows Server versions and NAS platforms."
sidebar_position: 10
---

# NAS Device Support

For Network-Attached Storage (NAS) device support, you don't deploy the Threat Prevention Agent on
the NAS device. Instead, Threat Prevention employs Activity Monitor, which deploys its own activity
agents to Windows servers acting as proxy servers for NAS activity monitoring. You must install the
Threat Prevention Agent on the Windows server where the Activity Monitor’s Activity Agent resides.

The Activity Monitor Activity Agent configuration dictates what file system activity it
monitors. The Activity Agent writes activity log files on the proxy server. The Agent monitors the
activity log files as the Activity Agent writes the data and sends events to the Threat Prevention
event database according to the enabled policy configuration.

Supported Platforms for Netwrix Activity Monitor Agent & Agent Deployment

- Windows Server 2025
- Windows Server 2022
- Windows Server 2019
- Windows Server 2016

See the
[Netwrix Activity Monitor Documentation](https://helpcenter.netwrix.com/category/activitymonitor)
for additional information.

**Dell Celerra® & VNX**

- Celerra 6.0+
- VNX 7.1
- VNX 8.1

**Dell Isilon/PowerScale**

- 7.0+

**Dell Unity**

Hitachi

- 11.2+

**Nasuni Edge Appliances**

- 8.0+

**NetApp Data ONTAP**

- 7-Mode 7.3+
- Cluster-Mode 8.2+

**Panzura**
