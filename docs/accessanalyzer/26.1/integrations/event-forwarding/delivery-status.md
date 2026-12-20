---
title: Delivery Status and Failures
description: Read a destination's delivery status and failure reasons, and find the action to take for each reason.
sidebar_position: 5
---

Each destination shows whether Access Analyzer is delivering its events to your Security Information and Event Management (SIEM) system. This page explains the status badges, the delivery details, the audit log entries that report a failure, and what to do for each failure reason.

Open **Configuration > Settings**, then select **Event forwarding** under **System**. The **Destinations** list shows a badge on each row. The page refreshes every 30 seconds. It doesn't refresh while a drawer or dialog is open, or while the browser tab is in the background.

## Delivery Status Badges

| Badge | Meaning |
|---|---|
| **Sending** | The destination is on and delivering events. |
| **Retrying** | Delivery is failing for a temporary reason, such as a timeout. Access Analyzer keeps its place and tries again. This badge also shows when the destination refuses an entry that Access Analyzer is isolating, or when Access Analyzer can't read one of its own stores. See [Failure Reasons](#failure-reasons). |
| **Needs attention** | Delivery is failing for a reason that lasts until you change something, such as a rejected token or an untrusted certificate. The details name the reason and what to do. |
| **Off** | The destination is turned off. |
| **Status unknown** | The destination is on, but the audit service hasn't reported its status for 2 minutes. |

A destination with a failure that requires your action shows **Needs attention** even when its status hasn't been updated for 2 minutes.

When a destination that's on has a status that hasn't been updated for 2 minutes, the row also shows a note beside its badge, whether the badge is **Status unknown** or **Needs attention**. The note reads "Status not updated since `<time>`. The audit service may be stopped." When the audit service has never reported, the note reads "No status reported yet. The audit service may be stopped."

## Delivery Details

Select the arrow at the start of a destination's row to show its delivery details. The details list these items:

![The Destinations list with the delivery details of a Splunk HEC destination open, showing Sent, Last confirmed, Waiting, Failure, Skipped, and Lost](/images/accessanalyzer/26.1/integrations/event-forwarding/delivery-details-needs-attention.webp)

| Item | What it shows |
|---|---|
| **Sent** | The number of events the destination confirmed. |
| **Last confirmed** | The time of the last confirmed delivery, or "Never". |
| **Waiting** | The number of events not yet delivered and the age of the oldest. Past one million, it reads "More than 1,000,000 events". When the count is more than 2 minutes old, the age becomes "oldest from `<time>`" and the text ends with ", as of `<time>`". Before the first count it reads "Not counted yet", and with nothing waiting it reads "None". It doesn't show for a destination that's off. |
| **Failure** | The failure's title, then "Since `<time>`" and the number of attempts, then "Next attempt `<time>`", then what to do. The next attempt doesn't show while the status is unknown. When the destination is off, the label is **Last failure** and the item shows only the title, the time, and the attempts. |
| **Product store** | A failure of Access Analyzer's own audit log or secrets store, with its title, "Since `<time>`", and what to do. It shows only when the destination is on. |
| **Skipped** | "None", or "`<number>` events refused by the destination and skipped" ("1 event refused by the destination and skipped" for one entry) with a **Skipped events** list. The list shows the **Entry ID**, **Action**, and **Skipped** time of each entry. It holds the latest 1,000 entries. When more than 1,000 were skipped, a note says "Only the latest are listed." |
| **Lost** | "None", or the period and the number of entries lost. See the wordings in the following list. A second line starts "By action:" and lists each action with its count, the largest first. |

**Lost** has three wordings:

- "`<number>` events lost from `<start>` to `<end>`."
- "At least `<number>` events lost from `<start>` to `<end>`. More may have been lost."
- "Events from `<start>` to `<end>` may have been lost. The number is unknown."

Lost entries are entries the audit log's retention removed before the destination received them. See [Delivery Guarantee and Limits](delivery.md).

The details show only the reason Access Analyzer sorted the failure into, never the destination's own answer. To see the receiver's side, look in the receiver's own logs.

After you fix the cause, Access Analyzer retries at the **Next attempt** time, up to 5 minutes later. Saving the destination after you change it retries within about 30 seconds instead.

## Audit Log Entries

