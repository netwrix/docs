---
title: Event Reference
description: Look up each field and value of the audit log events that Access Analyzer sends to your SIEM, in the syslog and Splunk formats.
sidebar_position: 7
---

Look up each field and value of the audit log events that Access Analyzer sends to your Security Information and Event Management (SIEM) system. Access Analyzer sends each audit log entry in one of two formats: a Common Event Format (CEF) line inside a syslog message, or a JavaScript Object Notation (JSON) event for Splunk HTTP (Hypertext Transfer Protocol) Event Collector (HEC).

## Fields

The rows follow the order that a CEF line writes its fields. For a syslog destination, the **Fields** table in the drawer has the same order, except that `cs3` comes after Resource id there. For a Splunk HEC destination, it follows the HEC key order that the following paragraph lists. A CEF field with no value is left out.

A HEC event writes its keys in this order: `id`, `action`, `resourceType`, `resourceId`, `ipAddress`, `userAgent`, `changes`, `metadata`, `description`, `userId`, `user`, `apiClientId`, `apiClient`, `result`, `actorKind`, `createdAt`. HEC always writes `id`, `action` and `createdAt`, even when a value is empty, and you can't leave them out in **Fields**. It writes `resourceType` even when it is empty, unless you leave it out in **Fields**. It leaves out every other key that has no value. The envelope around `event` also carries `time`, `host`, `source`, `sourcetype` and `index`. See [Forward Events to Splunk](splunk-hec.md).

| Field | CEF key | HEC name (in `event`) | Notes |
|---|---|---|---|
| Time | `rt`, in milliseconds since 1970 | `createdAt` | `createdAt` is a Request for Comments (RFC) 3339 time in Coordinated Universal Time (UTC), with up to six fractional digits and no trailing zeros. The syslog header also carries the time, to the microsecond. The HEC envelope `time` is in seconds with milliseconds. |
| Entry id | `externalId`, and `cs3` with `cs3Label=auditEntryId` | `id` | Drop repeats on this value. If you renamed the entry id in **Fields**, drop repeats on your name for it. In CEF, a rename of `externalId` changes that key itself, while a rename of `cs3` changes only its label `cs3Label`, and `cs3` keeps its key. |
| Category | `cat`, always `audit` | None | |
| Action | `act`, and the CEF header's event class ID and name | `action` | Such as `user.login`. |
| Actor name | `suser` | `user.name` and `user.email`, or `apiClient.name` | For a user, `suser` is the email, or the name when there is no email. For an application programming interface (API) client, it is the client's name, or its id when the name is empty or the client no longer exists. |
| Actor id | `suid` | `userId` and `user.id`, or `apiClientId` | The user's id, or else the API client's id. |
| Client address | `src` for an Internet Protocol version 4 (IPv4) address, or `c6a2` with `c6a2Label=Source IPv6 Address` for an Internet Protocol version 6 (IPv6) address | `ipAddress` | CEF sends an IPv4-mapped IPv6 address as IPv4, drops an IPv6 zone (`fe80::1%eth0` becomes `fe80::1`), and leaves out text that isn't an Internet Protocol (IP) address. HEC sends the address as Access Analyzer stores it. |
| User agent | `requestClientApplication` | `userAgent` | |
| Resource type | `cs1` with `cs1Label=resourceType` | `resourceType` | |
| Resource id | `cs2` with `cs2Label=resourceId` | `resourceId` | |
| API client id | `cs4` with `cs4Label=apiClientId` | `apiClientId`, and `apiClient` with `id`, `name` and `clientId` | Only when an API client acted. |
| Outcome | `outcome`, either `success` or `failure` | None | `success` for a result of `succeeded`. `failure` for `failed` or `refused`. |
| Result | `cs6` with `cs6Label=result` | `result` | `succeeded`, `failed` or `refused`. |
| Actor kind | `cs5` with `cs5Label=actorKind` | `actorKind` | `user`, `integration` or `system`. |
| Server | `dvchost`, and the host name in the syslog header | `host` in the envelope, outside `event` | The host name of the Access Analyzer server. The syslog header has `-` instead when the name is empty, longer than 255 octets, or has characters other than printable American Standard Code for Information Interchange (ASCII) characters without spaces. |
| Description | `msg` | `description` | |
| Changes | Not sent | `changes` | JSON. Stored text that isn't JSON is sent as a JSON string. |
| Metadata | Not sent | `metadata` | JSON. Stored text that isn't JSON is sent as a JSON string. |
| Product version | The version in the CEF header | None | |

The CEF header is `CEF:0|Netwrix|Access Analyzer|<version>|<action>|<action>|3|`. The severity is always `3`.

## Value Rules

