---
title: Known Limitations
description: Behaviors of Access Analyzer 26.1 to plan around, from installation, discovery, and classification to sign-in, backups, and the Activity Monitor connection.
sidebar_position: 4
---

These are behaviors of Access Analyzer 26.1 to plan around. Each item links to the page that covers it in full.

## Installation

The [installer](../install/index.md) **must** run as root or through `sudo`; _a non-root account cannot complete it_.

Access Analyzer serves the web application only over HTTPS, so the installer needs a certificate for the server's hostname, _which must be a DNS name rather than an IP address_. Bring one of your own, let the installer generate a self-signed one (`--generate-self-signed-cert`, for evaluation and labs), or hand issuance to the cluster with `--issuer-mode`. See [Requirements](../requirements/index.md).

## Sources

1. [File Server](../configuration/sources/smb-file-servers.md) sources sign in with NTLMv2 only, not Kerberos, so the file server must accept NTLM authentication for the service account.
2. Access Analyzer doesn't support the SMB 1x protocol.
3. An [Active Directory](../configuration/sources/active-directory.md) source covers one domain and doesn't follow trusts, so add one source per domain.
4. [Deleting a source](../configuration/sources/index.md#delete-a-source) stops its discovery and classification and deletes its run history, and you can't undo it. The delete fails while one of the source's runs is still stopping; try again after the run has stopped.

## Service Accounts

1. You can't change a [service account's](../configuration/service-accounts/index.md) _type_ after you save it, and you can't delete an account while it is connected to a source. Create a new account for a different type, and point sources elsewhere before deleting.
2. Access Analyzer doesn't support passphrase-protected [SSH private keys](../configuration/service-accounts/ssh-key.md). Create a key without a passphrase.

## Agents

