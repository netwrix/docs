---
title: Delivery Guarantee and Limits
description: Understand which events a destination receives, when a destination can receive repeats or lose events, and the limits on addresses, TLS, and retries.
sidebar_position: 6
---

Learn which audit log entries an Access Analyzer event forwarding destination receives, when it can receive repeats or lose entries, and the limits on addresses, Transport Layer Security (TLS), and retries.

## What Each Destination Receives

Access Analyzer delivers each audit log entry to each destination at least once and in order. Each destination has its own place in the audit log, so a slow or failing destination delays neither the audit log nor the other destinations.

The order is the order in which the audit log stored the entries, not the time each entry carries. An entry added later by an import, such as the audit entries of report views, which reach the audit log up to 10 minutes after they happen, can carry an older time than the entries before it.

A new destination gets the entries stored from when it starts sending, which is about 30 seconds after you add it. It doesn't get older entries, including any stored in those 30 seconds. A destination you turn back on resumes where it stopped.

## Repeats

A destination can receive an entry more than once. Use the entry id to remove duplicates (deduplicate) in your Security Information and Event Management (SIEM) system:

- Syslog and Common Event Format (CEF): `externalId`, or `cs3` with the label `auditEntryId`
- Microsoft Sentinel: `ExtID` or `DeviceCustomString3` in the `CommonSecurityLog` table
- Splunk HTTP Event Collector (HEC): `id`

If you renamed the entry id in **Fields**, deduplicate on your name for it. In CEF, `cs3` keeps its key and only its label changes, so for Sentinel use `DeviceCustomString3` whatever name you gave it. `ExtID` carries the `externalId` key. See [Event Reference](event-reference.md).

Repeats happen in these cases:

- **A send fails after the destination took some or all of the batch.** A timeout or a dropped connection are examples. Access Analyzer can't tell how much arrived, so it sends the batch again, up to 500 entries.
- **The server stops between sending a batch and recording it.** The destination gets that batch again, up to 500 entries.
- **The server's clock steps back.** Access Analyzer resends entries starting from the last time it read the clock, moved back by the size of the step plus one second. A step can be any size. When the first reading finds the clock earlier than the last entry it recorded, it goes back one hour.
- **You roll Access Analyzer back to a release before Access Analyzer 1.2.1, which changed how the audit log is stored, and then upgrade again.** The destination gets up to one hour of entries twice. An entry that was stored more than an hour after the time it carries, and not yet sent when the storage changed, isn't sent.

## When a Destination Is Down

While a destination fails, the entries it hasn't received stay in the audit log. Access Analyzer retries on this schedule:

| Failure | Retry |
|---|---|
| A temporary failure, such as a timeout or a refused connection | After 5 seconds, then at twice the last wait, up to every 5 minutes |
| A failure that requires your action, such as a rejected token or a certificate that fails its check | Every 5 minutes |
| An entry the destination refuses on its own | Every 5 seconds |

After a timeout, Access Analyzer halves the batch for that destination, down to one entry, and grows it by a tenth after each batch the destination takes, up to 500. When you fix a setting, the change applies in about 30 seconds. When the destination recovers, it gets everything it missed, in order, and then the new entries.

## Lost Entries

The audit log deletes entries when they pass its retention. While a destination fails, Access Analyzer doesn't let the retention delete an unsent entry without counting it. Access Analyzer counts entries that carry a time older than the retention period minus one day as lost and skips them, so they start counting as lost about a day before the retention would delete them. Access Analyzer counts for up to 10 seconds after each failed attempt.

The destination's delivery details list the count under **Lost**, with the period and the number of entries for each action. An entry that carries a time far older than the entries around it in stored order, such as an imported one, isn't counted.

Delivery details show a period with the number unknown in these cases:

- You shorten the audit log's retention while a destination fails.
- You turn a destination back on, and the last entry it received is older than the retention.

When no entries were counted, the text reads "Events from `<start>` to `<end>` may have been lost. The number is unknown." When some entries were already counted, it reads "At least `<number>` events lost from `<start>` to `<end>`. More may have been lost."

To keep entries from being lost, fix a failing destination before the retention reaches its unsent entries. See [Delivery Status and Failures](delivery-status.md) and [Manage Destinations](manage-destinations.md).

## Refused Entries

A destination can refuse one entry on its own, for example because it is too large. Access Analyzer holds that entry while the later ones go out, counts it as skipped after the destination takes a later entry, and lists it under **Skipped events** in the delivery details. The list holds the latest 1,000 for each destination.

When a destination refuses three entries in a row and takes none after them, Access Analyzer stops delivery with the reason `request_rejected`, skips nothing, and retries every 5 minutes. See [Delivery Status and Failures](delivery-status.md).

## Limits

| Limit | Value |
|---|---|
| Destination kinds | Syslog over TLS, as in Request for Comments (RFC) 5425, and Splunk HEC. Microsoft Sentinel receives the syslog destination's events through your forwarder. |
| Not supported | User Datagram Protocol (UDP), plain Transmission Control Protocol (TCP), RFC 3164, a Hypertext Transfer Protocol (HTTP) proxy, webhooks, and ticketing tools |
| TLS version | 1.2 or later |
| Certificate check | Always on. There is no setting to skip it. |
| Batch size | Up to 500 entries |
| Syslog message size | At most 2,048 octets, syslog header included. Access Analyzer shortens the longest values first. |
| Splunk redirects | Not followed |
| Skipped events listed | The latest 1,000 for each destination |

Access Analyzer refuses these addresses:

- `localhost` and names under it
- Loopback and link-local addresses
- Unspecified addresses, such as `0.0.0.0`, `::`, and any address that starts with `0.`
- An Internet Protocol version 6 (IPv6) address that stands for one of these Internet Protocol version 4 (IPv4) addresses, as an IPv4-mapped address, an IPv4-compatible address, or a Network Address Translation 64 (NAT64) address in `64:ff9b::/96`

Saving or testing a destination with one of these addresses fails. A name that resolves to one of them fails at connection with the reason `address_not_allowed`. Private addresses are allowed.

Syslog has no delivery acknowledgement. A receiver or proxy that reads a batch and then drops it counts as having taken it. See [Forward Events to a Syslog Receiver](syslog.md).
