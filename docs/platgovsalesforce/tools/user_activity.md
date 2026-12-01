---
title: "User Activity"
description: "Review 60 days of user login activity in Strongpoint for Salesforce and check whether a user is safe to deactivate."
sidebar_position: 100
---

# User Activity

The User Login Activity creates a comprehensive display of user activity for the past 60 days. It
can be run for all users or a selected user. Use the data to ensure continuity of roles
before deactivating a user.

The User Login Activity feature is available with the Intelligent Change Enablement and Enterprise
Compliance [licenses](/docs/platgovsalesforce/installingstrongpoint/features_by_license_type.md).

:::note
Run the scanners before you perform comparisons to ensure you have the latest data.
:::

Select **Tools** > **User Activity** from the Netwrix Dashboard page.

There is a collapsible menu pane available. Click the 🞂 arrow on the left to expand/collapse the
menu. Refer to [Package Usage](/docs/platgovsalesforce/tools/package_usage.md) for details on the Package Usage tool.

![User Activity tool](/images/platgovsalesforce/tools/user_activity.webp)

## User Login Activity

Displays key details for All users or a selected user:

- Default Case Setting
- Sole Email Alert Recipient
- Process Builder Owner
- Customer Portal Admin
- Is Account Owner
- Is Opportunity Owner
- Last Login Time
- Last Login Status
- Safe to Deactivate

## Activity Last 60 Days

Displays **Yes** or **No** for All users or a selected user. The display can be filtered by **Has
Activity**: **All**, **Yes**, or **No**.

## User Activity Last 60 Days Detail

1. Select a **User**.
2. Click **Export to Excel**. The **StrongpointUserActivityHistoryDetail (#).xlsx** file is saved to
   your default download directory.
