---
title: What the Audit Log Records
description: Find which actions, sign-ins, and changes the audit log records, and the ones it doesn't record.
sidebar_position: 9
---

Find which actions, sign-ins, and changes the audit log records, and the ones it doesn't record. Access Analyzer forwards the audit log entries to your Security Information and Event Management (SIEM) system, so this page also tells you what your SIEM can and can't show.

## Result and Actor Kind

Every entry carries a result and an actor kind. See [Event Reference](event-reference.md) for where each format puts them.

| Field | Values | Meaning |
|---|---|---|
| Result | `succeeded`, `failed`, `refused` | `succeeded`: the action took effect. `failed`: the action didn't complete. `refused`: Access Analyzer turned the request down, for example for a missing permission or a locked account. |
| Actor kind | `user`, `integration`, `system` | `user`: a person signed in to the web app. `integration`: an application programming interface (API) client. `system`: Access Analyzer itself, such as a scheduled scan. |

Entries written before Access Analyzer recorded a result and actor kind get them from what the entry already says:

- The actor kind is `user` when the entry names a user, `integration` when it names an API client, and `system` otherwise.
- The result is `failed` for the actions `app_setting.audit_retention_update_failed`, `event_destination.delivery_failed`, `nam_agent.enrollment_failed`, and `user.login_failed`, and for an entry whose recorded outcome is `failed` or `unavailable`. It is `refused` when the recorded outcome is `refused`. Otherwise it is `succeeded`.

## What Access Analyzer Records

Access Analyzer records every change made through the web app or the API, by a person or an integration. The entry names who acted, the client's Internet Protocol (IP) address, the action, and the result. Each of the following groups has its own actions, such as `source.create` or `user.update`:

- Sign-in, sign-out, sessions, password changes, and two-step verification.
- Users, administrators, and roles.
- Service accounts and API clients.
- Sources, source types, labels, and agent nodes.
- Scan control, such as starting, stopping, pausing, and resuming a scan.
- Sensitive data patterns, word lists, checksums, custom classifiers, and classification settings.
- Application settings, backup configurations, Artificial Intelligence (AI) providers, and Netwrix Activity Monitor settings.
- Suppressing a finding, removing a suppression, and applying sensitivity label writes to a source.
- Setup, and changes to the application version or update channel.
- Event forwarding destinations.

