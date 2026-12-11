---
title: "Maintenance and Troubleshooting"
description: "Find where the Auditor add-on logs operations, how to set LogLevel in Settings.xml, and what to check if you can't see collected data."
sidebar_position: 50
---

# Maintenance and Troubleshooting

The Add-On operations are logged into the **SyslogService.txt** file. This file is located in the
same folder as **SyslogService.exe.**

To change the add-on logging level, use the **LogLevel** parameter in the **Settings.xml** file.

- Before the first run, set this parameter to `debug`. This makes it easier to track operations and
  troubleshoot problems.
- After that, reset this parameter to `error` to prevent uncontrolled log growth.

If you can't see collected data in Auditor, check the following:

1. In Auditor settings, go to the **Integrations** section and ensure the **Leverage Integration
   API** is switched to **ON**. Check the communication port number – default is **9699**.
2. If you configured a dedicated monitoring plan, ensure data source monitoring is enabled.
3. Verify the parameters you provided in **Settings.xml** and **dbparam.ini**.
