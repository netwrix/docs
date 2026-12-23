---
title: Usage Data
description: See what usage data Access Analyzer sends Netwrix, where it goes, and how to review each batch or turn sending off in Settings.
sidebar_position: 7
---

Access Analyzer sends Netwrix usage data, also called telemetry, to help improve the product. It goes through PostHog, the product analytics service Netwrix uses. Usage data is numbers, true-or-false values, and values from fixed lists that describe the size, setup, and health of an installation and how people use it: sign-ins, the pages and reports they open, and the scans and upgrades that finish. Events about a signed-in user identify the user only by a keyed hash, never by name or email address. Usage data never includes names that you choose, paths, host names, email addresses, IP addresses, or file content. Sending is on by default. On the **Usage data** page of Settings, Admins can turn it off, see every property Access Analyzer can send, and read each batch it sent in the last 7 days.

{/* TODO: add a screenshot of the Usage data page */}

## What Access Analyzer Sends

Access Analyzer sends these events:

| Event | When Access Analyzer queues it | Identifies |
|---|---|---|
| `deployment_snapshot` | At start-up, every 24 hours, and when an Admin clicks **Send snapshot now**. | The installation |
| `user_signed_in` | A user signs in. | The user |
| `user_sign_in_failed` | A sign-in fails after the identity provider let the user in. | The installation |
| `$pageview` | A user opens a page of the web application. | The user |
| `$pageleave` | A user leaves a page of the web application. | The user |
| `scan_finished` | A discovery or classification run of a source reaches a final status: once per run, 5 to 10 minutes after the run ends. | The installation |
| `report_viewed` | A user opens a report, a few minutes later. | The user |
| `report_downloaded` | A user downloads a report's results, a few minutes later. | The user |
| `report_query_run` | A user runs a query of their own in reporting, a few minutes later. | The user |
| `upgrade_finished` | An upgrade from downloaded media ends: once per run. | The installation |

The server sends a deployment snapshot at these times, and the snapshot's `trigger` property records which one:

- `startup`: each time a background worker takes over scheduling jobs, such as after a restart or an upgrade.
- `daily`: every 24 hours after that.
- `manual`: when an Admin clicks **Send snapshot now**.

Access Analyzer queues only the events and properties that this page lists, and it checks each value against the list before it queues an event. After an upgrade from a release without usage data, it sends nothing that happened before the upgrade.

### Event Fields

Each event in a batch has these fields:

| Field | What it holds |
|---|---|
| `event` | The event name. |
| `distinct_id` | For an event that identifies a user, the user's `user_id_hash`. For any other event, the install ID: a random universally unique identifier (UUID) that Access Analyzer makes the first time the installation starts. |
| `uuid` | A unique ID for the event. |
| `timestamp` | When the event happened. |
| `properties` | The properties in the tables that follow. |

### Properties Sent With Every Event

Access Analyzer adds these properties to every event. **Sent with every event** on the **Usage data** page lists the same properties.

| Property | Type | Values | Description |
|---|---|---|---|
| `nwx_install_id` | UUID |  | Random ID made the first time this installation starts. It identifies the installation, not a person. |
| `license_key_hash` | SHA-256 hash |  | SHA-256 of the license key. It identifies the customer; Access Analyzer never sends the key itself. |
| `product_version` | Release version |  | Access Analyzer release the installation runs. |
| `size_tier` | One of the listed values | `micro`, `small`, `medium`, `large`, `enterprise`, `unknown` | Size chosen at install. |
| `install_mode` | One of the listed values | `media`, `registry`, `airgap`, `unknown` | How the installation gets its releases. |
| `schema_version` | Whole number |  | Version of the list of events and properties. |
| `$geoip_disable` | True or false | Always `true` | Always true, so PostHog doesn't look up a location for the event. |
| `$process_person_profile` | True or false | Always `false` | Always false, so PostHog makes no person profile for the event. |

### Properties Sent With Every Event About a User

An event that identifies a user also carries these properties. **Sent with every event about a user** on the **Usage data** page lists the same properties.

