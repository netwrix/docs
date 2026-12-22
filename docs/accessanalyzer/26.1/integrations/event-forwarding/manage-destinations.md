---
title: Manage Destinations
description: Add, change, test, turn off, and delete the SIEM destinations that receive the audit log, and check the fields each one sends.
sidebar_position: 4
---

A destination is one Security Information and Event Management (SIEM) receiver of the audit log. You manage destinations in the Access Analyzer web app. Only users with the Admin role can see and manage them.

Open **Configuration > Settings**, then select **Event forwarding** under **System**. The **Destinations** list shows each destination's name, kind, and address, its delivery badge, a **Send test event** button, a switch that turns it on or off, and an actions menu.

![The Event forwarding page in Settings, with the Destinations list showing a syslog destination and a Splunk HEC destination, each with a Sending badge, a Send test event button, an on and off switch, and an actions menu](/images/accessanalyzer/26.1/integrations/event-forwarding/destinations-list.webp)

## Add a Destination

1. Select **Add destination**.
2. Fill in the fields in the following table. The fields shown depend on the **Kind** you choose.

   | Field | What to enter |
   |---|---|
   | **Name** | 1 to 100 characters. The name must be unique. |
   | **Kind** | **Syslog over TLS**, which uses Transport Layer Security (TLS), or **Splunk HTTP Event Collector (HEC)**. |
   | **Address** | Syslog: the host and port, such as `siem.example.com:6514`. Put an Internet Protocol version 6 (IPv6) address in brackets. Splunk HEC: the full `https` Uniform Resource Locator (URL), such as `https://splunk.example.com:8088/services/collector/event`, with no user name or query. Up to 2,048 characters. |
   | **End each message with a line feed** | Syslog only. Select it only when the receiver can't read octet-counted messages (Request for Comments (RFC) 6587). |
   | **Client certificate** | Syslog only. Paste a Privacy-Enhanced Mail (PEM) certificate, up to 16 kilobytes (KB), only when the receiver asks for a client certificate. The field takes certificates only and refuses a private key. |
   | **Client key** | Syslog only. It appears after you enter a **Client certificate**. Paste the certificate's private key in PEM, up to 8 KB. |
   | **Token** | Splunk HEC only. Up to 4,096 printable characters, with no spaces or line breaks. |
   | **Index** | Splunk HEC only. Up to 80 lowercase letters, digits, underscores, and hyphens, starting with a letter or digit. Leave it empty to use the token's default index. |
   | **Source type** | Splunk HEC only. Up to 128 characters, with no spaces. Leave it empty to use `netwrix:access-analyzer:audit`. |
   | **CA certificate** | The PEM certificate of the certificate authority (CA) that signed the receiver's certificate, up to 32 KB. Leave it empty to trust the public authorities the Access Analyzer server trusts. The field takes certificates only. |
   | **Events to send** | **Audit log**, the only option. Findings and remediation events aren't sent. |

3. Optionally select **Send test event** to check the values before you save them.
4. Select **Add destination**.

Access Analyzer shows "Destination added" and "Events start within about 30 seconds."

For example, a syslog destination might use the name `SIEM production`, the **Kind** **Syslog over TLS**, and the **Address** `siem.example.com:6514`, with the other fields empty.

The drawer also has a **Fields** section that sets which fields each event carries and what they're called. See [Rename or Leave Out Fields](rename-fields.md).

## Send a Test Event

**Send test event** sends one event with the action `event_destination.test` to check that the destination receives events. In the drawer, it tests the values on screen, whether you saved them or not. On a destination's row, it tests the saved destination.

Access Analyzer answers "Test event delivered", or a failure title with what to do. The reasons are in [Delivery Status and Failures](delivery-status.md#failure-reasons).

- A test never changes the destination's delivery figures.
- Each user can send up to 10 tests a minute. Over the limit, Access Analyzer says "Too many test events were sent in a minute. Wait a minute, then send it again."
- A test waits at most 12 seconds.
- If Access Analyzer refuses the test before sending it, the title is "The test event could not be sent". When the problem is in the form, the text says "Fix the marked fields, then send it again."

## Change a Destination

Open the row's actions menu and select **Edit**. Change the fields and select **Save changes**. For a destination that's on, Access Analyzer shows "Destination saved" and "The new settings apply within about 30 seconds." For one that's off, it says "The new settings apply once it is turned on."

![The Edit destination drawer for a Splunk HEC destination, with the Name, Kind, Address, Index, Source type, and CA certificate fields, and the Send test event, Cancel, and Save changes buttons](/images/accessanalyzer/26.1/integrations/event-forwarding/edit-destination-splunk-hec.webp)

### Stored Secrets

Access Analyzer never shows a stored token or client key again. It keeps them when you edit other settings. To keep a secret from reaching another host, Access Analyzer asks for it again when you change where it goes:

- Changing **Kind**, the host, or the port asks for the token or client key again.
- A new **CA certificate** asks for the token again.
- A new **Client certificate** asks for its key again.
- Changing only the path of a Splunk HEC URL doesn't ask again.

To replace a stored secret without changing anything else, open the actions menu and select **Replace token** (Splunk HEC) or **Replace client key** (syslog with a client certificate).

## Turn a Destination Off and On

Use the switch on the destination's row. Access Analyzer stops sending when you turn it off. When you turn it back on, it shows "`<name>` turned on" and "Events it missed while off are sent first, as far back as the audit log keeps them." The audit log's retention removes old entries, so a destination that was off longer than the retention can't receive the removed ones. See [Delivery Guarantee and Limits](delivery.md).

## Delete a Destination

Open the actions menu, select **Delete**, then confirm with **Delete destination**. Events stop going to the destination, and Access Analyzer removes its stored token or client key. Events it already sent stay in your SIEM.

## Changes in the Audit Log

Access Analyzer records every change in the audit log with the actions `event_destination.create`, `event_destination.update`, `event_destination.delete`, and `event_destination.test`. An `event_destination.create` entry records the settings after the change. An `event_destination.update` entry records the settings before and after. An `event_destination.delete` entry records the settings the destination had. For a token or client key, a create or update entry records "replaced" or "removed", never the secret. An `event_destination.test` entry records the settings tested and whether the event arrived.
