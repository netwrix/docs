---
title: "Enforced Encryption"
description: "Protect USB data with FIPS 140-3 validated Enforced Encryption in Endpoint Protector and configure the Master Password and file tracing."
sidebar_position: 70
---

# Enforced Encryption

Enforced Encryption, Formerly known as EasyLock, is a cross-platform solution that protects data with government-approved FIPS 140-3 validated encryption. For USB devices, you must deploy it on the root of the device. Use the Drag & Drop interface to copy ﬁles to and from the device.

Because Enforced Encryption uses FIPS 140-3 validated cryptography, it helps organizations meet regulatory frameworks that require validated encryption for removable media. This includes the Cybersecurity Maturity Model Certification (CMMC), which enforces security standards that defense contractors must meet to handle Controlled Unclassified Information (CUI).

![Enforced Encryption, Formerly known as EasyLock](enforcedencryption.webp)

Used in combination with Endpoint Protector, Enforced Encryption lets Endpoint Protector identify
USB storage devices as Trusted Device™ Level 1. This can ensure that protected computers use USB
Enforced Encryption. The user can access data stored on the device via the password they configured or via a Master Password set by the Endpoint Protector administrator. Any user can open the encrypted data only after decrypting it, which requires copying the information out of Enforced Encryption.

:::warning
Enforced Encryption isn't compatible with devices that have a write-protection
mechanism in place, preventing the modiﬁcation or deletion of data. A hardware component (for example, a switch on the USB
device) or a software component can enforce the write-protection
mechanism.
:::


:::note
While Endpoint Protector can detect any Enforced Encryption USB encrypted device as a
Trusted Device™ Level 1, to use the Enforced Encryption feature, you must use a specific Enforced Encryption
version. This is available for the Endpoint Protector User Interface.
:::


Enforced Encryption works in read-only mode if you formatted the device on Windows, configured
Enforced Encryption on Windows, or encrypted some ﬁles on Windows. On macOS, you can decrypt these
ﬁles, except on NTFS, which isn't compatible with Enforced Encryption.

## Enforced Encryption Endpoint Application

The Enforced Encryption application is available for two platforms: Windows and macOS. Both operating systems have the same interface, and each one can read data encrypted on the other.

![Enforced Encryption interface](eeinterface.webp)


## Enforced Encryption 140-3 FIPS Validated Engine

:::note
Starting with Netwrix Enforced Encryption version 3.0.0.2 (5.9.4.2 release), Netwrix introduced a new encryption engine, replacing the previous 256-bit AES CBC-mode encryption with FIPS 140-3 validated cryptography. This FIPS 140-3 validated encryption supports compliance with industry regulations. The new encryption engine is fully backward compatible for existing users, so previously encrypted drives keep working after the upgrade. However, USB sticks encrypted with the FIPS 140-3 validated engine aren't compatible with older Enforced Encryption Clients. Therefore, Netwrix recommends updating EE Clients to ensure compatibility.
:::

To verify the version of the 140-3 FIPS validated engine and view certification details, check the "About" section in the Enforced Encryption application.

![Enforced Encryption FIPS engine details](eeaboutfips.webp)

## Enforced Encryption Settings