1. You can't delete the [System agent](../configuration/agents/index.md), and it shares the server with Access Analyzer itself, so deploy a dedicated agent for large sources.
2. You can't [remove an agent](../configuration/agents/deploy-agent.md#remove-an-agent) while a discovery or classification run is in progress on it, and removal leaves the agent software on the host until you uninstall it.
3. A source [pinned to an agent label](../admin/discovery-and-classification/settings.md#agent) never falls back to the System agent. If no agent carries the label, the source's runs fail and retry with a growing wait; if the agents that carry it are offline, the runs wait for one to come back online.
4. After a release moves k3s forward, [agents can't join](../configuration/agents/deploy-agent.md#agents-cant-join-after-a-k3s-change) a media install that you set up from an earlier release, because `nwxctl upgrade` doesn't upgrade k3s. `nwxctl agent install` stops with an error.
5. While `nwxctl agent install` runs, its `--token` value is visible in the host's process list and in `sudo` logs. Run it only on a host where you trust everyone who can see them.

## Discovery and Classification

1. Each source has one [discovery](../admin/discovery-and-classification/index.md) and, on File Server and SharePoint Online sources, one classification, each with one set of settings kept on the source. To change what a process collects, [edit the source](../configuration/sources/index.md#edit-a-source) and change its **Discovery** or **Classification** step.
2. A source's [classification](../admin/discovery-and-classification/settings.md#which-files-qualify) starts only after one of its discovery runs has ended without failing, because it works from that inventory, and **Run now** on a classification refuses until then. By default it classifies only the file types on the include list and skips files above 10 MB, both set on **Settings > Classification > Files**; see [Classification settings](../configuration/settings/application.md#file-server-scanning-and-sharepoint-scanning).
3. **Refresh at least every** is a target, not a guarantee. When capacity is short, Access Analyzer runs the processes nearest the end of their interval first, but how often a source refreshes depends on how long its runs take and how much compute capacity is available. See [Data freshness](../admin/discovery-and-classification/schedule-and-freshness.md#data-freshness).
4. Access Analyzer deletes [runs](../admin/discovery-and-classification/history.md#retention) that ended as Completed, Failed, Stopped, or Cancelled 90 days after they started, except each process's newest run. A run's logs are on the **Logs** tab of its run page, which only Admins can read. When a failure isn't explained there, look in [System logs](../configuration/settings/system-logs.md).

## Sensitive Data Patterns

1. You can't edit or delete [built-in classifiers](../configuration/classifiers/index.md#built-in-and-custom-classifiers) or built-in lists. To change a built-in classifier, make your copy, which runs in its place; to change a built-in list, bind your own list to the same pattern.
2. Only [published classifiers](../configuration/classifiers/index.md#published-and-unpublished-classifiers) run. Unpublishing a classifier removes it from every source's next classification run.
3. [Classification](../configuration/classifiers/index.md#what-a-scan-classifies) extracts text from Excel, Word, Portable Document Format (PDF), plain text, and image files. It doesn't open documents that a password encrypts. It opens documents that a sensitivity label encrypted only when Microsoft Information Protection (MIP) labeling is set up for it; see [Labels that encrypt](../configuration/mip-labels/labels-that-encrypt.md#protected-files-in-classification-scans).

## MIP Labels

1. Access Analyzer [applies Microsoft Information Protection (MIP) labels](../configuration/mip-labels/index.md#supported-sources-and-file-types) on File Server and SharePoint Online sources only, and to Word, Excel, and PowerPoint files only. On SharePoint Online, the **Microsoft Graph** method also labels PDFs.
2. A label that doesn't encrypt is applied on the source's next classification run, with no preview. A [dry run](../configuration/mip-labels/labels-that-encrypt.md#preview-encryption-with-a-dry-run) previews only labels that encrypt.
3. Access Analyzer reads your labels from Purview only when you click **Sync labels**. A label you add or rename in Purview isn't offered to classifiers until the next sync.
4. Encrypting a file on a File Server source can't be undone from Access Analyzer, because a file server has no version history.
5. Your copy of a built-in classifier starts with no MIP labels, even when the built-in classifier had them.
6. **Pause all sources** and blackout windows hold runs, not label writes. Access Analyzer keeps writing the labels that a classification run queued, and the files you [encrypt from a dry run](../admin/discovery-and-classification/history.md#encrypt-the-files-from-a-dry-run), to the source while all sources are paused and inside the source's blackout windows. To hold them, turn off **Enable MIP labeling**; a queued write that finds it off ends without writing. See [Connect to Microsoft Purview](../configuration/mip-labels/connect-to-microsoft-purview.md).

## Dashboards and Reports

1. User admins don't see **Dashboards**, and [report](../admin/dashboards-reports/index.md) content doesn't load for them; give people who need reports the Viewer or Admin role.
2. File system permission reports show account and group names only after discovery of an Active Directory source for the domain has run, so add an Active Directory source alongside your File Server sources. The [Guides](guides/index.md) walk through both.

## Users and Sign-in

1. There is no self-service password reset. An Admin or User admin resets a local account's password from [**Settings > Users**](../admin/users.md).
2. [Local accounts](../admin/users.md) lock after three consecutive wrong passwords and stay locked until an Admin or User admin clicks **Unlock**. A session ends after 4 hours of inactivity or 8 hours after signing in. An account's type (local or federated) can't change after creation.
3. After you connect a [single sign-on (SSO)](../configuration/settings/single-sign-on.md) provider, the web application has no control to disconnect it, replace it, connect a second one, or upload a new certificate authority (CA) certificate; keep a record of your configuration and contact Netwrix support for any of those.
4. Access Analyzer never creates users on its own: a directory user can sign in only after an Admin or User admin adds them as a **[Federated (SSO)](../configuration/settings/single-sign-on.md)** account with the email address the directory reports. Directory groups don't map to roles.

## Backups and System Logs

1. A [backup](../configuration/settings/backups.md) holds the configuration database, including settings and user accounts, but not the data that discovery and classification collect, the analytics store behind dashboards and reports, or the server's own configuration.
2. [Backups](../configuration/settings/backups.md) run daily at 02:00 Coordinated Universal Time (UTC), and you can't change the time. There is no control to restore, download, or run a backup on demand; a restore is a manual procedure on the server.
3. Access Analyzer keeps [System logs](../configuration/settings/system-logs.md) for 30 days, a period you can't change, and a download holds at most 10,000 entries. Split a longer range with **From** and **To**.

## Netwrix Activity Monitor

1. An [enrollment token](../integrations/netwrix-activity-monitor.md) is valid for one hour, and generating a new token invalidates the previous one. One token can enroll several agents, so finish enrolling within the hour to avoid having to generate a new token.
2. The [listener](../integrations/netwrix-activity-monitor.md) on port 4504 uses the Access Analyzer TLS certificate and doesn't start when that certificate has expired. If you replace the certificate with one that uses a different key pair, enrolled agents stop trusting the server; generate a new token and enroll each agent again.
