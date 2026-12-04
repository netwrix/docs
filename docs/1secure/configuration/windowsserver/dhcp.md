---
title: "Adjust DHCP Server Operational Log Settings"
description: "Learn how to set the DHCP Server Operational log size to 4 GB and choose a retention method in Event Viewer so 1Secure can monitor DHCP changes."
sidebar_position: 70
---

# Adjust DHCP Server Operational Log Settings

If you plan to monitor DHCP changes, you may need to adjust your DHCP Server Operational log
settings (size and retention method). Follow the steps in this topic to make those adjustments.

1. On the DHCP server, navigate to Event Viewer.
2. Navigate to Event Viewer tree → Applications and Services Logs → Microsoft → Windows and expand
   the DHCP-Server node.
3. Right-click the Operational log and select Properties.

    ![manual_config_dhcp_log](/images/1secure/configuration/windowsserver/manual_config_dhcp_log.webp)

4. Ensure the **Enable logging** option is selected.
5. Set **Maximum log size** to **4 GB**.
6. Set the retention method to **Overwrite events as needed (oldest events first)**. Click **OK** to
   save the settings and close the dialog.
