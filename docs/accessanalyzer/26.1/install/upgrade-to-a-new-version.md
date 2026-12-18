---
title: Upgrade to a New Version
description: How to upgrade Access Analyzer from the Settings page, automatically, or with nwxctl upgrade, including air-gapped installs, releases from before nwxctl, rollback, exit codes, and how to check the result.
sidebar_position: 4
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::warning
Upgrading to 1.4.0 from an earlier release replaces its scans with each source's own discovery and classification, and every source collects again in full afterwards. Read [Upgrade to 1.4.0](#upgrade-to-140) first.
:::

:::warning
An install on a release earlier than 1.2.0 can upgrade to 1.4.0 or later only with `nwxctl upgrade` on the server, whatever your install type. An install on 1.2.0 can't upgrade directly to 1.4.0 or later from the **Settings** page or automatically: run `nwxctl upgrade` on the server, or upgrade it to 1.3.0 from the **Settings** page first. See [Upgrade from 1.2.0 or earlier](#upgrade-from-120-or-earlier).

To upgrade from the host on a server that runs 1.3.0 or earlier, use `nwxctl`. `dspm-installer` 1.0.22 and earlier can't upgrade to 1.4.0 or later. `dspm-installer` 1.0.23 can only on a connected `upgrade --download`, where it first switches to `nwxctl`. See [Upgrade from a release with no nwxctl pod](#upgrade-from-a-release-with-no-nwxctl-pod).
:::

How you upgrade Access Analyzer depends on how you installed it.

| Install | How it upgrades |
|---|---|
| **Connected** (the default) | The upgrade downloads the new release's offline media from Netwrix, verifies it, and loads it into the cluster. Start it from the **Settings** page, let the version poller start it, or run `nwxctl upgrade` on the host. |
| **Air-gapped** | You download the new media on a connected machine, copy it to the server, and run `nwxctl upgrade --bundle-dir`. |
| **Registry** (a connected install made before media installs, or with `DSPM_MEDIA_INSTALL=false`) | `nwxctl` doesn't support it. Convert the install before you upgrade it to this release. See the [Registry install](#upgrade) tab. |

{/* TODO(owner): confirm the wording for registry installs */}

Pick the tab that matches your install. You upgrade only the server: deployed agents run the new release's connectors from their next run. See [Agents and upgrades](../configuration/agents/index.md#agents-and-upgrades).

`nwxctl` is the one command for installing and operating Access Analyzer. Cluster commands such as `nwxctl upgrade` run in the `nwxctl` pod in the `argocd` namespace. The binary on the host forwards them and passes the terminal and the exit code through. Before every command, the host binary compares its version with the pod's, and when the pod is newer it replaces itself with the pod's binary. You don't need the `argocd` command-line interface (CLI) on the host.

Run `nwxctl` with `sudo`. Only root can read the default kubeconfig at `/etc/rancher/k3s/k3s.yaml`, so without `sudo`, a cluster command exits with code `3`.

:::note
On Red Hat Enterprise Linux (RHEL) and similar distributions, `/usr/local/bin` usually isn't on the `PATH`, so `nwxctl` can fail with `command not found`. Run it by its full path instead, for example `sudo /usr/local/bin/nwxctl`.

