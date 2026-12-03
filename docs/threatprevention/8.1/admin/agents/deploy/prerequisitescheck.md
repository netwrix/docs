---
title: "Prerequisites Check Window"
description: "Learn how the Threat Prevention Deploy Agents wizard checks credentials and the .NET Framework version, and what to do when a host shows Success or Failed."
sidebar_position: 30
---

# Prerequisites Check Window

The Deploy Agents wizard's Prerequisites Check window is the third in a sequence of four windows to
deploy the Agent on a computer. On this window, Threat Prevention checks if the provided credentials
successfully allow Agent deployment.

![Deploy Agents wizard – Prerequisites Check page](/images/threatprevention/8.1/admin/agents/deploy/prerequisitescheck.webp)

After the check runs, the status registers as either Success or Failed. Select a host to view the
full message in the box at the bottom of the window.

- Failed – Read the failure message and either click **Back** to provide new credentials or click
  **Finish** to close the window and resolve any error messages before the next
  attempt
- Success – Click **Next** to install the Agent
- If some but not all items fail, you can click **Next** to deploy the Agent on those where access
  verification succeeded

In addition to confirming access, Threat Prevention also verifies that the target machine already
has the minimum .NET Framework version the Agent needs; otherwise the deployment fails.

See the [Installing Window ](/docs/threatprevention/8.1/admin/agents/deploy/installing.md)topic for the next step.
