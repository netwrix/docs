---
title: "Update the EPP Server"
description: "Update the Netwrix Endpoint Protector Server with Offline Patches and apply backend security updates."
sidebar_position: 60
---

# Update the EPP Server

In the console, these options are under **System Configuration** > **Server Update**.

From this section, you can check and apply the latest security and Endpoint Protector Server
updates.

![Check and apply the latest security and  Server updates](../admin/systemconfiguration/serverupdate.webp)

## Software Update

![Management of software updates](../admin/systemconfiguration/softwareupdate.webp)

Starting with the EPP 5.9.4.2 release, Netwrix offers EPP server patches only as Offline Patch files. Use the Offline Patch upload option to select the patch files from your computer and install them to update Endpoint Protector to the latest version.

Beginning with EPP Server version 2509, all patches are cumulative updates that bring your server directly to the latest version regardless of your current patch level.

:::tip
The latest patch is 2612.0.1.0, a cumulative hotfix for the 2611 platform. It applies to servers that run 2608 or 2611, and a server on 2608 receives all the 2611 changes with it. Netwrix recommends that all on-premises customers apply it. See the [2612.0.1.0 release notes](https://community.netwrix.com/t/netwrix-endpoint-protector-server-version-2612-0-1-0-hotfix-released/166644) and [ADV-2026-032](https://community.netwrix.com/t/adv-2026-032-sql-injection-vulnerabilities-in-netwrix-endpoint-protector/166369).
:::

:::note
Download the latest offline patches from the Netwrix My Products portal:
[Netwrix Customer Portal](https://www.netwrix.com/sign_in.html?rf=my_products.html).
:::
Click the **Offline Patch Uploader** button to begin the EPP Server patching procedure, and select the downloaded patch file.
![Select the oﬄine patches from your computer and successively install them to the latest](../admin/systemconfiguration/offlinepatch.webp)

Only a Super Administrator can upload an Offline Patch. The server rejects a patch when it has no valid license ("Cannot apply updates for your Endpoint Protector Server! License is not valid!"), when the file can't be decrypted ("Failed to decrypt patch file!"), or when it's corrupted ("Invalid or corrupted patch file!").

:::note
Customers running EPP Server version 5.9.4.2 or older should review the [EPP Appliance migration guide](/docs/endpointprotector/migrationprocedure/migrationguide) for the current migration path to 2611, and follow [Migrating from a Legacy 5.x Server to 2611](/docs/endpointprotector/migrationprocedure/migration-legacy-5x) for the on-premises migration procedure.
:::

:::note
Starting with EPP Server version 2509, EPP Server no longer offers the Live Update feature. Apply patches only through the Offline Patch upload option in the Software Update section. Customers still running a 5.x legacy appliance can find the legacy Live Update procedure in [Using the Live Update Feature on 5.x Legacy Appliances](/docs/kb/endpointprotector/deployment-and-installation/using-the-live-update-feature-on-5x-legacy-appliances).
:::

## Security Updates

Use this section to update the backend of the EPP Server: the Ubuntu operating system, the kernel, and system components such as MySQL and the PHP runtime. You can check for updates, apply them, and see when the last check and installation happened.

These updates are separate from [Software Update](#software-update). Security fixes for Endpoint Protector itself come with the EPP Offline Patches. When an Endpoint Protector release includes security fixes, Netwrix publishes the corresponding Security Advisory next to the EPP Release Notes.

:::note
This section isn't visible on Netwrix SaaS-hosted EPP Servers. Netwrix serves SaaS customers and fully maintains their servers, including backend updates. The section is available on customer-managed servers, both on-premises and in cloud platforms such as Amazon Web Services (AWS), Azure, and Google Cloud.
:::

:::warning
Netwrix doesn't allow on-premise (self-hosted) customers to perform backend security updates by any method other than the web UI. Don't run `apt-get` or other update commands from the backend console: this can affect server stability and break the server. Any violation of this rule is outside Netwrix support and may cause EPP Server malfunction.
:::

:::note
Netwrix doesn't test updates beforehand. Endpoint Protector pulls them from the official Linux repositories.
:::

:::tip
Netwrix recommends applying security updates regularly to keep Ubuntu, MySQL, the PHP runtime, and other backend system components patched against known vulnerabilities, including those listed in [ADV-2026-021 – PHP Runtime Vulnerabilities in Netwrix Endpoint Protector](https://community.netwrix.com/t/adv-2026-021-php-runtime-vulnerabilities-in-netwrix-endpoint-protector/161687).
:::

### Required network access

Backend security updates for Ubuntu, MySQL, and other backend system components come from official repositories. To receive them, allow the EPP Server outbound access to the repositories for your server version.

Allow ports 80 and 443. The initial connection uses HTTP on port 80 and can switch to HTTPS on port 443.

For EPP Server 2608 and 2611 (Ubuntu 26.04), allow these URLs:

- `http://archive.ubuntu.com/ubuntu/`
- `http://security.ubuntu.com/ubuntu/`
- `https://cdn.crate.io/downloads/debian/stable/`

For EPP Servers 2509 through 2604 (Ubuntu 22.04), allow these URLs:

- `http://archive.ubuntu.com/ubuntu/`
- `http://security.ubuntu.com/ubuntu/`
- `https://repo.alt.tuxcare.com/alt-common/deb/ubuntu/22.04/stable`
- `http://repo.percona.com/pxb-24/apt`

### Before you apply updates

To ensure the updates don't harm the system:

- Test the updates in a test environment first.
- Make a VM snapshot.
- Make a system backup in **System Maintenance** > **System Backup v2**.

### Check and apply backend updates

**Step 1 –** Go to **System Configuration** > **Server Update**, and find the **Backend Security Updates** section.

**Step 2 –** Select the update type:

| Update type | What Endpoint Protector installs |
|---|---|
| **Security** | Updates from the Ubuntu security repository. |
| **Other** | Regular updates from the Ubuntu updates repository. |
| **All Updates** | Every available package update, including updates from the other repositories configured on the server, such as MySQL and CrateDB. |

A package can be offered in more than one type.

:::warning
Apply updates only through the web UI. Don't use `apt-get` or other update methods in the backend console, because they might affect server stability and break the server.
:::

**Step 3 –** Click **Check Backend Updates**. The check can take a few minutes. **Most recent check for updates** shows when it ran, and **Backend Update List** shows the available packages, or **No updates available**.

**Step 4 –** If updates are available, click **Apply Backend Updates**. Applying can take a few minutes. When it finishes, a message confirms that the updates were applied successfully, and **Updates were installed** shows the time. Endpoint Protector keeps the existing configuration files.

![Applying Backend Security Updates](../admin/systemconfiguration/backendsecurityupdates.webp)

:::note
Due to patching nature, some updates may automatically restart the Endpoint Protector
server or other sub-services in the background
:::

:::note
For the history of backend update events, go to the Admin action report and choose **Server Update** under the **UI Section** filter.
:::

### Troubleshoot backend security updates

#### Updates are not applied

If **Apply Backend Updates** returns **Updates are not applied**, or **Check Backend Updates** returns no result, the EPP Server most likely can't reach the update repositories.

1. Make sure the firewall allows every URL and port in [Required network access](#required-network-access). One blocked host, for example `cdn.crate.io`, is enough to make the updates fail.
2. If your network requires an HTTP proxy for outbound connections, contact Netwrix Support to set it up for the backend updates. Don't change the configuration from the backend console.
3. After you fix the network, click **Check Backend Updates** and **Apply Backend Updates** again. The result of each attempt is in the Admin action report (**Server Update** under the **UI Section** filter).

If the updates still fail, contact Netwrix Support.

#### Servers without internet access

Backend Security Updates need access to the update repositories. A server that can't reach them, for example in an isolated network or with outbound port 443 blocked, can't receive these updates through the web UI. The EPP Offline Patches don't deliver the Ubuntu operating system and PHP runtime fixes.

To keep the server patched, use one of these options, in this order of preference:

1. **Arrange individual firewall exceptions** through your change process, for the time of the update at least. Allow the EPP Server to reach the URLs and ports in [Required network access](#required-network-access) for the update window, apply the updates, and then remove the exceptions. Plan this window as a regular maintenance task.
2. **If you can't allow the access at all, migrate to the latest EPP base image.** Deploy the latest base image and migrate your configuration to it. The base image includes updated operating system and runtime components. See [Migration Guides](/docs/endpointprotector/migrationprocedure/migrationguide.md).
