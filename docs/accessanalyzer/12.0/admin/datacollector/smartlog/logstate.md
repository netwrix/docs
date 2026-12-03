---
title: "SMARTLog: Log State"
description: "Use the SMARTLog Log State page in Access Analyzer to search a log from where the last search left off by selecting the Persist log state checkbox."
sidebar_position: 70
---

# SMARTLog: Log State

Use the Log State page to configure how to search the log. It's a wizard page for all log
types.

![SMART Log DC Wizard Log State page](/images/accessanalyzer/12.0/admin/datacollector/smartlog/logstate.webp)

Select the **Persist log state** checkbox to search the log from where the search last left off.
Access Analyzer creates a state file for each host configured in the query. You can view state
files, named by the query GUID, within Access Analyzer. State files display the record the search
last left off on, the event log, and the date of the last entry.
