---
title: "Integration with Other Netwrix Products"
description: "Find out how Activity Monitor, Threat Prevention, and Access Analyzer can send data to Threat Manager, and which integrations need an app token."
sidebar_position: 60
---

# Integration with Other Netwrix Products

The following Netwrix products can be configured to send data to Threat Manager:

- [Netwrix Activity Monitor Integration](/docs/threatmanager/3.0/install/integration/activitymonitor.md) – Activity Monitor can be configured to
  send file system data and/or Active Directory data to Threat Manager.
    - The Active Directory data stream requires a unique app token generated in Threat Manager.
- [Netwrix Threat Prevention Integration](/docs/threatmanager/3.0/install/integration/threatprevention/threatprevention.md) – Threat Prevention can be configured
  to send file system data and/or Active Directory data to Threat Manager.
    - Requires a unique app token generated in Threat Manager.
- [Netwrix Access Analyzer (formerly Enterprise Auditor) Integration](/docs/threatmanager/3.0/install/integration/accessanalyzer.md) – Access
  Analyzer, formerly Netwrix StealthAUDIT, can be configured to send File System Sensitive Data to
  Threat Manager
    - Requires a unique app token generated in Threat Manager.

Configure the product you want to feed data into the Threat Manager Console. Depending on the data
source, generate a Threat Manager app token. See the
[App Tokens Page](/docs/threatmanager/3.0/administration/configuration/integrations/apptoken.md) topic for additional
information.
