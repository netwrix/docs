---
title: "EPP Appliance migration guide"
description: "Plan the migration of a self-hosted Endpoint Protector Server from 5.x to the new base image: which article applies, the architecture, and the procedures."
sidebar_position: 10
---

<small><em>Document version: 3.4</em></small>

---

:::warning
**Action Required**

Netwrix discontinued support for Endpoint Protector Server version **5.9.4.2 and all older versions** as of **14 February 2026**. Customers still running any 5.x version are no longer receiving security patches, bug fixes, or technical support.

**Complete migration to the new image-based platform immediately.**

For the full support lifecycle and version status, see: [Netwrix Endpoint Protector Server Supportability](/docs/endpointprotector/gettingstarted/supportability/server-supportability)
:::

:::note
This guide covers **on-premises (Self-Hosted)** deployments only. The Netwrix team migrates Netwrix-hosted **SaaS** appliances directly, so customers don't need to take any action. Unlike the self-hosted paths in this guide, SaaS migrations **do** carry historical log data over as part of that Netwrix-managed process — after migration, SaaS customers see two tabs in the Reports menu: one for historical data still held in MySQL, and one for current data captured and stored in CrateDB going forward. See [Deployment Models: SaaS vs. Self-Hosted Update Cadence](/docs/endpointprotector/gettingstarted/supportability/server-supportability#deployment-models-saas-vs-self-hosted-update-cadence).
:::

---

## Overview

Endpoint Protector's server platform requires a full image migration rather than a simple in-place patch whenever the underlying base image changes. Netwrix introduced a new base image that refreshes the entire server stack: Ubuntu 26.04 LTS, PHP 8.5, and updated MySQL and OpenSSL components. Netwrix first released it as 2608 and now provides it as the **2611 Appliance Base Installer**. The image also introduces **CrateDB**, a new database component dedicated to storing log data going forward, alongside MySQL, which continues to own server configuration and EPP objects (Computers, Users, and Groups).

Every on-premises EPP Server — whether it's still on a legacy 5.x release or on the 2509–2604 image-based platform — needs to complete this migration to reach 2611. You deploy the 2611 base image directly and then restore your backup. There's no intermediate 2608 step.

A server that already runs 2608 doesn't need a migration. Apply the 2612 offline patch in **System Configuration** → **Server Update** → **Software Update**. The 2612 patch is a cumulative hotfix for the 2611 platform, so a server on 2608 receives all the 2611 changes with it.

:::warning The 2611 Base Image Requires a Full Migration
You can't apply 2611 as a cumulative or offline patch on top of an existing 2509–2604 server, the way you move between patches within that platform (for example, 2509 → 2510 → 2604). The 2611 platform is a new base image, so reaching it always requires the full migration procedure described in this guide: deploy a new 2611 VM from the base installer, then restore your configuration backup onto it. There's no in-place upgrade path from 2509–2604 to 2611.
:::

