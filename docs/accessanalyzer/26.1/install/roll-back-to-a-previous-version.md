---
title: Rolling Back to a Previous Version
description: Move Access Analyzer back to an earlier release with the Settings page or dspmctl, what a rollback does and doesn't do, and how to recover if it fails.
sidebar_position: 4.1
---

If an upgrade causes problems, you can move Access Analyzer back to an earlier release. There's no dedicated `down` or `downgrade` command. A rollback re-points ArgoCD at the older release, using the same mechanism as an upgrade.

:::warning
A rollback changes your database schema. The database setup job (`db-seeds`) runs the newer release's stored down migrations against both Postgres and ClickHouse, and those migrations can drop columns and tables. The backup in [Before you roll back](#before-you-roll-back) covers Postgres only, so ClickHouse (collected data and reporting data) has no backup. Read that section first.
:::

## Before You Roll Back

1. **Confirm the last upgrade finished cleanly.** If an earlier upgrade failed partway through its database migrations, `db-seeds` treats the schema as dirty and refuses to roll back. Fix that failure first, or contact Netwrix Support.
2. **Take a database backup.** Trigger an on-demand Postgres backup and wait for it to finish:

   ```bash
   sudo kubectl create job --from=cronjob/postgres-backup pre-rollback-backup -n access-analyzer
   sudo kubectl get jobs -n access-analyzer -w
   ```

   This backs up Postgres only. It doesn't include ClickHouse (collected data and reporting data), and a rollback can change the ClickHouse schema too.
3. **Note the version you're rolling back to**, for example `{{previousAppVersion}}`.

## Roll Back to a Release Earlier Than 1.4.0

Releases earlier than 1.4.0 collect through scans, and 1.4.0 and later releases run discovery and classification per source. Neither release can continue the other's runs, so prepare before you roll back across that change:

1. Go to **Discovery > Sources**, and turn on **Pause all sources**. Every run in progress pauses where it is, and no run starts.
2. Go to **Discovery > History**, and wait until no run shows **Running**, **Post-processing**, **Pausing**, **Resuming**, or **Stopping**. Leave the paused runs paused: the rollback cancels every unfinished run.
3. Roll back as this page describes.

After the rollback, Access Analyzer rebuilds scans from your sources:

- Each source gets scans of its own: an Access scan for a File Server or SharePoint Online source, or an Identity sync for an Active Directory or Entra ID source, and a Classification scan for a File Server or SharePoint Online source, even one whose classification was off. Each scan targets that source alone, with the source's settings, classifier selection, and agent label.
- A label-targeted Access scan or Identity sync comes back as it was if nothing it reaches has changed since the upgrade: every label it selects still exists, no other label-targeted Access scan or Identity sync reaches its sources, and every source that carries all of its labels has the discovery settings and agent label the upgrade gave it from that scan, whether its automatic discovery is on or off. Its sources then get no Access scan or Identity sync of their own. Otherwise, each of its sources gets its own. A rollback soon after the upgrade keeps more label-targeted scans than one after weeks of changes to sources, labels, and settings.
- Several scans of one source, label-targeted Classification scans, schedules, and blackout schedules don't come back.
- No scan runs on a schedule. Each rebuilt scan's schedule is set to daily at 02:00 UTC and turned off, and a restored label-targeted scan keeps its own schedule, turned off. On the Scans page, run each source's Access scan or Identity sync, then its Classification scan, and turn schedules on where you want them.
- Runs stay, under the scan rebuilt for their source. Unfinished runs end as **Cancelled**.
- The first run of each scan collects in full.
- A source's suppression rules apply to its Classification scan.

If you upgrade again later, **Pause all sources** is still on after the upgrade: turn it off at the top of the Sources page. Sources keep the settings, classifier selection, blackout schedules, and agent label they had before the rollback, so changes made to their scans while rolled back don't carry over. A source added while rolled back gets its settings from its scans, as in [Upgrade to 1.4.0](upgrade-to-a-new-version.md#upgrade-to-140).

## Choose a Method

