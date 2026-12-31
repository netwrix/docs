---
title: "RSAT Extension"
description: "Learn how the Identity Recovery RSAT Extension adds rollback and restore options to ADUC, and how to register it on the Recovery Application Server."
sidebar_position: 60
---

# RSAT Extension

The RSAT Extension is a Microsoft Management Console (MMC) snap-in that you can install on domain joined machines. It extends the
Active Directory Users and Computers (ADUC) console with Identity Recovery specific
right-click options for object rollback and recovery. This extension includes a Recycle Bin
for restoring deleted objects. Consider the following:

- The Identity Recovery installation package automatically installs the RSAT Extension on the Recovery Application Server. You must register the local Extension on the server
  to enable the rollback and restore options in ADUC.
- You can manually install the Extension on a remote server where ADUC is installed. The Extension
  connects to the Recovery Application Server using the server name or IP address you provide while
  installing the Extension on the remote machine. See the
  [Install the RSAT Extension](/docs/identityrecovery/3.1/install/installation.md) topic for additional information.

You must register the RSAT Extension on the Recovery Application Server to add the Rollback and
Restore options to the ADUC console.

## Audit History and Activity

When Identity Recovery is integrated with Netwrix Threat Prevention, the RSAT Extension adds the
following options to the right-click menu in ADUC. The options don't appear until you configure the
integration. See the [Netwrix Integrations Page](/docs/identityrecovery/3.1/configuration/integration.md)
topic for additional information.

- Show audit history – Lists the audit events for the selected object. Select one object to use this option.
- Show activity – Lists the events performed by the selected account. Select one object that has a
  security identifier (SID) to use this option. This option doesn't appear for groups.

The audit dialog lists up to 100 events, newest first. Each event shows the following columns:

- Perpetrator – The account that made the change
- Object – The distinguished name of the changed object
- Action – The name of the event
- Event Time – The time Threat Prevention logged the event

To see the full data for an event, select the event and click **Details**.
