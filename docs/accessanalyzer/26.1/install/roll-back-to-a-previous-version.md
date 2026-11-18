---
title: Rolling Back to a Previous Version
description: Move Access Analyzer back to an earlier release with the Settings page or nwxctl downgrade, what a rollback does and doesn't do, and how to recover if it fails.
sidebar_position: 4.1
---

If an upgrade causes problems, you can move Access Analyzer back to an earlier release. `nwxctl downgrade` does it from the host. A rollback re-points ArgoCD at the older release, using the same mechanism as an upgrade, and leaves automated sync on so self-heal finishes the job.

:::warning
A rollback changes your database schema. The database setup job (`db-seeds`) runs the newer release's stored down migrations against both Postgres and ClickHouse, and those migrations can drop columns and tables. Back up both databases first, as [Before you roll back](#before-you-roll-back) describes. Read that section first.
:::

## Before You Roll Back

1. **Confirm the last upgrade finished cleanly.** If an earlier upgrade failed partway through its database migrations, `db-seeds` treats the schema as dirty and refuses to roll back. Fix that failure first, or contact Netwrix Support.
2. **Take a backup.** Back up PostgreSQL, ClickHouse, and the k3s datastore, and wait for the backups to finish:

   ```bash
   sudo nwxctl backup create all
   ```

   A rollback can change the ClickHouse schema (scan results and reporting data) as well as the Postgres schema, so both backups matter. `sudo nwxctl backup list postgres` and `sudo nwxctl backup list clickhouse` show the backups you have.
3. **Note the version you're rolling back to**, for example `{{previousAppVersion}}`.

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

This pins the install to the version you chose. Selecting a version also clears the annotation that lets the automatic updater move the install, so you don't need the extra step the `nwxctl` method requires. Automatic updates stop until you [resume them](#resume-automatic-updates).

Air-gapped installs don't show a version picker. Use `nwxctl downgrade` instead.

## Roll Back With nwxctl

Run these commands on the install host. `nwxctl` needs `sudo` because only root can read the k3s kubeconfig.

1. Go back to the previous release, or to a named one:

   ```bash
   sudo nwxctl downgrade
   sudo nwxctl downgrade --to <version> --wait
   ```

   `--to` takes an exact release without a `v` prefix, such as `{{previousAppVersion}}`. `--wait` follows the rollback until it finishes. Without `--to`, the command goes back to the release the last upgrade started from.

   `nwxctl downgrade` leaves automated sync on, so ArgoCD doesn't undo the change and self-heal finishes it.

2. **Connected installs only:** stop the automatic updater from upgrading you again. Give it a constraint that excludes the newer release, for example the 1.4 line:

   ```bash
   sudo nwxctl auto-update on 1.4.*
   ```

   Skip this step and the updater upgrades the install back to the newest release within 12 hours. `nwxctl auto-update` shows the constraint the updater follows. You can [resume automatic updates](#resume-automatic-updates) later.

3. If leftover resources keep the app showing as not healthy after the rollback completes, preview what a pruning sync removes, then run it:

   ```bash
   sudo nwxctl component sync netwrix --prune --dry-run
   sudo nwxctl component sync netwrix --prune
   ```

   `--prune` deletes resources the older release doesn't include.

4. Confirm that automatic sync is on. Every component should show `on` under `AUTO-SYNC`, `SELF-HEAL`, and `PRUNE`:

   ```bash
   sudo nwxctl component list --all
   ```

   ![dspmctl auto-status listing every application with auto-sync, self-heal, and auto-prune turned on](/images/accessanalyzer/26.1/install/auto-status.webp)

5. Wait for every application to become healthy:

   ```bash
   sudo nwxctl status --wait
   ```

## Find the Previous Version (Air-Gapped)

`nwxctl upgrade` records the version it upgraded from on the root application:

```bash
sudo kubectl -n argocd get application netwrix \
  -o jsonpath='{.metadata.annotations.dspm\.netwrix\.com/previous-target-revision}'
```

`nwxctl downgrade` without `--to` goes back to that release.

Online upgrades don't record this. Check the release notes or your change records.

## Resume Automatic Updates

Connected installs only. After a rollback, the install stays on the version you chose. To return to automatic updates, give the updater a version constraint to follow again, such as `1.*` for every 1.x release:

```bash
sudo nwxctl auto-update on '1.*'
```

The updater checks every 12 hours. On its next run it starts an upgrade to the newest release that matches the constraint, if one is newer than the installed version. It upgrades a registry install by converting it to downloaded media, as [Upgrade to a new version](upgrade-to-a-new-version.md) describes.

## Air-Gapped: Redeploy Older Offline Media

A `nwxctl downgrade` rollback works only while the older release's charts and images are still in the cluster. They normally stay there after an upgrade. If they're gone, redeploy the older release's offline media:

```bash
sudo nwxctl upgrade --bundle-dir /path/to/older-dspm-airgap-media --allow-downgrade --dry-run
sudo nwxctl upgrade --bundle-dir /path/to/older-dspm-airgap-media --allow-downgrade
```

Without `--allow-downgrade`, `upgrade` refuses media that's the same as or older than the installed version and changes nothing. The command also requires automated sync to be on. If a previous rollback left it off, run `sudo nwxctl component resume netwrix` first.

`upgrade` doesn't downgrade k3s or the offline package manager. If the media ships different versions, it prints a warning and keeps the installed ones.

## What a Rollback Doesn't Do

- **It doesn't restore dropped data.** `db-seeds` rolls the Postgres and ClickHouse schemas back to match the older release by running the down migrations that each release stores in the database. Those migrations can drop columns and tables, and the data in them is gone. Data created or changed on the newer release stays. To return to the data as it was before the upgrade, restore a backup taken before you upgraded. Support can help with that.
- **It doesn't downgrade the host.** It leaves k3s, ArgoCD's own version on connected installs, and the installer binary as they are.

## Troubleshooting

**`nwxctl` says an operation on `netwrix` is already in progress.** ArgoCD is still running an earlier sync, for example one that a canceled `nwxctl component sync` started. Wait for it to finish, then run the step again.

**`db-seeds` fails with "database schema is ahead of this release's newest migration."** The stored down migrations are missing or the chain between the current schema and the older release is broken, so `db-seeds` can't roll back safely. Contact Netwrix Support. Don't edit the schema by hand: the stored down migrations are the source of truth for the rollback, and manual changes break the chain `db-seeds` validates.

**The install upgraded itself again after a rollback.** You skipped step 2 of the `nwxctl` rollback. Run it, then check the result with steps 4 and 5.

**`nwxctl upgrade` exits with code 16 saying automated sync is off.** Automated sync was left off. On a connected install, run `sudo nwxctl auto-update on`. On an air-gapped install, run `sudo nwxctl component resume netwrix`. Then retry.
