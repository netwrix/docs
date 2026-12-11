---
title: "SMARTLog Data Collector"
description: "Learn how the Access Analyzer SMARTLog Data Collector searches Windows Event Logs and Exchange IIS logs, plus its protocols, ports, and permissions."
sidebar_position: 350
---

# SMARTLog Data Collector

The SMARTLog Data Collector provides search and extraction of details from Windows Event Logs
(online or offline) and Microsoft Exchange Internet Information Server (IIS) logs.

The SMARTLog Data Collector is a core component of Access Analyzer, but the Active Directory
Solution, Exchange Solution, SQL Solution, and Windows Solution preconfigure it.
While the data collector is available with all Access Analyzer license options, these solutions are
only available with a special Access Analyzer licenses. See following sections for additional
information:

- [Active Directory Solution](/docs/accessanalyzer/12.0/solutions/activedirectory/overview.md)
- [Exchange Solution](/docs/accessanalyzer/12.0/solutions/exchange/overview.md)
- [SQL Job Group](/docs/accessanalyzer/12.0/solutions/databases/sql/overview.md)
- [Windows Solution](/docs/accessanalyzer/12.0/solutions/windows/overview.md)

**Protocols**

- Log
- Remote Event
- RPC
- NTLM (server-side applet only)

**Ports**

- TCP 135
- TCP 445
- Randomly allocated high TCP ports

**Permissions**

- Member of the Domain Administrators group (if targeting domain controllers)
- Member of the local Administrators group

See the
[Exchange Remote Connections Permissions](/docs/accessanalyzer/12.0/solutions/exchange/requirements/support/remoteconnections.md)
topic for additional information related to permissions required for targeting Exchange servers.

## SMARTLog Query Configuration

You configure the SMARTLog Data Collector through the SMART Log DC Wizard, which contains the
following wizard pages:

- Welcome
- [SMARTLog: Log Type](/docs/accessanalyzer/12.0/admin/datacollector/smartlog/logtype.md)
- [SMARTLog: Sample Host](/docs/accessanalyzer/12.0/admin/datacollector/smartlog/samplehost.md)
- [SMARTLog: Target Log](/docs/accessanalyzer/12.0/admin/datacollector/smartlog/targetlog/targetlog.md)
- [SMARTLog: Results](/docs/accessanalyzer/12.0/admin/datacollector/smartlog/results.md)
- [SMARTLog: Criteria](/docs/accessanalyzer/12.0/admin/datacollector/smartlog/criteria.md)
- [SMARTLog: Collection Method](/docs/accessanalyzer/12.0/admin/datacollector/smartlog/collectionmethod.md)
- [SMARTLog: Log State](/docs/accessanalyzer/12.0/admin/datacollector/smartlog/logstate.md)
- [SMARTLog: Event Log Options](/docs/accessanalyzer/12.0/admin/datacollector/smartlog/eventlogoptions.md)
- [SMARTLog: Summary](/docs/accessanalyzer/12.0/admin/datacollector/smartlog/summary.md)

![SMART Log DC Wizard Welcome page](/images/accessanalyzer/12.0/admin/datacollector/smartlog/welcome.webp)

There are no configurable settings on the Welcome page. Click **Next** to proceed to the Log Type
page.