| Property | Type | Values | Description |
|---|---|---|---|
| `user_id_hash` | SHA-256 hash |  | The user, as an HMAC-SHA-256 of their internal ID keyed with a secret that never leaves the installation. The same on every sign-in by that user and different on another installation. It is also the event's `distinct_id`. |
| `$session_id` | UUID |  | Random ID of the user's session, made at sign-in and changed after 24 hours or 30 idle minutes. It isn't derived from the user or the sign-in. |
| `role` | One of the listed values | `administrator`, `viewer`, `user_admin`, `unknown` | The user's role. |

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
| `sources_<source_type>` | Whole number | `<source_type>`: `file_server`, `active_directory`, `entra_id`, `sharepoint`, `custom` | Sources of this type. `custom` counts the sources of every source type made on this installation. |
| `processes_enabled_<source_type>_<process>` | Whole number | `<source_type>`: `file_server`, `active_directory`, `entra_id`, `sharepoint`, `custom`<br/>`<process>`: `discovery`, `classification` | Sources of this type with this process switched on. |
| `objects_<source_type>` | Whole number | The same values as `sources_<source_type>`. | Objects found by the latest completed discovery of each source of this type, added up. |
| `processes_overdue` | Whole number |  | Discoveries and classifications past their freshness window. |
| `processes_behind` | Whole number |  | Discoveries and classifications that aren't keeping up with their freshness window. |
| `freshness_days_lowest_<process>` | Whole number | `<process>`: `discovery`, `classification` | Shortest freshness window, in days, among the sources with this process switched on. Not sent when there are none. |
| `freshness_days_highest_<process>` | Whole number | The same values as `freshness_days_lowest_<process>`. | Longest freshness window, in days, among the sources with this process switched on. Not sent when there are none. |
| `blackouts_<process>` | Whole number | The same values as `freshness_days_lowest_<process>`. | Sources with this process switched on that have a blackout schedule for it. |
| `scan_setting_on_<setting>` | Whole number | `<setting>`: `file_server_discovery_exclude_system_shares`, `file_server_discovery_exclude_hidden_shares`, `file_server_discovery_enable_file_level_permission_scanning`, `file_server_classification_exclude_system_shares`, `file_server_classification_exclude_hidden_shares`, `file_server_classification_differential`, `active_directory_discovery_diff_scan`, `active_directory_discovery_collect_permissions`, `active_directory_discovery_collect_topology`, `active_directory_discovery_collect_gpo_settings`, `sharepoint_discovery_differential`, `sharepoint_discovery_collect_one_drive`, `sharepoint_discovery_include_hidden_items`, `sharepoint_classification_differential` | How many sources of this type with this process switched on have this setting on. Not sent when no source of this type has the process switched on. |
| `scan_setting_lowest_<setting>` | Whole number | `<setting>`: `file_server_discovery_workers`, `file_server_discovery_scan_depth`, `file_server_classification_workers`, `active_directory_discovery_workers`, `entra_id_discovery_workers`, `sharepoint_discovery_workers`, `sharepoint_classification_workers` | Lowest value of this setting among the sources of this type with this process switched on. Not sent when there are none. |
| `scan_setting_highest_<setting>` | Whole number | The same values as `scan_setting_lowest_<setting>`. | Highest value of this setting among the sources of this type with this process switched on. Not sent when there are none. |
| `scan_setting_entries_<setting>` | Whole number | `<setting>`: `file_server_discovery_include_shares`, `file_server_discovery_exclude_shares`, `file_server_classification_include_shares`, `file_server_classification_exclude_shares`, `sharepoint_discovery_include_site_collections`, `sharepoint_discovery_exclude_site_collections`, `sharepoint_discovery_exclude_urls`, `sharepoint_discovery_include_hidden_urls`, `sharepoint_classification_include_site_collections`, `sharepoint_classification_exclude_site_collections`, `sharepoint_classification_exclude_urls` | How many entries this setting's list has, added up over the sources of this type with this process switched on. Access Analyzer never sends the entries themselves. Not sent when there are no such sources. |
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
| `ocr_enabled` | True or false |  | Whether optical character recognition (OCR) is switched on. |
| `mip_labeling_enabled` | True or false |  | Whether sensitivity labeling is switched on. |
| `max_matches_per_file` | Whole number |  | Classification's limit on the matches it keeps for one file. |
| `max_file_size_mb_<source_type>` | Whole number | `<source_type>`: `file_server`, `sharepoint` | Classification's file size limit for sources of this type, in MB. |
| `classifier_choice_<choice>` | Whole number | `<choice>`: `all`, `classifiers`, `labels` | Sources with classification switched on that run every published classifier (`all`), the ones picked for the source (`classifiers`), or the ones that match labels (`labels`). |
| `classifiers_built_in_used` | List | Names of built-in classifiers, such as `us-ssn` | Built-in classifiers that at least one source with classification switched on runs. |
| `classifiers_built_in_unpublished` | List | The same values as `classifiers_built_in_used`. | Built-in classifiers an administrator unpublished, so no source runs them. One that a custom copy stands in for is listed only under `classifiers_built_in_replaced`. |
| `classifiers_built_in_replaced` | List | The same values as `classifiers_built_in_used`. | Built-in classifiers a custom copy stands in for. |
| `classifiers_custom` | Whole number |  | Custom classifiers, and pattern groups that aren't classifiers yet. Access Analyzer never sends their names or rules. |
| `classifiers_custom_used` | Whole number |  | Custom classifiers that at least one source with classification switched on runs. |
| `activity_monitor_agents` | Whole number |  | Activity Monitor agents enrolled. |
| `api_clients` | Whole number |  | API clients. |
| `api_clients_used_30d` | Whole number |  | API clients used in the last 30 days. |
| `service_accounts_<type>` | Whole number | `<type>`: `username_password`, `client_id_secret`, `client_id_certificate`, `ssh_private_key` | Service accounts of this type. |
| `backups_enabled_<target>` | True or false | `<target>`: `postgres`, `k3s`, `clickhouse` | Whether backups of this target are switched on. |
| `settings_overridden` | List | Keys of Access Analyzer's own settings | Keys of the settings changed from their defaults, without their values. |
| `log_errors_24h_<service>` | Whole number | `<service>`: `core_api`, `core_api_worker`, `nam_listener`, `connector_api`, `platform_service`, `classification`, `common_functions`, `connector_file_server`, `connector_active_directory`, `connector_entra_id`, `connector_sharepoint`, `webapp`, `metabase`, `zitadel`, `postgres`, `clickhouse`, `redis`, `nats`, `prometheus`, `postfix_relay`, `other` | Log entries at the error, fatal, or critical level this service wrote in the last 24 hours. A connector counts the jobs it runs, `common_functions` every common function, and `other` every service not listed. |
| `log_panics_24h_<service>` | Whole number | The same values as `log_errors_24h_<service>`. | Go panics this service recovered from and logged in the last 24 hours. A crash that ended its process is counted only for a third-party service, such as `zitadel` or `nats`. |
| `telemetry_dropped_24h` | Whole number |  | Telemetry events dropped in the last 24 hours because the queue was full, the day's usage events passed their cap, or PostHog refused them. |
| `telemetry_queue_depth` | Whole number |  | Telemetry events waiting to be sent. |

