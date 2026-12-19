---
title: Forward Events to a Syslog Receiver
description: Set up a syslog receiver with TLS, add it as a destination, and confirm that it receives test events from Access Analyzer.
sidebar_position: 1
---

Set up a syslog receiver that accepts Transport Layer Security (TLS) connections, add it as a destination in Access Analyzer, and confirm that it receives events. This page has example configurations for rsyslog and syslog-ng. Any receiver that meets the requirements works.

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
| Process ID | `core-api` |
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

Add a file such as `/etc/rsyslog.d/<access-analyzer>.conf` with the following configuration. Replace each value in angle brackets with the path to the certificate authority (CA) certificate, server certificate, and private key on the receiver, and with the path of the file that stores the events:

```text
global(
  DefaultNetstreamDriver="gtls"
  DefaultNetstreamDriverCAFile="<path-to-ca.crt>"
  DefaultNetstreamDriverCertFile="<path-to-server.crt>"
  DefaultNetstreamDriverKeyFile="<path-to-server.key>"
)
module(load="imtcp" StreamDriver.Name="gtls" StreamDriver.Mode="1" StreamDriver.AuthMode="anon")
input(type="imtcp" port="6514" ruleset="access-analyzer")
ruleset(name="access-analyzer") {
  action(type="omfile" file="<path-to-events.log>")
}
```

`StreamDriver.AuthMode="anon"` accepts a connection without a client certificate. rsyslog's `gtls` driver expects a CA file even when it doesn't check clients. {/* TODO(AA-2445): confirm on a live rsyslog receiver in Task 14 */} rsyslog reads octet-counted messages by default.

Restart rsyslog, for example with `sudo systemctl restart rsyslog`.

## Set Up syslog-ng

Add the following to your syslog-ng configuration, for example in `/etc/syslog-ng/conf.d/<access-analyzer>.conf`. Replace each value in angle brackets with the path to the server certificate and private key on the receiver, and with the path of the file that stores the events:

```text
source s_tls {
  syslog(transport("tls") port(6514)
    tls(key-file("<path-to-server.key>") cert-file("<path-to-server.crt>") peer-verify(optional-untrusted)));
};
destination d_file { file("<path-to-events.log>"); };
log { source(s_tls); destination(d_file); };
```

The `syslog()` driver reads octet-counted messages, so leave **End each message with a line feed** off. `peer-verify(optional-untrusted)` accepts a connection without a client certificate.

Restart syslog-ng, for example with `sudo systemctl restart syslog-ng`.

## Require a Client Certificate

{/* TODO(AA-2445): untested; keep only if the lead's run (Task 14) passes with them. */}

To make the receiver require and check a client certificate, change its authentication settings: in rsyslog, `StreamDriver.AuthMode="x509/certvalid"`, which accepts any client certificate that the CA file validates (to also limit which clients connect, use `x509/name` or `x509/fingerprint` with `PermittedPeer`); in syslog-ng, `peer-verify(required-trusted)` with `ca-file()`. Then enter the **Client certificate** and **Client key** on the destination. See [Manage Destinations](manage-destinations.md).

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

{/* TODO(AA-2445): replace with a message captured in Task 14 */}

```text
<110>1 2026-12-16T10:00:00.123456Z aa.example.com access-analyzer core-api audit - CEF:0|Netwrix|Access Analyzer|26.1.0|user.login|user.login|3|rt=1797415200123 externalId=7b9e2d41-5c3a-4f8e-b1d6-0a2c4e6f8b13 cat=audit act=user.login suser=jane.doe@example.com suid=0d6f4c1e-93a7-4b52-8e1f-5a7c9b3d2e10 src=203.0.113.24 requestClientApplication=Mozilla/5.0 cs1Label=resourceType cs1=User cs2Label=resourceId cs2=0d6f4c1e-93a7-4b52-8e1f-5a7c9b3d2e10 cs3Label=auditEntryId cs3=7b9e2d41-5c3a-4f8e-b1d6-0a2c4e6f8b13 outcome=success cs6Label=result cs6=succeeded cs5Label=actorKind cs5=user dvchost=aa.example.com msg=Signed in
```

Access Analyzer sends an entry again in rare cases. Drop repeats on the entry id: `externalId`, or `cs3` with the label `auditEntryId`. If you renamed the entry id in **Fields**, drop repeats on your name for it. In CEF, `cs3` keeps its key and only its label changes. See [Delivery Guarantee and Limits](delivery.md) and [Event Reference](event-reference.md).