Every upgrade to 1.4.0 or later installs `nwxctl` in `/usr/local/bin`, including an upgrade from the **Settings** page or an automatic update. A job named `host-nwxctl` does it at the start of the upgrade: it copies the release's `nwxctl` to `/var/lib/dspm/installer/nwxctl` when that file is missing or older, and links `/usr/local/bin/nwxctl` to it. It never installs an older release. You don't need to install it yourself afterwards. If `nwxctl` is still missing, see [Troubleshooting an Upgrade](#troubleshooting-an-upgrade).
:::

## Download the Latest Installer

Confirm that the host runs a current `nwxctl` before you upgrade. A server that already runs `nwxctl` refreshes the host binary from the cluster before every command, so you don't need to download it. Download the latest binary when you upgrade from a release before 1.4.0, which has no `nwxctl`, or on an air-gapped host.

1. Read your license key into an environment variable.

   ```bash
   read -rs LICENSE_KEY && export LICENSE_KEY
   ```

2. Download the installer and replace the copy in `/usr/local/bin`.

   ```bash
   ARCH=$(uname -m | sed 's/x86_64/amd64/;s/aarch64/arm64/')
   TMP_FILE=$(mktemp)
   curl -Lf -o "$TMP_FILE" \
     "https://raw.pkg.keygen.sh/v1/accounts/netwrix/artifacts/nwxctl-linux-$ARCH?auth=license:${LICENSE_KEY}&channel=stable"
   sudo install -m 0755 "$TMP_FILE" "/usr/local/bin/nwxctl"
   rm -f "$TMP_FILE"
   ```

3. Confirm the version.

   ```bash
   nwxctl version
   ```

   The `Host binary` row should show `{{installerVersion}}` or later. [Release and installer versions](../release-notes/versions.md) lists the installer for each release.

If the server has no network access, run these commands on a connected machine with the same architecture, then copy `/usr/local/bin/nwxctl` to the same path on the server with `scp` or removable media. The release media also carries the binary, as `nwxctl-linux-<arch>` at the root of the extracted media. A server that already runs `nwxctl` takes it from there with `sudo nwxctl self-update --bundle-dir <path-to-extracted-media>`. On a server that runs a release before 1.4.0, run the media's binary directly, as [Upgrade from a release with no nwxctl pod](#upgrade-from-a-release-with-no-nwxctl-pod) describes.

## Check Which Version Is Running

Check which version is running:

```bash
sudo nwxctl version
```

Compare the `Release` row with the latest release, {{appVersion}}. If they match, Access Analyzer is already up to date. [Release and installer versions](../release-notes/versions.md) lists every release.

## Upgrade From 1.2.0 or Earlier

An install on a release earlier than 1.2.0 can upgrade to 1.4.0 or later only with `nwxctl upgrade` on the server. This applies to every install type: the **Settings** page and automatic updates can't upgrade such an install to 1.2.0 or later. An install on 1.2.0 can't upgrade directly to 1.4.0 or later from the **Settings** page or automatically, because both run `dspm-installer` 1.0.21, which refuses 1.4.0 and later before it changes anything. Run `nwxctl upgrade` on the server, or, on a connected install, upgrade to 1.3.0 from the **Settings** page first, then to 1.4.0 or later with any method on this page.

Run the command for your install type. [Upgrade from a release with no nwxctl pod](#upgrade-from-a-release-with-no-nwxctl-pod) gives the full steps.

| Install | Run |
|---|---|
| **Connected** | `sudo nwxctl upgrade`, after you [download the latest installer](#download-the-latest-installer) |
| **Air-gapped** | `upgrade --bundle-dir` with the `nwxctl-linux-<arch>` binary from the new release's media, after you [download the new release](#download-the-new-release) |
| **Registry** | `nwxctl` doesn't support it. See the [Registry install](#upgrade) tab. |

The connected command upgrades to the newest release the install's version constraint allows. To upgrade to a specific release, add `--to <version>`.

After the install runs 1.2.1 or later, every upgrade method on this page works.

## Upgrade From a Release With No nwxctl Pod

Releases before 1.4.0, such as 1.3.0, have no `nwxctl` pod. On a cluster that still runs one, no pod can run the upgrade, so the host runs it, as `dspm-installer upgrade` did. Run this upgrade with `nwxctl`. `dspm-installer` 1.0.22 and earlier can't upgrade to 1.4.0 or later. `dspm-installer` 1.0.23 can only on a connected `upgrade --download`, where it first switches to `nwxctl`. A refused upgrade stops before it changes anything.

On a connected install, [download the latest installer](#download-the-latest-installer), then run:

```bash
sudo nwxctl upgrade --to <version>
```

On an air-gapped install, run the `nwxctl` that the new release's media carries. These steps also work on a connected install, from media you copied to the server.

1. [Download the new release](#download-the-new-release) to `/etc/dspm/media` on the server.
2. Extract the archive.

   ```bash
   sudo mkdir -p /etc/dspm/media/extracted
   sudo tar -xzf /etc/dspm/media/dspm-airgap-media-v<version>-<arch>.tar.gz -C /etc/dspm/media/extracted
   ```

3. Run the upgrade with the media's `nwxctl-linux-<arch>` binary.

   ```bash
   sudo /etc/dspm/media/extracted/nwxctl-linux-<arch> upgrade --bundle-dir /etc/dspm/media/extracted
   ```

The command needs root. It prints:

```text
This release has no nwxctl pod yet, so the upgrade runs on this host.
```

It then waits until the install is healthy and ends with `Upgrade finished in <time>.` The upgrade also installs `nwxctl` in `/usr/local/bin`, so afterwards you run `sudo nwxctl` as on any other install.

Every other `nwxctl` command that runs in the cluster exits with code `10` on such a release until the upgrade is done. The message reads `the cluster runs a release from before the nwxctl pod, so this command cannot run on it`. Host commands such as `nwxctl preflight` still work.

## Upgrade to 1.4.0

Releases earlier than 1.4.0 collect through scans. 1.4.0 and later releases have no scans: each source owns its discovery and, for File Server and SharePoint Online sources, its classification, and both run continuously. See [Discovery and classification](../admin/discovery-and-classification/index.md). The upgrade turns your scans into settings on the sources they reached, so there's nothing to re-create. The upgrade itself runs as on this page.

### What the Upgrade Does With Your Scans

- **Sources.** Every source gets discovery, with automatic runs on. A File Server or SharePoint Online source gets classification too. Automatic classification is on only where a Classification scan with its schedule on reached the source. A source that only manual or unscheduled Classification scans reached keeps their settings and classifier selection with automatic classification off, so **Run now** still classifies it on request.
- **Which sources a scan reached.** A scan reached the sources it listed, or, for a scan that targeted labels, the sources that carried all of its labels at the time of the upgrade. Labels stay on the sources, for organizing and filtering only.
- **Settings.** A source that one scan reached keeps that scan's settings, including its overrides for the source. A source that several scans of the same kind reached gets the settings they agree on, with their include lists merged, as long as each of them listed shares or site collections to include and they agree on the other scope settings. Otherwise the source gets the type's default settings, which cover every share or site collection. Review those sources after the upgrade: their first discovery run starts at that scope.
- **Classifiers and agent.** A source's classification keeps the classifier selection of the newest Classification scan that ran on it, and the source keeps the agent label of the newest scan that ran on it with one.
- **Differential classification.** **Differential scan** for File Server and SharePoint Online classification now defaults to on, also where a scan's settings didn't set it. Turn it off on a source's **Classification** step where every run must read every file.
- **Schedules.** Scan schedules don't carry over. Every process collects continuously, with a refresh interval of 5 days and no blackout schedule. Set these on each source's **Schedule** step; see [Schedule and data freshness](../admin/discovery-and-classification/schedule-and-freshness.md).
- **Suppression rules.** A rule that applied to one scan applies to every source that scan reached.
- **Runs.** Earlier runs stay on the History page under their source. Runs still in progress at the upgrade end as **Cancelled**.

### After the Upgrade

- **Every source collects again in full.** The first discovery run of each source reads the whole source, and its first classification run reads every qualifying file. Until a source's first discovery run under the new release completes, some reports show less than before.
- **Classification waits.** Each source's classification starts after its first discovery run under the new release has ended. Findings from before the upgrade stay visible meanwhile.
- **Reports during the first runs.** Dashboards and reports keep each source's earlier data until the source's first report refresh after its first discovery run. Some report data is missing until a particular source has collected again:
  - Entra ID users, groups, and role assignments, and the Entra ID cards of the identity dashboards, are empty until the Entra ID source completes its first discovery run. The Home page's user count leaves out cloud-only Entra ID users until then.
  - SharePoint Online guest access, and users' Entra ID details in SharePoint reports, wait for the Entra ID source. The members of SharePoint and Entra ID groups wait for both the SharePoint Online and the Entra ID source.
  - Active Directory group creation dates, and foreign principals by trusted domain, wait for the Active Directory source.
  - File Server open access results don't count Pre-Windows 2000 Compatible Access as holding Everyone or Authenticated Users until the Active Directory source has collected again.
  - The group memberships that Active Directory sources share, which file server access results expand through, keep their pre-upgrade build until every Active Directory source with discovery on has completed a discovery run since the upgrade. The Entra ID group data that Entra ID sources share does the same. A source with discovery off doesn't hold them back. Each source's own report data updates as that source finishes.
- **The first report refresh takes longer.** Each file server rebuilds its report data in full once.
- **Capacity.** Every source starts its first runs at the upgrade, so the server is busier than usual until they finish. The refresh interval decides which sources go first; see [How the interval sets the order](../admin/discovery-and-classification/schedule-and-freshness.md#how-the-interval-sets-the-order).
- **Bookmarks and integrations.** Links to the old Scans and Scan executions pages open the Sources and History pages. Scripts that call the scans API (`/api/v1/scans`), or filter runs by the Access scan or Identity sync type, must change.

To return to a release earlier than 1.4.0, see [Roll back to a release earlier than 1.4.0](roll-back-to-a-previous-version.md#roll-back-to-a-release-earlier-than-140).

## Choose an Upgrade Command

Find your situation in the table and run its command on the server. Every command in the table runs `nwxctl upgrade`, except the ones that connect an air-gapped install.

| You want to | Run |
|---|---|
| Upgrade a connected install to the newest release the constraint allows | `sudo nwxctl upgrade` |
| Upgrade a connected install to a specific release | `sudo nwxctl upgrade --to <version>` |
| Upgrade a connected install from media you copied to the server | `sudo nwxctl upgrade --bundle-dir <path-to-extracted-media>` |
| Upgrade an air-gapped install | `sudo nwxctl upgrade --bundle-dir <path-to-archive>` |
| Connect an air-gapped install | `sudo nwxctl connect --yes --license-key "$LICENSE_KEY"` |
| Connect an air-gapped install and upgrade it | Run `nwxctl connect`, then `nwxctl upgrade --to <version>` as a second command |
| Redeploy the installed release, or downgrade | Add `--allow-downgrade` to the upgrade command, or run `nwxctl downgrade`. On a connected install, a downgrade stops the install from following its release constraint. See [Roll back an upgrade](#roll-back-an-upgrade). |
| Preview any of these without changing anything | Add `--dry-run` |

Without `--to`, `nwxctl upgrade` upgrades to the newest release that matches the install's version constraint. `--to` takes an exact release. To follow a constraint such as `1.*` automatically, run `nwxctl auto-update on 1.*`. For converting and connecting, see [Convert or connect an install](convert-or-connect-an-install.md).

These changes have no command:

- **Connected to air-gapped.** `nwxctl connect` works in one direction only, so returning to air-gapped takes a reinstall. `upgrade --bundle-dir` works on a connected install, but the install stays connected: the version poller stays on and the license key stays saved.
- **Connect and upgrade in one run.** `nwxctl connect` doesn't redeploy or change the release, so the upgrade is a second command.
- **`nwxctl upgrade` without `--bundle-dir` on an air-gapped install.** The command refuses. Use `--bundle-dir`, or run `nwxctl connect` first.

## Upgrade

<Tabs groupId="install-mode">
<TabItem value="connected" label="Connected upgrade">

All three ways to upgrade a connected install run the same upgrade. Only one upgrade can run at a time.

### Upgrade from the Settings page

You need the **Administrator** role.

An install on a release earlier than 1.2.0 can't upgrade to 1.2.0 or later from this page, and an install on 1.2.0 can't upgrade to 1.4.0 or later from it. [Upgrade it from the server](#upgrade-from-120-or-earlier) instead.

1. Go to **Settings** > **System**.
2. Select the version and click **Update**. The confirmation says the app downloads the release media and is briefly unavailable.
3. Watch the progress through these phases: **Checking prerequisites**, **Downloading media**, **Deploying**, and **Waiting for services**.
4. When the upgrade finishes, reload the page.

If the upgrade fails, the page shows the reason and what to do next.

| What you see | What it means |
|---|---|
| **Check the license** | Netwrix rejected the license. Nothing changed. |
| **The upgrade couldn't start**, **No release available**, or **Download failed** | Nothing changed. For a download failure, free some disk space and click **Retry**. |
| **Retry or contact support** | The installer couldn't load the media. Nothing changed. |
| **The upgrade failed while applying**, **The new version didn't become healthy**, or **The new version failed to start** | The cluster may have changed. Click **Roll back** to return to the previous version. |
| **Contact support** | The installer couldn't apply the new version. |

If another upgrade is already running, the page says so.

### Upgrade automatically

The version poller checks for new releases every 12 hours. When a newer release matches the install's version constraint and Netwrix has published its media, the poller starts the same upgrade the **Settings** page starts.

Automatic updates can't upgrade an install on a release earlier than 1.2.0 to 1.2.0 or later, or an install on 1.2.0 to 1.4.0 or later. [Upgrade it from the server](#upgrade-from-120-or-earlier) instead.

If an upgrade fails partway through deploying, the poller doesn't retry it. `nwxctl upgrade-status` shows the poller's reason and ends with a `Next:` line, `nwxctl upgrade --to <release>`. Fix the cause, then run that command on the host with `sudo`. `nwxctl auto-update` shows whether new releases install themselves and, if they don't, why, such as an install pinned to one release. It also shows whether Argo CD keeps the install matching its release (self-heal), whether the poller checks for releases and when it last checked, and the installed release. `nwxctl auto-update off` turns them off.

### Upgrade from the host

Preview the upgrade first. `--dry-run` prints the plan and changes nothing:

```bash
sudo nwxctl upgrade --dry-run
```

The dry run runs the same preconditions as the upgrade, so it needs automated sync on and exits with code `16` when it's off. When no newer release is known yet, it exits with code `20` and `no newer release is known yet; name one with --to VERSION`. Name the release with `--to`, for example `sudo nwxctl upgrade --to {{appVersion}} --dry-run`.

Upgrade to the newest release that matches the install's version constraint:

```bash
sudo nwxctl upgrade
```

Upgrade to a specific release and follow it until it finishes, which takes 15 to 20 minutes:

```bash
sudo nwxctl upgrade --to {{appVersion}} --wait
```

Without `--wait`, the command returns when it has recorded the upgrade, and prints how to follow it:

```text
Upgrade 1.4.2 -> 1.5.0 started.
Check on it with: nwxctl upgrade-status --wait
The host binary refreshes itself from the cluster once the upgrade is done.
```

`nwxctl upgrade-status` shows the latest upgrade as `Idle`, `Running`, `Held`, `Succeeded`, or `Failed`, whoever started it. `nwxctl upgrade-status --wait` follows a running upgrade and exits with its code: `0` on success, `60` when the upgrade is held or an application's sync failed, and the upgrade's own code on failure. A `Held` upgrade names the reason, such as `automated sync is off for netwrix`, with the command that fixes it.

`nwxctl upgrade` uses the license key the install already holds. It refuses `--license-key`, because a key on the command line is visible in the process list. `nwxctl license show` prints the stored key, masked.

To upgrade a connected install from media you already copied to the server, extract the archive and pass the extracted directory. A connected install inspects the media before it upgrades, which works only on an extracted directory, so it refuses the archive with exit code `21` and `is a file; give the extracted bundle directory`:

```bash
sudo mkdir -p /etc/dspm/media/extracted
sudo tar -xzf /etc/dspm/media/dspm-airgap-media-v<version>-<arch>.tar.gz -C /etc/dspm/media/extracted
sudo nwxctl upgrade --bundle-dir /etc/dspm/media/extracted
```

The install stays connected afterwards. See [Download the new release](#download-the-new-release) for how to get the archive.

### What an upgrade does

1. Checks the preconditions: the cluster runs from offline media, the root application's automated sync is on, the release is newer than the installed one, and the server has enough disk space. If any check fails, the upgrade stops and changes nothing.
2. Downloads and checks the media, or reuses media already on disk.
3. Stops every scan and waits until none is left. See [Stop scans for an upgrade or rollback](installer-reference.md#stop-scans-for-an-upgrade-or-rollback).
4. Grows every volume claim that's smaller than the installed size needs, where the claim's StorageClass can expand volumes in place. Growing a claim keeps its data, so the upgrade takes no backup first. A claim that can't grow keeps its size, and the upgrade goes on with a warning. See [Grow volume claims that are too small](change-the-deployment-size.md#grow-volume-claims-that-are-too-small).
5. Pauses automated sync, so ArgoCD doesn't act on a half-loaded release.
6. Removes images older than the previous release from the in-cluster registry. The registry keeps the current release and the one before it.
7. Loads the new charts and images into the cluster and points the root application at the new version.
8. Turns automated sync back on, waits for every application to become healthy, and lets scans start again.
9. Deletes the downloaded media.

If something interrupts the upgrade (a dropped SSH session or a stopped pod), the upgrade turns automated sync back on before it exits. Run the same command again to finish the upgrade.

</TabItem>
<TabItem value="airgap" label="Air-gapped upgrade">

An air-gapped upgrade loads the new release into the cluster from the newer offline media archive. The upgrade reads only the cluster and the media, so it needs no network access. It upgrades the Access Analyzer services and ArgoCD. It doesn't upgrade the underlying k3s platform or the offline package manager. If the media targets a different version of either, the command prints a warning that names both versions and continues with the installed ones.

Before it changes anything, the command checks that the server runs from offline media, that the media carries a newer version than the one installed, and that automated sync is on for the `netwrix` app. If any check fails, it stops and nothing in the cluster changes.

### Download the new release

[Download the latest installer](#download-the-latest-installer) first. Then download the new media the same way you did for the install, with the new release's version number.

1. Read your license key into an environment variable, if it isn't already set.

   ```bash
   read -rs LICENSE_KEY && export LICENSE_KEY
   ```

2. Download the offline media archive for the new release.

   ```bash
   ARCH=$(uname -m | sed 's/x86_64/amd64/;s/aarch64/arm64/')
   VERSION='{{appVersion}}'  # the latest release; change it to upgrade to another one
   sudo mkdir -p /etc/dspm/media
   sudo curl -Lf -o "/etc/dspm/media/dspm-airgap-media-v${VERSION}-${ARCH}.tar.gz" \
     "https://raw.pkg.keygen.sh/v1/accounts/netwrix/artifacts/dspm-airgap-media-v${VERSION}-${ARCH}.tar.gz?auth=license:${LICENSE_KEY}&channel=stable"
   ```

   Keep its name as downloaded. An install and an air-gapped upgrade read the archive as it is. If the server has no network access, run these commands on a connected machine with the same architecture, then copy the archive to the server with `scp` or removable media, along with the installer. Keep the `channel=stable` parameter. Without it, the registry can return a pre-release build.

3. Confirm the archive downloaded completely.

   ```bash
   ls -lh "/etc/dspm/media/dspm-airgap-media-v${VERSION}-${ARCH}.tar.gz"
   ```

   The file should be about 3.5 GB. If it's much smaller, the download didn't finish. Repeat step 2.

### Run the upgrade

1. Optionally, check the media first. `nwxctl media verify` takes only an extracted directory, so extract a copy of the archive into an empty directory. The upgrade itself takes the archive as it is.

   ```bash
   sudo mkdir -p /etc/dspm/media/extracted
   sudo tar -xzf /etc/dspm/media/dspm-airgap-media-v<version>-<arch>.tar.gz -C /etc/dspm/media/extracted
   sudo nwxctl media verify /etc/dspm/media/extracted
   ```

2. Preview the upgrade. `--dry-run` validates the media and the preconditions and prints the planned changes without touching the cluster. It stops with the same refusals as the upgrade: exit code `2` when the media is the version already installed, which `--allow-downgrade` lifts, and exit code `16` when automated sync is off.

   ```bash
   sudo nwxctl upgrade --bundle-dir /etc/dspm/media/dspm-airgap-media-v<version>-<arch>.tar.gz --dry-run
   ```

   The summary shows the installed version, the version in the media, and the k3s, offline package manager, and ArgoCD versions on each side. Fix anything it reports before you continue.

3. Run the upgrade.

   ```bash
   sudo nwxctl upgrade --bundle-dir /etc/dspm/media/dspm-airgap-media-v<version>-<arch>.tar.gz
   ```

   The command first stops every scan and waits until none is left (see [Stop scans for an upgrade or rollback](installer-reference.md#stop-scans-for-an-upgrade-or-rollback)) and grows the volume claims that are smaller than the installed size needs (see [Grow volume claims that are too small](change-the-deployment-size.md#grow-volume-claims-that-are-too-small)). It then loads the chart snapshot and container images into the cluster, applies the bundled ArgoCD manifest, and re-seeds the registry pull secret into every application namespace. It then re-pins the `netwrix` app to the new version and records the previous version in the `dspm.netwrix.com/previous-target-revision` annotation. Finally, it waits for every application to become Synced and Healthy. Add `--wait` to follow the upgrade to the end. The wait defaults to 30 minutes. Pass `--timeout` with a duration such as `45m` to change it.

   Exit code `0` means the cluster runs the new release and every application is healthy. For any other code, see [Upgrade exit codes](#upgrade-exit-codes).

On an air-gapped install, `--bundle-dir` takes the archive or an extracted directory. The command unpacks an archive into the media directory first, as for an install, and removes the unpacked copy after a healthy upgrade. `nwxctl media verify <directory>` checks an extracted directory before you use it. `--allow-downgrade` lifts the "newer version" check for an intentional redeploy of the same version or a downgrade. `--kubeconfig` and `--argocd-namespace` override the defaults if you installed with non-default values. See [The `upgrade` command](installer-reference.md#the-upgrade-command) for every flag.

`sudo nwxctl upgrade --bundle-dir` turns automated sync off while it deploys the release and back on when it's done. While it runs in one session, or after it stopped before turning sync back on, `nwxctl upgrade-status` in another session shows the state `Held`:

```text
State: Held
Held:  a host upgrade paused automated sync for netwrix and has not turned it back on   Next: wait for it if it is still running; if it stopped, run it again: sudo nwxctl upgrade --bundle-dir DIR; if it ended without restoring sync, run: sudo nwxctl component resume netwrix
```

`nwxctl upgrade-status --wait` exits with code `60` in that state. The rows `upgrade-status` shows are then the last recorded upgrade, because the host records its result only when the upgrade finishes. If the upgrade is still running, wait for it, and don't resume automated sync while it runs. If it was interrupted, run it again. If it ended with the message `Automated sync on the root Application could not be restored. Restore it with: sudo nwxctl component resume netwrix`, run that command.

A host that later gains internet access can [connect the air-gapped install](convert-or-connect-an-install.md#connect-an-air-gapped-install) to upgrade like a connected install.

</TabItem>
<TabItem value="registry" label="Registry install">

This release of `nwxctl` has no registry mode, so it can't upgrade or convert a registry install. `nwxctl upgrade` refuses it with exit code `1` and this message:

```text
this cluster was installed from the registry, which is no longer supported; reinstall from media
```

Convert a registry install to downloaded media before you upgrade it to this release. Do the conversion on the release that still has it.

{/* TODO(owner): confirm the wording for registry installs. This repository has no earlier version of this install section to link; add a link to the earlier version's conversion page when it exists. */}

</TabItem>
</Tabs>

## Roll Back an Upgrade

On a connected install, when an upgrade fails after it starts applying the new version, the **Settings** page offers **Roll back**. The button points the install back at the version the upgrade started from.

From the host, run `nwxctl downgrade`. The previous chart tag and images stay in the cluster, so you don't need the old media. The in-cluster registry keeps only the previous release's images, so a rollback works one release back. To roll back further, you need that release's media again.

For the precautions to take first and the full procedure, see [Rolling back to a previous version](roll-back-to-a-previous-version.md). Roll back to the previous release, or name a release and follow it until it finishes:

```bash
sudo nwxctl downgrade
sudo nwxctl downgrade --to <previous> --wait
```

`nwxctl downgrade` keeps automated sync on, so self-heal finishes the rollback and you turn nothing back on.

On a connected install that follows a release constraint, which is the default, the command stops following the constraint first, because the version poller would otherwise install the newer release again at its next check. After its first line, it prints:

```text
No longer following 1.*, so the version poller does not upgrade it again. To follow releases again: nwxctl auto-update on 1.*
```

You don't change the constraint yourself. Run the command the message names when you want the install to follow releases again. `nwxctl upgrade --to <version> --allow-downgrade` with an older release does the same. An air-gapped install keeps its constraint, because it has no version poller.

:::warning
A rollback follows database schema changes only where the release allows it, so it doesn't undo every schema change the new release made.
:::

## Upgrade Exit Codes

| Code | Meaning | What to do |
|---|---|---|
| `0` | The cluster runs the new release and every application is Synced and Healthy. | Nothing. |
| `1` | A check failed or the command couldn't do what you asked. The message says what, usually with a `Next:` line. | Read the message, or run `sudo nwxctl doctor`. |
| `3` | The command needs root. | Run it with `sudo`. |
| `10` | The install isn't reachable: the Kubernetes API is down, or `--kubeconfig` is wrong. | Run `systemctl status k3s-dspm`. Host commands such as `nwxctl preflight` still work. The same code means the cluster runs a release from before the nwxctl pod, such as after a [rollback to 1.3.0](roll-back-to-a-previous-version.md#roll-back-to-a-release-without-the-nwxctl-pod). Run `nwxctl version` to see what it runs, and if an upgrade is running, wait for it to finish. |
| `16` | Automated sync is off for `netwrix`, so the upgrade would never apply. Also the exit code when the upgrade Job refuses to run the host's `nwxctl`, for example because it's older than the release needs, isn't an ELF executable, or isn't owned by root, and when `dspm-installer` 1.0.23 refuses an upgrade to 1.4.0 or later. | On a connected install, run `sudo nwxctl auto-update on`. On an air-gapped install, run `sudo nwxctl component resume netwrix`. If `nwxctl upgrade-status` names a required installer version, install that `nwxctl` in the home directory with `sudo install -D -m 0755 nwxctl /var/lib/dspm/installer/nwxctl` (see [Download the Latest Installer](#download-the-latest-installer) for where to get the binary), then start the upgrade again. If `dspm-installer` refused the upgrade, run it with `nwxctl` instead, as [Upgrade from a release with no nwxctl pod](#upgrade-from-a-release-with-no-nwxctl-pod) describes. |
| `20` | No release matches, or the release has no media for this architecture. | Check the release number. |
| `21` | The media was rejected: it's missing, is an archive passed to a connected install, has a bad signature, or is for another architecture. | Run `nwxctl media verify <directory>` and read what it reports. |
| `40` | The command timed out waiting, or running scans didn't stop within `--drain-timeout`. | If the message says scans were still running, nothing was upgraded. Wait for those scans to end, or stop them on the **Sources** page, then run the upgrade again, with a longer `--drain-timeout` or with `--force`. See [Stop scans for an upgrade or rollback](installer-reference.md#stop-scans-for-an-upgrade-or-rollback). Otherwise run `sudo nwxctl upgrade-status --wait` or `sudo nwxctl status --wait` to keep waiting, or [roll back](#roll-back-an-upgrade). |
| `60` | The upgrade is held, or an application's sync failed after the new release was applied. | If `nwxctl upgrade-status` shows `State: Failed (exit 60)`, a failed `Health checks` row that names an application, and `Next: nwxctl doctor`, run `sudo nwxctl doctor` to see what failed, often the `db-seeds` database migration. Argo CD doesn't retry a failed sync: after you fix the cause, run `sudo nwxctl component sync <application>` and then `sudo nwxctl component sync netwrix`, or [roll back](#roll-back-an-upgrade). Otherwise read the `Held:` reason in `nwxctl upgrade-status`. If it says a host upgrade paused automated sync, wait for it if it's still running, and don't resume sync while it runs. If it was interrupted, run `sudo nwxctl upgrade --bundle-dir <path>` again. If it ended without restoring sync, run `sudo nwxctl component resume netwrix`. If it names a database restore, finish the restore first: its output lists the commands that bring the services back, and until then `upgrade`, `downgrade` and `auto-update on` are refused with code `16`. If it says no offline media is published for the release yet, wait for the media. If the upgrade stopped part-way, run the command on the `Next:` line, for example `sudo nwxctl upgrade --to <release>`. |
| `130` | You interrupted the command with Ctrl+C. | Run the same command again. |

## Troubleshooting an Upgrade

**Automated sync is still off after a failed upgrade.** Run the same upgrade command to finish it, or turn sync back on with `sudo nwxctl auto-update on`. On the `netwrix` app, `auto-update on` also clears the pause an unfinished upgrade leaves.

**An upgrade exits with code `40`, and running it again says the cluster is already on that version.** The new version is in place but wasn't healthy in time. Run `sudo nwxctl status --wait`.

**The upgrade stops about free space.** Free space on the media volume, or point the media elsewhere with `--tmp-dir`. The check counts media from other releases as free, because the upgrade deletes them, but it deletes nothing unless the check passes.

**Scans don't start after an upgrade.** An upgrade that failed part-way, or that returned before the new release was healthy, leaves scans stopped and says so. When `sudo nwxctl status` shows the install is healthy, run `sudo nwxctl scan resume`.

**The progress bar shows garbled characters.** Run with `--progress ascii`, or set `DSPM_PROGRESS=ascii`.

**`dspm-installer upgrade` stops with exit code `16` and names `dspm-installer 1.3.1-alpha.7 or newer`.** The old installer, `dspm-installer` 1.0.23, can't upgrade to 1.4.0 or later. Nothing changed. The version in the message is a pre-release of `nwxctl`, so any `nwxctl` from 1.4.0 meets it. Run the upgrade with `nwxctl`, as [Upgrade from a release with no nwxctl pod](#upgrade-from-a-release-with-no-nwxctl-pod) describes.

**The host has no `nwxctl` in `/usr/local/bin` after an upgrade.** The `host-nwxctl` job never fails the upgrade. When it can't do something, it logs a warning and the upgrade continues. Read the log:

```bash
sudo kubectl -n argocd logs job/host-nwxctl
```

It leaves a path alone when another tool owns it, and it makes no link while `/var/lib/dspm/installer/nwxctl` isn't a root-owned ELF executable that group and others can't write. Fix what the warning names, then run the job again with `sudo nwxctl component sync infra`. Any `nwxctl` command run as root by its full path, such as `sudo /var/lib/dspm/installer/nwxctl host disk`, also makes the missing link. Keep `/var/lib/dspm` and `/var/lib/dspm/installer` as real directories: the job can't see them through a symbolic link.

**The upgrade doesn't get past the `infra` component.** The `host-nwxctl` job has no time limit, so a pod that can't start holds the sync. A missing `/usr/local/bin`, or a `/var/lib/dspm` or `/var/lib/dspm/installer` that exists but isn't a directory, keeps it from starting. Run `sudo kubectl -n argocd describe pod -l app.kubernetes.io/name=host-nwxctl` to see why. Create or move aside what blocks it, and the pod starts on its own.

## Checking the Result

Wait one to five minutes for the pods to restart, then check the version again:

```bash
sudo nwxctl version
```

The `Release` row should show the version you set. Pod restarts take longer on a busy server, so if the version hasn't changed after five minutes, wait another two or three minutes and run the command again.

For a detailed view of the sync, read the `netwrix` application's status:

```bash
sudo kubectl get application netwrix -n argocd \
  -o custom-columns='REVISION:.spec.source.targetRevision,SYNC:.status.sync.status,HEALTH:.status.health.status'
```

`sudo nwxctl status` shows the same in one screen. Check that `REVISION` shows the version you set and `SYNC` shows `Synced`. The `netwrix` app manages only the child `Application` resources; each child still has to sync on its own to roll new pods. A child with auto-sync enabled syncs shortly after the parent. Otherwise, sync it directly, for example:

```bash
sudo nwxctl component sync netwrix.webapp
```

<details>
<summary>Troubleshooting: nwxctl says an operation is already in progress</summary>

If a `nwxctl` command fails because an operation on an application is already in progress, ArgoCD is still running an earlier sync of that application. A sync keeps running in ArgoCD even if you press Ctrl-C while `nwxctl component sync` waits for it. Wait for the sync to finish, then run the command again.

If the operation makes no progress after the ArgoCD application controller restarted, the request is stale. Clear it, then run the command again:

```bash
sudo kubectl -n argocd patch application <app> --type=json -p '[{"op":"remove","path":"/operation"}]'
```

</details>
