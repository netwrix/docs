---
description: "Gather application, CloudAPI, scheduler, and installer logs for PingCastle Enterprise before opening a support ticket."
sidebar_position: 2
sidebar_label: Collecting support logs
---
# Collecting Support Logs for PingCastle Enterprise

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Use this page to gather logs before opening a support ticket. It covers two kinds of logs:

- **Application and service logs** — for issues after installation, such as errors in the web portal, scanning, or the scheduler.
- **Installer logs** — for issues during installation or upgrade.

## Application and Service Logs

PingCastle Enterprise, CloudAPI (which handles Entra ID scanning), and PingCastleSchedulerService all use Serilog for logging, each writing to its own `logs` folder. See [Logging](../configuration/settings/logging.md) for how to configure log levels and file logging from the web portal.

<Tabs>
<TabItem value="portal" label="From the web app" default>

Go to **Configuration** > **Settings** > **Logging** and click **Download Today's Logs** or **Download All Logs**. See [Logging](../configuration/settings/logging.md#downloading-logs) for what each download includes.

</TabItem>
<TabItem value="filesystem" label="From the filesystem">

Sign in to the server and collect the `logs` folder for each component directly:

- PingCastle Enterprise: `logs` in the installation directory
- CloudAPI: `CloudAPI\logs` in the installation directory
- PingCastleSchedulerService: `Scheduler\logs` in the installation directory

For PingCastleSchedulerService, you can also check the Windows Event Log on the server to troubleshoot the scheduler.

</TabItem>
</Tabs>

## Installer Logs

`PingCastleEnterpriseInstaller.exe` itself doesn't write a log file. All install-time detail comes from the MSI log, which you enable the same way you would with `msiexec` directly:

```
PingCastleEnterpriseInstaller.exe /l*v "C:\Temp\PingCastleEnterprise_install.log"
```

- `/l*v` enables verbose logging for all message types.
- The wrapper forwards the log path to `msiexec` unchanged, so the path must grant write access to the Administrator-level process that runs the install — not just to the account that launched `PingCastleEnterpriseInstaller.exe`. Avoid a path under a non-administrator user's profile unless that location also grants write access to `SYSTEM` or the administrator account.

If the installer never reaches `msiexec` — for example, you decline the UAC prompt, or the embedded MSI fails to extract — no log file appears at all. See [Common Errors and Solutions](index.md#common-errors-and-solutions) for those symptoms.

:::warning
The OIDC client secret is masked in verbose logs, but other secrets you pass as MSI properties — such as SQL passwords, SMTP credentials, or Graph API secrets — may appear in plain text. Review the log for sensitive values before sharing it outside your organization.
:::
