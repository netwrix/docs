---
title: "Confirm Ownership Wizard"
description: "Use the Confirm Ownership wizard in Auditor to request ownership confirmation, remove owners from the list, and send confirmation emails for selected resources."
sidebar_position: 10
---

# Confirm Ownership Wizard

The Confirm Ownership wizard is opened with the **Request Confirmation** button in the Resource
Owners interface. It can be opened for one or multiple resources.

![Confirm Ownership wizard showing 1.Select Owners page](/images/auditor/10.7/access/reviews/resourceowners/wizard/selectowners_2.webp)

It contains one page:

-   1. Select Owners — Lists the current owners for each selected resource and confirmation status

## Request Ownership Confirmation

To request ownership confirmation:

**Step 1 –** In the Resource Owners interface, select the resource or resources you want to request confirmation for and click
Request Confirmation. The Confirm Ownership wizard opens.

![Confirm Ownership wizard showing 1.Select Owners page](/images/auditor/10.7/access/reviews/resourceowners/wizard/selectowners_2.webp)

**Step 2 –** On the Select Owners page, you can optionally remove owners you don't want or need
ownership confirmation from. Select those owners and click **Remove**. Those owners will not receive
the confirmation email. When the list is set as you want, click **Finish**. The Access Reviews
application begins to send the confirmation email. The table provides the following information:

- Resource Name — The icon indicates the type of resource. The resource name includes its location,
  such as the UNC path for a file system resource, the URL for SharePoint resource, or Group name
  (e.g., [Domain]\[Group]).
- Owner Name — Name of the assigned owner
- Confirmed — Indicates whether the assigned owner has confirmed ownership of that resource.
  Tool-tips display when hovering over the icons indicating whether the resource ownership has been
  confirmed, declined, pending response, or that a confirmation has not been requested.

![selectownerstaskcompleted](/images/auditor/10.7/access/reviews/resourceowners/wizard/selectownerstaskcompleted.webp)

**Step 3 –** The action status displays on the page. When the owner confirmation notification has
completed (100%), click Close. The Confirm Ownership wizard closes.

The selected owners receive an email from the Access Reviews application asking if they are the
owner of the assigned resource. See the
[Ownership Confirmation Request Email](/docs/auditor/10.8/accessreviews/owneroverview/confirmationrequest.md) topic for additional
information.