### Sign-In Event Properties

`user_signed_in` carries this property:

| Property | Type | Values | Description |
|---|---|---|---|
| `sign_in_provider` | One of the listed values | `local`, `ldap`, `ad`, `oidc`, `entra_oidc`, `saml`, `entra_saml`, `unknown` | How the user signed in: `local` for an account kept in Access Analyzer, otherwise the kind of identity provider set up for sign-in. |

`user_sign_in_failed` carries no user, only this property:

| Property | Type | Values | Description |
|---|---|---|---|
| `reason` | One of the listed values | `account_inactive`, `no_matching_user`, `email_not_verified`, `linking_conflict` | Why Access Analyzer refused the sign-in. |

### Page Event Properties

The web application reports page events to the server every 10 seconds, and when its tab is hidden or closed. The server checks them against the lists on this page and queues them. A page left within a second of opening, such as one that redirects to another page, sends nothing unless the browser already reported its `$pageview`.

`$pageview` carries these properties:

| Property | Type | Values | Description |
|---|---|---|---|
| `$pathname` | Route pattern | `/home`, `/reporting/*`, `/configuration/sources`, `/configuration/sources/new`, `/configuration/sources/:id/edit`, `/configuration/classifiers`, `/configuration/classifiers/new`, `/configuration/classifiers/:id/edit`, `/runs`, `/runs/:id/:tab?`, `/agents`, `/service-accounts`, `/settings/classification/:tab?/:sourceType?`, `/settings/retention`, `/settings/feature-flags`, `/settings/ai`, `/settings/activity-monitor/:tab?`, `/settings/backups/:tab?`, `/settings/updates`, `/settings/logs`, `/settings/event-forwarding`, `/settings/usage-data`, `/settings/api-access`, `/settings/users`, `/settings/authentication`, `/settings/certificates`, `/profile`, `/setup`, `/*` | The page's route pattern, such as `/runs/:id/:tab?`, never its address. |
| `$current_url` | URL | `https://app.invalid` followed by a `$pathname` value | https://app.invalid followed by the page's route pattern, so PostHog's page reports work without the real address. |
| `product_area` | One of the listed values | `home`, `reporting`, `sources`, `classifiers`, `runs`, `agents`, `service_accounts`, `settings`, `profile`, `setup`, `other` | The part of the product the page belongs to. |

