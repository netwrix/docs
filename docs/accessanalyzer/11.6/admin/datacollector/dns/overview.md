---
title: "DNS Data Collector"
description: "Learn how the Access Analyzer DNS Data Collector gathers DNS configuration and records, plus its RPC protocol, ports, permissions, and wizard pages."
sidebar_position: 110
---

# DNS Data Collector

The DNS Data Collector provides information regarding DNS configuration and records. It is available
with the Active Directory Solution. Both this data collector and the solution are available with a
special Enterprise Auditor license.

**Protocols**

- RPC

**Ports**

- TCP 135
- Randomly allocated high TCP ports

**Permissions**

- Member of the Domain Administrators group

## DNS Query Configuration

Configure the DNS Data Collector through the Domain Name System Data Collector Wizard, which
contains the following wizard pages:

- Welcome
- [DNS: Category](/docs/accessanalyzer/11.6/admin/datacollector/dns/category.md)
- [DNS: Results](/docs/accessanalyzer/11.6/admin/datacollector/dns/results.md)
- [DNS: Summary](/docs/accessanalyzer/11.6/admin/datacollector/dns/summary.md)

![Domain Name System Data Collector Wizard Welcome page](/images/accessanalyzer/11.6/admin/datacollector/dns/welcome.webp)

To hide the Welcome page, select the Don't display this page the next time checkbox while the
wizard is open, and save the configuration settings.
