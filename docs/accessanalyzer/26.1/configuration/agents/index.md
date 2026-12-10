---
title: Agents
description: Agents are the Linux machines that run discovery and classification. Every installation has the System agent, and you can deploy more where needed.
---

An agent is a Linux machine that runs discovery and classification. Every installation has one from the moment setup finishes: the System agent, which runs on the Access Analyzer server itself. Until you deploy more agents, every run happens there.

You can deploy more agents on other Linux hosts. You generate an install command in Access Analyzer and run it on the host. The host then installs the agent software and registers itself in the list. From then on, a source's runs can go to any agent, the System agent included, unless you pin the source to agents with a label. [Deploy an agent](deploy-agent.md) covers the host requirements and the procedure; [Agent labels and source routing](agent-labels.md) explains how a source chooses where to run.

## The System Agent

The System agent always exists, and you can't delete it. The Agents page lists it as **Default Agent** until you rename it. You can rename it and give it labels like any other agent. It shares the server with the rest of Access Analyzer, so heavy runs compete with the server's own services.

A source's **Agent** field has no entry of its own for the System agent. To keep a source on the server, for example a source that only the server can reach, give the System agent a label, and select that label in the source's **Agent** field. See [Agent labels and source routing](agent-labels.md#pin-a-source-to-agents).

## When to Deploy More Agents

The System agent is enough for many installations. Add an agent when:

- The server can't reach a source. An agent placed inside a segmented network or behind a firewall collects from the sources there, so the traffic comes from the agent rather than the server. Pin those sources to the agent's label.
- You want the traffic to stay local. An agent in the same site or region as the data keeps large reads off slow or expensive links.
- Runs compete with the server. A deployed agent takes only discovery and classification work, so the runs it takes no longer slow the server.

## Agents and Upgrades

Deployed agents don't have an upgrade of their own, and you don't run anything on the agent hosts. When you [upgrade Access Analyzer](../../install/upgrade-to-a-new-version.md), the server starts every later run with the new release's connectors, whichever agent the run goes to. The server picks the connector version each time it starts a run, and the agent downloads that version the first time a run needs it.

An upgrade doesn't change the k3s version on the server, so the agents, which run the server's k3s version, still match it afterwards.

## Who Can Manage Agents

Deploying, editing, and deleting agents requires the Admin role. Viewers can open the Agents page and see every agent but can't change anything. Assign roles on the [Users and roles](../../admin/users.md) page.

## The Agents Page

Go to **Configuration > Agents**.

| Column | Meaning |
|---|---|
| **Name / IP** | The agent's name, with its hostname or IP address underneath |
| **Labels** | The `key=value` labels that sources can be pinned to |
| **Health Status** | Whether the agent is reporting normally; see [Health status](#health-status) |
| **Last Heartbeat** | When the agent last reported in to the server; a dash means the agent hasn't reported yet |
| **Last Updated** | When the agent's record last changed |
| **Actions** | **Edit** and **Delete**; **Delete** is unavailable on the System agent |

The list sorts by **Last Updated**, newest first, and you can sort by **Name** and **Health Status** as well. It shows 25 agents per page (you can pick 10, 25, or 50) and refreshes every 60 seconds on its own, pausing while the **Add agent** or **Edit agent** panel is open.

The **Search agents…** field matches an agent's name, a label key, a label value, or a `key:value` pair, so `region:us-east` finds every agent carrying that label. **Clear filters** resets the search. **Add agent** opens the panel that generates an install command.

### Health Status

| Status | Meaning | What to do |
|---|---|---|
| **Healthy** | The agent is connected and reporting to the server | Nothing; runs that go to it run normally |
| **Offline** | The server has stopped hearing from the agent | Check the host and its connection to the server |

The heartbeat is the agent's regular check-in with the server. **Last Heartbeat** shows the time of the most recent one, so a stale value alongside **Offline** tells you roughly when the agent went offline. A run of a source pinned to an offline agent's label waits for an agent with that label to come back online; see [Runs with no matching agent](agent-labels.md#when-no-agent-matches).

Offline agents also surface on the Home page. The **Needs attention** panel counts them ("1 agent is offline.") and its **Check agents** link opens the Agents page.

### Actions

**Edit** lets you change the agent's name and labels, on the System agent too. **Delete** is unavailable on the System agent, where it reads "Hosts the platform and can't be removed". See [Edit an agent](deploy-agent.md#edit-an-agent) and [Remove an agent](deploy-agent.md#remove-an-agent).