`$pageleave` carries the same properties, plus how long the page was visible:

| Property | Type | Values | Description |
|---|---|---|---|
| `$pathname` | Route pattern | `/home`, `/reporting/*`, `/configuration/sources`, `/configuration/sources/new`, `/configuration/sources/:id/edit`, `/configuration/classifiers`, `/configuration/classifiers/new`, `/configuration/classifiers/:id/edit`, `/runs`, `/runs/:id/:tab?`, `/agents`, `/service-accounts`, `/settings/classification/:tab?/:sourceType?`, `/settings/retention`, `/settings/feature-flags`, `/settings/ai`, `/settings/activity-monitor/:tab?`, `/settings/backups/:tab?`, `/settings/updates`, `/settings/logs`, `/settings/event-forwarding`, `/settings/usage-data`, `/settings/api-access`, `/settings/users`, `/settings/authentication`, `/settings/certificates`, `/profile`, `/setup`, `/*` | The page's route pattern, such as `/runs/:id/:tab?`, never its address. |
| `$current_url` | URL | `https://app.invalid` followed by a `$pathname` value | https://app.invalid followed by the page's route pattern, so PostHog's page reports work without the real address. |
| `product_area` | One of the listed values | `home`, `reporting`, `sources`, `classifiers`, `runs`, `agents`, `service_accounts`, `settings`, `profile`, `setup`, `other` | The part of the product the page belongs to. |
| `duration_seconds` | Whole number |  | Seconds the page was visible, up to 1800. |

### Scan Event Properties

`scan_finished` carries these properties:

| Property | Type | Values | Description |
|---|---|---|---|
| `scan_type` | One of the listed values | `discovery`, `sensitive_data_scan`, `unknown` | The kind of run. |
| `process` | One of the listed values | `discovery`, `classification`, `unknown` | The source process the run belongs to. |
| `source_type` | One of the listed values | `file_server`, `active_directory`, `entra_id`, `sharepoint`, `custom`, `unknown` | The kind of source, `custom` for a source type made on this installation. |
| `trigger` | One of the listed values | `manual`, `scheduled`, `unknown` | Whether someone started the run or its schedule did. |
| `status` | One of the listed values | `completed`, `failed`, `stopped`, `cancelled` | How the run ended. |
| `duration_seconds` | Number |  | Seconds from the run's start to its end, when it started. |
| `queued_seconds` | Number |  | Seconds the run waited in the queue. |
| `paused_seconds` | Number |  | Seconds the run was paused. |
| `pause_reason` | One of the listed values | `blackout`, `promote`, `global`, `unknown` | Why the run was paused, for a run that ended while paused. |
| `objects_completed` | Whole number |  | Objects the run finished. |
| `objects_total` | Whole number |  | Objects the run found to do, when known. |
| `retry_objects` | Whole number |  | For a completed classification run, the objects it left for the next run to try again. |
| `ai_state` | One of the listed values | `running`, `patterns_only`, `completed`, `degraded`, `unknown` | For a classification run that used AI, how its AI judging ended. |
| `ai_requested` | Whole number |  | For a classification run that used AI, the AI judgments it asked for. |
| `ai_answered` | Whole number |  | For a classification run that used AI, the AI judgments it got. |
| `ai_failed` | Whole number |  | For a classification run that used AI, the AI judgments that failed. |
| `ai_files_judged` | Whole number |  | For a classification run that used AI, the files AI judged. |

