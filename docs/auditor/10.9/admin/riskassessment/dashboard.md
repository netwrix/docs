---
title: "IT Risk Assessment Dashboard"
description: "Review IT risks by category in Netwrix Auditor, customize risk thresholds and indicators, and deliver assessment results by subscription or PDF export."
sidebar_position: 10
---

# IT Risk Assessment Dashboard

To access the Risk Assessment dashboard, click the corresponding tile in the main window.

You can add any elements (a dashboard, report, alert, risk, etc.) to the Auditor Home screen to
access them instantly. See the [Navigation](/docs/auditor/10.9/admin/navigation/overview.md) and
[Customize Home Screen](/docs/auditor/10.9/admin/navigation/customizehome.md) topics for additional information.

The IT risks are grouped into the following categories:

- Users and Computers
- Permissions
- Data
- Infrastructure

Within each category there are several key metrics identified by Netwrix industry experts who also
suggested formulas for calculating metrics values. Netwrix Auditor assesses risks against these metrics and displays them with the color indicators
in accordance with the level:

- High — red
- Medium — yellow
- Low — green

![dashboard_thumb_0_0](/images/auditor/10.9/admin/riskassessment/dashboard_thumb_0_0.webp)

After reviewing general risks assessment results in each category, you can view details
covered in the underlying report. To do so, double-click the selected metric or use the View Report
button.

## Customizing Metrics for Your Organization

Default threshold values for risk levels follow recommendations from
Netwrix industry experts, as described in the [How Risk Levels Are Estimated ](/docs/auditor/10.9/admin/riskassessment/levels.md) topic. You
can, however, customize them to reflect your organization's internal security policies and
standards. To customize the metrics:

**Step 1 –** In the dashboard pane, select the metric you need and in the **Actions** section on the
right click Modify thresholds.

**Step 2 –** In the displayed dialog, specify new threshold values for risk levels.

**Step 3 –** Click OK to save the settings and close the dialog.

![modify_thresholds_thumb_0_0](/images/auditor/10.9/admin/riskassessment/modify_thresholds_thumb_0_0.webp)

Also, for several metrics the Customize risk indicators command is available.

| For metric...                                   | Use Customize risk indicators command to...                                                                                                          |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| File and folder names containing sensitive data | Edit the list of words you consider to be indicators of sensitive content if detected in the file or folder name.                                    |
| Potentially harmful files on file shares        | Edit the list of extensions you consider to be indicators of potentially harmful files detected in the file share.                                   |
| Servers with inappropriate operating systems    | Edit the whitelist of permitted OS versions. Any other OS version will be considered a risk factor.                                                  |
| Servers with unauthorized antivirus software    | Edit the whitelist of permitted antivirus tools. Any other antivirus will be considered a risk factor.                                               |
| Administrative group membership sprawl          | Edit the whitelist of permitted accounts that can be the members of local administrative groups. Any other account will be considered a risk factor. |
| Inactive user accounts (hybrid + on-premises)   | Edit the number of days without a logon after which an enabled on-premises or hybrid user account is considered inactive.                            |
| Inactive user accounts (hybrid + cloud)         | Edit the number of days without a logon after which an enabled cloud-only or hybrid user account is considered inactive.                             |
| Inactive computer accounts                      | Edit the number of days without a logon after which an enabled computer account is considered inactive.                                              |

**Note:** Special characters such as %, *, and ? aren't interpreted as wildcards in risk indicator customization and are treated as literal characters. The only exception is the domain portion of
domain\account entries in Administrative group membership sprawl, where you can use % to represent any domain. In all other cases (for example, account names, file names, operating system names, and antivirus names),
values must be entered explicitly and aren't matched using wildcard patterns.

Netwrix Auditor applies new settings and refreshes risk level thresholds after the next data
collection session.

## Delivering Assessment Results as a File

You can create a subscription to periodically receive IT risk assessment results by email or using a
file share. For that, in the dashboard window click Subscribe and configure the necessary settings.
See the [Create Subscriptions](/docs/auditor/10.9/admin/subscriptions/create.md) topic for additional information.

You can also save current results to a PDF file by using the Export button in the dashboard window.
