---
title: Usage Data
description: See what usage data Access Analyzer sends Netwrix, where it goes, and how to review each batch or turn sending off in Settings.
sidebar_position: 7
---

Access Analyzer sends Netwrix usage data to help improve the product. Usage data is counts, true-or-false values, and values from fixed lists that describe the size, setup, and health of an installation. It identifies the installation, not a person. It never includes names, paths, host names, email addresses, IP addresses, or file content. Sending is on by default. On the **Usage data** page of Settings, Admins can turn it off, see every property Access Analyzer can send, and read each batch it sent in the last 7 days.

{/* TODO: add a screenshot of the Usage data page */}

## What Access Analyzer Sends

Access Analyzer sends one event, the deployment snapshot (`deployment_snapshot`). The server sends a snapshot at these times, and the snapshot's `trigger` property records which one:

- `startup`: each time a background worker takes over scheduling jobs, such as after a restart or an upgrade.
- `daily`: every 24 hours after that.
- `manual`: when an Admin clicks **Send snapshot now**.

Access Analyzer queues only the events and properties that this page lists, and it checks each value against the list before it queues an event.

### Event Fields

Each event in a batch has these fields:

| Field | What it holds |
|---|---|
| `event` | The event name. |
| `distinct_id` | The install ID: a random universally unique identifier (UUID) that Access Analyzer makes the first time the installation starts. |
| `uuid` | A unique ID for the event. |
| `timestamp` | When the event happened. |
| `properties` | The properties in the two tables that follow. |

### Properties Sent With Every Event

Access Analyzer adds these properties to every event. **Sent with every event** on the **Usage data** page lists the same properties.

| Property | Type | Values | Description |
|---|---|---|---|
| `nwx_install_id` | UUID |  | Random ID made the first time this installation starts. It identifies the installation, not a person. |
| `license_key_hash` | SHA-256 hash |  | SHA-256 of the license key. It identifies the customer; the key itself is never sent. |
| `product_version` | Release version |  | Access Analyzer release the installation runs. |
| `size_tier` | One of the listed values | `micro`, `small`, `medium`, `large`, `enterprise`, `unknown` | Size chosen at install. |
| `install_mode` | One of the listed values | `media`, `registry`, `airgap`, `unknown` | How the installation gets its releases. |
| `schema_version` | Whole number |  | Version of the list of events and properties. |
| `$geoip_disable` | True or false | Always `true` | Always true, so PostHog doesn't look up a location for the event. |
| `$process_person_profile` | True or false | Always `false` | Always false, so PostHog makes no person profile for the event. |

### Deployment Snapshot Properties

A name with a part in angle brackets stands for one property for each value of that part. For example, `sources_<source_type>` stands for `sources_file_server`, `sources_active_directory`, `sources_entra_id`, `sources_sharepoint`, and `sources_custom`.

