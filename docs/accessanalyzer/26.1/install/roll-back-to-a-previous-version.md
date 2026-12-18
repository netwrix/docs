---
title: Rolling Back to a Previous Version
description: Move Access Analyzer back to an earlier release with the Settings page or nwxctl downgrade, what a rollback does and doesn't do, and how to recover if it fails.
sidebar_position: 4.1
---

If an upgrade causes problems, you can move Access Analyzer back to an earlier release. `nwxctl downgrade` does it from the host. A rollback re-points ArgoCD at the older release, using the same mechanism as an upgrade, and leaves automated sync on so self-heal completes the rollback.

:::warning
A rollback changes your database schema. The database setup job (`db-seeds`) runs the newer release's stored down migrations against both Postgres and ClickHouse, and those migrations can drop columns and tables. Back up both databases first, as [Before you roll back](#before-you-roll-back) describes. Read that section first.
:::

## Before You Roll Back

1. **Confirm the last upgrade finished cleanly.** If an earlier upgrade failed partway through its database migrations, `db-seeds` treats the schema as dirty and refuses to roll back. Fix that failure first, or contact Netwrix Support. `sudo nwxctl doctor` has a `Migrations` row that fails when the schema is dirty, or when migrations are pending and nothing is syncing, and `sudo nwxctl db migrations` shows the schema version of each database. A rollback from 1.4.0 to an earlier release also copies the ClickHouse landing tables (`entities`, `ownerships`, `permission_sets`, and `permissions`) back to their earlier layout. When their disk has less free space than 1.1 times their size, that migration fails and leaves the schema dirty, so compare `sudo nwxctl db size` with `sudo nwxctl host disk` first.
2. **Take a backup.** Back up PostgreSQL, ClickHouse, and the k3s datastore, and wait for the backups to finish:

   ```bash
   sudo nwxctl backup create all
   ```

   A rollback can change the ClickHouse schema (collected data and reporting data) as well as the Postgres schema, so both backups matter. `sudo nwxctl backup list postgres` and `sudo nwxctl backup list clickhouse` show the backups you have. `backup create all` skips a target that has nothing to run. A target whose backups are off in **Settings** > **Backups** shows `skipped: backups are disabled in Settings > System`, and one on a size with backups off, such as `micro`, shows `skipped: no postgres-backup CronJob (backups are off at this size)`. When it skips every target, it prints `0 backups taken.` and exits with code `1`, so you have no backup. `backup create postgres` on its own exits with code `1` and `no postgres-backup CronJob in access-analyzer (backups are off at this size); nothing to run`. `backup list postgres` exits with code `1` with the same kind of message, and `backup list` without a target exits with code `2` and `which backups is required`.
3. **Note the version you're rolling back to**, for example `{{previousAppVersion}}`.

## Roll Back to a Release Earlier Than 1.4.0

Releases earlier than 1.4.0 collect through scans, and 1.4.0 and later releases run discovery and classification per source. Neither release can continue the other's runs, so prepare before you roll back across that change:

1. Go to **Discovery > Sources**, and turn on **Pause all sources**. Every run in progress pauses where it is, and no run starts.
2. Go to **Discovery > History**, and wait until no run shows **Running**, **Post-processing**, **Pausing**, **Resuming**, or **Stopping**. Leave the paused runs paused: the rollback cancels every unfinished run.
3. Roll back as this page describes.

After the rollback, Access Analyzer rebuilds scans from your sources:

- Each source gets scans of its own: an Access scan for a File Server or SharePoint Online source, or an Identity sync for an Active Directory or Entra ID source, and a Classification scan for a File Server or SharePoint Online source, even one whose classification was off. Each scan targets that source alone, with the source's settings, classifier selection, and agent label.
- A label-targeted Access scan or Identity sync comes back as it was if nothing it reaches has changed since the upgrade: every label it selects still exists, no other label-targeted Access scan or Identity sync reaches its sources, and every source that carries all of its labels has discovery on, with the settings and agent label the upgrade gave it from that scan. Its sources then get no Access scan or Identity sync of their own. Otherwise, each of its sources gets its own. A rollback soon after the upgrade keeps more label-targeted scans than one after weeks of changes to sources, labels, and settings.
- Several scans of one source, label-targeted Classification scans, schedules, and blackout schedules don't come back.
- No scan runs on a schedule. Each rebuilt scan's schedule is set to daily at 02:00 UTC and turned off, and a restored label-targeted scan keeps its own schedule, turned off. On the Scans page, run each source's Access scan or Identity sync, then its Classification scan, and turn schedules on where you want them.
- Runs stay, under the scan rebuilt for their source. Unfinished runs end as **Cancelled**.
- The first run of each scan collects in full.
- A source's suppression rules apply to its Classification scan.

