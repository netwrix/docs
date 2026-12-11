---
title: "Integration with Other Netwrix Products"
description: "Learn which Netwrix products can send file system, Active Directory, and sensitive data to Threat Manager, and which need an app token."
sidebar_position: 35
---

# Integration with Other Netwrix Products

The following Netwrix products can be configured to send data to Threat Manager:

- [Netwrix Activity Monitor Integration](/docs/threatmanager/3.3/configuration/netwrix/activitymonitor.md) – Activity Monitor can be configured to
  send file system data and/or Active Directory data to Threat Manager.
    - The Active Directory data stream requires a unique App Token to be generated within Threat
      Manager.
- [Netwrix Threat Prevention Integration](/docs/threatmanager/3.3/configuration/netwrix/threatprevention/threatprevention.md) – Threat Prevention can be configured
  to send file system data and/or Active Directory data to Threat Manager.
    - Requires a unique App Token to be generated within Threat Manager.
- [Netwrix Access Analyzer (formerly Enterprise Auditor) Integration](/docs/threatmanager/3.3/configuration/netwrix/accessanalyzer.md) – Access
  Analyzer, formerly Netwrix StealthAUDIT, can be configured to send File System Sensitive Data to
  Threat Manager
    - Requires a unique App Token to be generated within Threat Manager.

Configure the product you want to feed data into the Threat Manager Console. Depending upon the data
source, a Threat Manager app token may need to be generated. See the
[App Tokens Page](/docs/threatmanager/3.3/configuration/integrations/apptoken.md) topic for additional
information.
