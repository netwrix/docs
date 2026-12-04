---
title: "Additional Properties Tab"
description: "Edit the Additional Properties tab in Activity Monitor to customize the reported hostname and add comments that appear in the Monitored Hosts & Services table."
sidebar_position: 20
---

# Additional Properties Tab

The Additional Properties tab on an output Properties window is where comments and displayed host
name can be modified. The system initially configures these settings when you add the output.

Select an output from the Monitored Hosts & Services tab and click **Edit** to open the output Properties
window.

![Additional Properties](/images/activitymonitor/9.0/admin/outputs/additionalpropertiestab.webp)

The options are:

- Report hostname as – Enter a value here to customize the hostname in the activity log outputs
  for the event
- Comment – Your entry appears in the Comments column in the Monitored Hosts & Services tab
  table.

Often, the Additional Properties Tab indicates the purpose of the output, e.g. for Netwrix
Access Analyzer . This can be useful if using multiple outputs with
different configurations for different purposes. For example, a SharePoint site could be added as a
host and configured for Netwrix Access Analyzer data collection. It
can be added again with different monitoring options and be configured for SIEM notification.

Click **OK** to commit the modifications. Click **Cancel** to discard the modifications. The output
Properties window closes.

**Integration with Netwrix Threat Prevention for NAS Monitoring**

If a Threat Prevention Agent has been deployed to the same Windows proxy server where and activity
agent is deployed to monitor NAS devices, then the **Comment** column in the monitored hosts/services table
identifies the host as being “Managed by Threat Prevention”, and that ‘monitored host’ configuration
isn't editable through the Activity Monitor Console. Simply add the host again for other outputs.
