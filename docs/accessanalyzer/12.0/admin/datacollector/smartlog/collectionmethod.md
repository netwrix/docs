---
title: "SMARTLog: Collection Method"
description: "Choose how the Access Analyzer SMARTLog data collector collects events: network query, server side applet, or local log copy."
sidebar_position: 60
---

# SMARTLog: Collection Method

Use the Collection Method page to select the collection method the data collector uses. This
wizard page applies to all log types.

![SMART Log DC Wizard Collection Method page](/images/accessanalyzer/12.0/admin/datacollector/smartlog/collectionmethod.webp)

Select the collection method from the following options to set how the collection routine collects
data from the target.

- Using network query – Connects to the target log over the network via RPC and reads events
- Using server side applet – Deploys a remote executable to the target host and then runs as a
  process on the target host. It connects to the log, retrieves information, and returns it to the
  Access Analyzer Console.

    :::note
    You can't use the applet to target the local host.
    :::


- Copy the log locally and process (Not available for all query scenarios) – Extract events from an
  offline log by moving the log to the Access Analyzer Console and processing it on the local
  host instead of the target host. To use this option, the log type selected for the query
  must be **Windows Event Log (Archived)**.

The Applet Options section is only visible when you select the **Using server side applet**
collection method.

- Connection retries count – The number of times to retry a failed connection. The default is 15.
- Retry delay (ms) – The time between retries of a failed connection. The default is 5000
  milliseconds (5 seconds).
