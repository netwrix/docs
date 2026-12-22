---
title: "Breaking Changes in 3.4"
description: "Review the changes in Threat Manager 3.4 that alter existing behavior, before you upgrade."
sidebar_position: 5
---

# Breaking Changes in 3.4

This page lists the changes in Threat Manager 3.4 that alter existing behavior. Review each change
before you upgrade, and adjust any alerts, SIEM rules, or playbooks that depend on the old behavior.

## Selecting a certificate in the installer enables TLS for event listeners

The Threat Manager installer includes a **Securing Threat Manager** page where you select a
certificate. Starting in 3.4, selecting a certificate on this page also enables TLS for the Threat
Manager event listeners, not only the web console. Event sources that connect without SSL enabled can no
longer deliver events.

:::danger
If you select a certificate, you must enable SSL on every event source that sends events to Threat
Manager. Connections that don't use SSL are rejected, the connection breaks, and events aren't
forwarded to Threat Manager.
:::

**Action required:** After you upgrade or install with a certificate selected, update the following
connections to Threat Manager to use SSL:

- Netwrix Threat Prevention (NTP) agents
- Netwrix Activity Monitor (NAM) agents
- TCP Syslog agent connections

For the NTP agents, see
[Threat Manager Configuration](/docs/threatmanager/3.4/configuration/netwrix/threatprevention/threatmanagerconfiguration.md)
for the **Enable SSL** option. For the NAM agents, see
[Netwrix Activity Monitor Integration](/docs/threatmanager/3.4/configuration/netwrix/activitymonitor.md).

See [Secure the Threat Manager Console](/docs/threatmanager/3.4/install/secure.md) for the installer
page.

## Audit and Informational threats no longer trigger responses

In earlier versions, a threat triggered its configured email alert, SIEM alert, and playbook at any
threat level. Starting in 3.4, threats at the Audit and Informational levels are quiet. They are
recorded, and you can view them by selecting the level in the Level filter on the
[Threats](/docs/threatmanager/3.4/administration/threats/threats.md) page, but they don't trigger a
response.

A response is triggered only when the threat is at the Low, Medium, or High level. If a threat is
raised from Audit or Informational to Low or higher, the response is triggered as soon as the threat is raised.

**Action required:** If you rely on email alerts, SIEM alerts, or playbooks for threats that are set
to the Audit or Informational level, such as first-time client use, those responses run only after the threat reaches its escalation threshold.
Review these threats and, if you need a response, ask Netwrix Support for guidance.

See [Fine Tune a Threat](/docs/threatmanager/3.4/configuration/threatdetection/threatconfiguration.md)
for the threat levels.

## Audit threats are hidden by default

In earlier versions, Audit threats appeared in the threat timeline like any other threat. Starting in
3.4, Audit threats are hidden from the threat timeline by default. They are also excluded from the
threat counts and the top threats on the dashboards.

Informational threats remain hidden by default, as they were in earlier versions.

To view Audit or Informational threats, select the level in the Level filter on the
[Threats](/docs/threatmanager/3.4/administration/threats/threats.md) page. The Level filter lists
only the levels that have threats in the selected timeframe, with High first.

## Audit and Informational levels now behave differently

The Audit and Informational levels now work in nearly opposite ways. Audit threats are activity
that should be monitored, such as first-time client use or first-time host use, which can be
common events but may also indicate a threat. They can grow into a real threat when enough events
accumulate. Informational threats stay at Informational unless the threat itself raises the level
when it detects specific activity. The following changes apply these rules.

### Informational threats no longer escalate on event count

In earlier versions, threats configured to escalate, including Informational threats, could be raised
to a higher level after they collected a set number of events. Starting in 3.4, Informational
threats don't escalate based on the number of events. An Informational threat is raised only when
the threat detects specific activity that sets a higher level. For example, a threat that is
normally Informational can set a higher level when the activity it detects involves a sensitive
account or group.

### Audit threats now escalate on event count

In earlier versions, Audit threats never escalated based on the number of events. Starting in 3.4,
they do. An Audit threat that collects enough events is raised to Low, and then triggers its
response once.

### Threats with Informational escalation moved to Audit

During the upgrade, Threat Manager moves each threat type that was set to Informational and had
escalation thresholds to the Audit level. The threat type still escalates to the same levels as
before. New threats of these types start at Audit instead of Informational.
