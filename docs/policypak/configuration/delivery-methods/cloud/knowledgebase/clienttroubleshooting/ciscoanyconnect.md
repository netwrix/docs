---
title: "I'm using Cisco Anyconnect and all the computers I register via PolicyPak Cloud are being overwritten. Why is this and what can I do?"
description: "Learn why Cisco AnyConnect gives every computer the same MAC address, causing Netwrix PolicyPak Cloud to overwrite records, and how to match on UUID only."
sidebar_position: 100
---

# I'm using Cisco Anyconnect and all the computers I register via PolicyPak Cloud are being overwritten. Why is this and what can I do?

When you use Cisco AnyConnect, the same MAC address is used for all the computers you register
Specifically it will use (00-05-9A-3C-7A-00).
 ([https://forum.networklessons.com/t/cisco-asa-anyconnect-remote-access-vpn/833/41?page=3](https://forum.networklessons.com/t/cisco-asa-anyconnect-remote-access-vpn/833/41?page=3) as
you can see in that link.)

The result is that Netwrix PolicyPak Cloud will match the
existing record and overwrite.

The workaround is to use PolicyPak Cloud in Loose to match on UUID only (not MAC) as
seen below.

This is dump MAC as a matching criteria and use only UUID which is somewhat less aggressive.

![817_1_image001_950x578](/images/policypak/troubleshooting/cloud/integration/817_1_image001_950x578.webp)


