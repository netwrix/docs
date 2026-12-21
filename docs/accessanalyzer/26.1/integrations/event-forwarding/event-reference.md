---
title: Event Reference
description: Look up each field and value of the audit log events that Access Analyzer sends to your SIEM, in the syslog and Splunk formats.
sidebar_position: 7
---

Look up each field and value of the audit log events that Access Analyzer sends to your Security Information and Event Management (SIEM) system. Access Analyzer sends each audit log entry in one of two formats: a Common Event Format (CEF) line inside a syslog message, or a JavaScript Object Notation (JSON) event for Splunk Hypertext Transfer Protocol (HTTP) Event Collector (HEC).

## Fields

The rows follow the order that a CEF line writes its fields. For a syslog destination, the **Fields** table in the drawer has the same order, except that the table moves `cs3` up beside `externalId`. For a Splunk HEC destination, it follows the HEC key order given after the table. A CEF field with no value is left out.

| Field | CEF key | HEC name (in `event`) | Notes |
|---|---|---|---|
| Time | `rt`, in milliseconds since 1970 | `createdAt` | `createdAt` is a Request for Comments (RFC) 3339 time in Coordinated Universal Time (UTC), with up to six fractional digits and no trailing zeros, for audit log entries and test events alike. The syslog header also carries the time, to the microsecond. The HEC envelope `time` is in seconds with milliseconds. |
| Entry id | `externalId`, and `cs3` with `cs3Label=eventId` | `id` | Deduplicate on this value. If you renamed the entry id in **Fields**, deduplicate on your name for it. In CEF, a rename of `externalId` changes that key itself, while a rename of `cs3` changes only its label `cs3Label`, and `cs3` keeps its key. |
| Event kind | `cat`, always `audit` | `eventKind`, always `audit` | Tells event kinds apart. You can't leave it out in **Fields**. |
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

A HEC event writes its keys in this order: `eventKind`, `id`, `action`, `resourceType`, `resourceId`, `ipAddress`, `userAgent`, `changes`, `metadata`, `description`, `userId`, `user`, `apiClientId`, `apiClient`, `result`, `actorKind`, `createdAt`. HEC always writes `eventKind`, `id`, `action` and `createdAt`, even when a value is empty, and you can't leave them out in **Fields**. It writes `resourceType` even when it is empty, unless you leave it out in **Fields**. It leaves out every other key that has no value. The envelope around `event` also carries `time`, `host`, `source`, `sourcetype` and `index`. See [Forward Events to Splunk](splunk-hec.md).

## Value Rules

- Text that isn't valid UTF-8 (Unicode Transformation Format, 8-bit) becomes the replacement character `U+FFFD` in both formats.
- In CEF, control characters become spaces. CEF escapes `\`, `=` and `|` with a backslash, and writes line breaks as `\n` and `\r`.
- Access Analyzer cuts long text before it builds either format. A description is at most 2,048 characters, a user agent at most 1,024, and a resource id or client address at most 256. A longer value is cut to that length and ends in `…`.
- A change or metadata value over 16 kibibytes (KiB) is replaced by `{"truncated":true,"bytes":<size>}`, where `<size>` is its size in bytes.
- A syslog message, header included, is at most 2,048 octets. When a message would be longer, Access Analyzer shortens the longest values first, each ending in `…`. These values are never shortened: `rt`, `externalId`, `cat`, `suid`, `src`, `c6a2`, `cs3`, `cs4`, `outcome`, `cs6`, `cs5`, and every label. Any other value can be shortened, including the version and the action in the CEF header, `act`, `suser`, `requestClientApplication`, `cs1`, `cs2`, `dvchost` and `msg`.

## Test Events

A test event has the action `event_destination.test` and the description "Test event from Access Analyzer, sent to check this destination. It is not an entry of the audit log." It has its own id, and Access Analyzer never sends it again.

The audit log also records that someone ran a test, under the same action `event_destination.test`, and forwards that entry like any other. That entry has no description, so the description tells you which is which. If you left out the description in **Fields**, you can't tell the two apart in CEF. The audit log entry records whether the test event was delivered.

## Example Syslog Message

This message is a user's successful change to an app setting, as one line:

```text
<110>1 2026-12-19T04:25:40.374331Z aa.example.com access-analyzer - audit - CEF:0|Netwrix|Access Analyzer|1.0.0|app_setting.update|app_setting.update|3|rt=1797654340374 externalId=6938b3f1-b4ed-4ed8-bd86-158d98c63c80 cat=audit act=app_setting.update suser=admin@example.com suid=54e6f05f-f2b5-430a-9abb-646cc7801c76 src=192.0.2.10 requestClientApplication=Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36 cs1Label=resourceType cs1=AppSetting cs2Label=resourceId cs2=activitymonitor_connection_timeout cs3Label=eventId cs3=6938b3f1-b4ed-4ed8-bd86-158d98c63c80 outcome=success cs6Label=result cs6=succeeded cs5Label=actorKind cs5=user dvchost=aa.example.com
```

This message is a failed action by an API client. The API client's id is in `cs4`, and `outcome=failure` goes with `cs6=failed`:

```text
<110>1 2026-12-19T04:26:06.788534Z aa.example.com access-analyzer - audit - CEF:0|Netwrix|Access Analyzer|1.0.0|app_setting.update|app_setting.update|3|rt=1797654366788 externalId=398a447a-0276-499f-8295-4ca3a51d6906 cat=audit act=app_setting.update suser=siem-export suid=bbc7f043-a353-428a-8d1e-b3a5745a0f12 src=192.0.2.10 requestClientApplication=Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36 cs1Label=resourceType cs1=AppSetting cs2Label=resourceId cs2=activitymonitor_connection_timeout cs3Label=eventId cs3=398a447a-0276-499f-8295-4ca3a51d6906 cs4Label=apiClientId cs4=bbc7f043-a353-428a-8d1e-b3a5745a0f12 outcome=failure cs6Label=result cs6=failed cs5Label=actorKind cs5=integration dvchost=aa.example.com
```

## Example Splunk Event

This event is a user's successful change to an app setting, as one line of JSON:

```json
{"time":1797654308.848,"host":"aa.example.com","source":"access-analyzer","sourcetype":"netwrix:access-analyzer:audit","index":"main","event":{"eventKind":"audit","id":"0b2add84-eb58-41c5-af1c-b998b4b20ecd","action":"app_setting.update","resourceType":"AppSetting","resourceId":"activitymonitor_connection_timeout","ipAddress":"192.0.2.10","userAgent":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36","changes":{"activitymonitor_connection_timeout":{"before":700,"after":701}},"userId":"54e6f05f-f2b5-430a-9abb-646cc7801c76","user":{"id":"54e6f05f-f2b5-430a-9abb-646cc7801c76","name":"Admin","email":"admin@example.com"},"result":"succeeded","actorKind":"user","createdAt":"2026-12-19T04:25:08.848577Z"}}
```

## Rename or Leave Out Fields

You can rename most fields, or leave them out, for each destination. See [Rename or Leave Out Fields](rename-fields.md).