| Install type | Method |
|---|---|
| Connected to the internet | [Settings page](#roll-back-from-the-settings-page) (recommended) or [`dspmctl`](#roll-back-with-dspmctl) |
| Air-gapped | [`dspmctl`](#roll-back-with-dspmctl), or [older offline media](#air-gapped-redeploy-older-offline-media) if the older release is no longer in the cluster |

## Roll Back From the Settings Page

You need the **Administrator** role.

1. Go to **Settings > System**.
2. Under the application version, select the version to roll back to.
3. Select **Update**. The confirmation dialog warns: "You are moving to an older version. Downgrading may result in data loss. Consult Netwrix Support before making this change."
4. Select **Update** to confirm.

The app is unavailable for a short time while it redeploys. Reload the page when it finishes.

This pins the install to the version you chose. Selecting a version also clears the annotation that lets the automatic updater move the install, so you don't need the extra step the `dspmctl` method requires. Automatic updates stop until you [resume them](#resume-automatic-updates).

Air-gapped installs don't show a version picker. Use `dspmctl` instead.

## Roll Back With dspmctl

Run these commands on the install host. `dspmctl` needs `sudo` because only root can read the k3s kubeconfig.

1. Pin the root application to the older version:

   ```bash
   sudo dspmctl set-revision netwrix <version>
   ```

   Use the version format your install uses:

   | Install type | Format | Example |
   |---|---|---|
   | Connected | no `v` prefix | `{{previousAppVersion}}` |
   | Air-gapped | `v` prefix | `v{{previousAppVersion}}` |

   `set-revision` also turns off automated sync, so ArgoCD doesn't undo the change.

2. **Connected installs only:** stop the automatic updater from upgrading you again:

   ```bash
   sudo kubectl annotate application netwrix -n argocd dspm.netwrix.com/target-revision-managed-by-
   ```

   Skip this step and the updater upgrades the install back to the newest release within 12 hours. Removing the annotation takes the install off automatic updates until you [resume them](#resume-automatic-updates).

3. Apply the change:

   ```bash
   sudo dspmctl sync netwrix --prune
   ```

   `--prune` deletes resources the older release doesn't include. Without it, those leftover resources can keep the app showing as not healthy after the rollback completes.

4. Turn automated sync back on:

   ```bash
   sudo dspmctl enable-auto netwrix
   ```

   :::warning
   Don't skip this step. Without it, the root application never syncs again, and later upgrades, including an air-gapped `dspm-installer upgrade`, stop working.
   :::

   To confirm, run `sudo dspmctl auto-status`. Every application should show **Yes** in all three columns:

   ![dspmctl auto-status listing every application with auto-sync, self-heal, and auto-prune turned on](/images/accessanalyzer/26.1/install/auto-status.webp)

5. Wait for every application to become healthy:

   ```bash
   sudo dspm-installer wait-for-apps
   ```

## Find the Previous Version (Air-Gapped)

`dspm-installer upgrade` records the version it upgraded from on the root application:

```bash
sudo kubectl -n argocd get application netwrix \
  -o jsonpath='{.metadata.annotations.dspm\.netwrix\.com/previous-target-revision}'
```

It also prints a rollback command when it finishes, and when it fails after switching versions. That command is the short form: it runs `sync` without `--prune`. Add `--prune` as in step 3 of the `dspmctl` procedure.

Online upgrades don't record this. Check the release notes or your change records.

## Resume Automatic Updates

Connected installs only. After a rollback, the install stays on the version you chose. To return to automatic updates, give the root application a version constraint for the updater to follow again, such as `1.*` for every 1.x release:

```bash
sudo kubectl annotate application netwrix -n argocd dspm.netwrix.com/target-revision-managed-by='1.*' --overwrite
```

The updater checks every 12 hours. On its next run it starts an upgrade to the newest release that matches the constraint, if one is newer than the installed version. It upgrades a registry install by converting it to downloaded media, as [Upgrade to a new version](upgrade-to-a-new-version.md) describes.

## Air-Gapped: Redeploy Older Offline Media

A `dspmctl` rollback works only while the older release's charts and images are still in the cluster. They normally stay there after an upgrade. If they're gone, redeploy the older release's offline media:

```bash
sudo dspm-installer upgrade --bundle-dir /path/to/older-dspm-airgap-media --allow-downgrade --dry-run
sudo dspm-installer upgrade --bundle-dir /path/to/older-dspm-airgap-media --allow-downgrade
```

Without `--allow-downgrade`, `upgrade` refuses media that's the same as or older than the installed version, exits with code `16`, and changes nothing. The command also requires automated sync to be on. If a previous rollback left it off, run `sudo dspmctl enable-auto netwrix` first.

`upgrade` doesn't downgrade k3s or the offline package manager. If the media ships different versions, it prints a warning and keeps the installed ones.

## What a Rollback Doesn't Do

- **It doesn't restore dropped data.** `db-seeds` rolls the Postgres and ClickHouse schemas back to match the older release by running the down migrations that each release stores in the database. Those migrations can drop columns and tables, and the data in them is gone. Data created or changed on the newer release stays. To return to the data as it was before the upgrade, restore a backup taken before you upgraded. Support can help with that.
- **It doesn't downgrade the host.** It leaves k3s, ArgoCD's own version on connected installs, and the installer binary as they are.

## Troubleshooting

**`dspmctl` says an operation on `netwrix` is already in progress.** ArgoCD is still running an earlier sync, for example one that a canceled `dspmctl sync` started. Wait for it to finish, then run the step again.

**`db-seeds` fails with "database schema is ahead of this release's newest migration."** The stored down migrations are missing or the chain between the current schema and the older release is broken, so `db-seeds` can't roll back safely. Contact Netwrix Support. Don't edit the schema by hand: the stored down migrations are the source of truth for the rollback, and manual changes break the chain `db-seeds` validates.

**The install upgraded itself again after a rollback.** You skipped step 2 of the `dspmctl` rollback. Run it, then repeat steps 1, 3, and 4.

**`dspm-installer upgrade` exits with code 16 saying automated sync is off.** A previous rollback skipped `enable-auto`. Run `sudo dspmctl enable-auto netwrix` and retry.
