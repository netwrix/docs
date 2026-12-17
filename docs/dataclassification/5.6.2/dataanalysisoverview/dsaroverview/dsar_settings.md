---
title: "DSAR Settings"
description: "Configure Netwrix Data Classification DSAR settings, including batch start time, output location, and email notification group, and run queued searches now."
sidebar_position: 20
---

# DSAR Settings

This section describes Netwrix Data Classification configuration required to run Data Subject Access
Requests (DSAR).

**NOTE:** Only users with 'Super User' permissions can configure DSAR.
[See DSAR Roles for more information.](/docs/dataclassification/5.6.2/dataanalysisoverview/dsaroverview/dsar_roles.md)

1. In administrative web console , navigate to Data Analysis → DSAR.
2. Locate the Settings tab.
3. Configure DSAR as follows:

    | Option                   | Description                                                                                                                                                                                                                                                                                                                                                                                                           |
    | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
    | Batch Start Time         | Review and modify batch run schedule to optimize the timing for your environment. **NOTE:** This setting affects the batches of all users; there is one batch-run per instance of the DSAR tool. By default, the DSAR batch will only automatically run once a day; to force another batch run within a 24 hour period, use the **Run now** button, as described later in this topic.                              |
    | Output Location          | Specify a desired file share to export results of DSAR searches. Items are grouped by Case ID. **NOTE:** Each instance of the DSAR tool has one output location. Changing the Output Location setting doesn't move existing files.                                          |
    | Email Notification Group | Specify an email group to send notifications to. Click + to create a new group or select existing one. In the Add dialog, configure Email group as follows: - Group Name – provide a name for the new group. - Email Addresses – select as many addresses as needed. The email group must contain at least one email address. - Email Server – select the email server. See Email Configuration for more information. |

## Run now

A Super User's schedule determines when the system runs all search requests. If you have one or more pending searches and want to run them immediately, use the Run now option.

**NOTE:** This option is only available when there are queued requests and a search isn't
in progress to prevent conflicting processes.

To run queued search requests immediately

1. In administrative web console, navigate to Data Analysis → DSAR.
2. Click Run now under System Configuration.
3. Confirm that you want to run all requests immediately.

**NOTE:** When forcing a search request run, consider that this operation may lead to performance
degrading.

See also:

- [DSAR Roles](/docs/dataclassification/5.6.2/dataanalysisoverview/dsaroverview/dsar_roles.md)
- [Create Search Requests](/docs/dataclassification/5.6.2/dataanalysisoverview/dsaroverview/run_searches.md)
