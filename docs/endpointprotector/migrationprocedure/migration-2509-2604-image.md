---
title: "Migrating from a 2509–2604 Server to 2611"
description: "Migrate a 2509–2604 Endpoint Protector Server to 2611 by deploying the 2611 base image and restoring your System Backup v2 export."
sidebar_position: 13
---

<small><em>Document version: 1.3</em></small>

---

:::note
This article covers on-premises Endpoint Protector (EPP) Servers running the 2509–2604 image-based platform — any version from **2509 through 2604**. If your server is still on a legacy 5.x release (5.7.0.0–5.9.4.2), see [Migrating from a Legacy 5.x Server to 2611](/docs/endpointprotector/migrationprocedure/migration-legacy-5x) instead. For an overview of how this fits together, start at the [EPP Appliance migration guide](/docs/endpointprotector/migrationprocedure/migrationguide).
:::

## Overview

Since you're already on the image-based platform, migrating to 2611 doesn't require the intermediate version step that legacy 5.x servers need. The procedure has four parts: back up your configuration, deploy the new 2611 base image, apply the 2612 hotfix offline patch, and restore the backup onto it. There's no intermediate 2608 step, and you don't need to activate a trial license.

:::note
If your server already runs 2608, you don't need to migrate. Apply the 2612 offline patch in **System Configuration** → **Server Update** → **Software Update**. The 2612 patch is cumulative, so it also brings in the 2611 changes.
:::

### Backup Compatibility

| Your Current Version | Recommendation |
|---|---|
| 2509, 2510, 2601, 2602, or 2604 | Migrate directly to 2611 — you don't need an intermediate version |

:::tip
The new server accepts a direct backup restore from any of 2509, 2510, 2601, 2602, 2604, 2608, or 2611.
:::

---

## Pre-Migration Prerequisites and Checklist

Complete **all** items in this checklist before beginning any migration activity. This list is shorter than the legacy 5.x path — items specific to upgrading from an old 5.x release (cumulative patch planning, first-time license verification, etc.) don't apply, since your server already has a valid license and is already on the image-based platform.

:::note
If your current license includes the `php_els` field (used on the 2509–2604 image line to unlock OS patch updates), 2611 no longer requires it and ignores it. You don't need to do anything about `php_els`.
:::

### Hypervisor Compatibility Check

**Verified compatible hypervisors:**
- VMware vSphere
- VMware ESXi
- Microsoft Hyper-V (Windows Server 2019 or later)
- AWS, Azure, GCP (cloud deployments — snapshot behavior differs per provider)
- Proxmox VE — not officially supported; see the following note

:::note
**Proxmox VE** isn't an officially supported hypervisor for Endpoint Protector. Based on customer feedback, Proxmox VE can host the EPP Server image after you manually adjust networking and IP configuration post-deployment. Converting the provided OVF image for use on Proxmox, along with any such adjustments, is entirely the customer's responsibility and falls outside Netwrix support.
:::

:::warning
The 2611 image runs Ubuntu 26.04 LTS, a newer guest OS than the Ubuntu 22.04 LTS that 2509/2510/2604 use. Verify Ubuntu 26.04 LTS guest support with your hypervisor vendor before scheduling a migration maintenance window.
:::

:::tip
Confirm hypervisor version compatibility **before** scheduling a migration maintenance window.
:::

### System Resource Assessment

Before migrating, assess the health of the current appliance.

**In the EPP Console:**

1. Go to **Appliance → Server Information**.
2. Note and screenshot the following values:
   - Current server version
   - Disk Space EPP Server (database partition utilization)
   - Database Disk Space occupied (current DB size)
   - RAM and CPU allocation

You can verify disk space and current server versions in Appliance → Server Information.
![Appliance → Server Information — system health: version, disk usage, database size, CPU/RAM](server_info_health.webp)

**Minimum resource requirements before proceeding:**

For authoritative CPU, RAM, and disk minimum recommendations, refer to the official User Manual: [Netwrix Endpoint Protector — Server Requirements](/docs/endpointprotector/requirements/server)

:::warning
The 2611 image includes CrateDB, which may raise the minimum disk, RAM, and CPU baseline above the values listed here, even though migration doesn't move historical data into CrateDB at deployment time. Check the linked Server Requirements documentation for current minimums before starting migration.
:::

