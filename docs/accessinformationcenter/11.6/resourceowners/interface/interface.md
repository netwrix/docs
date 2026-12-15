---
title: "Resource Owners Interface"
description: "Use the Resource Owners interface in Access Information Center to add, import, update, and remove resources, request ownership confirmation, and edit notes."
sidebar_position: 10
---

# Resource Owners Interface

Click the **Resource Owners** button on the Access Information Center Home page to open the Resource Owners interface, where Ownership Administrators perform many operations around assigning and managing ownership.

![Resource Owners Interface in Netwrix Access Information Center](/images/accessinformationcenter/11.6/resourceowners/interface.webp)

The information displayed in the table includes:

- Resource Name – The icon indicates the type of resource. The resource name includes its location,
  such as the UNC path for a file system resource, the URL for SharePoint resource, or Group name
  (e.g., [Domain]\[Group]). The hyperlink will open the Resource Audit interface or Group Audit
  interface directly to the selected resource. See the
  [Audit Interfaces](/docs/accessinformationcenter/11.6/resourceaudit/navigate/overview.md)
  topic for additional information on available reports.
- Description – Description or explanation of the resource as supplied by either the Ownership
  Administrator or the assigned owner See the [Notes & Descriptions](#notes--descriptions) topic for
  additional information.
- Owner Name – Name of the assigned owner. If there are several owners of a resource, the list is
  comma-separated.
- Status – Indicates whether the assigned owner has confirmed ownership of that resource.
  Hover over the icons to display tool-tips indicating whether the resource ownership has been
  confirmed, declined, pending response, or that a confirmation has not been requested. The tool-tip
  also displays the date timestamp for when confirmation was received. See the
  [Ownership Confirmation](/docs/accessinformationcenter/11.6/resourceowners/confirmation/confirmation.md)
  topic for additional information.
- Notes – Icon indicates a Note has been added. Click the icon to read the attached notes.
  Notes can be added by Ownership Administrators or populated with alternative owners by individuals
  who declined ownership. See the
  [Edit Notes Window](/docs/accessinformationcenter/11.6/admin/navigate/editnotes.md) and
  the [Notes & Descriptions](#notes--descriptions) topic for additional information.
- Access Groups – Indicates whether access groups have been assigned to this resource. When
  the resource is a group, the Access Groups column is automatically checked, since the group itself
  is considered an access group. To manage File System or SharePoint resources through the AIC, configure access groups for those resources in the target environment.
  An access group provides one of the following access levels to a specific resource: Read, Modify,
  or Full Control. Access groups are required to enable the owner ad hoc changes, to enable the
  Access Information Center to automatically commit approved changes requested during entitlement
  reviews, to enable the Self-Service Access Requests workflow, and for publishing resources to IAM.
  See the
  [Access Groups](/docs/accessinformationcenter/11.6/resourceowners/accessgroups.md)
  topic for additional information.
- Access Requests – Indicates whether the Self-Service Access Requests workflow has been
  enabled for the resource. See the
  [Access Requests Overview](/docs/accessinformationcenter/11.6/accessrequests/overview.md)
  topic for additional information.
- Owner Updates – Indicates whether ad hoc changes feature has been enabled for the resource
- Last Reviewed – Date timestamp when the last review took place for the resource. The hyperlink
  will open the Manage Reviews interface to that resource. See the
  [Manage Reviews Page](/docs/accessinformationcenter/11.6/resourcereviews/interface/interface.md#manage-reviews-page)
  topic for additional information.
- Active Review – Indicates whether there is a pending review

The table data grid functions the same way as other table grids. See the
[Data Grid Features](/docs/accessinformationcenter/11.6/admin/navigate/datagrid.md) topic
for additional information.

The buttons at the bottom let you conduct the following actions:

![Action buttons in the Resource Owners Interface](/images/accessinformationcenter/11.6/resourceowners/interfacebuttons.webp)

| Button               | Function                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Add                  | Launches the Add new resource wizard to add a new resource to the list. You can add one resource at a time, assign a reviewer, and optionally assign access groups. See the [Add New Resource Wizard](/docs/accessinformationcenter/11.6/resourceowners/interface/add.md) topic for additional information.                                                                                                                          |
| Import               | Opens the Import Owners window to perform a bulk import of resources and assigned owners from a CSV file. See the [Import Owners Wizard](/docs/accessinformationcenter/11.6/resourceowners/interface/import.md) topic for additional information.                                                                                                                                                                                               |
| Update               | Launches the Update resource wizard for the selected resource. You can make changes to the assigned owners, enable Access Requests, enable owner ad hoc changes, and change or assign access groups. See the [Update Resource Wizard](/docs/accessinformationcenter/11.6/resourceowners/interface/update.md) topic for additional information.                                                                              |
| Remove               | Opens the Confirm removal window to removes the selected resource from being managed through the application. _Remember,_ only resources with an assigned owner will be visible in the table. Removing a resource from this table doesn't delete the resource from the application database. See the [Confirm Removal Window](/docs/accessinformationcenter/11.6/resourceowners/interface/confirmremoval.md) topic for additional information. |
| Request Confirmation | Opens the Confirm Ownership wizard. Sends an email to the assigned owners for the selected resource requesting ownership confirmation. See the [Confirm Ownership Wizard](/docs/accessinformationcenter/11.6/resourceowners/confirmation/confirm.md) topic for additional information.                                                                                                                                                           |
| Edit Notes           | Opens the Edit Notes window for the selected resource and allows free-text editing of the notes. See the [Edit Notes Window](/docs/accessinformationcenter/11.6/admin/navigate/editnotes.md) topic for additional information.                                                                                                                                                                                                                                        |
| Resource Audit       | Opens the Resource Audit interface for the selected resource. See the [Resource Audit Overview](/docs/accessinformationcenter/11.6/resourceaudit/overview.md) topic for additional information.                                                                                                                                                                                                                                              |

## Notes & Descriptions

A note entered by an Ownership Administrator in the Resource Owners interface is only visible to
those with access to this interface. This note can also be populated with alternative owners
suggested by an individual who declined ownership.

A note entered by an owner on the fourth page of the Change Resource Access wizard is recorded with
the change record and, if selected, included in the notification to the user about their change in
access.

A resource description can be supplied by either the Ownership Administrator or the assigned owner,
and is visible during Resource Review creation. It is visible to the owner in the Owner portal, and
it is to an Access Requester in the Your Access portal.
