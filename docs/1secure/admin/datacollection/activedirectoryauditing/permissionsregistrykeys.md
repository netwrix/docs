---
title: "Assigning Permission To Read the Registry Key"
description: "Give the 1Secure data collection account Read access to the Security registry key using Registry Editor or Group Policy on domain controllers."
sidebar_position: 40
---

# Assigning Permission To Read the Registry Key

This permission is required only if the account selected for data collection isn't a member of the
Domain Admins group.

Assign this permission on each domain controller in the audited domain. If your domain contains multiple domain controllers, assign permissions through Group Policy.

To assign permissions manually, use the Registry Editor snap-in or the Group Policy Management
console.

## To assign permission via the Registry Editor snap-in

On your target server, open Registry Editor: navigate to Start → Run and type "regedit".

**Step 1 –** In the left pane, navigate to _HKEY_LOCAL_MACHINE\SYSTEM\CurrentControl
Set\Services\EventLog\Security_.

**Step 2 –** Right-click the **Security** node and select **Permissions** from the pop-up menu.

**Step 3 –** Click **Add** and enter the name of the user that you want to grant permissions to.

**Step 4 –** Check **Allow** next to the **Read** permission.

For auditing Logon Activity, you also need to assign the Read permission to the
_HKEY_LOCAL_MACHINE\SECURITY\Policy\PolAdtEv_ registry key.

## To assign permission using the Group Policy Management console

**Step 1 –** Open the Group Policy Management console on any domain controller in the target domain:
navigate to Start → Windows Administrative Tools (Windows Server 2016/2019) or Administrative Tools
(Windows 2012 R2 and below) → Group Policy Management.

**Step 2 –** In the left pane, navigate to Forest: `<forest name>` → Domains → `<domain name>` →
Domain Controllers. Right-click the effective domain controllers policy (by default, it is the
_Default Domain Controllers Policy_), and select Edit .

**Step 3 –** In the Group Policy Management Editor dialog, expand the Computer Configuration node on
the left and navigate to Policies → Windows Settings → Security Settings → Registry.

**Step 4 –** Right-click in the pane and select Add Key.

**Step 5 –** Navigate to `HKEY_LOCAL_MACHINE\SECURITY\Policy\PolAdtEv` and click OK.

**Step 6 –** Click Add and enter the name of the user that you want to grant permissions to and
press Enter.

**Step 7 –** Check Allow next to the _"Read"_ permission and click OK.

**Step 8 –** In the pop-up window, select Propagate inheritable permissions to all subkeys and click
OK.

**Step 9 –** Repeat steps 4-8 for the following keys:

- `HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\SecurePipeServers\winreg`;
- `HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\EventLog\Security`.

**Step 10 –** Close Group Policy Management console.

**Step 11 –** Navigate to Start → Run and type "_cmd_". Input the `gpupdate /force` command and
press Enter. The group policy is updated.

**Step 12 –** Type `repadmin /syncall` command and press Enter to replicate GPO changes to other
domain controllers.

**Step 13 –** Verify that the new GPO settings are applied to the domain controllers.
