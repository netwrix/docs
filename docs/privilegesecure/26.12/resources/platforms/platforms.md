---
title: "Platforms"
description: "Review the built-in Privilege Secure platforms, such as Windows, Linux, Entra ID, and Cisco, and the password and schedule settings each one applies."
sidebar_position: 10
---

# Platforms

A platform sets the defaults for every resource of one type, such as Windows servers or SQL Server databases. A platform holds the built-in account to discover, the password complexity policy, and the schedules for rotation, scanning, verification, and protection. Each resource uses the settings of its platform.

Select **Platforms** in the left navigation to open the list. Most built-in platforms are one form with no tabs. When the custom platform connector feature is enabled, these platforms show **Settings** and **Command Plans** tabs: Linux, Berkeley Software Distribution (BSD), Palo Alto PanOS, and the platforms that you create or copy. See [Command plans](/docs/privilegesecure/26.12/resources/platforms/command-plans.md).

![The Platforms page with Linux selected, showing the built-in account root, password complexity policy, and the change, scan, and verification schedules.](/images/privilegesecure/26.12/resources/platforms-linux-form.webp)

## Built-in platforms

Netwrix Privilege Secure for Access Management (Privilege Secure) includes 11 platforms.

| Platform | Used for |
| --- | --- |
| **Active Directory** | Active Directory domains. |
| **BSD** | BSD servers. |
| **Cisco** | Cisco network devices. |
| **Entra ID** | Microsoft Entra ID tenants. |
| **Linux** | Linux servers, including Azure Linux 4.0. See [Prepare an Azure Linux resource](/docs/privilegesecure/26.12/configuration/service-accounts/prepare-azure-linux.md). |
| **Microsoft SQL Server** | SQL Server databases. |
| **Oracle** | Oracle databases. |
| **Palo Alto PanOS** | Palo Alto Networks PAN-OS devices. |
| **Secret Vault** | Secret vaults. |
| **Website** | Websites. |
| **Windows** | Windows servers. |

To move a resource to another platform, select the resource on the **Resources** page and select **Change Platform**. The dialog lists these 11 platforms.

When a resource has no platform set, **Scan Resource** identifies it. The scan tries to connect over Windows Remote Management (WinRM) first, then over SSH, and records the platform that it finds. The server page has no separate control for identification.

## Platform settings

The settings that appear depend on the platform.

| Setting | Description |
| --- | --- |
| **Name** | The name of the platform. |
| **Description** | The purpose of the platform. |
| **Built-in Account** | The built-in administrator account on resources of this platform. It tells Privilege Secure which accounts to discover and onboard. |
| **Operating Systems** | The operating system names that belong to this platform. Separate names with commas. Press comma or Enter to add a name. |
| **Password Complexity Policy** | The policy that sets the rules for generated passwords. See [Password complexity policies](/docs/privilegesecure/26.12/resources/platforms/password-complexity.md). |
| **Password Length** | The number of characters that the selected policy requires. Select the arrow next to it to show the rules of the policy. |
| **Protection Policy Schedule** | How often protection policies run on resources of this platform. See [Protection policies](/docs/privilegesecure/26.12/resources/protection-policies.md). |
| **Scheduled Change Policy** | How often Privilege Secure rotates the passwords of managed accounts. |
| **Scan Schedule** | How often Privilege Secure scans resources of this platform for users, groups, services, and scheduled tasks. |
| **Verification Schedule** | How often Privilege Secure checks that the stored password of each managed account still works. |
| **Reset On Mismatch** | When selected, Privilege Secure rotates the password if verification finds that the stored password doesn't match the account. |

Each schedule setting is a list of schedule policies with a green plus (**+**) button to create one. A read-only **Schedule** box shows the selected schedule. See [Schedule policies](/docs/privilegesecure/26.12/resources/platforms/schedule-policies.md).

When Privilege Secure identifies an SSH device, it compares the device's version output with the names in **Operating Systems** on each platform. A platform whose name appears in the output becomes the resource's platform.

### Settings by platform

| Platform | Settings shown |
| --- | --- |
| **Windows**, **Linux**, **BSD**, **Palo Alto PanOS** | All settings, including **Protection Policy Schedule**. A scheduled protection policy changes group membership only on Windows-based platforms. |
| **Cisco**, **Entra ID**, **Microsoft SQL Server**, **Oracle** | All settings except **Protection Policy Schedule**. |
| **Active Directory** | All settings except **Protection Policy Schedule** and **Scan Schedule**. |
| **Secret Vault**, **Website** | **Name**, **Description**, and **Operating Systems** only. |

