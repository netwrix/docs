---
title: "System Parameters"
description: "Manage device types, notifications, advanced scanning exceptions, access rights, and logged events in Endpoint Protector system parameters."
sidebar_position: 150
---


# System Parameters

## Device Types and Notifications

From this section you can view and manage device types and notiﬁcations, view and enable default
notiﬁcations and their translations, and deﬁne custom notiﬁcations for Content Aware Protection
policies and Device Control User Remediation.

![Manage device types and notiﬁcations](devicetypesnotif.webp)

### List of Device Types and Notifications

On the List of Device Types and Notiﬁcations, you can view the Device Types available in the system
along with their availability for each operating system and whether the Content Aware Protection
module can inspect those devices.

You can enable and edit the notiﬁcation messages that appear on the Endpoint Protector Client from
the Actions column.

![List of Device Types and Notiﬁcations](devicetypesnotiftwo.webp)

You can enable or disable messages from the Default Notifications list and edit custom notification
translations.

:::note
You can enable Custom Client Notiﬁcations globally from Device Control, Global Settings or
individually for computers or groups, from their speciﬁc Settings sections.
:::


![Enable/disable a message from the list of Default Notiﬁcations or edit the custom notiﬁcations translations](listdefaultnotif.webp)

### Custom Content Aware Protection Notifications

With Endpoint Protector, you can create informative notifications that users see when a Content
Aware Policy blocks or reports a file. These notifications provide context about the triggered
policy and the affected file.

In the past, Endpoint Protector delivered Content Aware Protection Notifications in plain text. Starting from
Agent version 6.2.3.1 (Windows), 3.0.3.1 (Mac), and 2.4.3.1 (Linux), users can use HTML code to
format notifications. By using HTML, administrators can highlight key information such as threat
names or affected files with bold, italics, or underlining, making it easier for users to
understand. In addition, you can use colors to differentiate sections or emphasize critical
details within the notification. This results in visually engaging notifications that capture user
attention and ensure users don't miss important information.

To create a notification:

**Step 1 –** Click the **Create** button.

**Step 2 –** Assign a descriptive **Template Name** for easy identification later.

**Step 3 –** Craft a clear and informative **Title** for the notification.

**Step 4 –** Within the **Body** text editor, compose your message using the provided placeholders:

- \{fileName\}: The actual blocked or reported file name.
- \{type\}: Either "blocked" or "reported", based on the policy type.
- \{threatName\}: The identified threat name (if applicable).
- \{threatMatch\}: The specific text that triggered the policy (if applicable).

**Step 5 –** Click **Save** to finalize your custom notification.

![Custom Content Aware Protection Notiﬁcations](capnotifications.webp)

For example, a Content Aware Policy classified the file named 'financial_report.xlsx'
(`\{fileName\}`) as 'Confidential' (`\{type\}`) because it contains confidential data.

After you create the notification, you can associate it with a specific Content Aware Policy using
the Notification Template dropdown menu. Endpoint Protector doesn't delete a notification that a policy still uses. It shows "The item is used for Content Aware Protection and cannot be deleted! Please remove it first from the policies."

To ensure notifications display correctly and securely, Endpoint Protector supports a limited set of
HTML elements. The following list shows the supported elements you can use in your notifications.

- Basic Formatting:

    - `<b></b>` (bold)
    - `<i></i>` (italic)
    - `<u></u>` (underline)
    - `</br>` (line break)

- Text Styling:

    - `<span style="color: #rrggbb;">Text</span>` (color) - Replace `#rrggbb` with a hexadecimal
      color code (e.g., `style="color: red;"` for red text)
    - `<span style="font-size: xxpx;">Text</span>` (font size) - Replace `xxpx` with the font
      size you want, in pixels (e.g., `style="font-size: 16px;"` for 16px font)

- Links:

    - `<a href="URL">Text</a>` - Replace `URL` with the actual website address and `Text` with the
      clickable link text (e.g., `<a href="https://www.netwrix.com">Netwrix Website</a>`)

To create notifications using HTML code:

**Step 1 –** As described in the previous steps, create a new notification by clicking **Create**
and entering a name, title, and body text.

**Step 2 –** Within the body text editor, directly enter the HTML code you want to use to format
your message.

### Custom Device Control User Remediation Notifications

