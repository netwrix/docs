---
title: "Stop Agent"
description: "Learn how to stop the Agent on a server in Threat Prevention for troubleshooting, from the Agents interface and credentials prompt to the Completed status."
sidebar_position: 20
---

# Stop Agent

You may want to stop the Agent on a server for any reason, such as troubleshooting.

**Step 1 –** Click **Agents** in the left pane to launch the Agents interface.

![Enter Credentials window](/images/threatprevention/7.5/install/upgrade/entercredentials.webp)

**Step 2 –** Right-click a server/Agent and select **Stop Agent** on the menu.

**Step 3 –** On the Enter Credentials window, enter a username and password with sufficient rights
to connect to the target machine and query information about shares. A local Administrator account
on the target machine should have access to the system shares. Click **OK** after entering the
credentials.

:::note
The wizard doesn't block access to the Administration Console and can be minimized while
actions are in progress. If this wizard is hidden by clicking outside of the dialog box, a flashing
blue link displays on the upper right corner of the interface with the action name displayed. Click the flashing blue link to bring back the focus to the wizard.
:::


**Step 4 –** On the Stop Agent window, the system stops the Agent. One of two status messages
displays:

- Failed – Read the failure messages and close the window. Ensure any error messages are taken care
  of before the next attempt.
- Completed – Indicates that the task is completed

**Step 5 –** When the task is successfully completed, click **Finish** to close the window.

The Agent's status is _Stopped_.
