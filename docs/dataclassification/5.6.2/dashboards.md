---
title: "Operations and Health Dashboards"
description: "Review Netwrix Data Classification health using the Dashboard, exceptions, System Health traffic lights, and the Service Viewer."
sidebar_position: 130
---

# Operations and Health Dashboards

The Dashboard administration area provides a selection of tools to review application health.

## Dashboard view

The default screen shows a high-level overview of Netwrix Data Classification statistics, displaying
the last active times of each service (with inactive services shown in red). Select the "i" icon
next to each date to view the name of the active server as well as batch processing statistics. You
will also view the processing throughput.

The following statistics are available for each thread type:

- Processing Time—The weighted average time for each thread (total batch time / number of documents
  processed)
- Real Execution Time—The actual execution time of each thread (average of each threads run time)

Statistics shown on the Dashboard screen are cached and updated regularly by the Collector service.
If the values aren't being updated, ensure that the Collector service is running.

New content appears as awaiting collection and progresses to fully processed after it's classified.

Content that fails to process fully appears under the "Exceptions" section, with the following meanings:

- Collection Errors—Items that failed to process during collection (typically due to an error from
  the source system)
- Text Extraction Errors—Items that failed text extraction (either partially or fully)—this will
  typically mean that the full text for the affected documents will not be available
- Collection Exclusions—Items the system excluded based on the specified configuration (such as Sources → SharePoint → Exclusions)
- Files Skipped—File share items that have been ignored due to the "Files Included" or "Files
  Excluded" configuration (Sources → File)
- Deleted Automatically—Items the system detected as removed from the source system
- Deleted Manually—Items that end-users removed via the administration console

    ![dashboard_thumb_0_0](/images/dataclassification/5.6.2/dashboard_thumb_0_0.webp)

## System Health

The health service provides a traffic light-based reporting system. Color-coded traffic lights appear in the top menu bar when the system detects issues. The traffic lights provide a quick link to this
page to display more detailed information.

You will then see the list of reported issues, with the ability to view a detailed description of
the problem and suggested resolution steps.

You can also configure notifications of system issues and daily reports of outstanding system issues.

1. Click Dismiss at the bottom.

    ![health_config_notifications](/images/dataclassification/5.6.2/health_config_notifications.webp)

2. Select Only dismiss health notifications that are older than one week, if you don't want to be
   notified on outdated issues.
3. Select what you want to dismiss – warnings and all security notifications.

## Netwrix Data Classification Service Viewer

From the Netwrix Data Classification Service Viewer, you can view a live stream of the
current work being processed by the NDC services. As the services progress each document, the
display will change. Once all work is complete, "Idle..." will be displayed.

This functionality may not work in older browsers. In this case the "on-server" application Netwrix
Data Classification Service Viewer should be used.