:::tip
If disk space is below 30%, shrink the database via **System Maintenance → Audit Log Backups** before proceeding. Exporting old logs to an external SIEM or repository reduces DB size significantly. If not possible, consider expanding the associated disk space. To export logs, see [Audit Log Backup](/docs/endpointprotector/admin/systemmaintenance/overview#audit-log-backup).
:::

### Maintenance Window Planning

Plan a maintenance window that accounts for the following:

- Backup creation time: varies by configuration size
- New VM deployment: **30–60 minutes**
- Backup restoration: **15–45 minutes**
- Post-migration verification: **30–60 minutes**
- Client package uploads: **10–20 minutes**

These times reflect laboratory test results and may vary in your environment depending on several factors, including hardware assigned to the appliance.

**During the upgrade window, you won't have:**
- EPP and Enforced Encryption (EE) client communication with the server
- Email alerts and SIEM integrations
- File Shadow and log generation

:::tip
EPP clients continue logging events locally during server downtime. The server receives all queued events once communication resumes. You don't lose any endpoint data.
:::

:::tip
In large enterprise environments with a high number of active EPP clients, Netwrix recommends **temporarily disabling client communications** before starting the upgrade. This prevents clients from sending EPP logs to the server during the process, so the server can complete the upgrade and no logs remain unprocessed in the queue. You can disable client communications in several ways:
- Blocking the EPP communication port on the perimeter or host-based firewall
- Blocking the port at the virtual machine network stack level (vSwitch port group policy, NSX rule, or equivalent)

Re-enable communications after you verify the upgraded server and it's ready to accept traffic.
:::

### VM Snapshot and Backup

**This step is mandatory. Don't proceed without completing both.**

:::note
VM backup and snapshot management is the full responsibility of the customer's administrators. Netwrix doesn't manage, verify, or maintain hypervisor-level snapshots. However, Netwrix considers a valid VM snapshot an **obligatory prerequisite** before starting any upgrade or migration activity. Proceeding without a snapshot leaves you with no rollback path — if a failure occurs, recovery may be impossible, and Netwrix Support can't help restore the environment.
:::

**Step 1 — Create a VM snapshot** on your hypervisor (VMware, Hyper-V, ESXi, AWS, Azure, etc.).

:::warning
In AWS, the system queues snapshots and doesn't take them instantly. Verify the snapshot is in **"completed"** status before proceeding.
:::

:::tip
Keep the VM snapshot active until you have fully validated the new 2611 environment and are ready to decommission the old server. This is your rollback path.
:::

:::warning
Disable Two-Factor Authentication (2FA) for all administrator accounts before you create the
System Configuration Backup in Step 2. Re-enable 2FA only after you restore the backup and confirm
the new 2611 server works correctly — see
[Re-Enabling Two-Factor Authentication](#re-enabling-two-factor-authentication) in Post-Migration
Verification.
:::

**Step 2 — Create a System Configuration Backup (in the EPP Console):**

1. Log in to Endpoint Protector Console.
2. Navigate to **System Maintenance → System Backup v2**.
3. Click **Create**, enter a name and description (include the date and version, e.g., `pre-upgrade-2604-2026-04-20`), click **Save**.
4. **Save the System Backup Key** that appears in the prompt — you need this key for restoration and can't recover it if you lose it.
5. Wait for the status to show **"Ready to download"**, then download the backup file.

![System Maintenance → System Backup — backup creation wizard](backup_wizard.webp)

![System Backup Key prompt modal](backup_key_modal.webp)

![System Backup list — Ready to download status after creation](backup_ready_created.webp)

:::danger
Store backup files in a secure repository with limited access. The backup contains full server configuration including policies, users, groups, and device rules.
:::

**Step 3 — Export logs and file shadows separately (optional but recommended):**

The System Configuration Backup doesn't include logs and file shadows — and CrateDB on the new server starts empty, so no path carries historical log data forward. If you need historical logs for compliance or forensics:

- Use **System Maintenance → Audit Log Backups** to export logs to an external location. See [Audit Log Backup](/docs/endpointprotector/admin/systemmaintenance/overview#audit-log-backup) for export steps.
- Retain the old server VM after migration for log access.

:::tip
If your organization has compliance requirements for data retention (e.g., GDPR, HIPAA, SOX), never decommission the old server until you have confirmed that an alternative solution (SIEM, external export) meets log retention requirements.
:::

### Obtaining the 2611 Base Image

Download the 2611 Appliance Base Installer from the [My Products portal on netwrix.com](https://customer.netwrix.com/sign_in.html?rf=my_products.html) before the maintenance window begins. A server you deploy from the 2611 base image doesn't need the Offline Activation Patch. You still activate the server and the licensed modules after you restore your backup and import your license, but activation works without extra setup and no longer requires a connection to the Netwrix activation service, so you don't need to activate a trial license first. Also download the 2612.0.1.0 offline patch, which you apply right after the deployment (see [Apply the 2612 Offline Patch](#apply-the-2612-offline-patch)).

### Pre-Migration Checklist Summary

| # | Task | Status |
|---|---|---|
| 1 | Current server version confirmed as 2509, 2510, 2601, 2602, or 2604 | ☐ |
| 2 | VM snapshot created and confirmed | ☐ |
| 3 | System backup created and key saved | ☐ |
| 4 | Backup file downloaded to secure location | ☐ |
| 5 | Disk space ≥ 30% free on current server | ☐ |
| 6 | Server resource counters noted (baseline) | ☐ |
| 7 | Maintenance window communicated | ☐ |
| 8 | Appliance → Server Information screenshot taken | ☐ |
| 9 | EPP Client 2611 Hotfix 1 (2611.x.2.x) packages downloaded | ☐ |
| 10 | Enforced Encryption (EE) Client 2611 packages downloaded (if applicable) | ☐ |
| 11 | 2611 Appliance Base Installer downloaded from the My Products portal | ☐ |
| 12 | 2612.0.1.0 offline patch downloaded from the My Products portal | ☐ |

---

## Migration Procedure

### Choosing Your IP/FQDN Strategy

Before deploying the new VM, decide whether the new server will use the **same or a different IP address/FQDN** as the current server. This decision has significant security and operational implications.

#### Option A — Same IP/FQDN (Recommended)

| Aspect | Detail |
|---|---|
| Certificate trust | Preserved — no changes required on endpoints |
| Enforced Encryption (EE) | No user action required — drives remain encrypted |
| Deep Packet Inspection (DPI) / Content Aware Protection (CAP) functionality | Works immediately after migration |
| Client reconnection | Automatic — endpoints find server at same address |
| Recommended for | All environments, especially EE deployments |

**Procedure:**
- Shut down or isolate the old server before starting the new one.
- Assign the old IP address to the new 2611 VM.
- DNS records remain unchanged.

:::tip
Always use the **same IP/FQDN** option. The operational complexity and user impact of changing the IP/FQDN — especially in environments using Enforced Encryption — is very high. Consider a different IP/FQDN only when technically unavoidable.
:::

#### Option B — Different IP/FQDN (Not Recommended Except for Device Control-Only Environments)

| Risk | Impact |
|---|---|
| DPI certificate trust broken | Content Aware Protection and DPI will fail until you regenerate the certificates |
| CAP policy disruption | All Content Aware Protection rules break |
| EE drives locked | Users must manually decrypt and re-encrypt every protected drive |
| Root CA redistribution | You must push the new root CA to all endpoints via GPO/MDM |
| High server load | Certificate regeneration for all endpoints creates a burst load spike |

:::warning
If you use Enforced Encryption and change the IP/FQDN, every user with an EE-protected drive must decrypt their drive and re-encrypt it after reconnecting to the new server. This can be a major operational disruption in large organizations. Netwrix strongly discourages this.
:::

:::warning
If you use SSO (Single Sign-On) and choose a different IP address instead of an FQDN for the new server, you must review your SSO configuration after you restore the backup. SSO response/callback URLs include the server address used at configuration time — changing the IP breaks them. After migration, either manually recreate the SSO configuration with the updated response URL, or open a Netwrix Support case so Netwrix Support updates it on the backend. See [Third-Party Integration Reconfiguration](#third-party-integration-reconfiguration) in Post-Migration Verification.
:::

### Deploying the 2611 Base Image

1. Download the Endpoint Protector **2611** Appliance Base Installer (VM image) from the [My Products portal on netwrix.com](https://customer.netwrix.com/sign_in.html?rf=my_products.html), or request it from your account team.
2. Deploy the VM in your hypervisor environment.
   - For full CPU, RAM, and storage recommendations see: [Netwrix Endpoint Protector — Server Requirements](/docs/endpointprotector/requirements/server)
3. Configure the VM network settings:
   - Assign IP address (same as old server if using Option A)
   - Configure DNS

4. Power on the new VM and access the console at `https://<new-ip-or-fqdn>:443`.

### Blocking Client Connectivity to the New Server

Immediately after you provision the new VM and it's reachable, consider blocking client connectivity to it before performing any further configuration. This prevents endpoints from discovering and connecting to the new server while you're still preparing it.

How you do this depends on how you host and manage your environment. Options include:
- Disabling routing to the new server's IP address
- Disconnecting the physical or virtual network cable until you're ready
- Blocking the relevant EPP communication port at your perimeter or host-based firewall

:::tip
Blocking client connectivity prevents endpoints from registering with an incomplete server configuration. Restore connectivity only after the full restoration and verification is complete.
:::

### Confirm the Server Version

After the new VM starts, go to **Appliance → Server Information** and confirm that the server version is **2611**. The 2611 base image is already on 2611, so you don't need a 2611 offline patch. Activation works without extra setup, so you don't need to activate a trial license before you restore your backup.

### Apply the 2612 Offline Patch

Netwrix recommends applying the 2612.0.1.0 hotfix patch right after you deploy the 2611 base image and before you restore your backup. The patch is cumulative for the 2611 platform and delivers security hardening and fixes. For details, see the [2612.0.1.0 release notes](https://community.netwrix.com/t/netwrix-endpoint-protector-server-version-2612-0-1-0-hotfix-released/166644) and [ADV-2026-032](https://community.netwrix.com/t/adv-2026-032-sql-injection-vulnerabilities-in-netwrix-endpoint-protector/166369).

1. Download the Endpoint Protector 2612.0.1.0 offline patch from the [My Products portal on netwrix.com](https://customer.netwrix.com/sign_in.html?rf=my_products.html).
2. Go to **System Configuration** → **Server Update** → **Software Update** and click **Offline Patch Uploader**.
3. Select the 2612 patch file you downloaded and start the upload.

![System Configuration → Software Update — patch upload and version progression](../admin/systemconfiguration/softwareupdate.webp)

4. After the patch completes, refresh the browser and confirm in **Appliance → Server Information** that the server version is **2612.0.1.0**.
5. Confirm the server is stable and all services are running before you continue to the backup restore.

:::note
The 2612 patch applies to servers that run 2608 or 2611. It's cumulative, so you don't need to apply a separate 2611 patch first.
:::

### Restoring Your Backup onto 2611

1. Log in to the **2611 server console**.
2. Navigate to **System Maintenance → System Backup v2**.
3. Click **Import and Restore (Migrate)**.

![System Maintenance → System Backup v2 — Import and Restore (Migrate) button](backup_v2_import.webp)

4. In the wizard, select the backup file you created from your current server (2509, 2510, 2601, 2602, or 2604).
5. Enter the **System Backup Key** you saved during backup creation.
6. Click **Import**.

![Import and Restore wizard — file selection, key entry, and Import button](import_restore_wizard.webp)

7. Monitor the restore progress: the status will show **"Generating"** while restoring.
8. When the restore completes, the status changes to **"Your back import file has been queued"**.

![System Backup list — Ready to download status confirming successful restore](backup_ready_restored.webp)

9. After a few minutes, click **Reload** above the status column to refresh progress. If the console becomes unresponsive, refresh the browser — this is normal during application restart.

:::tip
Restoration can take several minutes depending on backup size. Don't interrupt the process or close the browser. If the console appears frozen, wait at least 5 minutes before refreshing.
:::

:::warning
Large backups on under-resourced VMs can cause **server unresponsiveness or a 500 error** during import. If you receive a 500 error:

1. Don't retry immediately — check server logs via SSH first.
2. Verify sufficient free disk space on the VM.
3. Verify the backup file isn't corrupted (re-download from the source server if needed).
4. Contact Netwrix Support if the error persists.
:::

### Import License on the New 2611 Server

1. Navigate to **System Configuration → System Licensing → Import License**.
2. Upload your existing license file.
3. After import, go to **Appliance → Server Information**.
4. Confirm the license shows as active and reflects your expected entitlements.

![Appliance → Server Information — license](server_info_license.webp)

If the license doesn't show as active, or entitlements look incorrect, contact Netwrix Support or your account team before continuing.

---

## Post-Migration Verification

Complete all items in this checklist after you finish the migration.

### Server Health Check

| Check | How to Verify |
|---|---|
| Server version shows 2612.0.1.0 or later | Appliance → Server Information |
| Server responds to browser access | `https://<server>:443` loads normally |
| License imported successfully and active | System Configuration → System Licensing |
| Server date and time are correct (NTP enabled) | Compare the server clock with a trusted time source |

### Re-Enabling Two-Factor Authentication

After you confirm the new server works correctly (responds normally, license is active, and
endpoints check in), re-enable Two-Factor Authentication (2FA) for each administrator account you
disabled before migration. Verify the server clock first: the 2FA codes are time-based, and a clock that differs from real time by more than about 30 seconds makes every 2FA login fail. See [Two Factor Authentication](/docs/endpointprotector/admin/systemconfiguration/adminandaccess.md#two-factor-authentication).

### Restoring Client Connectivity

After you verify the restore and upload the client packages (see [Client Upgrade Management](/docs/endpointprotector/migrationprocedure/clientupgrade)):

1. Reverse whichever method you used to block client connectivity to the new server (re-enable routing, reconnect the network cable, or remove the firewall rule).
2. Monitor **Device Control → Computers** — endpoints should begin checking in within their configured communication interval.

### Endpoint Communication Check

1. Navigate to **Device Control → Computers**.
2. Sort by **Last Seen** column.
3. Verify that endpoints are checking in with recent timestamps (within expected communication interval).
4. Check for any endpoints stuck on old client versions.

![Device Control → Computers — sorted by Last Seen, recent endpoint check-ins](computers_last_seen.webp)

### Policy and Functionality Check

Verify each active module:

| Module | Where to Check |
|---|---|
| Device Control | Device Control → Dashboard |
| Content Aware Protection | Content Aware Protection → Dashboard |
| eDiscovery | eDiscovery → Dashboard |
| Enforced Encryption | Check that EE-protected drives are accessible |
| Reports and Analysis | Reports and Analysis → relevant sub-service |
| Alerts | Check that configured alerts are firing |

:::tip
Generate deliberate test events on a known test machine for each active module. For example: plug in a USB drive (Device Control), transfer a file with sensitive content (CAP), run an eDiscovery scan. Confirm the events appear in the console before declaring the migration complete.
:::

### eDiscovery Scan Locations Verification

:::warning
If you restore an eDiscovery policy with configured **Scan Locations** from a System Configuration Backup, EPP ignores the Scan Locations and runs a full disk scan instead, without reporting an error anywhere. This is a known post-migration issue for any environment using the eDiscovery module.
:::

If you use eDiscovery with Scan Locations configured on any policy, this check is mandatory after restore:

1. Navigate to **eDiscovery** and open each policy that defines Scan Locations.
2. Edit and save the policy — even without changing anything — to re-apply the Scan Locations.
3. Run a scan and confirm it targets only the configured Scan Locations, not the full disk.

### CAP Policy Verification

:::note
In rare cases, a Content Aware Protection (CAP) policy restored from a System Configuration Backup doesn't redistribute correctly and stops triggering, without reporting an error.
:::

If you use Content Aware Protection, Netwrix recommends this check after restore:

1. Test each active CAP policy against a known-blocked transfer to confirm it still triggers.
2. If a policy doesn't trigger, open it, edit it, and save it — even without changing anything. Saving refreshes the cached policy in the policy builder, and the Clients receive the recalculated policy at their next communication interval.
3. After the Clients communicate with the server again, re-test to confirm the policy now triggers correctly.

### Denylists and Allowlists Dictionary Verification

After migration, verify that Denylists and Allowlists dictionaries imported correctly and that
policies relying on them still work as expected.

1. Navigate to **Denylists and Allowlists** and review each dictionary for correct content.
2. Test each policy that relies on a Denylist or Allowlist dictionary to confirm it still applies
   correctly.
3. If a dictionary doesn't display or apply correctly, export it from the old server (if still
   available) and re-upload it to the new server, then re-test.

### DPI / CAP Functionality Verification

If you use Deep Packet Inspection or Content Aware Protection:

1. Verify endpoints trust the root CA certificate.
2. Test a known-blocked transfer to confirm CAP policy is active.
3. If endpoints don't trust the certificates, and you used a **different IP/FQDN**, you may need to push the new root CA via GPO or MDM.

### Backup Creation Verification

1. Navigate to **System Maintenance → System Backup**.
2. Verify that backups are configured and active.
3. Run a test backup and confirm **"Ready to download"** status.

### Log Retention Verification

:::warning
**This is a behavior change from earlier server versions.** Endpoint Protector 2608 introduces
automatic, age-based log rotation for Device Control, Content Aware Protection, and eDiscovery
logs. Earlier versions kept these logs indefinitely unless an administrator deleted them manually.
After migration, Endpoint Protector enables this setting by default at three months and
automatically deletes logs older than three months, together with their associated file shadows.
Endpoint Protector deletes logs already older than the configured period on the first rotation
cycle after the server starts, so export anything you want to keep before you migrate.
:::

After migration, verify:
1. Navigate to **System Configuration → System Settings → Log Settings**.
2. Check the value configured for **Enable Log Rotate After**.
3. Confirm the configured retention period matches your organization's operational and compliance
   needs. Adjust the value if three months doesn't match your retention policy. The value is in
   months, from 1 to 360 — there's no option to disable log rotation entirely.

For the full description of this setting, see [Log Settings](/docs/endpointprotector/admin/systemconfiguration/systemsettings#log-settings).

:::tip
If you need to retain log data for compliance beyond your configured retention period, export it
regularly through **Reports and Analysis** → **Export Logs** and store the exports separately.
Exports also keep the server's log tables smaller, which helps console and report performance.
:::

### Third-Party Integration Reconfiguration

After migration, manually re-import and reconfigure all 3rd-party integrations. While the backup includes configuration data, it doesn't always fully restore credentials and connection secrets, and integration endpoints may require re-registration against the new server.

Re-import and reconfigure each active integration before proceeding to verification:

| Integration | Where to Reconfigure |
|---|---|
| SMTP / Email alerts | System Configuration → System Settings → Email Configuration |
| AD / LDAP | Directory Services → Microsoft Active Directory |
| Entra ID | Directory Services → Azure Active Directory |
| SCIM | Directory Services → SCIM API Configuration |
| SSO | System Configuration → SSO / Single Sign-On |
| SIEM / Syslog | System Configuration → SIEM Settings |
| AWS / S3 / File Shadows | System Configuration → File Shadow Repository |

#### Post-Migration Integration Verification

After reconfiguration, verify each integration is functioning:

| Integration | How to Verify |
|---|---|
| SMTP / Email alerts | Use the built-in test email function; confirm delivery |
| AD / LDAP | Click **Test Connection**; trigger a manual sync; check object counts |
| Entra ID / SSO | Perform a test SSO login in an incognito browser window |
| SIEM / Syslog | Generate a test event; confirm it appears in the SIEM receiver |
| AWS / S3 / File Shadows | Generate a file shadow; confirm it reaches the S3 bucket |

:::warning
**Mandatory if you used an IP address instead of an FQDN for the new server:** Review your SSO configuration after you restore the backup. The SSO response/callback URL registered against the old server address no longer matches, and SSO logins fail until you correct it. You have two options:
1. Manually recreate the SSO configuration in **System Configuration → SSO / Single Sign-On** with the updated response/callback URL, and update the corresponding redirect URI in your identity provider.
2. Raise a Netwrix Support case so Netwrix Support updates the SSO configuration on the backend.
:::

:::warning
AD Sync may appear to complete successfully but only import a partial set of users or groups. Always cross-check the imported object count against your directory — don't rely solely on the "success" status message.
:::

If an integration fails verification, see [Troubleshooting Failed Integrations](/docs/endpointprotector/migrationprocedure/migration-legacy-5x#troubleshooting-failed-integrations).

### Audit Log Backup Verification

:::warning
After migration, the **Audit Log Backup job can enter a state where it runs continuously and never completes**. Always verify that jobs finish within a reasonable timeframe.
:::

After migration, verify:
1. Navigate to **System Maintenance → Audit Log Backups**.
2. Check that any running audit backup jobs have a defined end time and aren't stuck in an active state.
3. If a job has been running for more than 4 hours with no progress, stop it and contact Netwrix Support.

:::tip
Don't start Audit Log Backup jobs immediately after migration. Allow the server to stabilize for 24 hours, then start a test backup and monitor its completion before scheduling recurring jobs.
:::

### Backend Security Updates

For on-premises servers, applying backend security updates (Ubuntu operating system patches and system components) is the customer's responsibility. After the migration is verified, open **System Configuration** → **Server Update** → **Security Updates**, apply any available updates, and make this a routine task. See [Security Updates](/docs/endpointprotector/install/update.md#security-updates).

### Performance Baseline Comparison

Compare current resource utilization with the baseline captured in the prerequisites:

- CPU and RAM usage should be similar or lower than before migration.
- After initial policy recalibration (which may cause a brief CPU spike), utilization should normalize.
- Monitor for 48 hours post-migration before drawing conclusions.

---

## Next Step

Continue to [Client Upgrade Management](/docs/endpointprotector/migrationprocedure/clientupgrade) to bring EPP and Enforced Encryption clients up to the 2611 release.
