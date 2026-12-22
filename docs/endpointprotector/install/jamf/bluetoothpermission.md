---
title: "Granting the Bluetooth Permission on macOS 27"
description: "Deliver the Bluetooth permission prompt for the Endpoint Protector Client on macOS 27 (Golden Gate) with a Jamf Blueprint, and verify the result on the Mac."
sidebar_position: 15
---

# Granting the Bluetooth Permission on macOS 27

## What changed on macOS 27 (Golden Gate)

On macOS 27, the user must approve the Bluetooth permission for the EPP Client. Neither the EPP Client nor Jamf can grant it silently.

- The Privacy Preferences Policy Control (PPPC) profile has no Bluetooth entry, so an MDM can't grant Bluetooth through it.
- The EPP Client can no longer write to the Transparency, Consent, and Control (TCC) database directly, as it did on earlier macOS versions.
- Jamf can't force **Allow** and can't hide the **Not Now** button. The user always decides.
- Jamf can deliver one managed prompt for the EPP Client through a Blueprint (**App Settings**, **App privacy permission defaults**). It's a native macOS prompt that shows your own text, and it replaces the standard Bluetooth pop-up when the user clicks **Allow**.

:::note
EPP Client 2608 is the minimum version that supports macOS 27. Netwrix recommends that you always use the latest EPP Client. The managed prompt in this article requires an EPP Client newer than 2611. On EPP Client 2608, users see only the standard Bluetooth prompt.
:::

## Privacy permissions (PPPC) on macOS 27

Keep the configuration profile from [Creating the Configuration Profile](/docs/endpointprotector/install/jamf/configuration.md). It still covers everything except Bluetooth, which the PPPC can't grant.

| Item | Configured with | Status on macOS 27 |
|---|---|---|
| Full Disk Access and Accessibility for `com.cososys.eppclient` | PPPC profile | Still required. Without the profile, the EPP Client reports no Full Disk Access on macOS 27. |
| Accessibility for `com.cososys.eppclient.notifier` | PPPC profile | Unchanged. Jamf marks Accessibility as (Deprecated) as advance notice only. |
| Full Disk Access and Accessibility for `com.cososys.easylock` | PPPC profile | Unchanged. |
| System Extension and Managed Login Items | Same profile | Unchanged. Not re-tested for this update. |
| Bluetooth for `com.cososys.eppclient` | Blueprint | Can't be set in the PPPC. |

## Deliver the Bluetooth prompt with a Blueprint

Use a Blueprint so that macOS 27 users see one managed prompt, with your own text, instead of only the standard Bluetooth pop-up. The Blueprint applies to Macs with macOS 27.0 or later. It was verified on a supervised Mac.

**Step 1 –** In Jamf Pro, go to **Computers** > **Static computer groups**, and create a group with the Macs that receive the prompt, or reuse an existing group.

![Static computer group in Jamf Pro](bluetoothstaticgroup.webp)

**Step 2 –** Go to **Blueprints** and click **Create blueprint**. Enter a name, for example `Endpoint Protector Bluetooth`.

![New Blueprint in Jamf Pro](bluetoothblueprint.webp)

**Step 3 –** In the **Components library**, search for **App Settings** (`com.apple.configuration.app.settings`) and select it.

**Step 4 –** In the panel, search for **App privacy permission defaults**, click **Configure**, and then click **Add key**.

![App privacy permission defaults in the App Settings panel](bluetoothappsettings.webp)

**Step 5 –** In **Key name**, enter the application identifier in the format `Bundle-ID {Designated-Requirement}`. For the EPP Client, enter exactly:

```
com.cososys.eppclient {anchor apple generic and certificate 1[field.1.2.840.113635.100.6.2.6] and certificate leaf[field.1.2.840.113635.100.6.1.13] and certificate leaf[subject.OU] = TV3T7A76P4}
```

![Key name for the EPP Client](bluetoothkeyname.webp)

**Step 6 –** Click **Configure** on the key, and set:

- **Organization justification** – the text that users read in the prompt, for example `Endpoint Protector needs Bluetooth to control devices`.
- **Bluetooth permission** – select the checkbox and choose **Allow**. Leave the other permissions cleared unless you need them.

![Organization justification and Bluetooth permission for the key](bluetoothkeyconfigure.webp)

