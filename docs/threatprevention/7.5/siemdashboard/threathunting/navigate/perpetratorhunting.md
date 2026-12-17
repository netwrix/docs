---
title: "Perpetrator Hunting"
description: "Use Perpetrator Hunting in Threat Prevention to search a user's last ten authentications, last twenty Active Directory changes, and File System events."
sidebar_position: 10
---

# Perpetrator Hunting

The Perpetrator Hunting option uses the Perpetrator Name field to determine which user is targeted
when searching for threats. Wildcard characters (%) are allowed.

The Perpetrator Hunting option contains the following cards:

![Perpetrator Hunting](/images/threatprevention/7.5/siemdashboard/splunk/threathunting/dashboard/perpetratorhunting.webp)

- Status of Last Ten Authentications – Shows the status of the last ten authentications recorded in
  the specified timeframe. The values are either Successful, Failed, or Blocked.
- Last Ten Authentications –Shows the details of the last ten authentications recorded in the
  specified timeframe
- Last Twenty Active Directory Changes – Shows the last twenty Active Directory changes recorded in
  the specified timeframe
- Last Twenty File System Events – Shows the last twenty File System events recorded in the
  specified timeframe

The specified timeframe is set by default to _All Time_.