Access Analyzer records two audit log entries about a destination's delivery:

- Access Analyzer writes `event_destination.delivery_failed` once for each failure. For a failure that requires your action, it writes the entry at once. For a temporary failure, it writes the entry after the failure has lasted 60 seconds. It checks at each failed attempt, so with the retry back-off the entry appears after about 75 seconds. A short drop writes nothing.
- Access Analyzer writes `event_destination.delivery_recovered` when a delivery the destination confirms ends a failure that it reported in the audit log.

Failures of Access Analyzer's own audit log or secrets store, and entries the destination refuses and Access Analyzer skips, write neither entry.

Each entry has the actor kind `system` and the resource type `EventDestination`. The entry's result is `failed` for a failure and `succeeded` for a recovery. The description names the destination, the reason code, and the kind of failure, which is `temporary`, or `administrator` for a failure that requires your action:

- Failure: "Delivery to event destination `"<name>"` is failing: `<reason>` (`<kind>`)."
- Recovery: "Delivery to event destination `"<name>"` works again after failing since `<time>`: `<reason>` (`<kind>`)."

The entry's change data holds `kind`, `reason`, and `failingSince`, and for a recovery `recoveredAt`. Access Analyzer forwards both entries like any other entry. The failed entry reaches the failing destination after it recovers.

## Failure Reasons

Access Analyzer sorts every failure into one of 29 reasons. The audit log entries show the code in lowercase. The Application Programming Interface (API) shows it in uppercase. The **Badge** column shows the badge each reason produces.

The table uses the terms Transport Layer Security (TLS), certificate authority (CA), Privacy-Enhanced Mail (PEM), Hypertext Transfer Protocol (HTTP), Splunk HTTP Event Collector (HEC), and Uniform Resource Locator (URL).

