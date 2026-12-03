---
title: "Ownership Confirmation"
description: "Learn what the Access Information Center Status icons mean for resource ownership: No Status, Waiting, Confirmed, and Declined."
sidebar_position: 30
---

# Ownership Confirmation

The reason for assigning owners to resources is to enable business data owners to manage access to
those resources without requiring IT Administrative privileges. In order for this to work, the
assigned owner needs to claim that ownership responsibility. Resources that don't have confirmed
owners will not be properly managed.

:::note
This requires the Notification settings to be configured for the Access Information
Center. See the [Notifications Page](/docs/accessinformationcenter/12.0/admin/configuration/notifications.md) topic for additional
information.
:::


![Status Column in Resource Owners interface](/images/accessinformationcenter/12.0/resourceowners/ownershipconfirmation.webp)

The table in the Resource Owners interface includes a Status column. The following icons appear in
this column to indicate confirmation status:

| Icon                                                                                                                                                                  | Meaning   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ![Yellow circle with white question mark](/images/accessinformationcenter/12.0/resourceowners/statusnostatus.webp) | No Status | Indicates ownership confirmation has not been requested, and there is no ownership status at this time The exception is if ownership was automatically confirmed with the [Import Owners Wizard](/docs/accessinformationcenter/12.0/resourceowners/interface/import.md).                                                                                                                                                                                                                                |
| ![Blue circle with white clock face](/images/accessinformationcenter/12.0/resourceowners/statuswaiting.webp)       | Waiting   | Indicates a request for confirmation has been sent, and you are waiting for a response from the assigned owner. Hover over the icon to view the date timestamp of the request.                                                                                                                                                                                                                                                                     |
| ![Green circle with white checkmark](/images/accessinformationcenter/12.0/resourceowners/statusconfirmed.webp)     | Confirmed | Indicates the assigned owner confirmed ownership of the resource. Hover over the icon to view the date timestamp of the confirmation.                                                                                                                                                                                                                                                                                                              |
| ![Red circle with white X](/images/accessinformationcenter/12.0/resourceowners/statusdeclined.webp)                | Declined  | Indicates the assigned owner declined ownership of the resource. These individuals would have been asked to suggest an alternative owner. Check the Notes for the resource to view this information. Hover over the icon to view the date timestamp of the decline. _Remember,_ a resource with declined ownership needs to be updated to assign a new owner. See the [Update Resource Wizard](/docs/accessinformationcenter/12.0/resourceowners/interface/update.md) topic for additional information. |

If multiple owners have been assigned, there is a choice for which assigned owners should receive
the confirmation. If multiple owners were sent the request, the column remains as a waiting symbol
until the assigned Primary owner replies.

See the [Confirm Ownership Wizard](/docs/accessinformationcenter/12.0/resourceowners/confirmation/confirm.md) topic for additional information.