| Property | Type | Values | Description |
|---|---|---|---|
| `trigger` | One of the listed values | `startup`, `daily`, `manual` | What sent this snapshot: `startup` is sent each time a worker takes over scheduling background jobs, as after a restart or an upgrade; `daily` every 24 hours after that; `manual` from **Send snapshot now**. |
| `release_channel` | One of the listed values | `stable`, `rc`, `alpha`, `dev`, `unknown` | Release channel the installation follows. |
| `node_count` | Whole number |  | Cluster nodes. |
| `cpu_cores_total` | Whole number |  | CPU cores across the cluster. |
| `memory_gb_total` | Number |  | Memory across the cluster, in GB. |
| `disk_gb_total` | Number |  | Size of the filesystem holding ClickHouse's data, in GB; the largest node filesystem when ClickHouse reports none. |
| `cpu_used_pct_24h` | Number |  | Average CPU use over the last 24 hours, in percent. |
| `memory_used_pct_24h` | Number |  | Average memory use over the last 24 hours, in percent. |
| `disk_used_pct` | Number |  | Space in use now on the filesystem `disk_gb_total` measures, in percent. |
| `clickhouse_data_gb` | Number |  | Data ClickHouse stores on disk, in GB, its own log tables included. |
| `clickhouse_rows` | Whole number |  | Rows ClickHouse stores, its own log tables included. |
| `sources_<source_type>` | Whole number | `<source_type>`: `file_server`, `active_directory`, `entra_id`, `sharepoint`, `custom` | Sources of this type. `custom` counts every source type made in this installation. |
| `processes_enabled_<source_type>_<process>` | Whole number | `<source_type>`: `file_server`, `active_directory`, `entra_id`, `sharepoint`, `custom`<br/>`<process>`: `discovery`, `classification` | Sources of this type with this process switched on. |
| `objects_<source_type>` | Whole number | The same values as `sources_<source_type>`. | Objects found by the latest completed discovery of each source of this type, added up. |
| `processes_overdue` | Whole number |  | Discoveries and classifications past their freshness window. |
| `processes_behind` | Whole number |  | Discoveries and classifications that aren't keeping up with their freshness window. |
| `runs_<status>_24h` | Whole number | `<status>`: `completed`, `failed`, `stopped`, `cancelled` | Runs that ended with this status in the last 24 hours. |
| `scans_held` | True or false |  | Whether a hold keeps every run from starting until an administrator or an upgrade releases it. |
| `users_<role>` | Whole number | `<role>`: `administrator`, `viewer`, `user_admin` | Active users with this role. |
| `users_active_7d` | Whole number |  | Active users who signed in during the last 7 days. |
| `users_active_30d` | Whole number |  | Active users who signed in during the last 30 days. |
| `users_federated` | Whole number |  | Active users who sign in through an identity provider. |
| `sign_in_provider` | One of the listed values | `none`, `ldap`, `ad`, `oidc`, `entra_oidc`, `saml`, `entra_saml`, `unknown` | Kind of identity provider set up for sign-in. |
| `setup_completed` | True or false |  | Whether first-run setup is complete. |
| `agents_<health>` | Whole number | `<health>`: `healthy`, `disk_pressure_warning`, `memory_pressure_warning`, `pid_pressure_warning`, `network_degraded`, `unhealthy`, `offline` | Agent nodes with this health, the appliance's own default node included. |
| `ai_providers_<kind>` | Whole number | `<kind>`: `decisions`, `system_one` | AI providers of this kind. |
| `ai_judgments_enabled` | True or false |  | Whether AI judgments are switched on. |
| `ocr_enabled` | True or false |  | Whether OCR is switched on. |
| `mip_labeling_enabled` | True or false |  | Whether sensitivity labeling is switched on. |
| `activity_monitor_agents` | Whole number |  | Activity Monitor agents enrolled. |
| `api_clients` | Whole number |  | API clients. |
| `api_clients_used_30d` | Whole number |  | API clients used in the last 30 days. |
| `service_accounts_<type>` | Whole number | `<type>`: `username_password`, `client_id_secret`, `client_id_certificate`, `ssh_private_key` | Service accounts of this type. |
| `backups_enabled_<target>` | True or false | `<target>`: `postgres`, `k3s`, `clickhouse` | Whether backups of this target are switched on. |
| `settings_overridden` | List | Keys of Access Analyzer's own settings | Keys of the settings changed from their defaults. Their values are never sent. |
| `log_errors_24h_<service>` | Whole number | `<service>`: `core_api`, `core_api_worker`, `nam_listener`, `connector_api`, `platform_service`, `classification`, `common_functions`, `connector_file_server`, `connector_active_directory`, `connector_entra_id`, `connector_sharepoint`, `webapp`, `metabase`, `zitadel`, `postgres`, `clickhouse`, `redis`, `nats`, `prometheus`, `postfix_relay`, `other` | Log entries at the error, fatal, or critical level this service wrote in the last 24 hours. A connector counts the jobs it runs, `common_functions` every common function, and `other` every service not listed. |
| `log_panics_24h_<service>` | Whole number | The same values as `log_errors_24h_<service>`. | Go panics this service logged in the last 24 hours, recovered ones included, and Go runtime crashes in the collected output of its containers. |
| `telemetry_dropped_24h` | Whole number |  | Telemetry events dropped in the last 24 hours because the queue was full or PostHog refused them. |
| `telemetry_queue_depth` | Whole number |  | Telemetry events waiting to be sent. |

## What Access Analyzer Never Sends

Usage data never includes:

- Names, such as user, source, server, share, or file names
- Paths
- Host names
- Email addresses
- IP addresses
- Free text
- File content
- The license key. Access Analyzer sends only its SHA-256 hash, `license_key_hash`.
- Setting values. Access Analyzer sends only the keys of the settings changed from their defaults, `settings_overridden`.

Every event asks PostHog to skip its location lookup (`$geoip_disable`) and to make no person profile (`$process_person_profile`). PostHog sees the IP address that each batch comes from, and Netwrix's PostHog project discards it.

Usage data comes only from the server. The web application loads no analytics script, so browsers send nothing to PostHog.

## Where Usage Data Goes

The server sends usage data to PostHog, the product analytics service Netwrix uses, through its ingestion host in the United States, `us.i.posthog.com`, over HTTPS on TCP 443.

- Usage data doesn't go through an HTTP proxy. An installation that reaches the internet only through a proxy sends nothing.
- If your firewall allows outbound traffic only to listed hosts, allow `us.i.posthog.com` on TCP 443 from the server, or turn usage data off.
- An air-gapped installation queues and sends nothing.

Events wait in a queue on the server until PostHog accepts them. Every minute, the server sends the waiting events in batches of up to 100. The queue holds at most 10,000 events, and none older than 7 days. Past either limit, Access Analyzer drops the oldest events and counts them under **Dropped in the last 24 hours**.

## Open the Usage Data Page

Only Admins can open the **Usage data** page.

1. In the sidebar, click **Configuration > Settings**.
2. Under **System**, click **Usage data**.

The page shows the **Send usage data** switch, then **Status**, **On-demand snapshot**, **What is sent**, and **Sent batches**. **What is sent** lists every event and property of the release the installation runs, the same lists as the tables on this page.

## Turn Usage Data Off or On