| Code | Badge | Message on the page | What to do |
|---|---|---|---|
| `timeout` | Retrying | "The destination did not answer in time" | Check that the receiver is running and that this appliance can reach its address. |
| `connection_refused` | Retrying | "The destination refused the connection" | Check the port, and that the receiver is listening on it. |
| `host_not_found` | Retrying | "The host name was not found" | Check the address for typos, and that the name resolves from this appliance. |
| `closed_early` | Retrying | "The destination closed the connection before it took the event" | Check the receiver's logs for why it dropped the connection, such as a size limit, a required client certificate, or a TLS setting. |
| `network_error` | Retrying | "The network connection to the destination failed" | Check the routes and firewalls between this appliance and the destination. |
| `destination_unavailable` | Retrying | "The destination is busy or unavailable" | No action needed. The destination answered with a server error or asked to slow down. Events wait and are sent when it recovers. |
| `unknown` | Retrying | "Delivery failed for a reason that could not be identified" | Check the receiver's logs. If it keeps failing, contact Netwrix support with the time it happened. |
| `address_invalid` | Needs attention | "The address cannot be used" | For syslog, enter a host and port, like `siem.example.com:6514`. For Splunk HEC, enter an `https` URL with no user name or query. |
| `address_not_allowed` | Needs attention | "The address points at this appliance" | An address that leads back to the Access Analyzer server is refused. Enter the address of your SIEM. See [Delivery Guarantee and Limits](delivery.md) for the refused addresses. |
| `ca_certificate_invalid` | Needs attention | "The CA certificate holds no PEM certificate" | Paste the certificate authority in PEM, starting with `-----BEGIN CERTIFICATE-----`. |
| `certificate_not_trusted` | Needs attention | "The destination's certificate is not trusted" | Paste the certificate authority that signed it into **CA certificate**. |
| `certificate_expired` | Needs attention | "The destination's certificate has expired or is not valid yet" | Renew the receiver's certificate, or check the clocks of both systems. |
| `certificate_wrong_host` | Needs attention | "The destination's certificate is for another host name" | Use a host name the certificate names in the address, or reissue the certificate for this name. |
| `certificate_invalid` | Needs attention | "The destination's certificate could not be verified" | Check that the receiver sends its whole certificate chain and that its certificate allows server authentication. |
| `client_certificate` | Needs attention | "The client certificate was refused or does not match its key" | Check that the client certificate and key are a pair, and that the receiver trusts the authority that issued the certificate. If the stored key is missing, replace the client key. |
| `tls_handshake` | Needs attention | "The TLS handshake with the destination failed" | The receiver must accept TLS 1.2 or later. Check its TLS settings and logs. |
| `not_tls` | Needs attention | "The destination does not use TLS on this port" | Enter the receiver's TLS port. Syslog over TLS usually listens on 6514. For Microsoft Sentinel, enter the port of the TLS listener you added to the forwarder. See [Forward Events to Microsoft Sentinel](microsoft-sentinel.md#add-a-tls-listener). |
| `token_missing` | Needs attention | "No token is stored for this destination" | Replace the token from the destination's menu. |
| `token_rejected` | Needs attention | "Splunk refused the token" | Check that the token is right and turned on in Splunk, and that it may write to the index. |
| `endpoint_not_found` | Needs attention | "No HTTP Event Collector answers at this URL" | Check the path. It is usually `/services/collector/event`. |
| `index_rejected` | Needs attention | "Splunk refused the index" | Check the index name and that the token may write to it, or leave **Index** empty to use the token's default. Check the token's allowed indexes in Splunk. |
| `request_rejected` | Needs attention | "Splunk refused the request" | Check the HTTP Event Collector's settings and Splunk's internal logs for the reason. Delivery also stops with this reason after the destination refuses three entries in a row. See [Delivery Guarantee and Limits](delivery.md). |
| `not_hec` | Needs attention | "The URL answered, but not as an HTTP Event Collector" | Check that the address is the collector's URL, not Splunk Web or a proxy's page. |
| `ack_unsupported` | Needs attention | "The token requires indexer acknowledgement" | Turn off indexer acknowledgement for this token in Splunk. Access Analyzer confirms delivery without it. See [Forward Events to Splunk](splunk-hec.md). |
| `receiver_kept_open` | Needs attention | "The receiver took the event but kept the connection open" | Delivery is confirmed when the receiver closes the connection after the sender closes its side. Set the receiver to close it. See [Forward Events to a Syslog Receiver](syslog.md). |
| `event_refused` | Retrying | "The destination refused an event" | It was skipped so later events can go through. Check the destination's size limits and logs. Find the skipped entries under **Skipped events** in the destination's delivery details. |
| `audit_log_unavailable` | Retrying | "The audit log could not be read" | Access Analyzer tries again on its own. If this lasts, look for database errors in **System logs**. |
| `secrets_unavailable` | Retrying | "The stored token or client key could not be read" | Access Analyzer tries again on its own. If this lasts, look for secrets store errors in **System logs**. |
| `audit_log_not_storing` | Retrying | "The audit log is not storing new entries" | Events wait until it recovers. Look for audit service errors in **System logs**. |

## Advice After a Test Event

**Send test event** shows the same titles as the table. For six reasons, the advice is different, because after a test you resend the event yourself instead of waiting for a retry.

![The Edit destination drawer after Send test event, with the red alert "Splunk refused the token" and what to do](/images/accessanalyzer/26.1/integrations/event-forwarding/edit-destination-delivery-failure.webp)

The table lists them:

| Code | Advice after a test |
|---|---|
| `event_refused` | "The destination answered, but refused the test event. Check its size limits and logs." |
| `destination_unavailable` | "It answered with a server error or asked to slow down. Wait a moment, then send it again." |
| `token_missing` | "Choose **Replace token** in the destination's actions menu in the list, then send it again." |
| `secrets_unavailable` | "Look for secrets store errors in **System logs**, then send it again." |
| `audit_log_unavailable` | "Look for database errors in **System logs**, then send it again." |
| `audit_log_not_storing` | "Look for audit service errors in **System logs**, then send it again." |

Four other results have their own text:

| Result | Message |
|---|---|
| Access Analyzer gets no answer, or the error has no detail | "Access Analyzer did not answer. Check your connection, then send it again." |
| A user sends more than 10 tests in a minute | "Too many test events were sent in a minute. Wait a minute, then send it again." |
| Access Analyzer refuses the test before sending it | The title "The test event could not be sent" |
| The test is delivered | "Test event delivered" and "The destination accepted it. Look for the action event_destination.test in your SIEM." |

See [Manage Destinations](manage-destinations.md).
