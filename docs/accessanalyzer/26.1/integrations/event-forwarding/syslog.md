---
title: Forward Events to a Syslog Receiver
description: Set up a syslog receiver with TLS, add it as a destination, and confirm that it receives test events from Access Analyzer.
sidebar_position: 1
---

Set up a syslog receiver that accepts Transport Layer Security (TLS) connections, add it as a destination in Access Analyzer, and confirm that it receives events. This page has example configurations for rsyslog and syslog-ng. Any receiver that meets the requirements works.

Tested with rsyslog 8.2312.0 and syslog-ng 4.13.1.

## What the Receiver Gets

Access Analyzer sends each audit log entry as a Request for Comments (RFC) 5424 syslog message over TLS (RFC 5425). The text of each message is one Common Event Format (CEF) line. Each message, syslog header included, is at most 2,048 octets. Access Analyzer shortens the longest values first when a message would be longer.

The syslog header has these values:

| Header part | Value |
|---|---|
| Priority | `110`, which is facility 13 (log audit) and severity 6 (informational) |
| Version | `1` |
| Timestamp | The time of the entry in Coordinated Universal Time (UTC), to the microsecond |
| Host name | The host name of the Access Analyzer server, or `-` when the name is empty, longer than 255 octets, or has characters other than printable American Standard Code for Information Interchange (ASCII) characters without spaces |
| App name | `access-analyzer` |
| Process ID | `-`, the nil value of RFC 5424 |
| Message ID | `audit` |
| Structured data | None |

Framing is octet counting (RFC 6587): each message follows its length in octets and a space. When the receiver can't read octet-counted messages, select **End each message with a line feed** on the destination instead. The fields of the CEF line are in [Event Reference](event-reference.md).

## Receiver Requirements

Your receiver needs:

- A TLS listener that accepts TLS 1.2 or later. By convention it listens on port 6514.
- A certificate whose name matches the host in **Address**. Access Analyzer always checks it.
- Optionally, a requirement for a client certificate.

Access Analyzer sends each batch of messages over its own connection and then closes it. The receiver must close its side of the connection too. A receiver that keeps it open fails with "The receiver took the event but kept the connection open". See [Delivery Status and Failures](delivery-status.md).

Syslog has no delivery acknowledgement. Access Analyzer counts a batch as delivered when the receiver's host has acknowledged every byte and the receiver has closed the connection. A receiver or proxy that reads a batch and then drops it counts as having taken it. See [Delivery Guarantee and Limits](delivery.md).

## Set Up rsyslog

Install rsyslog's TLS driver first. On Debian and Ubuntu, and on Red Hat Enterprise Linux (RHEL) and its derivatives, it's the `rsyslog-gnutls` package, for example `sudo apt install rsyslog-gnutls` or `sudo dnf install rsyslog-gnutls`. Without it, rsyslog can't load the TLS driver and the listener doesn't start.

