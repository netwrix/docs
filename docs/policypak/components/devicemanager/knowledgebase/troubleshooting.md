---
title: "Troubleshooting"
description: "Troubleshoot PolicyPak Device Manager by checking the Event Log on the endpoint first, then reviewing the text based logs, including ppComputer_Operational.log."
sidebar_position: 50
---

# Troubleshooting

Logging occurs on the endpoint. Use the Event Log first to look for events.

![trouble2](/images/policypak/device/devicemanager/trouble2.webp)

In addition, you can use PolicyPak's text based logs.

You will need admin access to see `c:\ProgramData\PolicyPak\PolicyPak` Device Manager logs.

Each log occurs when different policy triggering events occur. Special log is
ppComputer_Operational.log which explains what's happening in real-time on the machine.

![logging1](/images/policypak/device/devicemanager/logging1.webp)


