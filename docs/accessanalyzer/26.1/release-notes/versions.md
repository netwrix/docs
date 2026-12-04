---
title: Release and Installer Versions
description: The installer (nwxctl) version that shipped with each Access Analyzer release.
sidebar_position: 20
---

The latest Access Analyzer release is {{appVersion}}. It ships with `nwxctl` {{installerVersion}}.

{/* TODO: name the first Access Analyzer release whose installer is nwxctl */}

{{releaseTable}}

- **Installer** is the newest stable installer release when the release shipped. Upgrades from the **Settings** page and automatic updates run the `nwxctl` already on the server. Each release names the oldest `nwxctl` it supports. If the server's copy is older, the upgrade uses the release's own `nwxctl` when it carries one, and stops with exit 16 otherwise.

Before you install or upgrade from the host, [download the latest installer](../install/upgrade-to-a-new-version.md#download-the-latest-installer). The download always returns the newest stable installer, so you never pick an installer version yourself.

For the new features and fixes in each release, see [What's new](index.md).
