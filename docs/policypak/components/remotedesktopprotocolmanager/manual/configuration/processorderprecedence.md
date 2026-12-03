---
title: "Understanding Processing Order and Precedence"
description: "Learn how PolicyPak processes collections and policies within a GPO, in numerical order from lowest to highest, on the Computer or User side."
sidebar_position: 10
---

# Understanding Processing Order and Precedence

Within a particular GPO (Computer or User side), the processing order is counted in numerical order.
So, lower-numbered collections attempt to process first, and higher-numbered collections attempt to
process last. Then, within any collection, each policy is processed in numerical order from lowest
to highest.

![using_item_level_targeting_5](/images/policypak/remotedesktopprotocol/itemleveltargeting/using_item_level_targeting_5.webp)

![using_item_level_targeting_6](/images/policypak/remotedesktopprotocol/itemleveltargeting/using_item_level_targeting_6.webp)


