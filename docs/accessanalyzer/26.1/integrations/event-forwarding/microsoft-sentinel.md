---
title: Forward Events to Microsoft Sentinel
description: Send the audit log to Microsoft Sentinel through an Azure Monitor Agent forwarder, and find each field in the CommonSecurityLog table.
sidebar_position: 3
---

Send the audit log to Microsoft Sentinel through a Linux log forwarder that runs the Azure Monitor Agent (AMA), and find each field in the Sentinel `CommonSecurityLog` table. Access Analyzer doesn't connect to Azure. It sends each audit log entry as a Common Event Format (CEF) line in a Transport Layer Security (TLS) syslog message to your forwarder, and the agent sends the entries to Sentinel.

:::note
This route was tested with Ubuntu 24.04, rsyslog 8.2312.0 with `rsyslog-gnutls`, AMA 1.46.0, and Microsoft's `Forwarder_AMA_installer.py` script of 2026-12-20. Syslog-ng as the forwarder wasn't tested.
:::

## How the Route Works

Access Analyzer sends events to the forwarder. The forwarder's syslog service passes them to the AMA, and the AMA sends them to your Log Analytics workspace, where Microsoft Sentinel reads the `CommonSecurityLog` table. Microsoft Sentinel calls this the CEF via AMA data connector.

## Prerequisites

You need:

- A Microsoft Sentinel workspace with the Common Event Format solution installed from the Content hub.
- A Linux virtual machine (VM) as the log forwarder, with rsyslog installed. The Azure Monitor Agent and a data collection rule (DCR) must be on it.
- A TLS listener on the forwarder. See [Add a TLS Listener](#add-a-tls-listener).

## Set Up the Forwarder

Follow Microsoft's procedure, [Ingest syslog and CEF messages to Microsoft Sentinel - AMA](https://learn.microsoft.com/en-us/azure/sentinel/connect-cef-syslog-ama), to:

1. Open the **Common Event Format (CEF) via AMA** connector in Microsoft Sentinel and create a DCR for your forwarder. In the DCR's **Collect** tab, select the facility **audit** and a minimum log level that includes informational messages.
2. Run the installation script that Microsoft gives on the connector page, on the forwarder. It configures the syslog service to listen on port 514 and forward to the agent.

Microsoft explains the design in [Syslog and CEF AMA connectors](https://learn.microsoft.com/en-us/azure/sentinel/cef-syslog-ama-overview). If events don't arrive, see [Troubleshoot CEF and Syslog via AMA connectors](https://learn.microsoft.com/en-us/azure/sentinel/cef-syslog-ama-troubleshooting).

Access Analyzer sends audit messages with priority `110`, which is facility 13 (log audit) and severity 6 (informational). The DCR lists facility 13 as **audit**.

## Add a TLS Listener

The forwarder that Microsoft's script creates listens on port 514 without TLS. Access Analyzer sends only TLS, so add a TLS listener that passes its messages to the agent the same way as the port 514 ones. By convention a TLS listener uses port 6514.

The rsyslog block needs a version that accepts TLS settings on an input: it was tested on 8.2302, 8.2312, and 8.2604, and Red Hat Enterprise Linux (RHEL) 8's 8.2102 doesn't accept them. A forwarder that also takes plain TCP on port 514 can't use the [configuration for older rsyslog versions](syslog.md#older-rsyslog-versions), because it makes every TCP input use TLS. On RHEL 8, use a newer rsyslog or syslog-ng instead.

Install rsyslog's TLS driver, then use the `global` and `input` lines of the rsyslog TLS listener in [Forward Events to a Syslog Receiver](syslog.md#set-up-rsyslog), with these differences:

- Microsoft's setup script opens port 514 for TCP, so the forwarder's rsyslog usually loads `imtcp` already. If it does, don't add another `module(load="imtcp")` line. The TLS settings are on the port 6514 `input` itself.
- Leave out the example's `ruleset="access-analyzer"`, which writes to a file. Messages from the port 6514 input use rsyslog's default ruleset, which Microsoft's script and the agent configure to forward to the agent.
- Give the listener a certificate whose name matches the host in the destination's **Address**.

This block worked, with the certificate and key in `/etc/ssl/aa-forwarder/`:

```text
global(
  DefaultNetstreamDriverCertFile="/etc/ssl/aa-forwarder/server.crt"
  DefaultNetstreamDriverKeyFile="/etc/ssl/aa-forwarder/server.key"
)
input(type="imtcp" port="6514"
  StreamDriver.Name="gtls" StreamDriver.Mode="1" StreamDriver.AuthMode="anon")
```

rsyslog 8.2312 prints "Warning: CA certificate is not set" twice at start. You can ignore it, because the listener doesn't require client certificates. The messages also go to `/var/log/syslog` through Ubuntu's default rules, so watch the disk space, as Microsoft's page advises.

On Ubuntu, AppArmor limits the files rsyslog can read. If the listener doesn't start, rsyslog logs "Could not create tcp listener, ignoring port 6514", and `dmesg` shows `apparmor="DENIED" profile="rsyslogd"`, allow the directory of the certificate and key in `/etc/apparmor.d/local/usr.sbin.rsyslogd`, for example with the line `/etc/ssl/<your-directory>/** r,`. Then run `sudo apparmor_parser -r /etc/apparmor.d/usr.sbin.rsyslogd` and restart rsyslog.

Open port 6514 to Access Analyzer in the firewall and network rules of the forwarder. Restart rsyslog after you change its configuration.

For the TLS options of rsyslog, see [Encrypting Syslog Traffic with TLS](https://docs.rsyslog.com/doc/tutorials/tls_cert_summary.html).

## Add the Destination

1. Open **Configuration > Settings**, then select **Event forwarding** under **System**.
2. Select **Add destination**.
3. Enter a **Name**.
4. For **Kind**, select **Syslog over TLS**.
5. For **Address**, enter `<forwarder-host>:6514`. The host must match the name in the listener's certificate.
6. If a private certificate authority (CA) signed the listener's certificate, paste that CA's certificate in Privacy-Enhanced Mail (PEM) format into **CA certificate**.
7. Leave **End each message with a line feed** off. The test used the default, octet counting. See [Forward Events to a Syslog Receiver](syslog.md#what-the-receiver-gets).
8. Select **Send test event**.
9. Select **Add destination**.

The test event has the CEF action `event_destination.test`. To find it, run this query in the Log Analytics workspace. Microsoft says events can take up to 20 minutes to appear; in testing, they appeared within about 15 minutes.

```kusto
CommonSecurityLog
| where DeviceProduct == "Access Analyzer"
| where DeviceAction == "event_destination.test"
```

If the event doesn't arrive, see [Delivery Status and Failures](delivery-status.md).

## Find the Fields in Sentinel

Microsoft Sentinel maps each CEF key to a `CommonSecurityLog` column. [CEF and CommonSecurityLog field mapping](https://learn.microsoft.com/en-us/azure/sentinel/cef-name-mapping) gives the full mapping. The table lists the keys Access Analyzer sends. The keys in the first six rows are in the CEF header, before the extension.

| CEF key | Column | What Access Analyzer sends |
|---|---|---|
| Device Vendor | `DeviceVendor` | `Netwrix` |
| Device Product | `DeviceProduct` | `Access Analyzer` |
| Device Version | `DeviceVersion` | The product version |
| `DeviceEventClassID` | `DeviceEventClassID` | The action, such as `user.login` |
| `Name` | `Activity` | The action |
| `Severity` | `LogSeverity` | `3` for every entry |
| `rt` | `ReceiptTime` | The time of the entry, in milliseconds since 1970-01-01 Coordinated Universal Time (UTC). See the note after the table. |
| `externalId` | `ExtID` | The entry id |
| `cat` | `DeviceEventCategory` | `audit` |
| `act` | `DeviceAction` | The action |
| `suser` | `SourceUserName` | The email or name of the user, or the name of the application programming interface (API) client, or its id when the name is empty or the client no longer exists |
| `suid` | `SourceUserID` | The id of the user or API client |
| `src` | `SourceIP` | The client's Internet Protocol version 4 (IPv4) address |
| `c6a2` | `DeviceCustomIPv6Address2` | The client's Internet Protocol version 6 (IPv6) address. The label `c6a2Label` goes to `DeviceCustomIPv6Address2Label`. |
| `requestClientApplication` | `RequestClientApplication` | The client's user agent |
| `cs1` | `DeviceCustomString1` | The resource type. The label `cs1Label` goes to `DeviceCustomString1Label`. |
| `cs2` | `DeviceCustomString2` | The resource id. The label `cs2Label` goes to `DeviceCustomString2Label`. |
| `cs3` | `DeviceCustomString3` | The entry id. The label `cs3Label` goes to `DeviceCustomString3Label`. |
| `cs4` | `DeviceCustomString4` | The API client's id, only when an API client acted. The label `cs4Label` goes to `DeviceCustomString4Label`. |
| `outcome` | `EventOutcome` | `success` for a succeeded entry, `failure` for a failed or refused one |
| `cs6` | `DeviceCustomString6` | The result: `succeeded`, `failed`, or `refused`. The label `cs6Label` goes to `DeviceCustomString6Label`. |
| `cs5` | `DeviceCustomString5` | The kind of actor. The label `cs5Label` goes to `DeviceCustomString5Label`. |
| `dvchost` | `DeviceName` | The host name of the Access Analyzer server |
| `msg` | `Message` | The description of the entry |

Access Analyzer leaves out a key with no value. See [Event Reference](event-reference.md) for the values of each field. Notes on the table:

- The table lists the default keys.
- The `c6a2` row wasn't tested, because the test environment had no IPv6 client.
- The `Computer` column holds the host name from the syslog header.
- A `user.login_failed` entry for an unknown account has no `SourceUserName`, and its `EventOutcome` is `failure`.
- If you rename a field that isn't a custom field in **Fields**, such as `suser`, Sentinel no longer puts it in the column listed here. It goes to `AdditionalExtensions` as `name=value`.
- A rename of `cs1` through `cs6`, or of `c6a2`, changes only the label.

Five behaviors matter in Sentinel:

- **`externalId` arrives in `ExtID`.** Sentinel doesn't fill `ExternalID` for it. The entry id is also in `cs3`, so use `ExtID` or `DeviceCustomString3` (label `auditEntryId`) to identify an entry, and to deduplicate. Access Analyzer sends an entry again in rare cases. If you renamed the entry id in **Fields**, `cs3` keeps its key and its column, `DeviceCustomString3`, and only the label in `DeviceCustomString3Label` changes. Deduplicate on `DeviceCustomString3`, whatever the label. See [Delivery Guarantee and Limits](delivery.md).
- **`ReceiptTime` is the raw number, not a datetime.** Use `TimeGenerated` for time filters.
- **A semicolon in a value arrives as a space.** The agent uses semicolons to separate the extensions it doesn't map. A value such as the user agent shows two spaces where the semicolon was.
- **A pipe in a value arrives as `\|`.** Sentinel's agent splits a value at a bare pipe, so Access Analyzer escapes each pipe. Other CEF parsers may show the backslash too.
- **The result is in `DeviceCustomString6`.** `EventOutcome` is only `success` or `failure`, so use `DeviceCustomString6` to tell a failed entry from a refused one.

An IPv6 address of a client goes out without its zone, and text that isn't an IPv4 or IPv6 address is left out of the CEF line. See [Event Reference](event-reference.md).