### Report Event Properties

Access Analyzer reads report events from Metabase's usage records, so they arrive a few minutes after the user acts. For a report that it ships, Access Analyzer sends the report's entity ID, which is the same on every installation. It sends a report made on the installation only as `custom`, without its ID or name.

`report_viewed` carries these properties:

| Property | Type | Values | Description |
|---|---|---|---|
| `report_kind` | One of the listed values | `built_in`, `custom` | Whether the report is one Access Analyzer ships or one made on this installation. |
| `report_entity_id` | Report entity ID |  | The entity ID of a report Access Analyzer ships, the same on every installation. Never sent for a custom report. |

`report_downloaded` carries these properties:

| Property | Type | Values | Description |
|---|---|---|---|
| `report_kind` | One of the listed values | `built_in`, `custom` | Whether the report is one Access Analyzer ships or one made on this installation. |
| `report_entity_id` | Report entity ID |  | The entity ID of a report Access Analyzer ships, the same on every installation. Never sent for a custom report. |
| `format` | One of the listed values | `csv`, `xlsx`, `json`, `unknown` | The download's file format. |
| `row_count_range` | One of the listed values | `none`, `1_to_100`, `101_to_1000`, `1001_to_10000`, `10001_to_100000`, `over_100000` | How many rows the download held, as a range. |

`report_query_run` carries these properties. Access Analyzer never sends the query itself.

| Property | Type | Values | Description |
|---|---|---|---|
| `native` | True or false |  | Whether the query was written in SQL rather than built with the query builder. |
| `row_count_range` | One of the listed values | `none`, `1_to_100`, `101_to_1000`, `1001_to_10000`, `10001_to_100000`, `over_100000` | How many rows the query returned, as a range. |

### Upgrade Event Properties

`upgrade_finished` carries these properties:

| Property | Type | Values | Description |
|---|---|---|---|
| `from_version` | Release version |  | The version deployed when the run started. |
| `to_version` | Release version |  | The version the run installs. |
| `state` | One of the listed values | `succeeded`, `failed` | How the run ended. |
| `phase` | One of the listed values | `starting`, `preconditions`, `download`, `deploy`, `switch-source`, `wait-healthy`, `unknown` | For a failed run, the step it failed on. |
| `exit_code` | Whole number |  | The run's exit code, when known. |
| `duration_seconds` | Number |  | Seconds from the run's start to its end. |

## What Access Analyzer Never Sends

Usage data never includes:

- Names that you choose, such as user, source, server, share, file, or custom classifier names. Access Analyzer sends the names of its own built-in classifiers.
- Paths
- Host names
- Email addresses
- IP addresses
- Free text
- User IDs. An event about a user carries only `user_id_hash`, a keyed hash of the user's internal ID.
- Page addresses. Page events carry the page's route pattern, such as `/runs/:id/:tab?`, never the address the browser showed.
- Report names and queries. A custom report is sent only as `custom`, and a query only as whether it was SQL and how many rows it returned, as a range.
- File content
- The license key. Access Analyzer sends only its SHA-256 hash, `license_key_hash`.
- Text in settings, such as the shares or URLs that a scan includes or excludes. From settings, Access Analyzer sends only the switches and numbers that this page lists, and how many entries a list has.