If you upgrade again later, **Pause all sources** is still on after the upgrade: turn it off at the top of the Sources page. Sources keep the settings, classifier selection, blackout schedules, and agent label they had before the rollback, so changes made to their scans while rolled back don't carry over. A source added while rolled back gets its settings from its scans, as in [Upgrade to 1.4.0](upgrade-to-a-new-version.md#upgrade-to-140).

## Choose a Method

| Install type | Method |
|---|---|
| Connected to the internet | [Settings page](#roll-back-from-the-settings-page) (recommended) or [`nwxctl downgrade`](#roll-back-with-nwxctl) |
| Air-gapped | [`nwxctl downgrade`](#roll-back-with-nwxctl), or [older offline media](#air-gapped-redeploy-older-offline-media) if the older release is no longer in the cluster |

## Roll Back From the Settings Page

You need the **Administrator** role.

1. Go to **Settings > System**.
2. Under the application version, select the version to roll back to.
3. Select **Update**. The confirmation dialog warns: "You are moving to an older version. Downgrading may result in data loss. Consult Netwrix Support before making this change."
4. Select **Update** to confirm.

The app is unavailable for a short time while it redeploys. Reload the page when it finishes.

The Settings page doesn't stop running scans before it rolls back, as `nwxctl downgrade` does. Stop them on the **Sources** page first, or roll back with `nwxctl downgrade`.

This pins the install to the version you chose. Selecting a version also clears the annotation that lets the automatic updater move the install, Automatic updates stop until you [resume them](#resume-automatic-updates).

Air-gapped installs don't show a version picker. Use `nwxctl downgrade` instead.

## Roll Back With nwxctl

Run these commands on the install host. `nwxctl` needs `sudo` because only root can read the k3s kubeconfig.

1. Go back to the previous release, or to a named one:

   ```bash
   sudo nwxctl downgrade
   sudo nwxctl downgrade --to <version> --wait
   ```

   `--to` takes an exact release without a `v` prefix, such as `{{previousAppVersion}}`. `--wait` follows the rollback until it finishes. Without `--to`, the command goes back to the release the last upgrade started from.

   Before it re-pins anything, the command stops every scan and waits until no scan job or pod is left, as an upgrade does. See [Stop scans for an upgrade or rollback](installer-reference.md#stop-scans-for-an-upgrade-or-rollback) for `--drain-timeout` and `--force`. Without `--wait`, scans stay stopped and the command says so: run `sudo nwxctl scan resume` after step 4. A rollback to a release older than 1.4.0 lets scans start again by itself.

   `nwxctl downgrade` leaves automated sync on, so ArgoCD doesn't undo the change and self-heal finishes it. `nwxctl upgrade --to <version> --allow-downgrade` with an older release does the same as `nwxctl downgrade --to <version>`.

   On a connected install that follows a release constraint, which is the default, the command first stops following the constraint. Otherwise the version poller would install the newer release again at its next check. After its first line, the command prints:

   ```text
   No longer following 1.*, so the version poller does not upgrade it again. To follow releases again: nwxctl auto-update on 1.*
   ```

   You don't change the constraint yourself. To [follow releases again](#resume-automatic-updates) afterwards, run the command the message names. An air-gapped install keeps its constraint, because it has no version poller.

2. If leftover resources keep the app showing as not healthy after the rollback completes, preview what a pruning sync removes, then run it:

   ```bash
   sudo nwxctl component sync netwrix --prune --dry-run
   sudo nwxctl component sync netwrix --prune
   ```

   `--prune` deletes resources the older release doesn't include.

3. Confirm that automatic sync is on. Every component should show `on` under `AUTO-SYNC`, `SELF-HEAL`, and `PRUNE`:

   ```bash
   sudo nwxctl component list --all
   ```

   ![nwxctl component list --all listing every component with auto-sync, self-heal, and prune turned on](/images/accessanalyzer/26.1/install/nwxctl-component-list-all.webp)

4. Wait for every application to become healthy:

   ```bash
   sudo nwxctl status --wait
   ```

## Roll Back to a Release Without the nwxctl Pod

Releases before 1.4.0, such as 1.3.0, run no `nwxctl` pod, so a rollback to one replaces the pod that `nwxctl downgrade` runs in with a release that has none. With `--wait`, `nwxctl` notices this and follows the rollback from the host. It prints:

```text
The downgrade replaced the nwxctl pod with a release that has none (<image>); following it from this host.
```

When every application is at the older release and healthy, it prints the following and exits with code `0`:

```text
Downgrade finished. Access Analyzer is now <release>. This release has no nwxctl pod; check it with: nwxctl version
```

If the rollback fails, the command exits with the code and message the upgrade job recorded. If it's still running after 30 minutes, it exits with code `40` and names each application it still waits for, with Argo CD's message for it. `--timeout` changes the 30 minutes. Without `--wait`, the command returns after it records the rollback and nothing follows it, so check the result with `sudo nwxctl version`.

Afterwards:

- `sudo nwxctl version` reports the release. `nwxctl status` and `nwxctl upgrade-status` exit with code `10` until you upgrade again, because they run in the pod.
- Host commands such as `nwxctl preflight` still work, and so does `sudo nwxctl upgrade`, which runs on the host on such a release.
- The host `nwxctl` stays at the newer release.

Steps 3 and 4 of [Roll back with nwxctl](#roll-back-with-nwxctl) run in the cluster, so they exit with code `10` on such a release. Check the result with `sudo nwxctl version` instead.

## Find the Previous Version (Air-Gapped)

`nwxctl upgrade` records the version it upgraded from on the root application:

```bash
sudo kubectl -n argocd get application netwrix \
  -o jsonpath='{.metadata.annotations.dspm\.netwrix\.com/previous-target-revision}'
```

`nwxctl downgrade` without `--to` goes back to that release.

Online upgrades don't record this. Check the release notes or your change records.

## Resume Automatic Updates

Connected installs only. After a rollback, the install stays on the version you chose. To return to automatic updates, give the updater a version constraint to follow again. The rollback message names the command, for example `1.*` for every 1.x release:

```bash
sudo nwxctl auto-update on '1.*'
```

The updater checks every 12 hours. On its next run it starts an upgrade to the newest release that matches the constraint, if one is newer than the installed version.

## Air-Gapped: Redeploy Older Offline Media

A `nwxctl downgrade` rollback works only while the older release's charts and images are still in the cluster. They normally stay there after an upgrade. If they're gone, redeploy the older release's offline media:

```bash
sudo nwxctl upgrade --bundle-dir /path/to/older-dspm-airgap-media --allow-downgrade --dry-run
sudo nwxctl upgrade --bundle-dir /path/to/older-dspm-airgap-media --allow-downgrade
```

`--bundle-dir` takes the archive or the extracted media directory. Without `--allow-downgrade`, `upgrade` refuses media that's the same as or older than the installed version and changes nothing. The command, including `--dry-run`, also requires automated sync to be on. If a previous rollback left it off, run `sudo nwxctl component resume netwrix` first.

`upgrade` doesn't downgrade k3s or the offline package manager. If the media ships different versions, it prints a warning and keeps the installed ones.

## What a Rollback Doesn't Do

- **It doesn't restore dropped data.** `db-seeds` rolls the Postgres and ClickHouse schemas back to match the older release by running the down migrations that each release stores in the database. Those migrations can drop columns and tables, and the data in them is gone. Data created or changed on the newer release stays. To return to the data as it was before the upgrade, restore a backup taken before you upgraded: run `sudo nwxctl backup restore postgres --from TIER/ARCHIVE`, and the same with `clickhouse`, naming the archive that `nwxctl backup list` shows. See [The `backup` commands](installer-reference.md#the-backup-commands).
- **It doesn't downgrade the host.** It leaves k3s, ArgoCD's own version on connected installs, and the installer binary as they are. The host `nwxctl` stays at the newer release: it replaces itself only with a newer one.

## Troubleshooting

**`nwxctl` says an operation on `netwrix` is already in progress.** ArgoCD is still running an earlier sync, for example one that a canceled `nwxctl component sync` started. Wait for it to finish, then run the step again.

**`db-seeds` fails with "database schema is ahead of this release's newest migration."** The stored down migrations are missing or the chain between the current schema and the older release is broken, so `db-seeds` can't roll back safely. Contact Netwrix Support. Don't edit the schema by hand: the stored down migrations are the source of truth for the rollback, and manual changes break the chain `db-seeds` validates.

**After a rollback to 1.3.0, `nwxctl status` exits with code `10`.** That release has no `nwxctl` pod, so commands that run in the cluster can't run until you upgrade again. Run `sudo nwxctl version` to see what the cluster runs. If the rollback is still running, wait for it to finish.

**`nwxctl downgrade` exits with code `40` and says scans were still running.** Nothing was rolled back. Wait for those scans to end, or stop them on the **Sources** page, then run it again, with a longer `--drain-timeout` or with `--force`.

**The install upgraded itself again after a rollback.** Something turned automatic updates back on with a constraint that includes the newer release, such as `nwxctl auto-update on 1.*`. Run `nwxctl auto-update` to see the constraint the updater follows, set one that excludes the newer release, then check the result with steps 3 and 4.

**`nwxctl downgrade` or `nwxctl upgrade` exits with code 16.** Automated sync is off, or a database restore is holding it off. If the message says a database restore paused automated sync, finish the restore first: its output lists the commands that bring the services back, and `nwxctl upgrade-status` shows `Held:` with the reason. Otherwise automated sync was left off. On a connected install, run `sudo nwxctl auto-update on`. On an air-gapped install, run `sudo nwxctl component resume netwrix`. Then retry.
