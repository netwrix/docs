---
title: "Single Activity Agent Deployment"
description: "Learn how to deploy a single activity agent to a Windows server in Netwrix Activity Monitor, from setting the port and credentials to finishing the install."
sidebar_position: 10
---

# Single Activity Agent Deployment

Before deploying the activity agent, ensure all
[Activity Agent Server Requirements](/docs/activitymonitor/10.2/requirements/activityagent/activityagent.md) have been met,
including those for NAS devices when applicable. To deploy the activity agent to a
single Windows server:

:::note
These steps are specific to deploying activity agents for monitoring supported target
environments.
:::


**Step 1 –** On the Agents tab, click Add agent to open the Add New Agents window.

![Install New Agent window](/images/activitymonitor/9.0/install/agent/installnew.webp)

**Step 2 –** On the Install new agent page, enter the Server name (name or IP Address) to deploy to
a single server. Leave the field blank to deploy the agent on the local server. Click Next.

![Specify Agent Port page](/images/activitymonitor/9.0/install/agent/portdefault.webp)

**Step 3 –** On the Specify Port page, specify the port that should be used by the new agent. The
default port is 4498. Click **Next**.

![Credentials to Connect to the Servers page](/images/activitymonitor/9.0/install/agent/credentials.webp)

**Step 4 –** On the Credentials To Connect To The Servers page, select either Windows or Linux file
monitoring. Then, enter the **User name** and **Password** to connect to the API Server.

![Test Account Connection](/images/activitymonitor/9.0/admin/agents/add/testaccountconnection.webp)

**Step 5 –** Click **Connect** to test the connection. If the connection is successful, click
**Next**. If the connection is unsuccessful, see the status message that appears for information on
the failed connection and correct the error to proceed.

![agentinstalllocation](/images/activitymonitor/9.0/admin/agents/add/agentinstalllocation.webp)

**Step 6 –** On the Agent Install location page, specify the **Agent installation path**. The
default path is `C:\Program Files\Netwrix\Activity Monitor\Agent`. Click **Next**.

![Enable Windows File Activity Monitoring page](/images/activitymonitor/9.0/admin/agents/add/enablewindowsfileactivitymonitoring.webp)

**Step 7 –** On the Windows Agent Settings window, configure the following options:

- Windows Activity Monitoring — Check the Add Windows file activity monitoring after installation
  checkbox to enable monitoring all file system activity on the targeted Windows server after
  installation. You can also enable Windows monitoring later on the Monitored Hosts & Services
  tab.
- Management Group — By default, the agent only accepts commands from members from the
  BUILTIN\Administrators group. You can configure less privileged accounts to manage the agent with the
  Management group setting. You must use an administrator account to install,
  upgrade, or uninstall an agent. The value must be a domain or local security group entered in the
  DOMAIN\groupname format.

**Step 8 –** Click Finish. The Add New Agents window closes, and Activity Monitor deploys and installs the activity agent on the target host.

During the installation process of the agent, the status will display Installing. If there are any
errors, the Activity Monitor stops the installation and lists the errors in the Agent messages box.

![consolewithagent](/images/activitymonitor/9.0/install/agent/consolewithagent.webp)

When the activity agent installation is complete, the status changes to **Installed** and the
activity agent version populates. The next step is to add hosts to be monitored. See the
[Monitored Hosts & Services Tab](/docs/activitymonitor/10.2/admin/monitoredhosts/overview.md) topic for additional information.
