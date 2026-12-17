---
title: "Microsoft Entra ID Ports"
description: "Review the protocols and ports Netwrix Auditor for Microsoft Entra ID needs, including outbound TCP/UDP ports 80 and 443 from the Netwrix Auditor Server."
sidebar_position: 10
---

# Microsoft Entra ID Ports

Review a full list of protocols and ports required for Netwrix Auditor for Microsoft Entra ID
(formerly Azure AD).

- Allow outbound connections from the dynamic (1024 - 65535) local port on the computer where
  Netwrix Auditor Server resides.
- Allow outbound connections to the remote ports on the computer where Netwrix Auditor Server
  resides.

Tip for reading the table: For example, on the computer where Netwrix Auditor Server resides
(source), allow outbound connections to remote 80 TCP port.

| Port | Protocol | Source                 | Target                                                                                                                                                                                                                                                     | Purpose                                               |
| ---- | -------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| 80   | TCP/UDP  | Netwrix Auditor Server | For a full list of Microsoft Entra ID URLs, see Microsoft support article: [Office 365 URLs and IP address ranges](https://support.office.com/en-us/article/Office-365-URLs-and-IP-address-ranges-8548a211-3fe7-47cb-abb1-355ea5aa88a2) | login.windows.net graph.windows.net manage.office.com |
| 443  | TCP/UDP  | Netwrix Auditor Server | For a full list of Microsoft Entra ID URLs, see Microsoft support article: [Office 365 URLs and IP address ranges](https://support.office.com/en-us/article/Office-365-URLs-and-IP-address-ranges-8548a211-3fe7-47cb-abb1-355ea5aa88a2) | login.windows.net graph.windows.net manage.office.com |
