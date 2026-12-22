---
title: "Scan results and actions"
description: "View eDiscovery scan results, inspect found items, and apply remediation actions"
sidebar_position: 53
---


# Scan results and actions

After an eDiscovery scan runs, the results are available in **eDiscovery** > **Scan Results and Actions**. This section lets you view discovered items, inspect detection details, and apply remediation actions to individual files or in bulk.

## View scan results

The scan results page displays one file per row. The columns are **Event**, **Discovered At**, **Computer**, **Source**, **File Size**, **File Name**, **Current State**, **Last Action**, **Action Status**, **Severity**, **Server Time**, **Last Error**, and **Actions**. **Current State** is **Reported**, **Encrypted**, **Decrypted**, or **Deleted**.

You can expand each row to view detailed detection information, including:

- The specific policy that matched
- The content type that was detected
- The individual matched items and their count

### Filter and sort results

Use the filters at the top of the page to narrow the results by:

- **Computer Name**
- **Policy Name**
- **Matched Type**
- **Matched Item**
- **Item Type**
- **Path**
- **Current State**
- **Last Action**
- **Action Status**—**Pending**, **Sent**, **Completed**, or **Failed**
- **Event**
- **Severity**
- **Server Time** (From and To)
- **Discovered At** (From and To)

The **Computer Name**, **Policy Name**, **Path**, **Matched Type**, and **Matched Item** filters match part of the text.

Click any column header to sort the results. You can also configure the number of records displayed per page.

### Display settings

Configure the following display settings in **Device Control** > **Global Settings** > **Display Settings** to manage large result sets:

- **No. of records per report page**—select 10, 25, 50, 100, 500, or All. The default is 10.
- **Maximum no. of records returned in a report search**—select 50, 200, 500, 1000, 5000, or 10000. The default is 200. **Select all entries** applies an action to at most this many rows.

Use these settings to ensure fast page loading on servers with large scan volumes.

:::note
While **Show old logs structure** is on in **System Configuration** > **System Settings**, the page has an extra **Legacy Scan Results** tab.
:::

## Inspect found items

You can navigate directly from a policy scan to its filtered results:

1. Navigate to **eDiscovery** > **Policies and Scans**.
2. In the eDiscovery Scans table, select a computer entry.
3. Click **Inspect found items**.

This opens the Scan Results and Actions page filtered by the computer name. The filter matches part of the name, so computers with similar names, such as WS-1 and WS-10, can both appear. The results include earlier scans of that computer.

## Apply remediation actions

You can apply remediation actions to individual files or to multiple files at once.

### Single-file remediation

To remediate a single file:

1. In the scan results list, locate the file you want to remediate.
2. Select the remediation action from the action menu.

### Bulk remediation

To remediate multiple files at once:

1. Select the checkboxes next to the files you want to remediate.
2. Click **Choose action** at the top of the results list.
3. Select the remediation action to apply.

The following remediation actions are available:

| Action | Description | Applicable to |
|--------|-------------|---------------|
| **Encrypt on Target** | Encrypts the file on the endpoint | Reported or Decrypted files |
| **Decrypt on Target** | Decrypts a previously encrypted file | Encrypted files, or files whose Matched Type is EPP_encrypted files |
| **Delete on Target** | Deletes the file from the endpoint | Reported or Decrypted files |
| **Delete Items** | Permanently removes the selected log entries from the database. It doesn't change the files on the endpoints. You can't undo this action. | Any status. Available only in the bulk action menu |

If some selected files aren't eligible, the console asks: "The selected action cannot be applied to some selected files due to compatibility issues (e.g. decrypting unencrypted files). The action will be sent to N compatible file(s). Continue?" For **Encrypt on Target** and **Delete on Target**, it also asks you to confirm that the action could have undesired effects on the selected computers.

**Encrypt on Target** adds the suffix `.epp_encrypted` to the file name. **Decrypt on Target** restores the original name.

### Remediation status tracking

After you apply a remediation action, the status of each affected file progresses through the following states:

1. **Pending**—the action has been queued and is waiting to be sent to the endpoint
2. **Sent**—the action has been sent to the EPP Client
3. **Completed**—the EPP Client successfully performed the action
4. **Failed**—the EPP Client couldn't perform the action

The scan results page refreshes after applying an action to reflect the updated status. Depending on the applied filters, some remediated items might no longer appear in the filtered view.

The **Action Status** column can also show **Enqueue Failed** and **Hash Reset Failed**. Check the **Last Error** column for details when an action fails.

## Export eDiscovery logs

eDiscovery scan results are included in the **Reports and Analysis** > **Export Logs** section alongside Device Control and Content Aware Protection exports. You can export eDiscovery logs as CSV files with automatic ZIP archiving.

The export supports:

- Filters: **Date/Time (Server)** From and To, **Event**, **Computer**, **Policy Name**, **File Name**, **Item Type**, **Matched Item**, **Matched Type**, and **Severity**
- A new CSV file after the number of rows set in **Maximum number of rows for CSV export (Million)** in **System Settings** (1,000,000 by default, up to 3 million)
- Automatic splitting into multiple archive files for large exports

## Admin roles

Access to the eDiscovery Scan Results and Actions section is controlled by admin roles. Administrators with restricted roles see only the sections their assigned role permits. The following eDiscovery-specific roles are available:

- eDiscovery Policies and Scans
- Scan Results and Actions
