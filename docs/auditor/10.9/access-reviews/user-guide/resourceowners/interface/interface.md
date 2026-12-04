---
title: "Resource Owners Interface"
description: "Use the Resource Owners interface in Auditor to view owner names, status, and notes, and to add, update, or remove resources and request ownership confirmation."
sidebar_position: 10
---

# Resource Owners Interface

The Resource Owners interface opened by the Resource Owners tab is where Ownership Administrators
perform many operations around assigning and managing ownership.

![Resource Owners Tab in Netwrix Access Information Center](/images/threatprevention/7.5/reportingmodule/interface.webp)

The information displayed in the table includes:

- Resource Name – The icon indicates the type of resource. The resource name includes its location,
  such as the UNC path for a file system resource, the URL for SharePoint resource, or Group name
  (e.g., [Domain]\[Group]).
- Description – Description or explanation of the resource as supplied by either the Ownership
  Administrator or the assigned owner. See the Notes & Descriptions topic for additional
  information.
- Owner Name – Name of the assigned owner. If there are several owners of a resource, the list is
  comma-separated.
- Status – Indicates whether the assigned owner has confirmed ownership of that resource.
  Tool-tips display when hovering over the icons indicating whether the resource ownership has been
  confirmed, declined, pending response, or that a confirmation has not been requested. See the
  [Ownership Confirmation](/docs/auditor/10.9/access-reviews/user-guide/resourceowners/confirmation/confirmation.md) topic for additional information.
- Notes – Icon indicates a Note has been added. Click the icon to read the attached notes.
  Notes can be added by Ownership Administrators or populated with alternative owners by individuals
  who declined ownership. See the [Edit Notes Window](/docs/auditor/10.9/access-reviews/admin/navigate/editnotes.md) and the Notes &
  Descriptions topics for additional information.
- Last Reviewed – Date timestamp when the last review took place for the resource. The hyperlink
  will open the Entitlement Reviews interface to that Review Details page displaying the historical
  review instance. See the
  [Review Details Page](/docs/auditor/10.9/access-reviews/admin/entitlementreviews/interface/interface.md#review-details-page) topic for additional
  information.
- Active Review – Indicates whether there is a pending review. The hyperlink will open the
  Entitlement Reviews interface to that Review Details page displaying the active review instance.
  See the [Review Details Page](/docs/auditor/10.9/access-reviews/admin/entitlementreviews/interface/interface.md#review-details-page) topic for
  additional information.

The table data grid functions the same way as other table grids. See the
[Data Grid Features](/docs/auditor/10.9/access-reviews/admin/navigate/datagrid.md) topic for additional information.

Use the buttons at the bottom to conduct the following actions:

![Action buttons in the Resource Owners Interface](/images/auditor/10.7/access/reviews/resourceowners/interfacebuttons.webp)

| Button               | Function                                                                                                                                                                                                                                                                                                                                                                                   |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Add                  | Launches the Add new resource wizard to add a new resource to the list. Use this wizard to add one resource at a time and assign an owner. See the [Add New Resource Wizard](/docs/auditor/10.9/access-reviews/user-guide/resourceowners/interface/add.md) topic for additional information.                                                                                                                                                              |
| Update               | Launches the Update resource wizard for the selected resource. Use this wizard to change the assigned owners or add or edit the resource description. See the [Update Resource Wizard](/docs/auditor/10.9/access-reviews/user-guide/resourceowners/interface/update.md) topic for additional information.                                                                                                                                           |
| Remove               | Opens the Confirm removal window to remove the selected resource from being managed through the application. _Remember,_ only resources with an assigned owner will be visible in the table. Removing a resource from this table doesn't delete the resource from the application database. See the [Confirm Removal Window](/docs/auditor/10.9/access-reviews/user-guide/resourceowners/interface/confirmremoval.md) topic for additional information. |
| Request Confirmation | Opens the Confirm Ownership wizard. Sends an email to the assigned owners for the selected resource requesting ownership confirmation. See the[Confirm Ownership Wizard](/docs/auditor/10.9/access-reviews/user-guide/resourceowners/confirmation/confirm.md) topic for additional information.                                                                                                                                                            |
| Edit Notes           | Opens the Edit Notes window for the selected resource and allows free-text editing of the notes. See the [Edit Notes Window](/docs/auditor/10.9/access-reviews/admin/navigate/editnotes.md) topic for additional information.                                                                                                                                                                                                 |

## Notes & Descriptions

A note entered by an Ownership Administrator in the Resource Owners interface is only visible to
those with access to this interface. This note can also be populated with alternative owners
suggested by an individual who declined ownership.

A resource description can be supplied by either the Ownership Administrator or the assigned owner,
and is visible during Resource Review creation.
