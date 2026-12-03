---
description: "Upgrade PingCastle Enterprise from version 3.5.1 to 4.1 in place with the new installer, including backup steps, configuration migration, and verification."
sidebar_position: 1
sidebar_label: Upgrade guide
---
# PingCastle Enterprise Upgrade Guide

This guide covers upgrading PingCastle Enterprise from version 3.5.1 to version 4.1.

## Before you upgrade

**Check the current version**

Check the installed version by clicking the user icon in the top-right corner and selecting **About**.

This guide applies only to upgrades from version 3.5.1. If you're running an earlier version, upgrade to 3.5.1 first.

**Back up the database**

Netwrix strongly recommends backing up the database before you upgrade. The database holds all PingCastle Enterprise data — PingCastle Enterprise doesn't store data anywhere else.

:::tip
Test the upgrade in a non-production environment first if one is available. This lets you confirm the upgrade succeeds before you run it against your production instance.
:::

## Performing the upgrade

PingCastle Enterprise 4.1 replaces the MSI-based installer with a single installer executable, `PingCastleEnterpriseInstaller.exe`. Upgrading from 3.5.1 to 4.1 is an in-place upgrade: you run the new installer on top of your existing 3.5.1 installation, and it detects and upgrades that installation automatically. The installer also detects and applies any prerequisite changes 4.1 requires, such as the correct ASP.NET Hosting Bundle version, so you don't need to update prerequisites manually.

:::warning Known Issue
In this release, the installer sometimes fails to detect the existing installation directory during an upgrade. If this happens, run the installer from the command line and specify the installation directory with the `CUSTOM_INSTALL_PATH` parameter:

```
PingCastleEnterpriseInstaller.exe CUSTOM_INSTALL_PATH="D:\PingCastleEnterprise" /l*v "C:\Temp\upgrade.log"
```

Replace `D:\PingCastleEnterprise` with your actual installation directory. See [Silent Installation of PingCastle Enterprise](../install/silent.md) for the full list of command-line properties, and [Installer Logs](../troubleshooting/support-logs.md#installer-logs) for how to read the resulting log.
:::

To upgrade PingCastle Enterprise from 3.5.1 to 4.1:

1. Download `PingCastleEnterpriseInstaller.exe` for version 4.1.
2. Run `PingCastleEnterpriseInstaller.exe` on the server where PingCastle Enterprise 3.5.1 is installed.
3. The installer detects the existing 3.5.1 installation, checks for and applies any required prerequisite changes, and performs an in-place upgrade. Because this is an upgrade, it skips most configuration screens, preserves your existing settings, and shows only a minimal set of prompts.

   ![A screenshot of the installer installing the required ASP.NET Hosting Bundle version as part of the upgrade.](/images/pingcastleenterprise/4.1/upgrade/prereq-install.webp)

   The installer bundles the required prerequisites, including the ASP.NET Hosting Bundle, directly. The upgrade doesn't need web access to download them.

## Configuration migration

Starting with version 4.0, PingCastle Enterprise stores configuration settings in the database instead of `appsettings.Production.json`. The application migrates these settings automatically during the upgrade. See [Configuration migration from appsettings.Production.json](../configuration/settings/index.md#configuration-migration-from-appsettingsproductionjson) for details.

## Post-upgrade verification

After the upgrade completes:

1. Confirm the application starts successfully.
2. Click the user icon in the top-right corner, select **About**, and confirm the version now shows 4.1.
3. Confirm your configuration settings appear as expected, since they now come from the database instead of `appsettings.Production.json`.

If a setting is missing or incorrect, check the backed-up file in `config-backups/` to compare it against the current configuration.
