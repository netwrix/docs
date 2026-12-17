---
title: "SMARTLog: Log Type"
description: "Select the log the Enterprise Auditor SMARTLog Data Collector processes, such as Windows Event Log or IIS, and see the IIS columns it requires."
sidebar_position: 10
---

# SMARTLog: Log Type

Use the Log Type page to select the log type to process.

![SMART Log DC Wizard Log Type page](/images/accessanalyzer/11.6/admin/datacollector/smartlog/logtype.webp)

The log types are:

- Windows Event Log – Connects to and extract information from any Windows event log made available
  on the target host
- Windows Event Log (Archived) – Extract events from an offline log by moving the log to the
  Enterprise Auditor Console and processing it on the local host instead of the target host
- Internet Information Server Log – An Exchange query that returns information from Outlook Web
  Access IIS logs found on CAS servers

    - Configure the IIS log to generate specific columns so the SMARTLog Data
      Collector can audit them. See the
      [IIS Log Auditing Requirements](#iis-log-auditing-requirements) topic for additional
      information.

- File Change Detection Log – This is a legacy option. Don't select it.

## IIS Log Auditing Requirements

The SMARTLog Data Collector needs the IIS logs to generate the following columns:

- Date (date)
- Time (time)
- ClientIP (c-ip)
- UserName (cs-username)
- UriSteam (cs-uri-stem)
- UriQuery (cs-uri-query)
- Protocol Status (HttpStatus)
- Protocol substatus (HttpSubStatus)
- BytesSent (sc-bytes)
- BytesRecv (cs-bytes)
- UserAgent (cs(User-Agent))
