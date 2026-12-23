---
title: "eDiscovery"
description: "Create eDiscovery policies that scan data at rest on Windows, macOS, and Linux computers for PII, credit card numbers, and confidential files."
sidebar_position: 50
---


# eDiscovery

The eDiscovery module lets you create policies that scan data stored on protected Windows, macOS, and Linux computers. You can enforce your organization's data protection strategy and manage risks posed by accidental or intentional data leaks by discovering sensitive data at rest, such as:

- Personal Identifiable Information (PII)—social security numbers (SSN), driving license numbers, email addresses, passport numbers, phone numbers, addresses, and dates
- Financial and credit card information—credit card numbers for Visa, MasterCard, American Express, JCB, Discover Card, Diners Club, and bank account numbers
- Confidential files—sales and marketing reports, technical documents, accounting documents, and customer databases

The eDiscovery module provides the following key capabilities:

- **Policy-based scanning**—create up to 40 custom or predefined scan policies targeting specific content types, file types, and endpoints
- **Flexible scan scheduling**—run one-time, weekly, or monthly scans with configurable priorities and resource-aware constraints
- **User-initiated scans**—let end users start data-at-rest scans directly from endpoints
- **Bulk remediation**—select and remediate multiple discovered files in a single action, with support for encryption, decryption, and deletion
- **Contextual detection**—configure per-policy contextual detection rules for more targeted and accurate scanning
- **CrateDB log storage**—eDiscovery stores scan results in CrateDB for fast queries and horizontal scalability

## eDiscovery activation

The eDiscovery module requires separate licensing from Device Control and Content Aware Protection. You can activate and operate eDiscovery independently—a Device Control or CAP deployment isn't required.

To activate the module, navigate to **eDiscovery** and click **Enable**. If you haven't previously provided the Main Administrator's contact details, the console prompts you to enter them.

The activation page asks for **Company**, **Administrator**, **E-mail**, and **Phone**. All four are required. While a request is pending approval, or if the module can't be activated, the form is disabled and the page shows a message with the contact address.

:::tip Apply the Offline Activation Patch first
To activate this module, first apply the Offline Activation Patch that matches your server version. Servers on version 2611.0.1.x and later don't need the patch. You can get the patch from [Netwrix Endpoint Protector Support](https://www.netwrix.com/support.html).
:::

:::warning
The eDiscovery module requires a separate license. Contact your Netwrix representative or visit the Netwrix website to obtain an eDiscovery license.
:::

When the eDiscovery license expires, the console shows "The eDiscovery feature Licenses have expired. Policies for the relating OS cannot be changed and the Endpoint Protector Client is enforcing the last saved settings. Policies can be disabled but they cannot be edited until renewal." You can disable policies, but you can't edit them until you renew the license.

![eDiscovery Activation](activation.webp)

## Dashboard

The eDiscovery dashboard provides a quick overview of eDiscovery activity through graphics and charts. Dashboard metrics come from CrateDB and update daily.

The dashboard displays:

- Total scanned objects and discovered threats
- Scan activity trends
- Policy-level scan summaries

![eDiscovery Dashboard](dashboard.webp)

## Module sections

The eDiscovery module has the following sections:

| Section | Description |
|---------|-------------|
| **Policies and scans** | Create and manage scan policies, assign entities, and start or stop scans. See [eDiscovery policies and scans](edpolicies.md). |
| **Scan results and actions** | View scan results, inspect found items, and apply remediation actions. See [Scan results and actions](edscanresults.md). |
| **Scanning configuration** | Configure automatic scan schedules, user-initiated scan settings, and scan targets. See [Scanning configuration](edscanning.md). |

eDiscovery scan results are also accessible from the **Reports and Analysis** section. See [Reports and Analysis](/docs/endpointprotector/admin/reports.md) for more information on log exports and reporting.
