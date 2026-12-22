---
title: "Exchange Online Ports"
description: "Review the protocols and ports that Netwrix Auditor for Office 365 needs for Exchange Online, including outbound TCP 80 and 443 from Netwrix Auditor Server."
sidebar_position: 10
---

# Exchange Online Ports

Review a full list of protocols and ports required for Netwrix Auditor for Office 365.

- Allow outbound connections from the dynamic (1024 - 65535) local port on the computer where
  Netwrix Auditor Server resides.
- Allow outbound connections to the remote ports on the computer where Netwrix Auditor Server
  resides.

Tip for reading the table: For example, on the computer where Netwrix Auditor Server resides
(source), allow outbound connections to remote 80 TCP port.

| Port            | Protocol | Source                 | Target                                                                                                                                                                                                                                             | Purpose                                                   |
| --------------- | -------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Exchange Online |          |                        |                                                                                                                                                                                                                                                    |                                                           |
| 80              | TCP      | Netwrix Auditor Server | For a full list of Office 365 URLs, see the Microsoft support article: [Office 365 URLs and IP address ranges](https://support.office.com/en-us/article/Office-365-URLs-and-IP-address-ranges-8548a211-3fe7-47cb-abb1-355ea5aa88a2) | outlook.office365.com graph.windows.net manage.office.com |
| 443             | TCP      | Netwrix Auditor Server | For a full list of Office 365 URLs, see the Microsoft support article: [Office 365 URLs and IP address ranges](https://support.office.com/en-us/article/Office-365-URLs-and-IP-address-ranges-8548a211-3fe7-47cb-abb1-355ea5aa88a2) | outlook.office365.com graph.windows.net manage.office.com |