Every event asks PostHog to skip its location lookup (`$geoip_disable`) and to make no person profile (`$process_person_profile`). Cloudflare and PostHog see the IP address that each batch comes from, and Netwrix's PostHog project discards it.

Usage data goes to PostHog only from the server. The web application loads no analytics script: it reports page events to the server, which checks and queues them with the rest.

## Where Usage Data Goes

The server sends usage data over HTTPS on TCP 443 to PostHog in the United States. It goes through `gateway.netwrix.com`, Netwrix's address for PostHog, which runs on Cloudflare's network. If that host doesn't take a batch, the server sends the batch to PostHog's own host, `us.i.posthog.com`.

- Usage data doesn't go through an HTTP proxy. An installation that reaches the internet only through a proxy sends nothing.
- If your firewall allows outbound traffic only to listed hosts, allow `gateway.netwrix.com` on TCP 443 from the server, or turn usage data off. You can also allow `us.i.posthog.com`, which the server uses only when it can't use the first host.
- Blocking only one of the two hosts doesn't stop usage data. To stop it, [turn usage data off](#turn-usage-data-off-or-on).
- An air-gapped installation queues and sends nothing.

Events wait in a queue on the server until PostHog accepts them. Every minute, the server sends the waiting events in batches of up to 100. The queue holds at most 10,000 events, and none older than 7 days. Past either limit, Access Analyzer drops the oldest events and counts them under **Dropped in the last 24 hours**.

Access Analyzer also queues at most this many events per UTC day, and drops and counts the rest the same way:

- 10,000 page events for the installation, and 1,000 for each user, so one user can't use up the page events of everyone else
- 20,000 other events, so page events never use up the limit for sign-in and report events

Deployment snapshots, `scan_finished`, and `upgrade_finished` have no daily limit.

## Open the Usage Data Page

Only Admins can open the **Usage data** page.

1. In the sidebar, click **Configuration > Settings**.
2. Under **System**, click **Usage data**.

The page shows the **Send usage data** switch, then **Status**, **On-demand snapshot**, **What is sent**, and **Sent batches**. **What is sent** lists every event and property of the release the installation runs, the same lists as the tables on this page.

## Turn Usage Data Off or On

Usage data is on by default, on new installations and on installations upgraded from a release without it.

