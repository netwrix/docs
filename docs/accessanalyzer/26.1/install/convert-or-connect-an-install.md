---
title: Convert or Connect an Install
description: How to convert a registry install onto downloaded media, or connect an air-gapped install so it can check for and download upgrades.
sidebar_position: 4.2
---

Two commands change how an existing install gets its upgrades. Both run on the server, with `nwxctl upgrade` and `nwxctl connect`, and neither reinstalls Access Analyzer.

| You have | You want | Use |
|---|---|---|
| A registry install (made before media installs, or with `DSPM_MEDIA_INSTALL=false`) | Upgrades from downloaded media, like any connected install | [`nwxctl upgrade`](#convert-a-registry-install) |
| An air-gapped install on a host that now has internet access | Upgrades from the **Settings** page, automatically, or with `nwxctl upgrade` | [`nwxctl connect`](#connect-an-air-gapped-install) |

Both commands need the `nwxctl` binary from the release you're moving to. See [Download the installer](run-the-installer.md#download-the-installer).

## Convert a Registry Install

A cluster installed from the registry can move onto downloaded media without a reinstall. Later upgrades then work as on any connected media install. The cluster stays online throughout.

```bash
sudo nwxctl upgrade
```

On a registry install, `nwxctl upgrade` converts the install on its own.

The recording runs `nwxctl upgrade --dry-run` first to print the plan, then converts a registry install. The command downloads the media, switches the cluster to it, and waits for every application to become healthy.

![dspm-installer upgrade --download --migrate with --dry-run, then downloading the media, deploying it, switching the cluster to offline media, and reporting the migration](/images/accessanalyzer/26.1/install/upgrade-migrate.webp)

To convert and upgrade to a specific release in the same run, add `--to`:

```bash
sudo nwxctl upgrade --to <version>
```

To convert without changing release, pass the installed release. Run `sudo nwxctl version` to find it.

```bash
sudo nwxctl upgrade --to <installed-version>
```

The conversion downloads the media, so a registry install can't convert straight to air-gapped media. Convert it while it's online.

### Before You Start

The command checks these conditions. If any fail, it changes nothing.

- The root application is healthy.
- Automated sync is on.
- The `access-analyzer/dspm-license` Secret exists.
- The target release isn't older than the installed release or the installer.

The conversion also refuses while any agent node runs on a different CPU architecture from the server. The in-cluster registry holds images only for the server's architecture. The message names the nodes. A conversion that's already under way can still finish when you run it again.

### What the Conversion Does

1. Sets up the in-cluster registry and git server.
2. Loads the media over the running release and takes ownership of what's already there.
3. Switches the root application, and any child application that still points at the registry, to the in-cluster git server.
4. Turns automated sync back on and waits for every application to become healthy.
5. Deletes the old registry credentials (`argocd/keygen-oci-creds`).

You can re-run every step. If the conversion stops partway, run the same command again.

:::warning
A conversion has no way back to the registry.
:::

### Convert Automatically

To convert a cluster without running the command, set `versionPoller.migrateToMedia: true` in the apps chart. The version poller starts the conversion on its next run.

## Connect an Air-Gapped Install

An air-gapped install has no license and doesn't check for updates. If the host later gains internet access, connect it so it can upgrade like any connected install.

```bash
read -rs LICENSE_KEY && export LICENSE_KEY
sudo nwxctl connect --yes --license-key "$LICENSE_KEY"
```

`nwxctl connect` is the short form of `nwxctl mode set hybrid`. It checks that the host reaches `api.keygen.sh` and validates the license key. It then enables the version poller and switches the install from air-gapped to hybrid. Nothing redeploys. The cluster keeps running the release it has.

The key travels in the arguments the host sends to the cluster, so the Kubernetes API server audit log can record it. `nwxctl connect` takes the license key, `--yes` to skip the confirmation, and `--dry-run`. Add `--dry-run` to run the checks without changing anything. `nwxctl connect` waits up to 5 minutes for the version poller's access, and exits with code `40` if it doesn't come. The install is hybrid either way. The output names the command to run if that happens.

The recording runs `nwxctl connect --dry-run`, then the real `nwxctl connect`. Afterwards `nwxctl auto-update` shows that the install follows new releases.

![dspm-installer upgrade --connect with --dry-run, then connecting the cluster to the release service, then upgrade --download finding nothing newer](/images/accessanalyzer/26.1/install/upgrade-connect.webp)

Afterwards, upgrade from the **Settings** page, automatically, or with `nwxctl upgrade`. See [Upgrade to a new version](upgrade-to-a-new-version.md).

`nwxctl connect` doesn't change the release, so connecting and upgrading takes two commands:

```bash
sudo nwxctl connect --yes --license-key "$LICENSE_KEY"
sudo nwxctl upgrade --to <version>
```

Run `nwxctl connect` first. On an air-gapped install, `nwxctl upgrade` without `--bundle-dir` refuses.

`nwxctl connect` refuses a cluster that's already connected, and a cluster installed from the registry, because that cluster converts with [`nwxctl upgrade`](#convert-a-registry-install).

:::warning
Only a reinstall can return a connected install to air-gapped.
:::

## Troubleshooting

**The command stops and says automated sync is off (exit code `16`).** Run `sudo nwxctl auto-update on`, then run the command again.

**The command can't reach `api.keygen.sh`, or Netwrix rejects the license key.** Nothing changed. Check the key and the host's outbound access, then try again.

**The conversion refuses because an agent node runs on a different CPU architecture from the server.** Read the message, fix the cause, and run the command again.
