---
title: "EWSMailbox: SDD Options"
description: "Configure Access Analyzer EWSMailbox sensitive data scan options, including storing discovered sensitive data and limiting stored matches per criteria."
sidebar_position: 50
---

# EWSMailbox: SDD Options

Use the Sensitive data scan options page to configure options for discovering sensitive data. It is
a wizard page for the Sensitive Data category.

The Sensitive Data Discovery Add-on is required to use the sensitive data collection option. See the
[Sensitive Data Discovery Add-On Installation](/docs/accessanalyzer/11.6/install/sensitivedatadiscovery/overview.md)
topic for additional information.

![EWS Mailbox Data Collector Wizard SDD Options page](/images/accessanalyzer/11.6/admin/datacollector/ewsmailbox/sddoptions.webp)

Select the applicable Sensitive data scan options:

- Store discovered sensitive data – Stores discovered sensitive data in the database
- Limit stored matches per criteria to [number] – Limits database storage of matches per criteria
  for discovered sensitive data

    :::note
    This option is only available if **Store discovered sensitive data** is selected.

    :::
