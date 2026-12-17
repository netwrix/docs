---
title: "Upgrade"
description: "Learn how Directory Manager 11 upgrades from GroupID 10 SR2, the prerequisites to complete before the Upgrade wizard, and where the upgrade logs are saved."
sidebar_position: 30
---

# Upgrade

:::note
This page is kept for archive purposes. When you plan an upgrade, use the
[Directory Manager 11.2 upgrade documentation](https://docs.netwrix.com/docs/directorymanager/11_2/install/upgrade/).
:::

Directory Manager 11 supports upgrade only from GroupID 10 SR2.

:::note
If you use GroupID 9 or a GroupID 10 release earlier than SR2, first upgrade to GroupID 10 SR2.
Then upgrade from GroupID 10 SR2 to Directory Manager 11.
:::

## Prerequisites for Upgrade

The following must be in place before you run the Upgrade wizard.

:::note
In the following text, the term ‘source version’ refers to GroupID 10 SR2, the version you are
upgrading from.
:::


Step 1 – For upgrade on a different box, the source version file system must be present on the
Directory Manager 11 server. For that, do the following:

1. On the source version server, go
   to `[GroupID Installation Drive]:\Program Files\Imanami\` and copy the GroupID 10 folder.
2. Go to the Directory Manager 11 server, create a path as follows, and paste the GroupID 10 folder
   there:

    `C:\Program Files\Imanami\`

    On pasting the GroupID 10 folder, it will be as:  
     `C:\Program Files\Imanami\GroupID 10\`

Step 2 – The following applies to upgrade on a different box.  
If a gMSA is used as the service account for an identity store in the source version, you must
configure that gMSA on the Directory Manager 11 server before you upgrade.  
To configure a gMSA, see the
[gMSA for Active Directory](/docs/directorymanager/11.1/requirements/permissions/gmsarequirements.md) topic.

Step 3 – A disabled identity store in the source version will not be upgraded to Directory
Manager 11.  
To upgrade a disabled identity store, you must enable it in the source version before upgrade. Then
disable it in Directory Manager 11 immediately after upgrade.

Step 4 – To upgrade schedules and Synchronize jobs on a different box, you must run a utility on the
Directory Manager 11 server before running the Upgrade wizard. Contact Netwrix Customer Support for
more info.

If you forget the passphrase you used to encrypt GroupID data, upgrade isn't possible.

## Upgrade Logs

Two log files are created on upgrade:

- File name: UpgradeLog  
  Path: `X:\Imanami\GroupID 11.0\GroupIDUpgradeTool\`  
  (X represents the Directory Manager installation drive)
- File name: directorymanager11_Upgrade.log  
  Path: `C:\ProgramData\Imanami\GroupID 11.0\Upgrade Tool\`  
  (This file contains debug logs.)