On the **Windows** platform, **Built-in Account** is a list with **Administrator** and **Well-known SID**. A well-known security identifier (SID) identifies the built-in administrator by the pattern `S-1-5-21*-500`. You can enter another account name in the list.

On a new installation, **Reset On Mismatch** is selected by default. You can clear it on a platform if you don't want Privilege Secure to reset an account when its password doesn't match the stored one.

An upgraded installation can keep earlier values.

On a new installation, the **Default** password complexity policy applies to every platform except BSD, Cisco, Linux, and Palo Alto PanOS. Those four use the policy with their name.

## Create a platform from an existing platform

Create a copy of a platform when some resources need a different built-in account.

1. Select **Platforms**.
1. Select the platform to copy, then select the copy icon.
1. In **Name**, replace the name that Privilege Secure gave the copy, for example `Windows - alternate administrator`.
1. In **Built-in Account**, enter the account name that the resources use.
1. Change other settings if needed.
1. Save the change.

Privilege Secure creates the copy at once. Privilege Secure names it after the source platform with `Copy` added, for example `Windows Copy`, and then `Windows Copy (2)`. The copy keeps the source platform's password complexity policy and schedules. You can copy every platform except Active Directory and the unspecified platform.

## Create a new platform

A new platform starts from a built-in platform that you choose in **Based On**. Privilege Secure copies the command plans of that platform to the new one, so resources on the new platform can be scanned and managed the same way. Command plans are the scripted steps that Privilege Secure runs on a resource, such as reading its version or changing a password. See [Command plans](/docs/privilegesecure/26.12/resources/platforms/command-plans.md).

1. Select **Platforms**.
1. Select the plus (**+**) button at the top of the platform list. A blank platform form opens.
1. Enter a **Name**.
1. In **Based On**, select the built-in platform to start from. This field is required. The list shows only the built-in platforms.
1. Check **Operating Systems**. If the field is empty when you choose **Based On**, Privilege Secure fills it with the operating systems of that platform. A value that you entered stays.
1. Change other settings if needed.
1. Select **Save**.

For example, to manage a group of Ubuntu servers with their own schedules, enter `Ubuntu servers` in **Name**, select **Linux** in **Based On**, and replace **Operating Systems** with `Ubuntu`. After you save, the new platform has copies of the Linux command plans.

Changes to the copied command plans affect only the new platform. The built-in platform keeps its own plans.

## Change the based-on platform

You can base a platform that you created on a different built-in platform. Its command plans are then replaced.

1. Select **Platforms**, then select the platform.
1. In **Change Based-On Platform**, select the built-in platform. Leave the field empty to keep the current command plans.
1. Select **Save**. The **Change based-on platform?** window explains that Privilege Secure deletes the command plans on this platform, including any edits, and replaces them with copies of the selected platform's command plans.
1. Select **Replace Command Plans**.

**Change Based-On Platform** doesn't appear on built-in platforms.

:::warning
Replacing the command plans discards every change you made to the plans on this platform. Note your edits before you confirm.
:::

## Delete a platform

You can delete a platform that you created or copied. You can't delete a built-in platform: its trash icon doesn't appear.

1. Move each resource off the platform. Select the resources on the **Resources** page, select **Change Platform**, and choose another platform.
1. Select **Platforms**.
1. Hover over the platform, select the trash icon, and confirm.

Privilege Secure doesn't delete a platform that resources still use. The deletion fails with the message "Platform `<name>` cannot be deleted because resources are associated with it".

{/* TODO verify: the exact text the console shows when the deletion fails, and whether resources that were deleted from Privilege Secure still block it. */}

## Change platform settings

1. Select **Platforms**, then select the platform.
1. Change the settings.
1. Save the change.

The platform form shows the new values, and resources of the platform use them. For example, after you select a different **Password Complexity Policy**, **Password Length** shows that policy's length.

**Save** and **Cancel** appear after you change a setting. A new platform shows them as well.

## Related topics

- [Password complexity policies](/docs/privilegesecure/26.12/resources/platforms/password-complexity.md)
- [Schedule policies](/docs/privilegesecure/26.12/resources/platforms/schedule-policies.md)
- [Command plans](/docs/privilegesecure/26.12/resources/platforms/command-plans.md)
- [Protection policies](/docs/privilegesecure/26.12/resources/protection-policies.md)
