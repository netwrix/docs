---
title: "Client Software"
description: "Download the Endpoint Protector and Enforced Encryption Clients, upgrade Clients with upgrade jobs, and uninstall Clients remotely."
sidebar_position: 20
---

# Client Software

From this section, you can download the Endpoint Protector and Enforced Encryption Clients corresponding to
your operating system.

If you use a custom WebUI port, contact
[Netwrix Support](https://www.netwrix.com/support.html) for help conﬁguring the Nginx
conﬁguration ﬁle.

:::warning
Only the latest Endpoint Protector and Enforced Encryption Clients are available for download.
:::

When installing, click **Generate** to download a client that already contains the server configuration shown in the UI, or copy the following details from this screen using the **Copy** button:

- Endpoint Protector Server IP
- Endpoint Protector Server port
- Department Code

:::tip
When you install a client, use the server's fully qualified domain name (FQDN) as the server address instead of the IP address. Clients configured with an FQDN keep working when the server moves to a new IP address, for example after a migration. See [Use an FQDN Instead of an IP Address](/docs/endpointprotector/install/overview#use-an-fqdn-instead-of-an-ip-address).
:::


![Download and install the Endpoint Protector Client corresponding to your operating system](../../admin/systemconfiguration/ClientSoftwarePage.webp)

:::note
Starting with release 2509.0.1.0, endpoints display Endpoint Protector Client versions in the format XXXX.X.X.X.
:::

## Generated client installers

The server address that a generated installer uses depends on the operating system:

- **Windows** – The generated MSI file name includes the server FQDN or IP address, in the format `EPPClientSetup.<version>_x86_64_[a=<server-address>].msi`, for example `EPPClientSetup.2608.1.1.3_x86_64_[a=domain.netwrix.com].msi`. The installer configures the server field with this address, even if you pass a different value in the installation parameters. To use a different address, rename the MSI file or enter the FQDN or IP address in the `[a=…]` part of the file name.
- **macOS** – The generated package updates the script it contains with the server address.

You can add other values to the MSI file name, such as `o=0` to skip the classic Outlook add-in. Separate the values with commas inside the brackets, for example `[a=domain.netwrix.com,o=0]`. See [Classic Outlook add-in](/docs/endpointprotector/install/eppclient/installeppclient.md#classic-outlook-add-in).

For more client install options, see [Install the EPP Client](/docs/endpointprotector/install/eppclient/installeppclient.md)

## Client Software Upgrade

From this section, you can upload Client versions to upgrade
the Endpoint Protector and Enforced Encryption Client and manage the upgrade jobs. The Client Software Upgrade feature is available only
for Windows and macOS Clients. To upgrade your Linux Clients, submit a request using the [online form](https://www.endpointprotector.com/linux).

:::note
When you update your operating system to the latest macOS Ventura, macOS deletes the eppclient.log
and eppsslsplit.log files from private/var/log.
:::

:::note
The Client Software Upgrade mechanism supports Windows ARM client packages. When you upload a
combined package containing both x64 and ARM installers, the server automatically selects the
correct installer for each client's architecture during upgrade.
:::

:::warning
The feature isn't compatible with Endpoint Protector instances running on
32-bit versions of Windows.
:::


![Client Software Upgrade](../../admin/systemconfiguration/ClientSoftwareUpdatePage.png)

:::note
Starting with release 2509.0.1.0, endpoints display Endpoint Protector Client versions in the format XXXX.X.X.X.
:::


### Upload a Client version

Use **Upload Client** to add a Client version for upgrade jobs.

- **Upload EPP Client**—select a ZIP file. For Windows, the ZIP contains `EPPClientSetup.<version>_x86_64.msi`, and optionally the `arm64` version, in a `kit` folder. For macOS, the ZIP contains `EndpointProtectorClient<version>.pkg`. Endpoint Protector reads the operating system and the version from these file names.
- **Upload Signature File**—select the signed hash file that belongs to the package. Endpoint Protector verifies its GPG signature and the hash of the package before it accepts the upload.

The upload fails with a message when something is wrong: "Upload failed! This is not an allowed file extension!" (only ZIP files are accepted), "Upload failed! Client version X already exists!", "Upload failed! Invalid client version format!", or "Upload failed! Please recheck client integrity!" (the signature check failed).

**Upload EE Client** works in the same way for Enforced Encryption Clients. It requires a valid EasyLock Enforced Encryption license or the free trial.

### Create New Upgrade Job

To upgrade your Endpoint Protector Client, create a new upgrade job:

**Step 1 –** Select the OS version from the dropdown list and then click **Next**.

![Create New Upgrade Job](../../admin/systemconfiguration/createnewupgradejob.webp)

**Step 2 –** Select the groups and/or computers to perform or exclude from the upgrade and then
click **Next**. A summary of your selection appears at the top of the table.

:::note
Endpoint Protector upgrades only computers that use the operating system you selected. If
you selected a group that has an endpoint using a different operating system, Endpoint Protector
doesn't upgrade that endpoint. If you selected a mixed group, with both computers and users,
Endpoint Protector upgrades only the computers.
:::


![Select the groups and/or computers to perform or exclude from the upgrade](../../admin/systemconfiguration/selectendpointsupgrade.webp)

**Step 3 –** Edit the default job title, add a description and conﬁrm the upgrade job details by
clicking **Start Upgrade job**. The upgrade appears as an entry in the Upgrade jobs section.

:::note
A dedicated job drives the upgrade process. It runs every 5 minutes: it sets new upgrade jobs to **Pending** and updates their status. The server marks a computer as failed when it received the upgrade command but didn't apply the update within 15 minutes, unless the EPP Client already reported its own status.
:::

:::note
The EPP Server limits how many computers receive the upgrade command per hour. The default on a new installation is 2000. The remaining computers receive it at their next contact, after the hourly counter resets.
:::

The EPP Client can report these statuses for a computer: **Installation Started**, **Download Failed**, **Package Signature Check Failed**, **Package Unpack Failed**, and **Installation Could Not Start**.


![Edit the default job title, add a description and conﬁrm the upgrade job details](../../admin/systemconfiguration/upgradejobdetails.webp)

### Manage Upgrade Jobs

From this section you can view the upgrade jobs and use the Actions column to view job details,
cancel, pause, retry, archive, or delete an entry on the list.

To continue upgrading canceled Client Upgrade jobs, use the **Retry** option from the Actions
column.

:::note
If you deleted or archived a Client Upgrade job, the endpoints become available for
selection in other jobs.
:::

In the job details, you can exclude a computer from the job.

:::warning
Deleting a Client version archives all pending upgrade jobs that use it. The console asks you to confirm.
:::


![Manage Upgrade Jobs](../../admin/systemconfiguration/manageupgradejobs.webp)

### Troubleshoot upgrade jobs

Use these checks when an upgrade job stays on **Pending** or **Installation Started**, when the job looks successful but the EPP Client keeps its old version, or when endpoints are greyed out and can't be selected.

- **Tamper mode is on (Windows).** With tamper mode enabled, the EPP Client folder is locked against administrators. On EPP Clients from 2608.1.1.3 up to the 2611 builds, the installer can't create its log file there, so the upgrade stops silently. The job looks normal on the EPP Server, but the Client stays on the old version. EPP Client 2611 Hotfix 1 (2611.x.2.x) fixes this, and the fix takes effect for upgrades that start from a Client that already contains it. Until the endpoints run that version, turn off tamper mode on the affected computers for the time of the upgrade, run the upgrade job, and then turn tamper mode on again. You can also upgrade those Clients manually with the installer package. See [Client Mode](/docs/endpointprotector/configuration/dc_module/globalsettings.md#client-mode).
- **Windows is waiting for a restart.** Windows updates that are waiting for a restart can block the EPP Client upgrade until the computer restarts.
- **Another installation is in progress (Windows).** Windows Installer runs one installation at a time. If another installation or update is running or pending on the computer, or an `msiexec.exe` process is stuck, the EPP Client upgrade can't start. Make sure that no other installation is pending and that no other `msiexec.exe` process is occupying Windows Installer. Then start the upgrade job again.
- **Endpoints are greyed out.** An older upgrade job holds the endpoints. Delete or archive the old job, and the endpoints become available for selection.

## Client Uninstall

From this section, you can perform a remote uninstall of the Endpoint Protector Client. The
computers receive the uninstall command with the next set of commands from the server.

If the computer is offline, it receives the uninstall command the first time it comes online.
When you press the uninstall button, the computers appear grayed out until the action completes.

You can cancel the uninstall command if it hasn't already run.

Uninstalling the EPP Client releases the license of the computer.

![Client Uninstall](../../admin/systemconfiguration/clientuninstall.webp)

:::note
If the server and Endpoint Protector client can't communicate due to missing server
certiﬁcation validation (when you enable the certiﬁcation validation setting), you can't run
uninstall commands from the Endpoint Protector Server. In such cases, if you can't manually
install the certiﬁcate on the Endpoint Protector Client computer, you can temporarily disable the
certiﬁcation validation setting on the Endpoint Protector Server and synchronize the Endpoint
Protector Client to retrieve an uninstall command.

:::
