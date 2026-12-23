---
title: "Deep Packet Inspection"
description: "Learn how Endpoint Protector Deep Packet Inspection inspects encrypted web traffic on the endpoint and how to set up DPI certificates, ports, and modes."
sidebar_position: 40
---


# Deep Packet Inspection

Deep Packet Inspection (DPI) gives Endpoint Protector native network traffic visibility, covering embedded network Data Loss Prevention (DLP) needs without requiring external web proxy components or web traffic redirection. DPI inspects and protects sensitive content even when it's encrypted — over standard SSL/TLS or Post-Quantum Cryptography (PQC) web tunnels — so encryption doesn't prevent content inspection or block policy enforcement. Content inspection happens directly on the endpoint, so you can monitor and control web traffic before data leaves the end user's computer and the organization. This provides visibility over network egress channels, including web applications, web services, and protocols.

Starting with EPP Client version 2605, DPI supports content inspection over PQC-encrypted tunnels.

With Deep Packet Inspection, you can fine-tune content inspection to the network specifications.

:::note
Enabling Deep Packet Inspection could impact upload speed of inspected files. Use the
network extension instead of Packet Filter as a possible workaround (i.e., turn Intercept VPN Traffic
on).
:::


:::warning
Newer Linux Ubuntu versions have 'snap'-based applications installed by default,
affecting Endpoint Protector Client functionality. This may result in missing file-related events in
DPI file resolution. The reliance on 'snap'-based applications also affects file-related web browser
activities, exacerbating this limitation. Consider non-’snap’-based applications (where possible) as
alternative configurations for optimal functionality.
:::


:::warning
To ensure consistent DPI behavior after enabling or disabling the feature or upgrading
Endpoint Protector, restart your computer.
:::

:::note
**Known limitation:** Location-based denylists and allowlists aren't reliable when Deep Packet Inspection (DPI) is active. DPI operates at the network level and identifies files by matching transferred data hashes against files on the local machine. If the same file exists in multiple locations, Endpoint Protector can't determine which copy was transferred, and location-based rules can't be applied.
:::

## Stealthy DPI vs. regular DPI

What are the different network visibility strategies available on Windows?

-   Stealthy DPI: Taps into a newly established network flow, where Endpoint Protector extracts, decrypts, analyzes, encrypts, and then reintroduces the content. This method creates a direct network flow between the original application and the internet, without intermediaries.
-   Regular DPI (Redirect-Based): Redirects network traffic to a transparent proxy server on localhost before it reaches the internet. This approach results in observable traffic directed to the localhost proxy on the local computer.

How do Stealthy DPI and Redirect-Based DPI compare in terms of EPP Client functionality?

-   Stealthy DPI and Redirect-Based DPI are functionally similar and require no changes to Endpoint Protector policies. Users can select the mode that best suits their infrastructure preferences. Both methods use the same resources and generate identical events.
-   However, they differ in handling bypasses for failed connections:
    -   Regular DPI (Redirect-Based): Offers more flexibility by allowing a feature to bypass connections it can't intercept, with the proxy rebuilding the network connection to the destination after a failure.
    -   Stealthy DPI: Achieves a similar bypass result using the improved "DPI Bypass" feature.

When should you choose Stealthy DPI over Regular DPI (Redirect-Based)?

-   Third-Party DLP or Firewall Software: If third-party software has trouble handling or blocking network traffic originating from a local proxy, switch to Stealthy DPI.
-   Security-Enhanced Applications: If certain applications experience connectivity issues with Regular DPI (Redirect-Based), opting for Stealthy DPI can resolve these issues.

## Connection handling in Deep Packet Inspection

Deep Packet Inspection is aware of the state of the connections it inspects. It doesn't apply an idle timer or a session timeout to them.

The only connection setting that DPI takes into account is the TCP keep-alive idle time. DPI inherits it from the incoming connection, and how it handles it depends on the platform:

- **Linux** – The EPP Client mirrors the TCP keep-alive settings across the inspected connection.
- **Windows with Stealthy DPI** – DPI isn't involved in establishing the TCP connection, but it can influence the keep-alive packets.
- **macOS, and Windows with Regular DPI (Redirect-Based)** – The TCP keep-alive settings aren't preserved on a connection that DPI intercepts.

