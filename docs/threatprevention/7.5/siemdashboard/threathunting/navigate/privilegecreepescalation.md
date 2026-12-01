---
title: "Privilege Creep/Escalation"
description: "Use the Privilege Creep/Escalation option in Threat Prevention to search a user's last twenty successful group modification events by Account Name."
sidebar_position: 30
---

# Privilege Creep/Escalation

The Privilege Creep/Escalation option uses the Account Name field to determine which user is
targeted when searching for threats. Wildcard characters (%) are allowed.

The Privilege Creep/Escalation option contains the following cards:

![privilegecreep](/images/threatprevention/7.5/siemdashboard/splunk/threathunting/dashboard/privilegecreep.webp)

- Last Twenty Successful Group Modification Events (Member) – Shows the details of the last twenty
  successful group modification events where the Account Name matches the Affected Object, as
  recorded in the specified timeframe
- Last Twenty Successful Group Modification Events (Perpetrator) – Shows the details of the last
  twenty successful group modification events where the Account Name matches the Perpetrator, as
  recorded in the specified timeframe

The specified timeframe is set by default to _All Time_.
