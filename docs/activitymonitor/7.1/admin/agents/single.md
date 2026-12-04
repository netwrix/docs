---
title: "Single Activity Agent Deployment"
description: "Deploy a single activity agent in Activity Monitor: set the server name, port, credentials, and install path, then choose Windows agent settings."
sidebar_position: 10
---

# Single Activity Agent Deployment

Before deploying the activity agent, ensure all
[Activity Agent Server Requirements](/docs/activitymonitor/7.1/requirements/activityagent/activityagent.md)
have been met, including those for NAS devices when applicable.

:::note
These steps are specific to deploying activity agents for monitoring supported target
environments.
:::


**Step 1 –** On the Agents tab, click Add agent to open the Add New Agents window.

![Install New Agent window](/images/activitymonitor/7.1/install/agent/installnew.webp)

**Step 2 –** On the Install new agent page, enter the Server name (name or IP Address) to deploy to
a single server. Leave the field blank to deploy the agent on the local server. Click Next.

![Specify Agent Port page](/images/activitymonitor/7.1/install/agent/portdefault.webp)

**Step 3 –** On the Specify Port page, specify the port that should be used by the new agent. The
default port is 4498. Click **Next**.

![Credentials to Connect to the Servers page](/images/activitymonitor/7.1/install/agent/credentials.webp)

**Step 4 –** On the Credentials To Connect To The Servers page, select ether Windows or Linux file
monitoring. Then, enter the **User name** and **Password** to connect to the API Server.

![Test Account Connection](/images/activitymonitor/7.1/admin/agents/add/testaccountconnection.webp)

**Step 5 –** Click **Connect** to test the connection. If the connection is successful, click
**Next**. If the connection is unsuccessful, see the status message that appears for information on
the failed connection and correct the error to proceed.

![agentinstalllocation](/images/activitymonitor/7.1/admin/agents/add/agentinstalllocation.webp)

**Step 6 –** On the Agent Install location page, specify the **Agent installation path**. The
default path is `C:\Program Files\Netwrix\Activity Monitor\Agent`. Click **Next**.

![Enable Windows File Activity Monitoring page](/images/activitymonitor/7.1/admin/agents/add/enablewindowsfileactivitymonitoring.webp)

**Step 7 –** On the Windows Agent Settings window, configure the following options:

- Windows Activity Monitoring — Check the Add Windows file activity monitoring after installation
  checkbox to enable monitoring all file system activity on the targeted Windows server after
  installation. Alternatively, the Windows monitoring can be enabled later on the Monitored Hosts
  page.
- Management Group — By default, the agent only accepts commands from members from the
  BUILTIN\Administrators group. Use the Management group setting to let less privileged accounts manage the agent. Remember that an administrator account must be used to install,
  upgrade or uninstall an agent. The value must be a domain or local security group entered in the
  DOMAIN\groupname format.

**Step 8 –** Click Finish. The Add New Agents window closes, and the activity agent is deployed to
and installed on the target host.

During the installation process of the agent, the status will display Installing. If there are any
errors, the Activity Monitor stops the installation and lists the errors in the Agent messages box.

![consolewithagent](/images/activitymonitor/7.1/install/agent/consolewithagent.webp)

When the activity agent installation is complete, the status changes to **Installed** and the
activity agent version populates. The next step is to add hosts to be monitored. See the
[Monitored Hosts Tab](/docs/activitymonitor/7.1/admin/monitoredhosts/overview.md)
topic for additional information.
