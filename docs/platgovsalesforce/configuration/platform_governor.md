---
title: "Platform Governor Status"
description: "View live Salesforce Governor Limit usage in Strongpoint for Salesforce and set the threshold that reschedules executions to the next day."
sidebar_position: 90
---

# Platform Governor Status

This is a live status update of the usage of the Salesforce Governor Limit. Access it from **Netwrix
Dashboard** > **Settings** > **Platform Governor Status**.

When Strongpoint for Salesforce reaches the threshold, the system reschedules executions for the
next day so the organization limit isn't reached.

![governor](/images/platgovsalesforce/installing_strongpoint/governor.webp)

## Set a Threshold

You can set or edit the organization limits through the Setup menu.

1. Open **Setup** > **Custom Code** > **Custom Settings**
2. Click **Manage** next to **Strongpoint General Config CS**
3. Click **Edit** next to **Strongpoint Apex Method Daily**
4. Change the **Value Number** as needed.
5. Click **Save**
