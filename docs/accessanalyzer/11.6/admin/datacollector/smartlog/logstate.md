---
title: "SMARTLog: Log State"
description: "Configure the SMARTLog Log State page in Enterprise Auditor to search the log from where the last search left off using the Persist log state option."
sidebar_position: 70
---

# SMARTLog: Log State

Use the Log State page to configure how to search the log. It's a wizard page for all log
types.

![SMART Log DC Wizard Log State page](/images/accessanalyzer/11.6/admin/datacollector/smartlog/logstate.webp)

Select the **Persist log state** checkbox to search the log from where the search last left off.
Enterprise Auditor creates a state file for each host configured in the query. You can view state
files within Enterprise Auditor, and Enterprise Auditor names them by the query GUID. State files
display the record the search last left off on, the event log, and the date of the last entry.
