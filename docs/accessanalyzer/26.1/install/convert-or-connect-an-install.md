---
title: Convert or Connect an Install
description: How to connect an air-gapped install so it can check for and download upgrades, and what to do with a registry install before you upgrade it.
sidebar_position: 4.2
---

`nwxctl connect` changes how an existing air-gapped install gets its upgrades. It runs on the server and doesn't reinstall Access Analyzer.

| You have | You want | Use |
|---|---|---|
| An air-gapped install on a host that now has internet access | Upgrades from the **Settings** page, automatically, or with `nwxctl upgrade` | [`nwxctl connect`](#connect-an-air-gapped-install) |
| A registry install (made before media installs, or with `DSPM_MEDIA_INSTALL=false`) | Upgrades from downloaded media, like any connected install | [Convert it before you upgrade](#registry-installs) |

`nwxctl connect` needs the `nwxctl` binary from the release you're moving to. See [Download the installer](run-the-installer.md#download-the-installer).

## Registry Installs

`nwxctl` has no registry mode, and it doesn't convert a registry install onto downloaded media. `nwxctl upgrade` refuses a registry install with exit code `1` and this message:

```text
cluster was not installed from offline media; this cluster was installed from the registry, which is no longer supported; reinstall from media
```

Convert a registry install to downloaded media before you upgrade it to this release. Do the conversion on the release that still has it. A conversion has no way back to the registry.

If you can't convert on the earlier release, `nwxctl install` also refuses a registry install, and says it changed nothing. Back up what you need, run `sudo nwxctl uninstall` (it deletes all the install's data), then run `nwxctl install` again. If an unfinished registry install left `/etc/rancher/k3s/registries.yaml` on a host with no cluster, delete that file instead.

{/* TODO(owner): confirm the wording for registry installs. This repository has no earlier version of this install section to link; add a link to the earlier version's conversion page when it exists. */}

## Connect an Air-Gapped Install

An air-gapped install has no license and doesn't check for updates. If the host later gains internet access, connect it so it can upgrade like any connected install.

```bash
read -rs LICENSE_KEY && export LICENSE_KEY
sudo nwxctl connect --yes --license-key "$LICENSE_KEY"
```

`nwxctl connect` is the short form of `nwxctl mode set hybrid`. It checks that the host reaches `api.keygen.sh` and validates the license key. It then enables the version poller and switches the install from air-gapped to hybrid. Nothing redeploys. The cluster keeps running the release it has.

The key travels in the arguments the host sends to the cluster, so the Kubernetes API server audit log can record it. `nwxctl connect` takes the license key, `--yes` to skip the confirmation, and `--dry-run`. Add `--dry-run` to run the checks without changing anything. `nwxctl connect` waits up to 5 minutes for the version poller's access, and exits with code `40` if it doesn't come. The install is hybrid either way. The output names the command to run if that happens.

{/* TODO(owner): recording of nwxctl connect --dry-run, nwxctl connect, and nwxctl auto-update to be made on an air-gapped install, after the release (R4-report.md: row 7 not recorded, the recording VM is hybrid) */}

Afterwards, upgrade from the **Settings** page, automatically, or with `nwxctl upgrade`. See [Upgrade to a new version](upgrade-to-a-new-version.md).

`nwxctl connect` doesn't change the release, so connecting and upgrading takes two commands:

```bash
sudo nwxctl connect --yes --license-key "$LICENSE_KEY"
sudo nwxctl upgrade --to <version>
```

Run `nwxctl connect` first. On an air-gapped install, `nwxctl upgrade` without `--bundle-dir` refuses.

`nwxctl connect` refuses two kinds of cluster. It refuses one that's already connected, even under `--dry-run`, using exit code `2` and a message that the install is already hybrid. It also refuses one installed from the registry, because that cluster has to be converted first. See [Registry installs](#registry-installs).

:::warning
Only a reinstall can return a connected install to air-gapped.
:::

## Troubleshooting

**The command can't reach `api.keygen.sh`, or Netwrix rejects the license key.** Nothing changed. Check the key and the host's outbound access, then try again.

