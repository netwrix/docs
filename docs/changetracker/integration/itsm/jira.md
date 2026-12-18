---
title: "Jira Integration"
description: "Synchronize approved Jira Cloud or Jira Data Center change requests with Netwrix Change Tracker as planned changes."
sidebar_position: 15
---

# Jira Integration

The Jira connector for the Sync Service reads change requests from Jira Cloud or Jira Data Center
(including Jira Service Management) and creates matching Planned Changes in Change Tracker. You
define a change once in Jira, and Change Tracker uses it to classify the change events observed
during the approved window as planned.

For an overview of how the Sync Service works, see
[IT Service Management](/docs/changetracker/integration/itsm/overview.md).

## How Jira changes become Planned Changes

On each poll, the connector:

1. Runs your JQL (Jira Query Language) filter to select the issues that represent change requests.
   After the first poll, it requests only the issues updated since the previous poll.
2. Creates one Planned Change per Jira issue, displayed with the issue key (for example, `CHG-42`).
   If the issue already has a Planned Change, the connector updates it in place.
3. Sets the Planned Change window from the issue's planned start and end fields.
4. Links the Planned Change to the devices and groups named in the issue's affected item fields.
5. Enables the Planned Change only while the issue is approved.

The connector is read-only. It never writes to Jira.

### Approval and enablement

A Planned Change instance is enabled only when both conditions are true:

- The issue status is one of the approved statuses.
- The issue has a planned start.

Otherwise, the connector creates the instance disabled. When the issue later becomes approved, the
next poll enables the same Planned Change; it doesn't create a duplicate. If the issue moves to a
status that isn't approved, for example Cancelled, the next poll disables the Planned Change.