:::note
On Windows with Stealthy DPI, the EPP Client also blocks datagram (QUIC) packets for Chrome in the firewall. This can affect video and sound streams, such as the ones camera applications use.
:::

## The sslsplit process

`sslsplit` (`sslsplit.exe` on Windows, `epp_sslsplit` on Linux) is the Endpoint Protector process behind Deep Packet Inspection. You see it in the process list of an endpoint while DPI is active. For its log, its paths, and the antivirus exclusions to configure for it, see [Security Exclusions](/docs/endpointprotector/requirements/client.md#security-exclusions).

## Deep Packet Inspection Diagrams

The following diagrams illustrate the high-level logic for Deep Packet Inspection (DPI) across different operating systems. Additionally, they illustrate the distinctions between Stealthy and Regular DPI modes of operation for macOS.

### For Windows
- regular DPI
![Deep Packet Inspection on Windows with Regular DPI](dpiwinregular.webp)

- Stealthy DPI:
![Deep Packet Inspection on Windows with Stealthy DPI](dpiwinstealth.webp)

### For MacOS
- intercept VPN off:
![Deep Packet Inspection on macOS with Intercept VPN off](dpimacosvpnoff.webp)

- intercept VPN on:
![Deep Packet Inspection on macOS with Intercept VPN on](dpimacosvpnon.webp)

### For Linux
![Deep Packet Inspection on Linux](dpilinux.webp)

## Deep Packet Inspection Certificate

The Deep Packet Inspection functionality uses Certificates generated from Endpoint Protector Root
Certificate Authority to intercept network traffic by Deep Packet Inspection and for Client-Endpoint
Protector Server communication.

Endpoint Protector offers the option to automatically refresh Certificates with various scheduling
alternatives. After Endpoint Protector generates a new Certificate, it sends the Certificate to the Client to replace the
existing one.

To configure Deep Packet Inspection - Auto-refresh Certificate feature, reference the following
steps:

**Step 1 –** Go to **System Configuration** > **System Settings**> **Deep Packet Inspection -
Auto-refresh Certificate** and chose **Automatically** option

**Step 2 –** Select the schedule and **Save** the changes. The options are **One time**, **Daily** (every N days), **Weekly** (every N weeks on the weekdays that you select), and **Monthly**.

**Step 3 –** Endpoint Protector automatically distributes the new Certificate to the endpoints after generating it.

**Step 4 –** Reboot the endpoint to enforce a new Certificate.

:::note
On Windows and Linux, the Endpoint Protector Client updates the certificate automatically. On macOS, you must add the new certificate to the endpoint manually. See [DPI Certificate on macOS](#dpi-certificate-on-macos).
:::


![Configuring the Deep Packet Inspection - Auto-refresh Certificate feature](autorefreshcert.webp)

**Download the Client CA certificate**

To download the Deep Packet Inspection certificate for the endpoints, go to **System Configuration** > **System Settings** and turn on **Deep Packet Inspection Certificate download**. Endpoint Protector generates a new certificate that the EPP Clients use, and shows the **Download Client CA Certificate** link. If you turn the setting off, the Clients use the legacy certificate.

EPP DPI module generates a certificate only the first time a user visits a website and caches that certificate for subsequent visits to the same website.

Endpoint Protector employs the same criteria as the Chromium open-source web browser for verifying website certificates, referencing the corporate CA certificates found in the system certificate stores. You can assess this validation by using diagnostic websites like https://badssl.com/.

If needed, you can configure this feature through the DPI Bypass option described in [Global Settings - DPI configuration](/docs/endpointprotector/configuration/dc_module/globalsettings#dpi-configuration).

### DPI on Windows

:::note
The Endpoint Protector Client issues the Deep Packet Inspection Certificate on Windows
automatically and transparently. You don't need to take any additional steps.
:::

### DPI Certificate on macOS

Deep Packet Inspection on macOS 11.0 and newer requires a Root Certificate.

:::note
Deep Packet Inspection will only work on macOS 11.0 and newer if you add the Deep Packet
Inspection Certificate for the Endpoint Protector Client.
:::

**Prerequisites**

For Deep Packet Inspection to inspect browser uploads on a Mac, check both of these on each endpoint:

- **Full Disk Access** for the Endpoint Protector Client. Grant it in **System Settings** > **Privacy & Security** > **Full Disk Access**, or in **System Preferences** > **Security & Privacy** > **Privacy** > **Full Disk Access** on older macOS versions. See [Install the EPP Client on macOS with DPI and VPN](/docs/endpointprotector/install/eppclient/eppclientmacosdpi.md).
- The **Deep Packet Inspection certificate** installed in the **System** keychain and set to **Always Trust**. Endpoint Protector doesn't install it automatically, so follow the steps in this section.

Restart the Mac after you enable DPI. To collect diagnostics for a DPI issue, use [Debug Logging](/docs/endpointprotector/configuration/dc_module/globalsettings.md#debug-logging).


You can download this certificate from System Configuration, System Settings, and Deep Packet
Inspection Certificate, and add it manually or automatically through deployment solutions.

To add it manually, follow these steps.

**Step 1 –** Go to **System Configuration** >**System Settings** >**Deep Packet Inspection
Certificate**,

and download the **CA Certificate**.

![Deep Packet Inspection Certificate on macOS](dpicertificate.webp)

**Step 2 –** Open the **Keychain Access** application from your macOS and select **System**.

![Keychain Access application settings on MacOs](keychainaccess.webp)

**Step 3 –** Decompress the downloaded **ClientCerts** file.

**Step 4 –** Select **cacert.pem** file and drag and drop it on **System** > **Keychain Access**.

![Configuring Client Certificate on MacOs](clientcerts.webp)

**Step 5 –** Double click the **X** from the newly added certificate and from the Trust section,
select **Always Trust**.

![Keychain Access application settings on MacOs](keychainaccesstwo.webp)

**Step 6 –** **Save** the changes.

:::warning
Regenerating the Server Certificate Stack requires macOS users to manually
add the new certificate to the keychain. On Windows and Linux, Endpoint Protector updates the certificate
automatically.
:::

### DPI Certificate on Linux

Due to system-level requirements in Linux, adding the Deep Packet Inspection certificate involves
specific steps to ensure compatibility. The certificate enables Endpoint Protector to perform secure
inspection for printing and file transfers to MTP devices. The process differs slightly for
Debian-based and Red Hat-based systems.

:::note
Download the cacert.pem certificate from the Endpoint Protector Server and configure it
properly for your Linux distribution.
:::

:::note
The EPP Client also adds the certificate to the certificate store of the Firefox, Chrome, and Chromium browsers of each user. A browser that the user has never started has no certificate store yet, so the EPP Client skips it. Start the browser once for each user. If the browser still shows certificate warnings, contact Netwrix Support.
:::


Follow the steps for your Linux distribution to configure the certificate manually.

**Debian-based Systems (e.g., Ubuntu)**

**Step 1 –** Download the archived certificates from the Endpoint Protector Server.

**Step 2 –** Unzip the certificate file:

**unzip ClientCerts.zip**

**Step 3 –** Copy the cacert.pem file to the trusted certificate directory and rename it to .crt:

**sudo cp cacert.pem /usr/local/share/ca-certificates/cacert.crt**

**Step 4 –** Update the system's certificate store:

**sudo update-ca-certificates**

Red Hat-based Systems (e.g., RHEL, Fedora)

**Step 1 –** Download the archived certificates from the Endpoint Protector Server.

**Step 2 –** Unzip the certificate file:

**unzip ClientCerts.zip**

**Step 3 –** Copy the cacert.pem file to the appropriate directory for trusted anchors:

**sudo cp cacert.pem /etc/pki/ca-trust/source/anchors/**

**Step 4 –** Update the system's certificate store:

**sudo update-ca-trust**

Additional Resources

For more details on certificate installation and management on Linux, see the following references:

- [Installing a Root CA Certificate in Ubuntu's Trust Store](https://ubuntu.com/server/docs/install-a-root-ca-certificate-in-the-trust-store)
- [Configuring the CA Trust List on Red Hat](https://www.redhat.com/en/blog/configure-ca-trust-list)
- [Managing CA Certificates on Linux](https://www.baeldung.com/linux/ca-certificate-management)

:::warning
Add the certificate correctly so the Endpoint Protector Client functions
properly. If you regenerate the Server Certificate Stack, Endpoint Protector updates the certificate
on Linux automatically.
:::


## Deep Packet Inspection Ports and Settings

From this section, you can correlate the monitored applications with the ports used in each network,
manage settings and add allowed domains for the Gmail provider.

By default, the Deep Packet Inspection functionality comes with a list of predefined ports (80, 443,
8080, etc.). You can add ports from this section if a specific network uses custom ports,
particularly for one of the monitored applications defined as an Exit Point within a Content Aware
Protection Policy.

![Deep Packet Inspection Ports and Settings](dpiports.webp)

To add a port of your own, turn on **Enable Custom Ports** and add a row with these values:

- **Port**—a number from 1 to 65535
- **Traffic Type**—**HTTP**, **HTTPS**, **SMTP**, or **Proxy**
- **Flags**—**Remote**, **Local**, or both. The default is **Remote**.

Endpoint Protector asks you to confirm when you turn on custom ports, because a wrong configuration can stop content inspection or affect the internet connection of the endpoint. If you turn them off, applications that use custom ports and that DPI monitors might become unmanageable. The console rejects a duplicate port with "This port was already added." and an invalid value with "Please enter a valid port."

:::note
The "Local" flag setting will only function with "Stealthy DPI" on Windows and "Intercept VPN Traffic" on macOS.
:::

In this section you can also manage the following settings:

- Text Inspection - enable this setting to monitor confidential content typed in Microsoft Teams, Skype,
  Slack, Mattermost, Google Chat, and the supported AI chatbots: Claude, ChatGPT, Gemini, Grok,
  DeepSeek, Perplexity, and Meta AI. The setting is off by default.

    :::note
    For comprehensive visibility while using 'Teams over web' in a MS Edge browser, make
    sure to enable **Edge** under **Policy Exits Points** > **Applications** > **Web Browser** in
    the CAP policy.
    :::


    :::warning
    In blocking mode, Instant Messaging events related to platforms such as Slack and
    Google Chat might occur multiple times. This behavior results from the tools'
    inherent retry mechanisms when Endpoint Protector blocks a message. Endpoint Protector blocks all
    such retry attempts for enhanced security.
    :::


- Detailed Slack Reporting – to access this setting, ensure Text Inspection is enabled and use
  Reporting V2 from **System Configuration** > **System Settings**. Once enabled, you can view
  Destination Details for Slack on the Content Aware Report page in the Reports and Analysis
  section.

    :::note
    This setting requires an active Internet connection for the Endpoint Protector Client.
    :::


- Block unsupported protocols in New Outlook – Enable this setting to block unsupported protocols and the send email function in New Outlook without affecting legacy Outlook. Recommended for those not using the EPP add-in to limit the app as an egress channel. Keep it off if you use the EPP add-in. If you turn this setting off, Endpoint Protector doesn't monitor New Outlook. The setting doesn't affect the legacy Outlook.

- Monitor webmail – Enable this setting to scan the subject and body for Gmail, Outlook, and Yahoo on
  the browser. Endpoint Protector monitors attachments regardless of this setting. When you turn it on, use **Select Parser** to select Gmail, Outlook, or Yahoo, and edit the **JSON format** if needed. Endpoint Protector asks you to confirm a change of the JSON format, because a wrong format can break the **Monitor Webmail** functionality. To manage the webmail domains, go to Denylists > Webmail domain.

    Thanks to Deep Packet Inspection, Endpoint Protector provides full Content Aware Protection and DLP coverage for webmail services without requiring external SMTP relays or web proxy services. All inspection happens at the Endpoint Protector Client level, so protected content never leaves the end user's computer before Endpoint Protector evaluates it.

    :::warning
    When using Yahoo, the email recipients whitelist for attachments will work only if
    you upload the attachment after adding the recipients. If you modify the recipients after
    adding the attachment, Endpoint Protector doesn't scan the file again or validate it against the
    new recipients list. You may experience inconsistent behavior on Linux machines.
    :::


    You can also use the Monitor webmail feature to detect source code for web browsers emails in
    subject and body. For email applications, Endpoint Protector can detect source code in the
    subject, but you can't enable source code detection for the body without breaking other
    functionality.

    :::note
    Always use Monitor webmail with Extended Source Code Detection setting enabled.
    :::


- Linux ignore VPN interfaces – turn on this setting to exclude local VPN interfaces from DPI traffic
  inspection. This prevents conflicts with VPN connectivity. The setting is in the DPI Configuration section of the Global, Group, and Computer settings. It is off by default, and it is
  available only when Deep Packet Inspection is on. See [Global Settings - DPI configuration](/docs/endpointprotector/configuration/dc_module/globalsettings#dpi-configuration).

- Allowed domains for Google Business accounts - You can use this setting to allow the users to
  access specific Google domains for professional usage when Deep Packet Inspection is enabled.

    To specify the allowed business accounts, enter a value in the Add allowed Business accounts field and
    then click **+**

    The new entry appears on the Allowed Business accounts list, where you can delete it
    by clicking **X**.

    You can add up to five rows of allowed domains, and each row can have up to 256 characters. If a
    row exceeds the limit, the console shows "The allowed domains list has reached the maximum length of
    256 characters." The console also rejects an invalid domain and a duplicate domain.

    The list is global: the EPP Server sends it to every endpoint that has an active Content Aware Protection policy, and you can't limit it to specific users, groups, or processes.

    :::warning
    Endpoint Protector will block access to all Google domains (business and private)
    used for Gmail, Google Drive, Google Docs, etc. that aren't listed here. If the list remains
    empty, Endpoint Protector doesn't block any Google domain.
    :::


![Allowed domains for Google Business accounts](alloweddomainsgoogle.webp)
    :::warning
    To include consumer Google Accounts, such as those ending in @gmail.com and @googlemail.com, enter "consumer_accounts" in the list instead of "gmail.com". See [Google Support documentation on this topic](https://support.google.com/a/answer/1668854?hl=en).
    :::

### Monitor Webmail JSON Format Parser Usage

To use this setting, you must be familiar with JSON concepts and structures.

Go over the following Syntax examples considering the values used are the default values from the
Endpoint Protector Server UI:

- You can specify multiple paths, separated by a comma "," inside the curly brackets. Endpoint
  Protector then parses and uses the paths, in the specified order, one by one, until it successfully
  extracts the information

- \[:] takes all entries from the array and parses the result, and can be used with both of the
  following examples:

1. Subject extraction example for Yahoo:

    `__subject={requests[:].payloadParts[:].payload.message.headers.subject}__`

    - Uses named key-value pairs and arrays (\[])

        for example; If the \[:] array located at the requests key has 3 elements, the path
        expands for each element:

        - requests\[0].payloadParts\[:].payload.message.headers.subject
        - requests\[1].payloadParts\[:].payload.message.headers.subject
        - requests\[2].payloadParts\[:].payload.message.headers.subject

        The process then repeats for the payloadParts array,

1. Subject extraction example for Gmail:

    `__subject={[1][0][0][1][1][13][0][7]}__`

    - Uses only nested arrays
    - The subject here is located at a specific path inside nested arrays without having to go
      through all elements of a specific array and use \[:]

![Monitor Webmail JSON Format Parser Usage](webmailjson.webp)

:::info
Due to recent changes made by cloud providers, don't change the JSON parser unless
Monitor Webmail stops working.
:::


## Excluding traffic from DPI

You can limit what Deep Packet Inspection inspects in these ways:

- **DPI Allowlists** (per policy)—allow confidential uploads to specific web domains. You select them in the **Policy Allowlists** of a Content Aware Protection policy. See [Deep Packet Inspection Allowlists](/docs/endpointprotector/configuration/denylistsallowlists/allowlists.md#deep-packet-inspection).
- **DPI Monitored URL Categories** (per policy)—limit DPI to the URL categories you select. You set them in a Content Aware Protection policy. See [DPI Monitored URL Categories](/docs/endpointprotector/configuration/cap_module/contentdetection.md#dpi-monitored-url-categories).
- **DPI Applications** (per application, for all policies)—enable or disable DPI for an individual application. The setting belongs to the application, not to a policy. See [Deep Packet Inspection Applications](#deep-packet-inspection-applications).
- **DPI Bypass** (not per policy)—Endpoint Protector bypasses traffic that it can't inspect. You set it in the Device Control settings, either globally or granularly for groups, users, or computers. See [Global Settings - DPI configuration](/docs/endpointprotector/configuration/dc_module/globalsettings.md#dpi-configuration).

:::note
The EPP Server sends the DPI allowlists and the monitored URL categories of all the policies that apply to an endpoint to the Client as one combined set.
:::

## Deep Packet Inspection Applications

From this section, you can enable or disable the Deep Packet Inspection functionality for each
application that is subject to this functionality. The **Deep Packet Inspection Applications** table is on the **Content Aware Protection** > **Deep Packet Inspection** page. It shows the **Name**, **Type**, **OS Type**, and **DPI** status of each application, and you can filter it by name, type, operating system, and DPI status.

:::note
Only applications that support Deep Packet Inspection appear in this section.
:::


![Deep Packet Inspection Applications](dpiapplications.webp)

### Enable or disable DPI for an application

Open the context menu of the application and click **Enable DPI** or **Disable DPI**. Confirm the message, which names the application and the operating system. Endpoint Protector then updates the policies that use the application, shows "DPI enabled successfully!" or "DPI disabled successfully!", and records the change in **Admin Actions**. When DPI is on, Endpoint Protector inspects the transfers of the application through Deep Packet Inspection. When DPI is off, it inspects the transfers through the file system.

:::note
First enable the Deep Packet Inspection functionality from **Device Control** >
**Settings** (Global, Groups, Computers, etc.). For detailed information, see
[Device Control](/docs/endpointprotector/configuration/dc_module/dcmodule.md).
:::

### Command-line tools

The following command-line tools are available in the Deep Packet
Inspection Applications list for all operating systems:

- **WGET**
- **CURL**
- **AWS CLI**

Endpoint Protector previously monitored these tools as file system transfer channels (Content Aware
Protection only). With this change, DPI inspects them at the network level, providing visibility
into data transfers made through these tools.

To enable or disable DPI for these applications, use the **Enable DPI** and **Disable DPI** actions in the **Deep Packet Inspection Applications** table. See [Enable or disable DPI for an application](#enable-or-disable-dpi-for-an-application).

### AI applications

Deep Packet Inspection monitors the prompts and the files that users send to AI applications. The **Deep Packet Inspection Applications** list includes these AI applications:

- **Windows**—ChatGPT, Claude App, Claude Code CLI, Cursor, and Microsoft Copilot
- **macOS**—Claude App, Claude Code CLI, and Cursor

DPI covers AI chat web applications, such as ChatGPT, Claude, Gemini, Grok, DeepSeek, Perplexity, and Meta AI, when users open them in a monitored web browser and the **Text Inspection** setting is on. For the policy setup, see [Content Aware Protection for AI interactions](/docs/endpointprotector/configuration/cap_module/capai.md).
## Certificate status matrix

The following table lists when Endpoint Protector Server reports specific states:

| OS      | is Available | is Trusted | Server Side |
| ------- | ------------ | ---------- | ----------- |
| macOS   | N/A          | N/A        | N/A         |
| macOS   | N/A          | 0          | N/A         |
| macOS   | N/A          | 1          | N/A         |
| macOS   | 0            | N/A        | Not added   |
| macOS   | 0            | 0          | Not added   |
| macOS   | 0            | 1          | Not added   |
| macOS   | 1            | N/A        | Not trusted |
| macOS   | 1            | 0          | Not trusted |
| macOS   | 1            | 1          | Trusted     |
| Linux   | N/A          | N/A        | N/A         |
| Linux   | N/A          | 0          | N/A         |
| Linux   | N/A          | 1          | N/A         |
| Linux   | 0            | N/A        | N/A         |
| Linux   | 0            | 0          | N/A         |
| Linux   | 0            | 1          | N/A         |
| Linux   | 1            | N/A        | N/A         |
| Linux   | 1            | 0          | N/A         |
| Linux   | 1            | 1          | N/A         |
| Windows | N/A          |            | N/A         |
| Windows | 0            |            | Not added   |
| Windows | 1            |            | Trusted     |

:::note
Linux has dedicated certificate stores.
:::


:::note
On Windows, Endpoint Protector automatically trusts the certificate after you add it.

:::