- Text that isn't valid UTF-8 (Unicode Transformation Format, 8-bit) becomes the replacement character `U+FFFD` in both formats.
- In CEF, control characters become spaces. CEF escapes `\`, `=` and `|` with a backslash, and writes line breaks as `\n` and `\r`.
- Access Analyzer cuts long text before it builds either format. A description is at most 2,048 characters, a user agent at most 1,024, and a resource id or client address at most 256. A longer value is cut to that length and ends in `…`.
- A change or metadata value over 16 kibibytes (KiB) is replaced by `{"truncated":true,"bytes":<size>}`, where `<size>` is its size in bytes.
- A syslog message, header included, is at most 2,048 octets. When a message would be longer, Access Analyzer shortens the longest values first, each ending in `…`. These values are never shortened: `rt`, `externalId`, `cat`, `suid`, `src`, `c6a2`, `cs3`, `cs4`, `outcome`, `cs6`, `cs5`, and every label. Any other value can be shortened, including the version and the action in the CEF header, `act`, `suser`, `requestClientApplication`, `cs1`, `cs2`, `dvchost` and `msg`.

## Test Events

A test event has the action `event_destination.test` and the description `Test event from Access Analyzer, sent to check this destination. It is not an entry of the audit log.` It has its own id, and Access Analyzer never sends it again.

The audit log also records that someone ran a test, under the same action `event_destination.test`, and forwards that entry like any other. That entry has no description, so a description tells the two apart. It records whether the test event was delivered.

## Example Syslog Message

This message is a user's successful sign-in, as one line:

{/* TODO(AA-2445): replace with a message captured in Task 14 */}

```text
<110>1 2026-12-16T10:00:00.123456Z aa.example.com access-analyzer core-api audit - CEF:0|Netwrix|Access Analyzer|26.1.0|user.login|user.login|3|rt=1797415200123 externalId=7b9e2d41-5c3a-4f8e-b1d6-0a2c4e6f8b13 cat=audit act=user.login suser=jane.doe@example.com suid=0d6f4c1e-93a7-4b52-8e1f-5a7c9b3d2e10 src=203.0.113.24 requestClientApplication=Mozilla/5.0 cs1Label=resourceType cs1=User cs2Label=resourceId cs2=0d6f4c1e-93a7-4b52-8e1f-5a7c9b3d2e10 cs3Label=auditEntryId cs3=7b9e2d41-5c3a-4f8e-b1d6-0a2c4e6f8b13 outcome=success cs6Label=result cs6=succeeded cs5Label=actorKind cs5=user dvchost=aa.example.com msg=Signed in
```

This message is a failed action by an API client that connected over IPv6. The address is in `c6a2`, the API client's id is in `cs4`, and `outcome=failure` goes with `cs6=failed`:

{/* TODO(AA-2445): replace with a message captured in Task 14 */}

```text
<110>1 2026-12-16T10:00:00.123456Z aa.example.com access-analyzer core-api audit - CEF:0|Netwrix|Access Analyzer|26.1.0|source.create|source.create|3|rt=1797415200123 externalId=7b9e2d41-5c3a-4f8e-b1d6-0a2c4e6f8b13 cat=audit act=source.create suser=Nightly export suid=2f1c6a8e-7d4b-4c1a-9a53-0d5e7b2c9f10 c6a2Label=Source IPv6 Address c6a2=2001:db8::8a2e:370:7334 requestClientApplication=export-tool/2.1 cs1Label=resourceType cs1=Source cs2Label=resourceId cs2=b3c1d2e4-5f60-4a7b-8c9d-0e1f2a3b4c5d cs3Label=auditEntryId cs3=7b9e2d41-5c3a-4f8e-b1d6-0a2c4e6f8b13 cs4Label=apiClientId cs4=2f1c6a8e-7d4b-4c1a-9a53-0d5e7b2c9f10 outcome=failure cs6Label=result cs6=failed cs5Label=actorKind cs5=integration dvchost=aa.example.com msg=Created a source
```

## Example Splunk Event

This event is the same sign-in as the first message, as one line of JSON:

{/* TODO(AA-2445): replace with a message captured in Task 14 */}

```json
{"time":1797415200.123,"host":"aa.example.com","source":"access-analyzer","sourcetype":"netwrix:access-analyzer:audit","index":"main","event":{"id":"7b9e2d41-5c3a-4f8e-b1d6-0a2c4e6f8b13","action":"user.login","resourceType":"User","resourceId":"0d6f4c1e-93a7-4b52-8e1f-5a7c9b3d2e10","ipAddress":"203.0.113.24","userAgent":"Mozilla/5.0","description":"Signed in","userId":"0d6f4c1e-93a7-4b52-8e1f-5a7c9b3d2e10","user":{"id":"0d6f4c1e-93a7-4b52-8e1f-5a7c9b3d2e10","name":"Jane Doe","email":"jane.doe@example.com"},"result":"succeeded","actorKind":"user","createdAt":"2026-12-16T10:00:00.123456Z"}}
```

## Rename or Leave Out Fields

You can rename most fields, or leave them out, for each destination. See [Rename or Leave Out Fields](shapes.md).
