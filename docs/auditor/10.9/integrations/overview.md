---
title: "Integrations & API"
description: "Integrate Netwrix Auditor with SIEM, ITSM, cloud, and security systems through add-ons, and automate it with the Integration API."
sidebar_position: 90
---

# Integrations & API

Connect Netwrix Auditor to the other systems in your environment, and automate it through its
REST API. Two kinds of connection are available:

- **Add-ons** extend Auditor with the applications and platforms it doesn't monitor on its own.
  Some add-ons pull activity from a system into Auditor so you can search and report on it. Others
  forward the audit data Auditor collects to a SIEM, an ITSM, or another system that acts on it.
- **Integration API** lets you write activity records into Auditor and read audit data out of it,
  so you can build your own integrations.

## Add-ons

The Netwrix Auditor Add-on Store contains free add-ons developed by Netwrix and your peers in the
community. The add-ons connect your on-premises or cloud applications to Netwrix Auditor.

The list of available add-ons keeps growing: with the RESTful API, the integration capabilities of
Netwrix Auditor are unlimited. Netwrix encourages users to develop add-ons, upload them to the
Netwrix website, and share them with the community.

Benefits:

- Centralized auditing and reporting across on-premises, cloud, and hybrid systems, with reporting
  for security and compliance.
- More value from a SIEM investment: Auditor raises the signal-to-noise ratio and feeds HP ArcSight,
  Splunk, IBM QRadar, or another SIEM more granular audit data.
- Automated IT workflows: feed audit data into change management, service desk, and other workflows.

The add-ons are grouped by the kind of system they connect to: **SIEM**, **ITSM**, **cloud**,
**security**, and **other**.

### Use add-ons

Each add-on has a quick-start guide on the
[Netwrix Documentation page](https://www.netwrix.com/documentation.html#netwrix-documentation-page)
with its deployment steps, prerequisites, and configuration settings. The steps below describe the
process they share.

To use the add-on:

**Step 1 –** Check prerequisites. Since the add-ons work only in combination with Netwrix Auditor,
ensure that Netwrix Auditor and its Audit Database are configured, and roles are assigned
properly.

**Step 2 –** Specify parameters required for add-on operation. Before running or scheduling the
add-on, you should define configuration details like Netwrix Auditor Server host, user credentials,
etc.

**Step 3 –** Choose appropriate deployment scenario, then install and start the add-on. For example,
if the add-on is implemented as a service, you will need to run the installation file that will
deploy and start that service automatically.

**Step 4 –** If you are using a PowerShell-based add-on, run it from a command line: start Windows
PowerShell and provide parameters. First, provide a path to your add-on followed by script
parameters with their values. Each parameter is preceded with a dash; a space separates a parameter
name from its value. You can skip some parameters—the script uses a default value unless a parameter
is explicitly defined. If necessary, modify the parameters as required.

**Step 5 –** Review the add-on operation results. For example, if you are using the add-on that
imports data to Netwrix Auditor, you can search Activity Records in the Netwrix Auditor client.

![api_thumb_0_0](/images/auditor/10.7/addon/api_thumb_0_0.webp)

**Step 6 –** (optional) For PowerShell based add-ons, you can schedule a daily task to ensure your
audit data is always up-to-date.

The Netwrix Auditor Integration API uses HTTPS with an automatically generated certificate for
running requests to its endpoints. By default, add-ons accept all certificates, which is
appropriate for evaluation purposes and lets you run the script without adjustment. See
[Security](/docs/auditor/10.9/integrations/api/security.md) for how to assign a new certificate and
enable trust on remote computers.

```mdx-code-block
import DocCardList from '@theme/DocCardList';

<DocCardList />
```
