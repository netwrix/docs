---
title: Release and Installer Versions
description: The installer (nwxctl) version that shipped with each Access Analyzer release.
sidebar_position: 20
---

The latest Access Analyzer release is {{appVersion}}. It ships with `nwxctl` {{installerVersion}}.

Access Analyzer 1.4.0 is the first release whose installer is `nwxctl`. For earlier releases, the table lists the `dspm-installer` version. `dspm-installer` 1.0.22 and earlier can't install or upgrade to 1.4.0 or later. `dspm-installer` 1.0.23 can only after it switches to the newest stable installer, `nwxctl`, which it does on a connected `upgrade --download` and on a connected install started with the license key. It refuses 1.4.0 and later on any other run, such as an air-gapped or `--bundle-dir` run. Use `nwxctl` instead, as [Upgrade from a release with no nwxctl pod](../install/upgrade-to-a-new-version.md#upgrade-from-a-release-with-no-nwxctl-pod) describes.

{/* TODO(owner): at the 1.4.0 release, add 1.4.0 to both lists in src/config/releases/accessanalyzer-26.1.js: a release entry with installer '1.4.0', and an installer entry for 1.4.0 with its k3s and argocd versions. nwxctl has the release's own version number. */}

{{releaseTable}}

- **Installer** is the newest stable installer release when the release shipped. On 1.4.0 and later, upgrades from the **Settings** page and automatic updates run the `nwxctl` already on the server. Each release names the oldest `nwxctl` it supports. If the server's copy is older, the upgrade uses the release's own `nwxctl` when it carries one, and stops with exit 16 otherwise.

On releases 1.2.0 to 1.3.0, upgrades from the **Settings** page and automatic updates run the installer in the release's row instead. On 1.2.1 and 1.3.0, that's `dspm-installer` 1.0.23, which switches to the newest stable installer, `nwxctl`, before it upgrades. On 1.2.0, it's `dspm-installer` 1.0.21, which can't switch and refuses 1.4.0 and later, so [upgrade a 1.2.0 install from the server](../install/upgrade-to-a-new-version.md#upgrade-from-120-or-earlier).

Before you install or upgrade from the host, [download the latest installer](../install/upgrade-to-a-new-version.md#download-the-latest-installer). The download always returns the newest stable installer, so you never pick an installer version yourself.

For the new features and fixes in each release, see [What's new](index.md).