**Step 7 –** Click **Update**, click **Update** again, and then click **Add** in the **App Settings** panel.

**Step 8 –** Open **Scope**, select the group from Step 1, and save.

![Blueprint scope with the static computer group](bluetoothscope.webp)

**Step 9 –** Click **Deploy**. The status changes to **Deployed**.

![Blueprint with the Deployed status](bluetoothdeploy.webp)

To check that the key matches the installed EPP Client, run this command on a Mac. Exit code `0` means that the requirement matches the application signature:

```
codesign -v -R='anchor apple generic and certificate 1[field.1.2.840.113635.100.6.2.6] and certificate leaf[field.1.2.840.113635.100.6.1.13] and certificate leaf[subject.OU] = TV3T7A76P4' /Applications/EndpointProtectorClient.app; echo $?
```

## Bluetooth behavior on macOS 27

With the Blueprint delivered, the user sees the managed prompt first. Use the latest EPP Client on macOS 27. The following results are from tests on macOS 27.2.1 with an EPP Client newer than 2611.

| Situation | What the user sees | Result |
|---|---|---|
| The user clicks **Allow** on the managed prompt within about 30 seconds | Nothing else | Bluetooth is enabled. Confirmed on a fresh install and on an upgrade from 2608.2.1.3. |
| The user clicks **Not Now** | The standard prompt "Allow EndpointProtectorClient to use Bluetooth?" appears within seconds | The user chooses **Allow** or **Don't Allow**. After **Don't Allow**, nothing else appeared for 5 minutes and Bluetooth stayed off. |
| The user doesn't answer the managed prompt | After about 30 seconds, the standard prompt appears on top of it | The user can answer either prompt. |
| The user clicks **Don't Allow** on the standard prompt | Nothing further | The user can enable Bluetooth later in **System Settings** > **Privacy & Security** > **Bluetooth**. |
| No Blueprint is delivered | The standard prompt appears once | The user chooses **Allow** or **Don't Allow**. |
| EPP Client build from before the macOS 27 change (2608.2.1.3), Blueprint delivered | Only the standard prompt | The managed prompt isn't shown. |

The managed prompt that the Blueprint delivers. The user clicks **Allow** or **Not Now**:

![Managed Bluetooth prompt delivered by the Blueprint](bluetoothmanagedprompt.webp)

The standard Bluetooth prompt. It appears right after **Not Now**, or about 30 seconds after the managed prompt if the user doesn't answer it:

![Standard Bluetooth prompt on top of the managed prompt](bluetoothstandardprompt.webp)

When no managed prompt is delivered (no Blueprint, or an EPP Client older than 2611), only the standard prompt appears, once:

![Standard Bluetooth prompt without the managed prompt](bluetoothstandardonly.webp)

After the user clicks **Allow** on either prompt, EndpointProtectorClient is turned on in **System Settings** > **Privacy & Security** > **Bluetooth**:

![EndpointProtectorClient turned on in the Bluetooth settings](bluetoothsettings.webp)

After the user answers, the managed prompt isn't shown again.

## Verify and troubleshoot

If the managed prompt doesn't appear, check these items in order:

1. **Deployment status.** In the Blueprint, the status must be **Deployed**. In the computer record, open **Inventory** > **Declarations**. The **App settings** rows must show **Successful**. On the tested Macs, the System channel row also carries the note `Info.UnsupportedSettings` for `Privacy.PermissionDefaults`, and the prompt still appeared.

   ![App settings declarations with the Successful status](bluetoothdeclarations.webp)

2. **Scope.** The Mac must be a member of the group in the Blueprint scope.
3. **Key.** Run the `codesign` check from the previous section. It must return `0`.
4. **EPP Client build.** Only an EPP Client newer than 2611 shows the managed prompt. Check the version in `/Applications/EndpointProtectorClient.app/Contents/Info.plist`.
5. **Previous answer.** To see the prompt again on a test Mac, reset the permission and restart the EPP Client:

   ```
   sudo tccutil reset BluetoothAlways
   ```

   Then reinstall or restart the EPP Client. Resetting only one application (`com.cososys.eppclient`) works only while the EPP Client is installed.

The EPP Client log is `/var/log/eppclient.log`, and its timestamps are in UTC. On macOS 27, the line `TCC disclosure: helper started for uid` shows that the EPP Client requested the managed prompt.