This configuration needs an rsyslog version that accepts TLS settings on an input. It was tested on rsyslog 8.2302, 8.2312, and 8.2604. rsyslog 8.2102, which Red Hat Enterprise Linux (RHEL) 8 ships, doesn't accept them: it reports that the parameter isn't known and then serves port 6514 without TLS. For that version, see [Older rsyslog Versions](#older-rsyslog-versions).

Add a file such as `/etc/rsyslog.d/access-analyzer.conf` with the following configuration. Replace each value in angle brackets with the path to the server certificate and private key on the receiver, and with the path of the file that stores the events:

```text
global(
  DefaultNetstreamDriverCertFile="<path-to-server.crt>"
  DefaultNetstreamDriverKeyFile="<path-to-server.key>"
)
module(load="imtcp")
input(type="imtcp" port="6514"
  StreamDriver.Name="gtls" StreamDriver.Mode="1" StreamDriver.AuthMode="anon"
  ruleset="access-analyzer")
ruleset(name="access-analyzer") {
  action(type="omfile" file="<path-to-events.log>")
}
```

The TLS settings sit on the port 6514 `input`, so they don't affect any other listener. If your rsyslog configuration already has a `module(load="imtcp")` line, leave it as it is and don't add a second one. rsyslog loads a module once, and it ignores the settings on a second load line. If it has no such line yet, add `module(load="imtcp")` once, as in the example.

`StreamDriver.AuthMode="anon"` accepts a connection without a client certificate. To require client certificates, add the path to the certificate authority (CA) certificate that signed them to the `global` block, and change the `input` to check them:

```text
global(
  DefaultNetstreamDriverCAFile="<path-to-ca.crt>"
  DefaultNetstreamDriverCertFile="<path-to-server.crt>"
  DefaultNetstreamDriverKeyFile="<path-to-server.key>"
)
input(type="imtcp" port="6514"
  StreamDriver.Name="gtls" StreamDriver.Mode="1" StreamDriver.AuthMode="x509/certvalid"
  ruleset="access-analyzer")
```

Leave out `DefaultNetstreamDriverCAFile` unless you require client certificates. rsyslog reads octet-counted messages by default.

The user that rsyslog runs as must be able to read the private key file. rsyslog drops its privileges after it starts, and a key that only `root` can read makes every TLS handshake fail.

On Ubuntu, AppArmor limits the files rsyslog can read. If the listener doesn't start, rsyslog logs "Could not create tcp listener, ignoring port 6514", and `dmesg` shows `apparmor="DENIED" profile="rsyslogd"`, allow the directory of the certificate and key in `/etc/apparmor.d/local/usr.sbin.rsyslogd`, for example with the line `/etc/ssl/<your-directory>/** r,`. Then run `sudo apparmor_parser -r /etc/apparmor.d/usr.sbin.rsyslogd` and restart rsyslog.

Restart rsyslog, for example with `sudo systemctl restart rsyslog`.

### Older rsyslog Versions

On a version that doesn't accept TLS settings on an input, such as 8.2102, set them once on the module instead:

```text
global(
  DefaultNetstreamDriver="gtls"
  DefaultNetstreamDriverCertFile="<path-to-server.crt>"
  DefaultNetstreamDriverKeyFile="<path-to-server.key>"
)
module(load="imtcp" StreamDriver.Mode="1" StreamDriver.AuthMode="anon")
input(type="imtcp" port="6514" ruleset="access-analyzer")
ruleset(name="access-analyzer") {
  action(type="omfile" file="<path-to-events.log>")
}
```

This makes every TCP input on that rsyslog use TLS. It doesn't suit a receiver that also takes plain TCP, such as on port 514. Use a newer rsyslog or syslog-ng there.

## Set Up syslog-ng

Add the following to your syslog-ng configuration, for example in `/etc/syslog-ng/conf.d/access-analyzer.conf`. Replace each value in angle brackets with the path to the server certificate and private key on the receiver, and with the path of the file that stores the events:

```text
source s_tls {
  syslog(transport("tls") port(6514)
    tls(key-file("<path-to-server.key>") cert-file("<path-to-server.crt>") peer-verify(optional-untrusted)));
};
destination d_file { file("<path-to-events.log>"); };
log { source(s_tls); destination(d_file); };
```

The `syslog()` driver reads octet-counted messages, so leave **End each message with a line feed** off. `peer-verify(optional-untrusted)` accepts a connection without a client certificate.

If syslog-ng reports that port 6514 is in use, remove any other source that listens on it, such as `default-network-drivers()`. If your configuration doesn't load files from `conf.d`, add `@include "/etc/syslog-ng/conf.d/*.conf"`. With `file()`, syslog-ng replaces the host name in the stored line with the sender's resolved name unless you set `keep-hostname(yes)`. The message on the wire doesn't change.

Restart syslog-ng, for example with `sudo systemctl restart syslog-ng`.

## Require a Client Certificate

To make the receiver require and check a client certificate, change its authentication settings:

- **rsyslog:** set `StreamDriver.AuthMode="x509/certvalid"`, which accepts any client certificate that the CA file validates. [Set Up rsyslog](#set-up-rsyslog) shows the `global` and `input` lines.
- **syslog-ng:** set `peer-verify(required-trusted)` with `ca-file()`.

To also limit which clients connect in rsyslog, use `x509/name` or `x509/fingerprint` with `PermittedPeer`.

Then enter the **Client certificate** and **Client key** on the destination. See [Manage Destinations](manage-destinations.md).

## Add the Destination

1. Open **Configuration > Settings**, then select **Event forwarding** under **System**.
2. Select **Add destination**.
3. Enter a **Name**.
4. For **Kind**, select **Syslog over TLS**.
5. For **Address**, enter `<receiver-host>:6514`. The host must match the name in the receiver's certificate.
6. If a private CA signed the receiver's certificate, paste that CA's certificate in Privacy-Enhanced Mail (PEM) format into **CA certificate**.
7. Select **Send test event**.
8. Select **Add destination**.

On the receiver, look for a message whose CEF action is `event_destination.test`. If it doesn't arrive, see [Delivery Status and Failures](delivery-status.md).

## Example Message

Each message is one line, like this one:

```text
<110>1 2026-12-19T04:25:40.374331Z aa.example.com access-analyzer - audit - CEF:0|Netwrix|Access Analyzer|1.0.0|app_setting.update|app_setting.update|3|rt=1797654340374 externalId=6938b3f1-b4ed-4ed8-bd86-158d98c63c80 cat=audit act=app_setting.update suser=admin@example.com suid=54e6f05f-f2b5-430a-9abb-646cc7801c76 src=192.0.2.10 requestClientApplication=Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36 cs1Label=resourceType cs1=AppSetting cs2Label=resourceId cs2=activitymonitor_connection_timeout cs3Label=eventId cs3=6938b3f1-b4ed-4ed8-bd86-158d98c63c80 outcome=success cs6Label=result cs6=succeeded cs5Label=actorKind cs5=user dvchost=aa.example.com
```

Access Analyzer sends an entry again in rare cases. Deduplicate on the entry id: `externalId`, or `cs3` with the label `eventId`. If you renamed the entry id in **Fields**, deduplicate on your name for it. In CEF, `cs3` keeps its key and only its label changes. See [Delivery Guarantee and Limits](delivery.md) and [Event Reference](event-reference.md).
