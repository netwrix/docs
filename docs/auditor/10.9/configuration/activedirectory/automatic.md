---
title: "Active Directory: Automatic Configuration"
description: "Configure Netwrix Auditor to adjust Active Directory audit settings automatically for new or existing monitoring plans during data collection."
sidebar_position: 20
---

# Active Directory: Automatic Configuration

This is a recommended method of applying Active Directory audit settings required by Auditor to
monitor your AD domain. With this approach, the program will check your current audit settings at
each data collection session and adjust them if necessary.

To adjust audit settings automatically, do any of the following:

- When creating a new monitoring plan, at the first step of the wizard select the **Adjust audit
  settings automatically** option. See the
  [Create a New Monitoring Plan](/docs/auditor/10.9/configuration/monitoring-plans/create.md) topic for additional
  information.

![mp_wizard_step1_ad_thumb_0_0](/images/auditor/10.9/configuration/activedirectory/mp_wizard_step1_ad_thumb_0_0.webp)

- For the existing monitoring plan, modify data collection settings for Active Directory data
  source, selecting **Adjust audit settings automatically** option.
  See the [Manage Data Sources](/docs/auditor/10.9/configuration/monitoring-plans/datasources.md) and
  [Active Directory](/docs/auditor/10.9/configuration/monitoring-plans/activedirectory/overview.md) topics for additional
  information.
- For both new and existing monitoring plans, you can click **Launch Audit Configuration Assistant**
  (in the wizard step or in the plan settings, respectively) to launch a special tool that can
  detect current infrastructure settings and adjust them as needed for monitoring. See the
  [Audit Configuration Assistant](/docs/auditor/10.9/tools/auditconfigurationassistant.md) topic for additional
  information.

If Netwrix Auditor detects any conflicts with your current audit settings, it doesn't perform
automatic audit configuration. For a full list of audit settings required for Netwrix Auditor to collect
comprehensive audit data and instructions on how to configure them, refer to the
[Active Directory](/docs/auditor/10.9/configuration/activedirectory/overview.md) topic.

See also:

- [Active Directory](/docs/auditor/10.9/configuration/activedirectory/overview.md)
- [Audit Configuration Assistant](/docs/auditor/10.9/tools/auditconfigurationassistant.md)
- [Active Directory: Manual Configuration](/docs/auditor/10.9/configuration/activedirectory/manual.md)