The Enforced Encryption interface supports the same languages as the EPP Server console and the EPP Client Notifier. See [Supported languages](/docs/endpointprotector/configuration/dc_module/globalsettings.md#supported-languages). To assign a language to Enforced Encryption, select it in the **Languages** section of the settings and click **Save**.

From this section, you can remotely manage Enforced Encryption encrypted devices. Before using these features, you must configure a Master Password.

![Enforced Encryption Settings with the Languages section](easylocksettingspage.webp)

In the Settings section, you can configure the Master Password, enable the Enforced Encryption File Tracing, and define the installation and execution of Enforced Encryption only on computers where the Endpoint Protector Client is present.

For both the Master Password and the User Password, turn on **Enforce Complex Password** to allow only complex passwords. Use the preconfigured rules, or set your own: the minimum length (at least 6), the minimum number of lower case letters, upper case letters, numbers, and special characters, and whether consecutive and ascending characters are allowed. You can also set **Password Validity** (30, 60, 90, 180, or 365 days, or **Never expires**), **Password History**, and **Password Retries**.

![ Master Password Settings](masterpasswordsettings.webp)

**EasyLock - Multi Server**—turn on to let Enforced Encryption run when more than one Endpoint Protector Server is present.

Endpoint Protector allows tracing of files copied and encrypted on portable devices using Enforced
Encryption. You can activate this option from inside the Settings window located under the Enforced
Encryption tab.

![File Tracing Settings](filetracing.webp)

When you enable File Tracing, Endpoint Protector records all data transferred to and from devices using Enforced Encryption. If the Client is present, it automatically sends this information to the Server, regardless of whether File Tracing is enabled for that computer in Device Control.

If the Endpoint Protector Client isn't present, the device stores the information locally in an
encrypted format and sends it later from any other computer with the
Endpoint Protector Client installed.

The additional Offline File Tracing option stores information on the device before sending it to the Server. The device sends the file list only when someone connects it again, and only if the Client is present and can communicate with the Server.

Additionally, Easy Lock performs File Shadowing for transferred files if the Client is present and you enable File Shadowing on the computer where events occur through Device Control. This is a real-time event—the device stores no shadowing information.

:::note
Enabling global File Tracing will not automatically activate the File Tracing option on
Enforced Encryption Trusted Device™ and vice versa.
:::

:::warning Important
After deploying the Enforced Encryption Client with Read-Only (RO) mode enabled, ensure you launch the EE Client for the first time on the EPP Client-managed computer to complete the configuration process.
:::

:::warning Important
When multiple users or different machines use an Enforced Encryption (EE) encrypted USB drive with varying EE settings, the settings will not update automatically. To apply individual computer or user settings, the EPP administrator must update the related EE settings on the EPP Server at the computer/user level each time the USB drive is used on a specific computer or by a particular user. These settings will remain stored in the EE USB drive's configuration until you make further modifications.
:::

## Client Presence Hardening

When an encrypted USB device moves to computers of less restricted users, departments with stricter policies need their security controls to stay in place. Client Presence Hardening locks the **Endpoint Protector Client Presence Required** value on an Enforced Encryption device. A change of the device's group membership no longer changes the value.

Client Presence Hardening requires Endpoint Protector Server and Client version 2611 or later.

Before version 2611, group membership overwrote **Endpoint Protector Client Presence Required** in both directions. Promoting a device to a secure group turned it on, and demoting the device turned it off again. The stricter setting didn't stay once a device left the secure group.

### How hardening works

- **The device stores the settings when you create it.** When someone creates an Enforced Encryption device, the Client reads the effective Client Presence settings of the user, computer, or group it is created for. The settings are Client Presence required and Client Presence hardened. The Client stores both on the device itself.
- **A hardened device keeps its settings.** After the Client hardens a device, the device ignores later changes, such as a user being promoted or demoted, or a change to a global setting. The restrictions that the originating department chose stay in place wherever the device is used.
- **The protection stays in place.** A hardened device keeps requiring the EPP Client, even on computers whose policies are more permissive.
- **Devices that aren't hardened behave as before.** A device that you created before hardening, or without the hardening setting, keeps following the group and global settings.

A hardened device also keeps the other settings in the **EasyLock Installation and Execution**, **EasyLock Multi Server**, and **EE Read Only mode** sections fixed. Later policy updates don't change **Endpoint Protector Client presence required**, **Harden Client Presence Value**, the **Multi Server** setting and its additional server IP addresses, or **EE Read Only mode** on the device. Only the **Reset Client Presence Hardening** action overrides them.

### Turn on hardening

1. Go to **Device Control** > **Global Settings** and expand **Easylock Settings**. You can also open the settings of a Secure Group, computer, or user.
2. In the **EasyLock Installation and Execution** section, find **Endpoint Protector Client Presence Required**.
3. Turn on **Harden Client Presence Value** in the same section. The setting is off by default.
4. Save the settings.

![EasyLock settings with the Harden Client Presence Value setting](../dc_module/easylockclientpresence.webp)

Hardening isn't retroactive. The setting applies to devices that you create after you turn it on. Endpoint Protector doesn't recalculate the setting for existing devices.

**Example**

The Finance department has a Secure Group with **Endpoint Protector Client Presence Required** on, and **Harden Client Presence Value** on. A user in that group creates an encrypted USB device. The device stores the value as on and hardened. Later, the user leaves the Secure Group, or someone moves the device to a computer in a department with a more permissive policy. The device still requires the EPP Client.

:::note
If you remove a user from the Secure Group, the device keeps its hardened configuration until you reset the hardening or re-encrypt the device.
:::

### Reset Client Presence Hardening

To remove the lock from a device and apply the current policy value, use the **Reset Client Presence Hardening** action. The action is available from the **Clients list** in **Enforced Encryption** > **EasyLock** and from the details page of the device.

1. Go to **Enforced Encryption** > **EasyLock**. In the **Clients list**, select one or more devices, or open the details page of a device.
2. Click **Reset Client Presence Hardening**.
3. Confirm the action. The message says: "Are you sure you want to continue? This will trigger a hardening reset on Enforced Encryption's next check-in. EE will then apply the current configuration set."

At its next check-in with the server, Enforced Encryption re-evaluates the Client Presence value from the current user and computer context of the device. It stores the result on the device, hardened or not, depending on the current settings. The action runs once. It doesn't change the **Harden Client Presence Value** setting itself.

![Clients list in Enforced Encryption > EasyLock with the Reset Client Presence Hardening button](eeclientslist.webp)

### Hardening state log

The log of the USB device records every change of the hardening state:

- "Client Presence Required: On and hardened"
- "Client Presence Required: On, not hardened"
- "Client Presence Required: Off and hardened"
- "Client Presence Required: Off, not hardened"

When you run **Reset Client Presence Hardening**, Endpoint Protector adds a separate action entry to the log with your administrator name and the time. It writes the entry when you start the action, without waiting for the device.

## Enforced Encryption Deployment

Enforced Encryption is supported for both Mac and Windows computers.

![Enforced Encryption is supported for both Mac and Windows computers](deployment.webp)

**Deployment happens automatically** if you select **Allow Access if Trusted Device™ Level 1+**
for USB Storage Devices. You can do this in Device Control, Global Rights section, or by using the quick links provided, as shown in the preceding image.

:::note
Automatic deployment requires the Enforced Encryption Clients for both Windows and macOS on the EPP Server. If a Client is missing, the console shows "No EE Clients uploaded. Please upload EE Clients to enable EasyLock functionality." Upload them with **Upload EE Client** in **Client Software Upgrade**. See [Upload a Client version](/docs/endpointprotector/configuration/eppclients/clientsoftware.md#upload-a-client-version).
:::

You can also deploy the Enforced Encryption Client directly on a USB stick through the EPP Client Notifier.

![Enforced Encryption deployment by EPP Client Notifier](deployment2.webp)

![Enforced Encryption deployment by EPP Client Notifier](deployment3.webp)

When you click it, an OS popup should appear indicating that the process has started.
![Enforced Encryption deployment popup](deployment4.webp)

**Manual deployment** is also available. Download links for both Windows and Mac are available in this
section. Copy the downloaded Enforced Encryption ﬁle onto the USB storage device and
run it from the root of the device. Due to extended security features for manual deployment,
you must redownload Enforced Encryption from the Endpoint Protector interface each time you
encrypt a new USB storage device.


After successful deployment, the application asks the user to configure the encryption password, as shown in the following image.
![Enforced Encryption first run config](eeconfig.webp)

If you configure everything correctly, the Enforced Encryption login screen should appear.
![Enforced Encryption splash screen login](eelogin.webp)

Both Enforced Encryption deployments require the user only to configure a password.

:::note
On Macs, Enforced Encryption and Trusted Device™ Level 1 don't support USB storage devices with
multiple partitions.
:::

## Automatic Updates (Update EasyLock)

The **Update EasyLock** toggle controls whether Enforced Encryption clients update automatically when a new version is available on the Endpoint Protector Server, instead of requiring users to manually redownload and redeploy Enforced Encryption on each USB storage device. The update starts when a Trusted Device™ Level 1+ policy is configured, or when the user starts it manually from the EPP Notifier.

:::warning
Since the **Endpoint Protector Server 2509** release, Enforced Encryption changed its communication logic with the Endpoint Protector Server. Regular EPP clients can remain on an older supported version for a period after a server migration, but **you must update EE clients to the latest version immediately** after the server migration completes — don't treat this as a lower-priority, staged rollout. Delaying the EE client upgrade can cause EE-protected drives to lose synchronization with the server or fail to communicate correctly.
:::

You'll find the **Update EasyLock** toggle in [Global Settings — Enforced Encryption configuration](/docs/endpointprotector/configuration/dc_module/globalsettings#enforced-encryption-easylock-settings). If you're migrating the Endpoint Protector Server, see [Enforced Encryption Client Requires Immediate Update](/docs/endpointprotector/migrationprocedure/clientupgrade#enforced-encryption-client-requires-immediate-update) for the full migration-specific guidance.

## Enforced Encryption in Read-Only mode

Netwrix Enforced Encryption Read-Only Mode for unmanaged computers maintains data security standards across non-corporate devices. It allows administrators to grant access to EE encrypted drives on personal computers, conference room setups, or exhibition areas in a Read-Only configuration. Users can read corporate data in different environments but can't modify it.

To activate this mode, navigate to the "Global Settings" section related to Enforced Encryption, and switch on the "EE Read-Only mode" toggle. For details, see [Global Settings - EE configuration](/docs/endpointprotector/configuration/dc_module/globalsettings#enforced-encryption-easylock-settings).

![Enforced Encryption Read-Only Mode](eeromode.webp)

### Enforced Encryption Clients

The Clients list section lists all Enforced Encryption enforced devices. Selecting
Manage Client Action displays a list of Actions History, along with options to manage devices by
sending a message, changing the user’s password, resetting the device, resending the master
password, and more.

The list also shows the **EL Version** of each device and its **Migration Status** (**Pending Migration**, **Migration successful**, or **Migration failed**), with the start and completion times of the migration. Other actions are **Update Department**, **Reset Client Presence Hardening**, and **Cancel all pending actions**.

![Enforced Encryption Clients](clientslist.webp)

### Trusted Device™

Protecting Data in Transit is essential to ensure no third party has access to data in case a device
is lost or stolen. The Enforced Encryption solution lets administrators protect
conﬁdential data on portable devices in case of loss or theft. Use Trusted Device™ to ensure computers where Endpoint Protector is present accept only encrypted devices.
Trusted Device™ must receive authorization from the Endpoint Protector Server; otherwise, they
remain unusable. There are four levels of security for Trusted Device™:

- Level 1 – Minimum security for oﬃce and personal use with a focus on software-based encryption for
  data security. You can turn any USB Flash Drive and most other portable storage devices into a
  Trusted Device™ Level 1. It doesn't require any speciﬁc hardware but it does need an encryption
  solution such as Enforced Encryption
- Level 2 – Medium security level with biometric data protection or advanced software-based data
  encryption. It requires special hardware that includes security software and has been tested for
  Trusted Device™ Level 2.
- Level 3 – High-security level with strong hardware-based encryption that is mandatory for
  regulatory compliance such as SOX, HIPAA, GBLA, PIPED, Basel II, DPA, or PCI 95/46/EC. It requires
  special hardware that includes advanced security software and hardware-based encryption that has
  been tested for Trusted Device™ Level 3.
- Level 4 – Maximum security for military and government use. Level 4 Trusted Device™ include
  strong hardware-based encryption for data protection and are independently certiﬁed (e.g., FIPS
  140). These devices have successfully undergone rigorous testing for software and hardware. It
  requires special hardware that is available primarily through security-focused resellers.
- Level 1+ – Derived from Level 1, it ensures that Endpoint Protector automatically deploys Enforced
  Encryption 2 with Master Password on USB storage devices plugged into computers where the
  Endpoint Protector Client is present.

:::note
If you enable a Trusted Device™ Level 1 right and connect a Trusted Device™ level 2, 3, or 4,
the right applies accordingly.
:::


The following table lists Trusted Device™ devices:

| Device Names                          | Trusted Device™ Level |
| ------------------------------------- | ---------------------- |
| Enforced Encryption Encrypted devices | 1                      |
| AT1177                                | 2                      |
| UT169                                 | 2                      |
| UT176                                 | 2                      |
| Trek ThumbDrive                       | 2                      |
| BitLocker Encrypted devices           | 3                      |
| FileVault Encrypted devices           | 3                      |
| Buffalo Secure Lock                   | 3                      |
| CTWO SafeXs                           | 3                      |
| Integral Crypto                       | 3                      |
| Integral Crypto Dual                  | 3                      |
| Integral Courier Dual                 | 3                      |
| IronKey Secure Drive                  | 3                      |
| iStorage datAshur                     | 3                      |
| Kanguru Bio Drive                     | 3                      |
| Kanguru Defender                      | 3                      |
| Kanguru Elite (30, 200 & 300)         | 3                      |
| Kanguru Defender Elite                | 3                      |
| Kingston DataTraveler Locker+         | 3                      |
| Lexar 1 (Locked I Device)             | 3                      |
| Lexar Gemalto                         | 3                      |
| SaferZone Token                       | 3                      |
| ScanDisk Enterprise                   | 3                      |
| Verbatim Professional                 | 3                      |
| Verbatim Secure Data                  | 3                      |
| Verbatim V-Secure                     | 3                      |
| iStorage datAshur Pro                 | 4                      |
| Kanguru Defender (2000 & 3000)        | 4                      |
| SafeStick BE                          | 4                      |
| Stealth MXP Bio                       | 4                      |