This section is available only if you enable the Device Control User Remediation setting in the
[User Remediation](#user-remediation) section. In this section you can add, edit, and delete custom
notiﬁcations for Device Control User Remediation.

You can add a maximum of 100 custom notifications. You can't delete the default entry. The title can have up to 65 characters, and the body up to 270. The default notification has the title `{deviceName} is {action}`. Endpoint Protector doesn't delete a notification that a setting still uses. It shows "The item is used and cannot be deleted! Please remove it first from the Settings."

To add a new custom notification:

**Step 1 –** Click **Create**.

**Step 2 –** Use these parameters to create your custom message:

- \{deviceName\}
- \{action\}

**Step 3 –** Click **Save**.

**Example: USB Driver(deviceName) is blocked(action)**

After you create the notification, you can select the custom notification from the User Remediation
Notification Template dropdown in the Device Control section, Global Settings, Users,
Computers, and Groups.

![Custom Device Control User Remediation Notiﬁcations](userremediationnotif.webp)


## Contextual Detection

:::note
Version 5.9.6.0 removes Global Contextual Detection. You now configure contextual detection rules
at the policy level only. Each policy can have its own set of up to 15 contextual
detection rules with independent AND/OR logic.

To configure contextual detection for a Content Aware Protection policy, go to
**Content Aware Protection** > **Content Aware Policy** > edit a policy > **Contextual Detection**
tab. For eDiscovery policies, see [eDiscovery policies and scans](../configuration/ed_module/edpolicies.md).
:::

<a id="advanced-scanning-detection"></a>

## Advanced Scanning Exceptions

Because Windows and installed applications are constantly updated, you can allow specific applications and processes to prevent interference with the Endpoint Protector Client.

The Advanced Scanning Exceptions feature lets you exclude applications from scanning on endpoints
with the Advanced Printing and MTP Scanning feature enabled.

This feature maintains a list of applications into which Endpoint Protector will not inject its DLL
when you enable “Advanced Printer and MTP Scanning”. For instance, many applications that can't
print or copy files to MTP devices don't require the injection of the Endpoint Protector DLL.
Adding such applications to the exceptions list improves performance and avoids unexpected
interactions with Endpoint Protector.

:::note
This feature applies globally to all Windows endpoints with the Advanced
Printing and MTP Scanning features enabled.
:::

In **Application Process Name**, enter one or more application names, for example `AutoCAD` or `XenCenter`, separated by a new line, comma, or semicolon. Each name needs at least 2 characters. If some names are already in the list, Endpoint Protector adds the others and shows "Apps added to list with warnings: one or more apps already existed in the list!" The **Whitelisted Applications** list shows the entries. Endpoint Protector sends only the selected entries to the EPP Clients. The setting applies to Windows only.


![Advanced Scanning Exceptions](advancedscanningexceptions.webp)

## Rights

This subsection displays a list of all access rights you can assign to devices.

| Name | Description |
| ---- | ----------- |
| Deny Access | Deny Access |
| Allow Access | Allow Access |
| Allow Access and exclude from CAP Scanning | Allow Access and exclude from CAP Scanning |
| Read Only Access | Read Only Access |
| Allow Access if TD Level 1 | Allow Access if device is Trusted Device Level 1 |
| Allow Access if TD Level 1+ | Allow Access if device is Trusted Device Level 1+ |
| Allow Access if TD Level 2 | Allow Access if device is Trusted Device Level 2 |
| Allow Access if TD Level 3 | Allow Access if device is Trusted Device Level 3 |
| Allow Access if TD Level 3, otherwise Read Only | Allow Access if TD Level 3, otherwise Read Only |
| Allow Access if TD Level 4 | Allow Access if device is Trusted Device Level 4 |
| Block WiFi if wired network is present | Block WiFi if wired network connection is present |
| Block USB Modem if wired network connection is present | Block USB Modem if wired network connection is present |
| Allow Access if TD Level 1+, otherwise Read Only | Allow Access if TD Level 1+, otherwise Read Only |
| Deny Access but Allow Charging | Deny Access but Allow Charging |
| Allow access and include Custom Class in CAP scanning | Allow access and include Custom Class in CAP scanning |

![Displays a list of all access rights you can assign to devices](rights.webp)

## Events

In this section, you can view, manage, and export the events list logged by Endpoint Protector. You
can also edit event names and descriptions, or enable/disable logging for specific events from the
Actions column.

When you edit an event, **Event Name** and **Description** are required. Each must have 2 to 100 characters, and the event name must be unique ("This Event Name has already been used."). Logging is on by default for every event except **Content Remediation Request Canceled by User** and **Device Remediation Request Canceled by User**. The console doesn't list the **Enabled** and **Disabled** events. Their logging setting changes together with **Unblocked** and **Blocked**.

![View, manage, and export the events list logged by Netwrix Endpoint Protector](listofevents.webp)

### Events Types and Descriptions

This subsection lists the events that administrators use to
manage and monitor their data protection policies. Events include EasyLock deployment, printer activity, user information updates,
transfer limits, external repository uploads, content remediation, forced uninstall attempts, device
remediation sessions, certificate management, unplanned client terminations, artifact receipts, and
deep packet inspection (DPI) bypassed traffic. These events record system activity for security and compliance monitoring.

For a detailed view of all events and their descriptions, see the following table.

| Event Name                                   | Description                                                                                                                     | Additional Explanations |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| Connected                                    | Device Connected                                                                                                                |                         |
| Disconnected                                 | Device Disconnected                                                                                                             |                         |
| File Read                                    | File read from device                                                                                                           |                         |
| File Write                                   | File written to device                                                                                                          |                         |
| File Read-Write                              | File read and write from device                                                                                                 |                         |
| File Rename                                  | File from device renamed                                                                                                        |                         |
| File Delete                                  | File deleted from device                                                                                                        |                         |
| Device TD                                    | Trusted Device™ connected                                                                                                       |                         |
| Deleted                                      | File deleted from device                                                                                                        |                         |
| Enable Read-Only                             | Device Read-Only Enabled                                                                                                        |                         |
| Enable if TD Level 1                         | Allows access when a Trusted Device™ is connected (e.g., a USB stick with EasyLock installed, which is automatically launched)  |                         |
| Enable if TD Level 2                         | Allows access when Trust Level 2 device is connected                                                                            |                         |
| Enable if TD Level 3                         | Allows access when Trust Level 3 device is connected                                                                            |                         |
| Enable if TD Level 4                         | Allows access when Trust Level 4 device is connected                                                                            |                         |
| AD Synchronization                           | AD Synchronization                                                                                                              |                         |
| Blocked                                      | Device or port blocked                                                                                                          |                         |
| Unblocked                                    | Device or port unblocked                                                                                                        |                         |
| Oﬄine Temporary Password Used                | Oﬄine Temporary Password Used                                                                                                   |                         |
| User Login                                   | User Login                                                                                                                      |                         |
| File Encrypt                                 | File encrypted using EasyLock                                                                                                   |                         |
| File Decrypt                                 | File decrypted using EasyLock                                                                                                   |                         |
| File Encrypt (oﬄine)                         | File encrypted using EasyLock when not communicating with the Endpoint Protector Server                                         |                         |
| File Decrypt (oﬄine)                         | File decrypted using EasyLock when not communicating with the Endpoint Protector Server                                         |                         |
| Content Threat Detected                      | Content Aware Protection <ul><li>Threat Detected</li></ul>                                                                      |                         |
| Content Threat Blocked                       | Content Aware Protection <ul><li>Threat Blocked</li></ul>                                                                       |                         |
| File Copy                                    | A ﬁle was copied to or from a removable device                                                                                  |                         |
| Content Threat Discovered                    | eDiscovery <ul><li>Threat Discovered</li></ul>                                                                                  |                         |
| eDiscovery Client Action                     | eDiscovery <ul><li>Action received successfully</li></ul>                                                                       |                         |
| User Logout                                  | User Logout                                                                                                                     |                         |
| Client Integrity OK                          | Endpoint Protector Client Integrity ok   | Logged when the EPP Client starts and all component files and their signatures pass verification. Signature validation applies to Windows only. |
| Client Integrity Fail                        | Endpoint Protector Client Integrity failed | Logged when the EPP Client starts and one or more component files are missing or their signatures fail verification. Signature validation applies to Windows only. |
| Policies Received | Endpoint Protector Client received policy successfully   | Logged when the EPP Client downloads updated settings from the server. Any change to Computer or User settings — such as configuration items, rights, or policies — updates the configuration XML and its hash. When the EPP Client connects to the EPP Server, it presents its current XML hash. If the hash differs from what the server holds, the server sends the updated configuration for the client to download automatically. |
| Uninstall Attempt                            | Endpoint Protector Client uninstall attempt  | Logged when someone initiates a deliberate uninstall of the EPP Client — either directly on the endpoint (for example, via Add/Remove Programs) or from the EPP Server using the Uninstall Client action. |
| EasyLock – successfully deployed             | EasyLock <ul><li>successfully deployed</li></ul>                                                                                |                         |
| EasyLock <ul><li>deployment failed</li></ul> | EasyLock <ul><li>deployment failed</li></ul>                                                                                    |                         |
| File Printed                                 | File sent to printer successfully                                                                                               |                         |
| User Information Updated                     | User information updated successfully                                                                                           |                         |
| Transfer Limit Reached                       | Transfer Limit Reached                                                                                                          |                         |
| External Repository Upload                   | File Shadow uploaded to Repository successfully                                                                                 |                         |
| External Repository Upload Fail              | File Shadow uploaded to Repository failed                                                                                       |                         |
| Content Remediation Session Active           | Content Aware Protection <ul><li>Threat Remediated</li></ul>                                                                    |                         |
| Content Remediation Request Canceled by User | Content Aware Protection <ul><li>User Remediation dialog was closed by the user</li></ul>                                       |                         |
| Forced Uninstall Attempt                     | Endpoint Protector Client forced uninstall attempt | Logged when the EPP Client service stops or terminates and one or more component files, registry keys, or drivers remain in an unexpected state. |
| Device Remediation Request Canceled by User  | Device Control - Remediation dialog was closed by the user |                         |
| Device Remediation Session Canceled          | Device Temporarily Unlock with User Remediation canceled                                                                        |                         |
| Device Remediation Session Active            | Device Temporarily Unlocked with User Remediation                                                                               |                         |
| Device Remediation Session Ended             | Device Temporarily Unlock with User Remediation ended                                                                           |                         |
| Certiﬁcate added to Keychain/store           | Certiﬁcate added to Keychain/store successfully                                                                                 |                         |
| Unplanned Client Termination                 | Unplanned Client Termination | Logged when the EPP Client service stops or is terminated unexpectedly, but all component files, registry keys, and drivers are intact. |
| Artifact Received                            | Artifact Received  |   |
| DPI Bypassed Traﬃc                           | DPI Bypassed Traﬃc                                                                                                              |                         |
| Offline Temporary Password Revoked | Offline Temporary Password Revoked | |
| Application Start | Application Start | |
| Server Certificate Validation Enabled | Server Certificate Validation Enabled | |
| Server Certificate Validation Disabled | Server Certificate Validation Disabled | |
| Server Certificate Validation Succeeded | Server Certificate Validation Succeeded | |
| Server Certificate Validation Failed | Server Certificate Validation Failed | |
| Migration SUCCESS | Migration SUCCESS | |
| Migration FAILED | Migration FAILED | |
| eDiscovery Full Scan Requested | User-initiated eDiscovery full scan requested | |
| eDiscovery Incremental Scan Requested | User-initiated eDiscovery incremental scan requested | |
| eDiscovery Scan Started | User-initiated eDiscovery scan started | |
| eDiscovery Scan Stopped | User-initiated eDiscovery scan stopped | |
| eDiscovery Clear Scan Completed | User-initiated eDiscovery clear scan completed | |
| eDiscovery Scan Deleted | User-initiated eDiscovery scan deleted | |
| Client Software Upgrade Job Status | Client Software Upgrade Job Status | |
| Offline Temporary Password Used (Automatic) | Offline Temporary Password Used (Automatic) | |
| NDC Labeling Applied | NDC labels written into a document (CAP / DPI / eDiscovery) | |
| NDC Labeling Failed | NDC labels could not be written into a document (CAP / DPI / eDiscovery) | |
| Fingerprint Dictionary Upload | Fingerprint Dictionary Upload | |


## User Remediation

User remediation lets end users apply a justification and self-remediate a policy violation or a
restricted-access device.

![Allows the end-users to apply a justiﬁcation and self-remediate a policy violation or a restricted-access device](userremediation.webp)

### User Remediation Settings

In this section, you can customize the User Remediation notification, manage settings, and enable User
Remediation for Device Control.

- Display Custom Logo – select an image in JPG, JPEG, PNG, or SVG format, up to 5 MB, to display on the pop-up notiﬁcation
- Display Custom URL – add a URL to direct the end-user to a speciﬁc web page, and then add a label
  for the URL. The label can have up to 90 characters.

    :::note
    Endpoint Protector accepts the following URL formats:
    :::


    - http://endpointprotector.com
    - https://endpointprotector.com
    - http://www.endpointprotector.com
    - https://www.endpointprotector.com

- Require Credentials – request the end-user to use their local account or Active Directory
  credentials

    :::note
    Endpoint Protector accepts the following credential formats for login:
    :::


    - Local user - computer_name\username (John-PC\John)
    - LDAP/AD user
    - domain_name\username (epp.com\John)
    - ip\username (192.168.14.140\John)

- Time Interval – enter the time interval in which the end-user can remediate a Block and Remediated
  threat or a restricted-access device
- Maximum Time Interval – enter the maximum time interval in which the end-user can remediate a
  Block and Remediated threat or restricted-access device

    :::note
    The maximum time interval you can enter is 1440 minutes (24 hours). The default Time Interval is 15 minutes, and the default Maximum Time Interval is 30 minutes. The Time Interval can't be longer than the Maximum Time Interval.
    :::


- Enable User Remediation for Device Control – enable the setting to use the user remediation
  feature for the Device Control module.

    :::note
    Endpoint Protector disables the Enable User Remediation for Device Control setting by default. When you
    enable this feature, Endpoint Protector applies all the User Remediation settings to both
    the Content Aware Protection and Device Control modules.
    :::

    :::warning
    While this setting is off, each time you save the User Remediation settings, Endpoint Protector clears **User Remediation** on all device rights, for devices, groups, computers, users, and custom classes. When you turn the setting on or off, Endpoint Protector also resets the Device Control User Remediation notification of all groups, computers, and users to the **Default** notification. The EPP Clients receive the changed rights and policies at their next contact.
    :::


![User Remediation Settings](userremediationsettings.webp)

### Justifications List

In this section, you can view, add, edit, export, and remove justiﬁcations. The justiﬁcation
represents the reason the end-user selects to justify the threat or device remediation.

To add a new justiﬁcation, click **Add**, ﬁll in the mandatory ﬁelds and then click **Save**. You
can add a maximum of 10 justiﬁcations. By default, Endpoint Protector already includes several
justiﬁcations, but ensure that at least one justiﬁcation stays enabled at all times.

Each justification has a **Justification** text (up to 200 characters), a status, and a **Reason is Required** option. **Minimum response character limit** (1 to 100, default 20) sets the minimum number of characters that a user must enter as the reason. By default, Endpoint Protector includes three justifications: "I have management approval to complete this action" and "This action does not include confidential information or business data", both enabled, and "Other", which is disabled and requires a reason.

To enable and enforce the end-user to view User Remediation pop-up notiﬁcations, manage the option
from Device Control, Global Settings, [Device Control](/docs/endpointprotector/configuration/dc_module/dcmodule.md).

![Justiﬁcations List](justflist.webp)

### Enabling User Remediation

To use User Remediation for Device Control:

**Step 1 –** Enable the User Remediation for Device Control feature from
[User Remediation Settings](#user-remediation-settings)

![Enabling User Remediation](dcuserremediation.webp)

**Step 2 –** Customize the User Remediation notiﬁcations for Device Control.

To do so, go to the Devices Types and Notiﬁcations,
[Custom Device Control User Remediation Notifications](#custom-device-control-user-remediation-notifications)
section, click **Create**, ﬁll in the mandatory ﬁelds and **Save**.

![Custom Device Control User Remediation Notiﬁcations](customdcuserremediationnotif.webp)

**Step 3 –** Enable the **User Remediation Pop-up** setting from the
[Device Control](/docs/endpointprotector/configuration/dc_module/dcmodule.md) topic and then select the **customized notiﬁcation**
from the User Remediation Notiﬁcation Template dropdown list;

![User Remediation Pop-up](userremediationpopup.webp)

**Step 4 –** Navigate to [Device Control](/docs/endpointprotector/configuration/dc_module/dcmodule.md), Device Types section and
enable **User Remediation** for devices with limited access – devices that have full access
permission can't beneﬁt from the User Remediation feature.

:::note
For built-in devices, such as Webcam and Network share, the User Remediation feature is
not available.
:::


![These are device types that apply in General](devicetypes.webp)

### User Remediation Usage

To remediate the device:

**Step 1 –** Open the Endpoint Protector notiﬁer and go to the Device Control tab.

**Step 2 –** Select the device for remediation and click Self Remediate.

![User Remediation Usage](dcselfremediate.webp)

**Step 3 –** On the Self Remediate section:

1. Select a **justiﬁcation** from the dropdown list.
2. Add a **reason** for the justiﬁcation (if required).
3. Navigate to the **custom URL** situated under the logo.
4. Add your credentials if you enabled the **Require Credentials** setting (click the username icon
   to refresh your current username).

    1. When you reopen the dialog, if you authenticated with a different username, EPP Notiﬁer
 will automatically switch back to the username of the logged-in user.
    2. Usernames aren't case sensitive.

5. Add the **number of minutes** needed to remediate the device (you can hover over the default
   number to view the maximum time interval)
6. Click **Authorize**.

:::note
You can manage more settings for the Self Remediate feature from System Preferences and
User Remediation sections.
:::


![Self Remediate section](selfremediatesection.webp)

To stop the device remediation session at any time during the time interval, select the device from
the Device Control tab in the Endpoint Protector notiﬁer and then click **Revoke Remediation**.

![ Stopping the device remediation session](revokeremediation.webp)
