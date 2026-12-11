---
title: "ExchangePS: Error Logging"
description: "Set how long Access Analyzer keeps PowerShell logs in the ExchangePS Data Collector Wizard: remove all log files or keep those newer than a set number of days."
sidebar_position: 120
---

# ExchangePS: Error Logging

The Error Logging page is used to configure how long to keep the PowerShell logs. It is a wizard
page for all of the categories.

![ExchangePS Data Collector Wizard Error Logging page](/images/accessanalyzer/11.6/admin/datacollector/exchangeps/errorlogging.webp)

Select from the following options:

- Remove all log files – Removes the PowerShell logs when data collection completes
- Keep log files newer than [number] days – Removes PowerShell logs older than the specified age
  when data collection completes

These log files are stored in the following location on the target host:

**…\STEALTHbits\StealthAUDIT\ExchangePS**
