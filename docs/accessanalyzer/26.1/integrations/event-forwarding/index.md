---
title: Event Forwarding
description: Send Access Analyzer's audit log to a SIEM over syslog with TLS, to Splunk through its HTTP Event Collector, or to Microsoft Sentinel.
---

Event forwarding sends every entry of the Access Analyzer audit log to your Security Information and Event Management (SIEM) system as Access Analyzer writes it. Your security team can then search, alert on, and keep those entries alongside the rest of your logs.

## What Access Analyzer Sends

Access Analyzer sends each audit log entry to every destination that's turned on. Only audit log entries are sent. Findings and remediation events aren't.

A new destination starts sending within 30 seconds of being added. It gets the entries written from when it starts sending. Older entries, including those written in those 30 seconds, aren't sent.

Event forwarding has no feature flag and needs no restart. With no destination, Access Analyzer sends nothing. A new or changed destination applies within 30 seconds.

## Destination Kinds

A destination is one of two kinds:

- **Syslog over TLS** sends Transport Layer Security (TLS) protected syslog messages in the Request for Comments (RFC) 5424 format. Each message carries one Common Event Format (CEF) line. See [Forward Events to a Syslog Receiver](syslog.md).
- **Splunk HTTP Event Collector (HEC)** sends JavaScript Object Notation (JSON) events to Splunk over Hypertext Transfer Protocol (HTTP). See [Forward Events to Splunk](splunk-hec.md).

Microsoft Sentinel takes the syslog kind through its own forwarder. See [Forward Events to Microsoft Sentinel](microsoft-sentinel.md).

## Who Can Manage Destinations

Only users with the Admin role can see and manage destinations. An Application Programming Interface (API) client with an administrator's scopes can do the same, using the scopes `event-destinations:read` and `event-destinations:write`.

## Limits

These limits apply to every destination. [Delivery Guarantee and Limits](delivery.md) explains each one.

- TLS 1.2 or later only.
- Access Analyzer always checks the destination's certificate.
- No User Datagram Protocol (UDP), no plain Transmission Control Protocol (TCP), and no RFC 3164, the Berkeley Software Distribution (BSD) syslog format.
- No HTTP proxy.
- Access Analyzer refuses addresses that point at the Access Analyzer server itself.

## Before You Begin

Gather these before you add a destination:

- A network path from the Access Analyzer server to the receiver's port. See [Requirements](../../requirements/index.md).
- The receiver's TLS certificate. If a private certificate authority (CA) signed it, also have that CA's certificate in Privacy-Enhanced Mail (PEM) format.
- For Splunk, a HEC token.

## Set Up Forwarding

1. Prepare your receiver and add the destination. Follow the page for your SIEM: [syslog](syslog.md), [Splunk](splunk-hec.md), or [Microsoft Sentinel](microsoft-sentinel.md).
2. Change, test, turn off, or delete destinations as needed. See [Manage Destinations](manage-destinations.md).
3. Check that each destination receives events. See [Delivery Status and Failures](delivery-status.md).
