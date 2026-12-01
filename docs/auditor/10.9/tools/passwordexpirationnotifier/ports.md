---
title: "Password Expiration Notifier Ports"
description: "Review the protocol and port Netwrix Auditor Password Expiration Notifier needs: TCP port 389 for LDAP common queries from the server to domain controllers."
sidebar_position: 10
---

# Password Expiration Notifier Ports

Review a protocol and port required for Netwrix Auditor Password Expiration Notifier.

:::note
Tip for reading the table – On the computer where the Netwrix Auditor server resides (source), allow outbound connections to remote TCP port 389. On domain controllers in your domain (target), allow inbound connections to local TCP port 389.
:::

| Port                         | Protocol | Source                 | Target             | Purpose             |
| ---------------------------- | -------- | ---------------------- | ------------------ | ------------------- |
| Password Expiration Notifier |          |                        |                    |                     |
| 389                          | TCP      | Netwrix Auditor Server | Domain controllers | LDAP Common queries |