The default approved statuses are `Approved`, `Awaiting implementation`, `Implementing`,
`Peer review`, and `Completed`. Change this list to match your Jira workflow. See
[Configuration keys](#configuration-keys).

:::note
Change Tracker links change events to a Planned Change only after the change is approved. If you
approve a change retrospectively, Change Tracker reassesses the matching events and marks them as
planned, but Change Tracker has already sent any unplanned-change alerts.
:::

### Change window

The connector reads the window from two Jira fields:

- If the issue has no planned end, the Planned Change has no end time.
- If the planned end is earlier than the planned start, the connector sets the end to the start.
- If the field holds a date and no time, such as the standard **Start date** and **Due date**
  fields, the connector starts the window at midnight at the start of the start date and ends it at
  midnight at the end of the due date. It uses the time zone you set in `jira.timeZone`, which
  defaults to UTC.

Set `jira.timeZone` to the time zone your teams plan in. For example, with the default UTC, a
change planned for a Pacific time zone date starts 7 or 8 hours later than intended, so late-day
changes can appear unplanned. Use an IANA identifier such as `America/Los_Angeles`, a Windows
identifier such as `Pacific Standard Time`, or `Local` for the time zone of the Sync Service
server. An unrecognized value doesn't stop the service. The connector logs the error each time it
syncs and uses UTC.

Fields that hold a date and time use the instant stored in Jira, so `jira.timeZone` doesn't affect
them.

### Devices and groups

Set `jiraChangeRequestRestSyncAdapter.affectedItemFields` to the Jira fields that name the affected
systems. Each name can be a field name or a field ID such as `customfield_10050`. The connector
reads values from fields of these types:

- Labels
- Text
- Single and multiple select lists
- Objects that carry a name or label

For each value, the connector looks for a Change Tracker device with the same name. If it finds
none, it looks for a group with that name. The connector doesn't link a value that matches neither,
and logs it at debug level.

For example, with `affectedItemFields` set to `labels`, an issue labeled `web01` and `finance-servers`
links the Planned Change to the device `web01` and the group `finance-servers`.

When you edit the affected items in Jira, the next poll replaces the linked devices and groups
on the Planned Change, so the poll also removes from Change Tracker any devices you remove from the issue.

:::warning
A Planned Change with no linked devices or groups never captures events. If you leave
`affectedItemFields` empty, the connector logs a warning and links nothing.
:::

### Jira Cloud Assets

Jira Cloud Assets fields store only object IDs. To link devices through an Assets field, add the
field to `affectedItemFields`. The connector reads each referenced object from the Assets API and
uses its label as the device or group name. Set `assetsNameAttribute` to use a different attribute,
such as `Hostname`.

The integration account needs access to Assets. If the connector can't read an object, it logs a
warning and doesn't link that object.

### Standing changes with sub-tasks

A standing change, such as a weekly maintenance window, often uses one Jira issue with a sub-task
for each window. To create a Planned Change instance for each sub-task, set
`jiraChangeRequestRestSyncAdapter.createPlannedChangePerSubtask` to `true`.

In this mode:

- All instances belong to the Planned Change for the parent issue.
- Each instance uses the sub-task key as its name and the sub-task's window and affected items. If
  a sub-task has no window or no affected items, it uses the parent's.
- Approval always comes from the parent issue. A sub-task is enabled only while its parent is in an
  approved status.
- An update to a sub-task triggers a sync of its parent.

If an issue has no sub-tasks, the connector creates a single instance for the issue.

## Prerequisites

- Change Tracker 8 with the Sync Service installed on a supported Windows Server. See
  [Sync Service Installation](/docs/changetracker/integration/itsm/syncserviceinstall.md).
- A Jira service account that can browse the projects that hold your change requests. For Jira Cloud
  Assets lookups, the account also needs access to Assets.
- For Jira Cloud, an API token for the service account. For Jira Data Center, a personal access
  token (PAT).
- A JQL filter that selects your change requests, such as `project = CHG AND issuetype = Change`.
- The planned start and end fields, and the fields that name the affected devices, on your change
  issues.

:::tip
Create the service account and its token for the connector only, so you can revoke it without
affecting anyone else.
:::

## Install the Jira connector

**Step 1 –** Run the Sync Service installer. On the **Select Components** page, under **ITSM
Integration**, select **Atlassian Jira Cloud**. Select only one IT Service Management (ITSM) system.

**Step 2 –** Enter the Change Tracker Hub connection details. See
[Sync Service Installation](/docs/changetracker/integration/itsm/syncserviceinstall.md#change-tracker-hub-connection).

**Step 3 –** On the Jira connection page, enter:

| Field | Value |
| --- | --- |
| Jira Cloud site URL | The address of your site, for example `https://<your-site>.atlassian.net` |
| Jira account email | The email address of the service account |
| Jira API token | The API token for the service account |

**Step 4 –** On the changes page, enter:

| Field | Value |
| --- | --- |
| JQL filter selecting change issues | For example, `project = CHG` |
| Statuses which mean approved | Optional. A comma-separated list of status names. |
| Field naming the affected devices | Optional. The field name or ID, for example `labels`. |

**Step 5 –** On the change window page, enter the optional start and end field names, and select
the time zone for date-only fields.

**Step 6 –** Select **Test my Jira connection before proceeding**, and then click **Next**. Resolve
any error the test reports before you continue.

**Step 7 –** Complete the wizard. The service starts polling every 60 seconds.

:::note
The wizard configures Jira Cloud with email and API token authentication. For Jira Data Center,
bearer token authentication, Assets, and sub-task mode, install the connector and then edit the
configuration file as described in [Configure the connector](#configure-the-connector).
:::

### Silent installation

To script the installation, put a `defaults.json` file in the same folder as the installer. The
installer reads the file automatically and uses its values in place of the wizard defaults. The
`services` list selects the connector, and the entry named `jira` takes the following values.

```json
{
  "hub": {
    "url": "https://<hub-server>/api",
    "user": "<sync-service-user>",
    "password": "$CT_SYNC_PASSWORD"
  },
  "services": [
    {
      "name": "jira",
      "enabled": true,
      "url": "https://<your-site>.atlassian.net",
      "user": "<service-account-email>",
      "token": "$JIRA_API_TOKEN",
      "filter": "project = CHG",
      "approvedstatuses": "Approved,Implementing,Completed",
      "itemfields": "labels",
      "startfield": "Planned start",
      "endfield": "Planned end",
      "timezone": "America/Los_Angeles"
    }
  ]
}
```

A value that starts with `$` names an environment variable that the installer reads instead, so you
don't need to store secrets in the file. The installer stores the token encrypted in the
configuration file.

## Configure the connector

The connector stays idle until `jiraRestSyncProvider.baseUrl` has a value. To change any setting,
edit `Gen7SyncService.dll.config` in the Sync Service installation folder, and then restart the
**Gen7SyncService** Windows service.

By default, the folder is `C:\Program Files\NNT Change Tracker Suite\Gen7SyncService`.

:::note
When you upgrade the Sync Service, the installer keeps your existing configuration file. If you
upgrade from a version without the Jira connector, add the Jira keys to the file by hand.
:::

### Jira Data Center

**Step 1 –** In `Gen7SyncService.dll.config`, set `jiraRestSyncProvider.baseUrl` to the base
address of your Jira Data Center server.

**Step 2 –** Set `jiraRestSyncProvider.deploymentType` to `DataCenter`. The connector then uses the
REST API version 2 and offset paging. For Jira Cloud, the connector uses REST API version 3 and
token paging.

**Step 3 –** Set `jiraRestSyncProvider.authType` to `Bearer`, and set
`jiraRestSyncProvider.apiToken` to a personal access token. Leave `jiraRestSyncProvider.userName`
empty.

**Step 4 –** Restart the service.

### Configuration keys

Every key is optional except where noted. The service encrypts `jiraRestSyncProvider.apiToken` and
writes it back to the file under the key `E.jiraRestSyncProvider.apiToken`.

| Key | Notes |
| --- | --- |
| `jiraRestSyncProvider.baseUrl` | String. Required. The base address of the Jira site, for example `https://<your-site>.atlassian.net`. The connector stays idle while this key is empty. |
| `jiraRestSyncProvider.deploymentType` | `Cloud` or `DataCenter` (default: `Cloud`). |
| `jiraRestSyncProvider.authType` | `Basic` or `Bearer` (default: `Basic`). `Basic` sends the user name and API token. `Bearer` sends a personal access token. |
| `jiraRestSyncProvider.userName` | String. Required for `Basic`. The email address of the service account. |
| `jiraRestSyncProvider.apiToken` | String. Required. The API token (`Basic`) or personal access token (`Bearer`). |
| `jiraRestSyncProvider.origin` | String. Tags the Planned Changes the connector creates. Defaults to the connector's built-in value. |
| `jiraRestSyncProvider.assetsBaseUrl` | String (default: `https://api.atlassian.com/jsm/assets`). The base address of the Jira Cloud Assets API. |
| `jiraChangeRequestRestSyncAdapter.getIncrementalChangesFilter` | String. Required. The JQL that selects the change requests, for example `project = CHG AND issuetype = Change`. The connector adds the sub-task and update-time conditions and its own ordering, and removes any `ORDER BY` clause. While this key is empty, the connector syncs no issues and logs a warning. |
| `jiraChangeRequestRestSyncAdapter.approvedStatuses` | Comma-separated status names (default: `Approved,Awaiting implementation,Implementing,Peer review,Completed`). Names aren't case-sensitive. |
| `jiraChangeRequestRestSyncAdapter.plannedStartField` | A field name or ID. To give alternatives, separate them with `\|`; the connector uses the first that exists on the site. Default: `Planned start\|Change start date`. |
| `jiraChangeRequestRestSyncAdapter.plannedEndField` | A field name or ID, with `\|` alternatives. Default: `Planned end\|Change completion date`. |
| `jiraChangeRequestRestSyncAdapter.affectedItemFields` | Comma-separated field names or IDs that name the affected devices and groups. If empty, the connector links no devices or groups. |
| `jiraChangeRequestRestSyncAdapter.assetsNameAttribute` | String. The Assets attribute that holds the device or group name, for example `Hostname`. If empty, the connector uses the object label. |
| `jiraChangeRequestRestSyncAdapter.createPlannedChangePerSubtask` | Boolean (default: `false`). When `true`, each sub-task creates its own instance. |
| `jiraChangeRequestRestSyncAdapter.pageSize` | Integer (default: `50`, range 1–100). The number of issues requested per page. Jira Cloud allows at most 100. |
| `jiraChangeRequestRestSyncAdapter.overlapMinutes` | Integer (default: `5`). The number of minutes before the previous poll that each poll requests again, to tolerate clock differences between the Sync Service and Jira. |
| `jiraImportJob.intervalMilliseconds` | Integer (default: `60000`, equivalent to 60 seconds). The polling interval. |
| `jira.timeZone` | String (default: empty, equivalent to UTC). The time zone for date-only fields. Accepts an IANA identifier, a Windows identifier, or `Local`. |

If a field name matches more than one field on the Jira site, the connector uses the first match
and logs a warning that lists the field IDs. Use the field ID, such as `customfield_10050`, to
choose a specific field.

The Sync Service also reads the shared keys described in
[Sync Service Administration](/docs/changetracker/integration/itsm/syncserviceadmin.md#configuration-options).

### Example: Jira Service Management change workflow

The following settings select the changes in the `CHG` project, treat only Approved and
Implementing as approved, and link devices from the `Affected services` field.

```xml
<add key="jiraRestSyncProvider.baseUrl" value="https://example.atlassian.net"/>
<add key="jiraRestSyncProvider.userName" value="svc-changetracker@example.com"/>
<add key="jiraChangeRequestRestSyncAdapter.getIncrementalChangesFilter" value="project = CHG AND issuetype = Change"/>
<add key="jiraChangeRequestRestSyncAdapter.approvedStatuses" value="Approved,Implementing"/>
<add key="jiraChangeRequestRestSyncAdapter.affectedItemFields" value="Affected services"/>
<add key="jira.timeZone" value="America/New_York"/>
```

## Verify the integration

**Step 1 –** In Jira, create a change issue that matches your filter. Set its planned start and
end, and add a device name to the affected item field. Leave it in a status that isn't approved.

**Step 2 –** In Change Tracker, open **Planned Changes**. Within a polling interval, a disabled
Planned Change for the issue key appears, linked to the device.

**Step 3 –** Move the issue to an approved status. After the next poll, the same Planned Change is
enabled.

See [Planned Changes Tab](/docs/changetracker/admin/plannedchanges/plannedchanges.md) for details on
how Change Tracker matches change events against Planned Changes.

## Troubleshooting

Check the Sync Service log for entries from `JiraChangeRequestRestSyncAdapter` and `JiraImportJob`.

| Symptom | Cause and resolution |
| --- | --- |
| No Planned Changes appear | Check that `jiraRestSyncProvider.baseUrl` and `getIncrementalChangesFilter` have values, and that the JQL returns issues when you run it in Jira. |
| The service doesn't start the connector, or logs a missing token | The base address is set but `apiToken` is empty, or `userName` is empty with `Basic` authentication. |
| A log entry says none of the configured fields exist | The field name is wrong, or the service account can't see the field. Use the field ID, for example `customfield_10050`. |
| A Planned Change exists but stays disabled | The issue status isn't in `approvedStatuses`, or the issue has no planned start. |
| The window is hours earlier or later than planned | The field holds a date without a time. Set `jira.timeZone`. |
| The Planned Change has no devices | `affectedItemFields` is empty, or no value matches the name of a device or group in Change Tracker. |
| Sync Service can't log in to the Hub | The Hub certificate isn't trusted. Add the certificate thumbprint to the `thumbprints` section of the configuration file. |