1. [Open the **Usage data** page](#open-the-usage-data-page).
2. Turn **Send usage data** off or on.

The switch saves the change at once. When you turn it off, Access Analyzer deletes the events waiting to be sent, queues no new ones, and stops sending within a minute. When you turn it back on, Access Analyzer sends nothing that happened while it was off. A browser tab that found usage data off stops reporting page events until it reloads. Access Analyzer records each change in the [audit log](application.md#audit-log).

For example, to keep a test installation from sending usage data, turn **Send usage data** off. Under **Status**, **Sending** changes to **Off**, with the reason "Usage data is turned off here, so nothing is sent."

## Check the Status

**Status** shows whether the installation sends usage data and how its last sends went.

| Item | What it shows |
|---|---|
| **Install ID** | The ID sent as `nwx_install_id` with every event, and as `distinct_id` with each event that doesn't identify a user, with a button that copies it. It identifies the installation, not a person. |
| **Sending** | **On**, **Off**, or **Paused**. When nothing is sent, a line under it says why. |
| **Last successful send** | When PostHog last accepted a batch, or **Never**. |
| **Last failed send** | When the last attempt failed and why, or **None**. See [Troubleshoot Failed Sends](#troubleshoot-failed-sends). |
| **Waiting to be sent** | How many events wait in the queue. |
| **Dropped in the last 24 hours** | How many events Access Analyzer dropped in the last 24 hours, because the queue was full, the events were older than 7 days, the day's events passed a daily limit, or PostHog refused them. |

When nothing is sent, the line under **Sending** gives one of these reasons:

| Reason | What it means |
|---|---|
| "Usage data is turned off here, so nothing is sent." | **Send usage data** is off. |
| "This installation is air-gapped, and air-gapped installations send nothing." | The installation is air-gapped. |
| "This build carries no usage data key, so nothing is sent." | The installed build has no PostHog project key to send with. |
| "The usage data service refused this build's key." followed by when sending resumes | PostHog refused the project key. **Sending** shows **Paused**. Sending resumes after 24 hours, when an Admin turns usage data off and on again, or when an upgrade brings a different key. |

## Send a Snapshot Now

1. [Open the **Usage data** page](#open-the-usage-data-page).
2. Under **On-demand snapshot**, click **Send snapshot now**.

The "Snapshot queued" message confirms the request, and the server sends the snapshot within a minute, with `trigger` set to `manual`. Access Analyzer records each request in the audit log.

You can send one snapshot a minute. A line beside the button says why it's unavailable while usage data is off or paused, the installation is air-gapped, the build has no project key, or the last snapshot was less than a minute ago.

For example, after you add a File Server source, click **Send snapshot now**. When a new batch appears under **Sent batches**, click it: its `sources_file_server` count includes the new source.

## Review Sent Batches

**Sent batches** lists every attempt to send a batch in the last 7 days, newest first. Access Analyzer deletes older batches, also while usage data is off.

| Column | What it shows |
|---|---|
| **Attempted at** | When the server tried to send the batch. |
| **Outcome** | **Sent**, **Failed**, or **Rejected**. |
| **HTTP status** | The HTTP status code of the answer, or **No answer**. |
| **Events** | How many events the batch held. |

| Outcome | What happened |
|---|---|
| **Sent** | PostHog confirmed that it took the batch. Access Analyzer removes its events from the queue. |
| **Failed** | PostHog answered 408, 429, or 5xx, nothing answered, or something other than PostHog answered, such as a firewall. The events stay in the queue, and Access Analyzer retries them, waiting longer after each failure, up to an hour between attempts. |
| **Rejected** | PostHog refused the batch. Access Analyzer drops its events and counts them under **Dropped in the last 24 hours**. When PostHog refuses the project key, sending also pauses for 24 hours. |

To see exactly what a batch carried, click its row. The dialog shows the batch's outcome, HTTP status, event count, and "The JSON that was sent, without the project key." The project key is the write-only key that lets the server add events to Netwrix's PostHog project.

To narrow the list, use the **Outcome** filter. To download every batch of the last 7 days with its JSON, click **Export batches**. The download ignores the **Outcome** filter, and its file name is `usage-data-<seconds>.json`, where `<seconds>` is the time of the download as a Unix timestamp.

## Troubleshoot Failed Sends

**Last failed send** under **Status** begins with one of these messages:

| Message begins with | What it means | What to do |
|---|---|---|
| "PostHog could not be reached" | The server couldn't connect to either host, so **Sent batches** lists no attempt. | Check that the server resolves `gateway.netwrix.com` or `us.i.posthog.com` in DNS and that your firewall allows TCP 443 to that host. An installation that reaches the internet only through a proxy can't send usage data. |
| "PostHog did not answer" | The server sent the batch but got no answer from PostHog. **Sent batches** shows **No answer**. | Nothing. Access Analyzer retries the events. |
| "PostHog did not take the batch" | PostHog answered 408, 429, or 5xx. | Nothing. Access Analyzer retries the events. |
| "Something other than PostHog answered" | A firewall or a proxy on the way answered in PostHog's place, for example with a page that says the site is blocked. | Allow `gateway.netwrix.com` or `us.i.posthog.com` on that firewall or proxy. Access Analyzer retries the events until they're 7 days old. |
| "PostHog refused the batch" | PostHog refused the batch, and Access Analyzer dropped its events. | Nothing. The next batches go out as usual. |
| "PostHog refused the project key" | PostHog doesn't accept the installed build's project key. Access Analyzer dropped the waiting events and queues and sends nothing until the time the message gives. | Nothing. Sending resumes on its own after 24 hours, when an Admin turns usage data off and on again, or when an upgrade brings a different key. |