A request that no specific entry covers gets a general entry with the action name and its result. Reading data isn't recorded, and neither are most checks that change nothing, such as testing a connection. See [What Access Analyzer Doesn't Record](#what-access-analyzer-doesnt-record).

### Refused Requests

A state-changing request that Access Analyzer refuses with Hypertext Transfer Protocol (HTTP) status 403 (not permitted) or 429 (too many requests) gets an entry with the result `refused`. A request that fails with another error status of 400 or higher gets an entry with the result `failed`.

Access Analyzer records a refusal at most once a minute for each actor, resource type, and action, so a script that keeps retrying a refused action doesn't fill the audit log with repeated entries.

### Configuration Changes

An entry for a change to a setting or other configuration records what changed, with the values before and after the change. A new item has only the values after, and a deleted item has only the values before.

- Secret values are never recorded: passwords, tokens, keys, client secrets, and the values of connection parameters. A source's connection parameters appear as parameter names only. For a secret that you replaced, the entry says so without showing either value.
- A large document, such as a source type's schema or a classifier's settings, appears as a digest or as its keys.
- A text or list longer than 4,096 characters appears as a digest with its size. The other fields of the entry stay readable.
- An update that changes only a value the entry leaves out, such as a password, says so in the entry's metadata.
- A change that took effect writes its entry with the result `succeeded`, even if a later step fails and the request answers with an error.
- An action on many items at once writes one entry for each changed item. If any item failed, one more entry with the result `failed` lists the failures.

### Role Changes

A change to a user's role records the old and new role. Administrators created during setup, and the administrator that the server creates when it first starts, are recorded as well.

### Scan Control

Access Analyzer records starts, stops, pauses, and resumes of a scan. The action is `source.<process>_<verb>` for a source's scan, such as `source.discovery_run`, or `scan_execution.<verb>` for a single run, such as `scan_execution.stop`. The verb is `run`, `stop`, `pause`, or `resume`. The entry carries the source, the run, and, for a stop or a pause, the status the run reached.

- **By a person or an integration.** Access Analyzer records the action, with the person or integration as the actor, including an action that failed.
- **By the system.** Access Analyzer records the actions that change a run. The entry has no user and carries a reason: `schedule`, `restart`, `blackout`, `pause_all`, `upgrade`, `queue_deadlock`, or `discover_conversion`. The reason `queue_deadlock` marks a discovery that Access Analyzer stopped because the shared discovery queue store was full and no discovery could move. A stop that follows a scope change or a source deletion carries the person or integration that made the change, and the reason `scope_change` or `source_deleted`.

Access Analyzer records a start by the system at most once every 10 minutes for each source. That entry's `startsSince` count is the number of system starts since the previous recorded start, including the ones that got no entry of their own.

### Sign-Ins

Sign-ins write these entries:

- `user.login_failed` for a failed sign-in. The entry has a reason and the client's address.
- `security.change_password` for a password change at sign-in, with the result `succeeded`, `failed`, or `refused`.
- `user.directory_lockout_clear` when an administrator clears a directory lockout.

A failed sign-in has one of these reasons. The first 12 are failures at the sign-in page, and the last four are sign-ins that the identity provider accepted but Access Analyzer refused:

| Reason | Result | Meaning |
|---|---|---|
| `wrong_password` | `failed` | The password is wrong. |
| `unknown_account` | `failed` | No account has that sign-in name. |
| `password_not_set` | `failed` | The account has no password and no directory is set up. |
| `account_locked` | `refused` | The account is locked. |
| `account_disabled` | `refused` | The account is disabled. |
| `wrong_code` | `failed` | The one-time code is wrong. |
| `directory_rejected` | `failed` | The directory refused the name or password. |
| `directory_unavailable` | `failed` | The directory couldn't be reached. |
| `too_many_attempts` | `refused` | Too many attempts were made for that sign-in name. |
| `service_unavailable` | `failed` | The sign-in service failed. |
| `password_policy` | `failed` | The new password doesn't meet the password rules. |
| `second_factor_required` | `failed` | The second step wasn't verified. |
| `no_matching_user` | `failed` | The identity provider accepted the sign-in, but no Access Analyzer user matches it. |
| `email_not_verified` | `failed` | The identity provider hasn't verified the email address, so Access Analyzer doesn't link it to an existing user. |
| `linking_conflict` | `failed` | The sign-in can't be linked to an Access Analyzer user because of a conflict. |
| `account_inactive` | `failed` | The user's account in Access Analyzer isn't active. The entry names that user. |

- The entry names the account only when Access Analyzer finds it. It never records the name that was typed, so a password typed into the name field appears in no entry. An account that isn't found reads "an unknown account".
- Access Analyzer records at most 600 failed sign-ins a minute. Beyond that, it writes one `user.login_failures_unrecorded` entry that counts the failed sign-ins it didn't record one by one. The entry gives the count, the time range, the number of distinct addresses, and the 10 addresses with the most failed sign-ins.

### Event Forwarding

Access Analyzer records its own event forwarding activity with the actions `event_destination.create`, `event_destination.update`, `event_destination.delete`, and `event_destination.test`, and the delivery entries `event_destination.delivery_failed` and `event_destination.delivery_recovered`. See [Manage Destinations](manage-destinations.md) and [Delivery Status and Failures](delivery-status.md).

## What Access Analyzer Doesn't Record

- Reads: viewing a page or a list, or exporting data.
- A request with no valid sign-in (HTTP status 401), a request that fails authentication with status 400 or 503, and a request that Access Analyzer refuses before it checks the sign-in, such as one over the rate limit for an IP address or over the size limit for a request.
- Most checks that change nothing, such as testing a source connection, a directory, or a sensitive data pattern. Testing an event forwarding destination is recorded.
- A scan that finishes or fails on its own.
- A failed system start that didn't create a run.
- A failed or repeated pause, resume, or stop by the scan loop, and a retried stop.
- Each further pass of an upgrade that stops scans, or of the check that frees a full discovery queue store, after the first one that moved a run.
- The system's starts that Access Analyzer folds into an earlier entry.
- A password or second-step failure that doesn't go through the Access Analyzer sign-in page, and a sign-in that fails at Microsoft Entra ID before it returns to Access Analyzer. An Entra ID sign-in that Access Analyzer refuses after it returns is recorded as `user.login_failed`.
- A wrong one-time code on a session that has already expired.
- The findings themselves, and the product's own remediation events. Event forwarding doesn't send them. Only suppressing a finding, removing a suppression, and applying sensitivity label writes are recorded.

If you need one of these in your SIEM, collect it from its own source. For example, use your identity provider's sign-in log for failed Entra ID sign-ins.
