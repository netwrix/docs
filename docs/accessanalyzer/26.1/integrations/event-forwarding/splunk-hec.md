---
title: Forward Events to Splunk
description: Create a Splunk HTTP Event Collector token, add it as a destination, and search Splunk for the audit log events Access Analyzer sends.
sidebar_position: 2
---

Create a Splunk Hypertext Transfer Protocol (HTTP) Event Collector (HEC) token, add it to Access Analyzer as a destination, and search Splunk for the audit log events it sends. Access Analyzer sends each audit log entry to your Security Information and Event Management (SIEM) system as a JavaScript Object Notation (JSON) event.

{/* TODO(AA-2445): add the tested Splunk version after Task 14 */}

## Set Up Splunk

In Splunk, do the following. For the steps, see Splunk's documentation for HTTP Event Collector.

1. Turn on HEC, with Secure Sockets Layer (SSL) enabled so the collector uses Hypertext Transfer Protocol Secure (HTTPS).
2. Create a token.
3. Turn off indexer acknowledgement for the token. When it is on, delivery fails, and Access Analyzer shows "The token requires indexer acknowledgement" in the destination's delivery status. {/* TODO(AA-2445): confirm on the live Splunk run in Task 14 */} Access Analyzer confirms delivery without it.
4. Give the token an allowed-index list that holds the index you plan to name in Access Analyzer.

:::warning
If the token has no allowed-index list and **Index** names an index that Splunk doesn't have, Splunk answers that it took the events and drops them. {/* TODO(AA-2445): confirm on the live Splunk run in Task 14 */} Access Analyzer counts them as delivered. Give the token allowed indexes, or leave **Index** empty to use the token's default index.
:::

## What Splunk Gets

Access Analyzer sends one request for each batch of up to 500 entries. The request body is compressed with gzip, and the token is in the `Authorization` header. Access Analyzer sends each entry as one HEC event with these envelope fields:

| Field | Value |
|---|---|
| `time` | The time of the entry, in seconds with milliseconds |
| `host` | The host name of the Access Analyzer server |
| `source` | `access-analyzer` |
| `sourcetype` | The **Source type** you set, or `netwrix:access-analyzer:audit` when it is empty |
| `index` | The **Index** you set. It is left out when **Index** is empty. |
| `event` | The audit log entry. See [Event Reference](event-reference.md). |

Access Analyzer sends the client address in `ipAddress` as it stores it, and `createdAt` is a Request for Comments (RFC) 3339 time in Coordinated Universal Time (UTC). Both are in [Event Reference](event-reference.md).

### Address Rules

The **Address** is the full Uniform Resource Locator (URL) of the collector's event endpoint, usually `https://<splunk-host>:8088/services/collector/event`. It must use `https`. It can't hold a user name or a query, because Access Analyzer shows and logs the address. The token travels only in the header.

Access Analyzer doesn't follow redirects, so the token goes only to the address you set. It doesn't use an HTTP proxy.

### Size Limits

Splunk's `max_content_length` counts the uncompressed body. {/* TODO(AA-2445): confirm on the live Splunk run in Task 14 */} When Splunk refuses a batch as too large, Access Analyzer splits the batch until it fits. When Splunk refuses one entry on its own, Access Analyzer skips that entry and lists it under **Skipped events** in the destination's delivery details. After three refused entries in a row, Access Analyzer treats the refusals as `request_rejected` and stops delivery instead of skipping more. See [Delivery Status and Failures](delivery-status.md).

## Add the Destination

1. Open **Configuration > Settings**, then select **Event forwarding** under **System**.
2. Select **Add destination**.
3. Enter a **Name**.
4. For **Kind**, select **Splunk HTTP Event Collector (HEC)**.
5. For **Address**, enter the collector's URL.
6. For **Token**, enter the HEC token.
7. Optionally, enter an **Index** and a **Source type**.
8. If a private certificate authority (CA) signed the collector's certificate, paste that CA's certificate in Privacy-Enhanced Mail (PEM) format into **CA certificate**.
9. Select **Send test event**.
10. Select **Add destination**.

The rules for each field are in [Manage Destinations](manage-destinations.md).

In Splunk, search for `action="event_destination.test"` to find the test event. If it doesn't arrive, see [Delivery Status and Failures](delivery-status.md).

## Search the Events

Search for the source type:

```text
sourcetype="netwrix:access-analyzer:audit"
```

{/* TODO(AA-2445): whether the JSON fields are extracted at search time for this sourcetype without KV_MODE = json; add a field search example only after the lead's Splunk run. */}

Access Analyzer sends an entry again in rare cases. Drop repeats on the entry's `id`. If you renamed the entry id in **Fields**, drop repeats on your name for it. See [Delivery Guarantee and Limits](delivery.md).

## Example Event

Each event is one line of JSON, like this one:

{/* TODO(AA-2445): replace with an event captured in Task 14 */}

```json
{"time":1797415200.123,"host":"aa.example.com","source":"access-analyzer","sourcetype":"netwrix:access-analyzer:audit","index":"main","event":{"id":"7b9e2d41-5c3a-4f8e-b1d6-0a2c4e6f8b13","action":"user.login","resourceType":"User","resourceId":"0d6f4c1e-93a7-4b52-8e1f-5a7c9b3d2e10","ipAddress":"203.0.113.24","userAgent":"Mozilla/5.0","description":"Signed in","userId":"0d6f4c1e-93a7-4b52-8e1f-5a7c9b3d2e10","user":{"id":"0d6f4c1e-93a7-4b52-8e1f-5a7c9b3d2e10","name":"Jane Doe","email":"jane.doe@example.com"},"result":"succeeded","actorKind":"user","createdAt":"2026-12-16T10:00:00.123456Z"}}
```

## Failures Particular to Splunk

Access Analyzer reports a failure with a reason code. These codes are particular to Splunk:

- `token_missing`: Access Analyzer has no stored token for the destination.
- `token_rejected`: Splunk answered HTTP 401 or 403.
- `endpoint_not_found`: Splunk answered HTTP 404. Check the path of the URL.
- `index_rejected`: Splunk refused the index. Check the name and the token's allowed indexes.
- `ack_unsupported`: the token requires indexer acknowledgement. Turn it off for the token.
- `not_hec`: the address answered with a success or a redirect that isn't a HEC answer. Check that the URL is the collector's, not Splunk Web or a proxy's page.
- `request_rejected`: Splunk refused the request for another reason, or refused three entries in a row.
- `event_refused`: Splunk refused an entry on its own, with HTTP 413 or an event-format error. Access Analyzer skips it.
- `destination_unavailable`: Splunk answered HTTP 429, 408, or 5xx. Access Analyzer retries.

The remedy for each is in [Delivery Status and Failures](delivery-status.md).

{/* TODO(AA-2445): link #failure-reasons once Task 8 writes it */}