Usage data is on by default, on new installations and on installations upgraded from a release without it.

1. [Open the **Usage data** page](#open-the-usage-data-page).
2. Turn **Send usage data** off or on.

The switch saves the change at once. When you turn it off, Access Analyzer deletes the events waiting to be sent, queues no new ones, and stops sending within a minute. Access Analyzer records each change in the [audit log](application.md#audit-log).

For example, to keep a test installation from sending usage data, turn **Send usage data** off. Under **Status**, **Sending** changes to **Off**, with the reason "Usage data is turned off here, so nothing is sent."

## Check the Status

**Status** shows whether the installation sends usage data and how its last sends went.

| Item | What it shows |
|---|---|
| **Install ID** | The ID sent as `distinct_id` and `nwx_install_id`, with a button that copies it. It identifies the installation, not a person. |
| **Sending** | **On**, **Off**, or **Paused**. When nothing is sent, a line under it says why. |
| **Last successful send** | When PostHog last accepted a batch, or **Never**. |
| **Last failed send** | When the last attempt failed and why, or **None**. See [Troubleshoot Failed Sends](#troubleshoot-failed-sends). |
| **Waiting to be sent** | How many events wait in the queue. |
| **Dropped in the last 24 hours** | How many events Access Analyzer dropped in the last 24 hours, because the queue was full, the events were older than 7 days, or PostHog refused them. |

When nothing is sent, the line under **Sending** gives one of these reasons:

| Reason | What it means |
|---|---|
| "Usage data is turned off here, so nothing is sent." | **Send usage data** is off. |
| "This installation is air-gapped, and air-gapped installations send nothing." | The installation is air-gapped. |
| "This build carries no usage data key, so nothing is sent." | The installed build has no PostHog project key to send with. |
| "The usage data service refused this build's key." followed by when sending resumes | PostHog refused the project key. **Sending** shows **Paused** for 24 hours, and then sending resumes on its own. |

## Send a Snapshot Now

1. [Open the **Usage data** page](#open-the-usage-data-page).
2. Under **On-demand snapshot**, click **Send snapshot now**.

The "Snapshot queued" message confirms the request, and the server sends the snapshot within a minute, with `trigger` set to `manual`. Access Analyzer records each request in the audit log.

You can send one snapshot a minute. A line beside the button says why it's unavailable while usage data is off or paused, the installation is air-gapped, the build has no usage data key, or the last snapshot was less than a minute ago.

For example, after you add a File Server source, click **Send snapshot now**. When a new batch appears under **Sent batches**, click it: its `sources_file_server` count includes the new source.

## Review Sent Batches

**Sent batches** lists every attempt to send a batch in the last 7 days, newest first. Access Analyzer deletes older batches, also while usage data is off.

| Column | What it shows |
|---|---|
| **Attempted at** | When the server tried to send the batch. |
| **Outcome** | **Sent**, **Failed**, or **Rejected**. |
| **HTTP status** | The HTTP status code of PostHog's answer, or **No answer**. |
| **Events** | How many events the batch held. |

| Outcome | What happened |
|---|---|
| **Sent** | PostHog accepted the batch with a 2xx status. Access Analyzer removes its events from the queue. |
| **Failed** | PostHog answered 408, 429, or 5xx, or didn't answer. The events stay in the queue, and Access Analyzer retries them, waiting longer after each failure, up to an hour between attempts. |
| **Rejected** | PostHog refused the batch with another 4xx status. Access Analyzer drops its events and counts them under **Dropped in the last 24 hours**. A 401, 403, or 410 also pauses sending for 24 hours. |

To see exactly what a batch carried, click its row. The dialog shows the batch's outcome, HTTP status, event count, and "The JSON that was sent, without the project key." The project key is the write-only key that lets the server add events to Netwrix's PostHog project.

To narrow the list, use the **Outcome** filter. To download every batch of the last 7 days with its JSON, click **Export batches**. The download ignores the **Outcome** filter, and its file name is `usage-data-<seconds>.json`, where `<seconds>` is the time of the download as a Unix timestamp.

## Troubleshoot Failed Sends

**Last failed send** under **Status** begins with one of these messages:

| Message begins with | What it means | What to do |
|---|---|---|
| "PostHog could not be reached" | The server couldn't connect to PostHog, so **Sent batches** lists no attempt. | Check that the server resolves `us.i.posthog.com` in DNS and that your firewall allows TCP 443 to it. An installation that reaches the internet only through a proxy can't send usage data. |
| "PostHog did not answer" | The server sent the batch but got no answer. **Sent batches** shows **No answer**. | Nothing. Access Analyzer retries the events. |
| "PostHog did not take the batch" | PostHog answered 408, 429, or 5xx. | Nothing. Access Analyzer retries the events. |
| "PostHog refused the batch" | PostHog refused the batch with a 4xx status, and Access Analyzer dropped its events. | Nothing. The next batches go out as usual. |
| "PostHog refused the project key" | PostHog answered 401, 403, or 410. Access Analyzer dropped the waiting events and queues and sends nothing until the time the message gives. | Nothing. Sending resumes on its own after 24 hours. |
