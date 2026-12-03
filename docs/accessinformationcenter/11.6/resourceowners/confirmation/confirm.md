---
title: "Confirm Ownership Wizard"
description: "Use the Confirm Ownership wizard in Access Information Center to request ownership confirmation, remove owners, and send confirmation emails for resources."
sidebar_position: 10
---

# Confirm Ownership Wizard

Click the **Request Confirmation** button in the Resource Owners interface to open the Confirm Ownership wizard for one or multiple resources.

![Confirm Ownership wizard showing 1.Select Owners page](/images/accessinformationcenter/11.6/resourceowners/wizard/selectowners_2.webp)

It contains one page:

-   1. Select Owners — Lists the current owners for each selected resource and confirmation status

See the [Request Ownership Confirmation](#request-ownership-confirmation) topic for additional
information.

## Request Ownership Confirmation

To request ownership confirmation:

**Step 1 –** In the Resource Owners interface, select the resource or resources you want and click
Request Confirmation. The Confirm Ownership wizard opens.

![Confirm Ownership wizard showing 1.Select Owners page](/images/accessinformationcenter/11.6/resourceowners/wizard/selectowners_2.webp)

**Step 2 –** On the Select Owners page, you can optionally remove owners you don't want or need
ownership confirmation from. Select those owners and click **Remove**. Those owners will not receive
the confirmation email. After the list is set as desired, click **Finish**. The Access Information
Center begins to send the confirmation email. The table provides the following information:

- Resource Name — The icon indicates the type of resource. The resource name includes its location,
  such as the UNC path for a file system resource, the URL for SharePoint resource, or Group name
  (e.g., [Domain]\[Group]).
- Owner Name — Name of the assigned owner
- Confirmed — Indicates whether the assigned owner has confirmed ownership of that resource.
  Tool-tips display when hovering over the icons indicating whether the resource ownership has been
  confirmed, declined, pending response, or that a confirmation has not been requested.

![Owners have been notified message](/images/accessinformationcenter/11.6/resourceowners/wizard/completed_3.webp)

**Step 3 –** The action status displays on the page. When the owner confirmation notification has
completed (100%), click Close. The Confirm Ownership wizard closes.

The selected owners receive an email from the Access Information Center asking if they are the owner
of the assigned resource. See the
[Owner Confirmation Request Email](/docs/accessinformationcenter/11.6/owneroverview/confirmationrequest.md)
topic for additional information.