:::note
CrateDB ships empty on a freshly deployed 2611 server. The migration doesn't move any historical log data into it — this matches today's behavior, where System Configuration Backup carries over policies, users, groups, and device rules, but never log data or file shadows. If you need historical logs for compliance or forensics, export them separately (see [Audit Log Backup](/docs/endpointprotector/admin/systemmaintenance/overview#audit-log-backup)) or retain your old server VM, exactly as described in each migration article's prerequisites.
:::

:::warning Use an FQDN Instead of an IP Address
Always address the EPP Server by a fully qualified domain name (FQDN), and configure your EPP Clients and single sign-on (SSO) integrations to use it. When you bind clients or SSO response URLs to an IP address, any migration that changes the server address, including this one, breaks them: SSO logins fail until you correct the response URL, and clients can't reach the new server until you reconfigure them. With an FQDN, you repoint a single DNS record to the new server. Netwrix-hosted SaaS deployments receive an FQDN by default. See [Use an FQDN Instead of an IP Address](/docs/endpointprotector/install/overview#use-an-fqdn-instead-of-an-ip-address).
:::

:::tip Offline Activation Patch
Servers that stay on 2608 still need the Offline Activation Patch to activate Content Aware Protection or eDiscovery. Servers on 2611 and later don't: activation no longer requires a connection to the Netwrix activation service, so you activate the modules directly. A server you deploy from the 2611 base image still needs activation, but activation works without extra setup, so you don't need to activate a trial license first. If a server is stuck on 2608 because it can't reach the activation service, see [Content Aware Protection or eDiscovery Can't Be Activated on 2608](/docs/endpointprotector/migrationprocedure/troubleshooting#content-aware-protection-or-ediscovery-cant-be-activated-on-2608).
:::

:::tip Keep a Routine for Backend Security Updates
For on-premises servers, apply backend security updates (Ubuntu operating system patches and system components) as a routine, both before and after a migration. The new server doesn't update itself. See [Security Updates](/docs/endpointprotector/admin/systemconfiguration/overview#security-updates). Netwrix maintains SaaS-hosted servers, so this applies to self-hosted deployments only.
:::

:::tip Apply the 2612 Hotfix Patch
After you deploy the 2611 base image, Netwrix recommends applying the 2612.0.1.0 offline patch before you restore your backup. 2612 is a cumulative hotfix patch for the 2611 platform. It delivers security hardening (see [ADV-2026-032](https://community.netwrix.com/t/adv-2026-032-sql-injection-vulnerabilities-in-netwrix-endpoint-protector/166369)) and fixes, and it applies to servers that run 2608 or 2611. Because it's cumulative, a server that's still on 2608 receives all the 2611 changes when you apply 2612.
:::

The migration path depends on where you're starting from:

```mermaid
flowchart TD
    Start["Your current EPP Server"] --> Q{"What version are you on?"}

    Q -->|"5.7.0.0 – 5.9.4.1"| Patch["Phase 1: Cumulative Patch<br/>Upgrade to 5.9.4.2<br/>→ apply the 5.9.4.2 offline patch"]
    Patch --> Backup1["Create full backup at 5.9.4.2<br/>→ only 5.9.4.2 backups are accepted"]
    Q -->|"Already on 5.9.4.2"| Backup1

    Q -->|"2509, 2510, 2601, 2602, or 2604"| Backup2["Create backup<br/>→ System Backup v2 export"]
    Q -->|"Already on 2608"| PatchOnly["Apply the 2612 offline patch<br/>→ cumulative, includes the 2611 changes<br/>→ no migration needed"]
    PatchOnly --> Done

    Backup1 --> Deploy["Phase 2: Deploy the 2611 base image<br/>→ fresh VM, same or new IP/FQDN"]
    Backup2 --> Deploy

    Deploy --> Patch2612["Apply the 2612 offline patch<br/>→ recommended, before the backup import"]
    Patch2612 --> Restore["Restore backup onto the patched 2611 server<br/>Upload client packages<br/>→ imports your configuration backup"]
    Restore --> License["Import license on the restored server<br/>→ verify it imported successfully"]
    License --> Verify["Post-Migration Verification"]
    Verify --> ClientUpgrade["Client Upgrade to 2611, then<br/>restore client connectivity"]
    ClientUpgrade --> Done(["✅ Done — running on 2611 with the 2612 patch"])

    classDef startPoint fill:#fdebd3,stroke:#d68910,color:#7e5109
    classDef upgraded fill:#e8f8f0,stroke:#28a745,color:#1e7e34
    classDef backup fill:#fdf6d8,stroke:#d4ac0d,color:#7d6608

    class Start startPoint
    class Backup1,Backup2 backup
    class Done upgraded
```

## Which Article Applies to You

Check your current server version under **Appliance → Server Information**, then follow the matching article.

| Your Current Version | Article to Follow |
|---|---|
| Any version from **5.7.0.0 to 5.9.4.2** (5700, 5710, 5800, 5810, 5820, 5900, 5910, 5920, 5930, 5940, 5941, 5942) | [Migrating from a Legacy 5.x Server to 2611](/docs/endpointprotector/migrationprocedure/migration-legacy-5x) |
| Any version from **2509 to 2604** (2509, 2510, 2601, 2602, 2604) | [Migrating from a 2509–2604 Server to 2611](/docs/endpointprotector/migrationprocedure/migration-2509-2604-image) |
| **2608** (2608.0.1.0) | No migration needed. Apply the 2612 offline patch in **System Configuration** → **Server Update** → **Software Update**. It's cumulative and includes the 2611 changes. |

Both articles converge on the same two final phases, common to every migration regardless of your starting version:

1. [Client Upgrade Management](/docs/endpointprotector/migrationprocedure/clientupgrade) — upgrading EPP and Enforced Encryption (EE) clients to the 2611 release.
2. Post-Migration Verification — see the final section of [your migration article](#which-article-applies-to-you).

## Understanding the Migration Architecture

### Why an Intermediate Version Is Required for Legacy 5.x Servers

The 2611 base image accepts configuration backups only from a fixed set of source versions. If you're on any version older than 5.9.4.2, you must reach 5.9.4.2 first. This is because:

- The internal database schema at 5.9.4.2 is the last known-compatible schema for import into the new image platform.
- The migration process validates the backup format and version checksum before restoring.

After you reach exactly 5.9.4.2, you deploy the 2611 base image and restore your backup there — you don't need to migrate to the older 2510/2604 platform first.

:::note
If you're already on the 2509–2604 image-based platform, a different rule applies — see [Migrating from a 2509–2604 Server to 2611](/docs/endpointprotector/migrationprocedure/migration-2509-2604-image#backup-compatibility).
:::

**Version compatibility matrix:**

| Backup Source Version | Can Be Restored to 2611 |
|---|---|
| Older than 5.7.0.0 | ❌ Step-by-step upgrade path required first |
| 5.7.0.0 – 5.9.4.1 (5.7.0.0, 5.7.1.0, 5.8.0.0, 5.8.1.0, 5.8.2.0, 5.9.0.0, 5.9.1.0, 5.9.2.0, 5.9.3.0, 5.9.4.0, 5.9.4.1) | ❌ Must reach 5.9.4.2 first via cumulative patch |
| **5.9.4.2** | ✅ **Yes — direct to 2611** |
| **2509, 2510, 2601, 2602, 2604, 2608, or 2611** | ✅ **Yes — direct to 2611** |

:::tip
2611 accepts a direct backup restore from any of 2509, 2510, 2601, 2602, 2604, 2608, or 2611, so you don't need an intermediate version.
:::

### New EPP Client and Server Versioning

Starting with the 2509 EPP Server release in October 2025, Netwrix introduced a new versioning scheme. For details, see [Unified EPP Clients and Server Versioning](/docs/endpointprotector/install/overview.md#unified-epp-clients-and-server-versioning). With the 2608 release, EPP Server and EPP/EE Client versions share the same number for the first time. Netwrix releases both as **2608**, and again as **2611**.

---

## Prerequisites, Procedures, and Post-Migration Verification

Prerequisites and the exact migration procedure differ depending on your starting version — see [Which Article Applies to You](#which-article-applies-to-you). Both articles end with their own Post-Migration Verification checklist, since a small number of checks (for example, license validation) apply identically regardless of your starting point.

After completing your migration article, continue to [Client Upgrade Management](/docs/endpointprotector/migrationprocedure/clientupgrade) to bring EPP and EE clients up to the 2611 release.
