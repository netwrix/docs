---
title: "Permissions Report"
description: "Use the Access Information Center Permissions report to see trustees with access to a SharePoint site, list, library, or folder, plus their roles and rights."
sidebar_position: 40
---

# Permissions Report

The Permissions report at the site collection, site, list, library, and folder levels provides a
list of trustees with permissions for the selected resource. This report includes a table with
trustee access levels Compared to Parent.

![Permissions report at the site collection, site, list, library, and folder levels](/images/accessinformationcenter/12.0/resourceaudit/sharepoint/sitecollections/sitepermissions.webp)

This report includes the following columns:

- Trustee Name – Owner of the trustee account
- Trustee Account:

    - On-premises farm – Active Directory account associated with the trustee
    - Online instance – Entra ID account associated with the trustee

- Department – Department to which the trustee account belongs
- Title – Trustee’s title as read from Active Directory for on-premise farms or Entra ID for online
  instances
- Mail – Trustee’s email account as read from Active Directory for on-premise farms or Entra ID for
  online instances
- EmployeeId – Corporate ID for the employee as read from Active Directory for on-premise farms or
  Entra ID for online instances
- Description – Description of the trustee object as read from Active Directory for on-premise farms
  or Entra ID for online instances
- DistinguishedName – Distinguished name for the trustee account
- ObjectSid – Security ID of the object
- Disabled – True or False if trustee account is disabled
- Deleted – True or False if trustee account is deleted
- Stale – True or False if trustee account is stale (according to the length of inactive time used
  by the Access Analyzer data collection and analysis configuration to identify stale accounts)
- Type – Direct or Inherited type of permission
- Roles – Role name for the SharePoint permission level. For additional detail on what permissions
  each Role grants, see the Permission Mask column in the
  [Site Collection Roles Report](/docs/accessinformationcenter/12.0/resource-audit/sharepoint/sitecollections/sitecollectionroles.md).

The following rights are a normalized representation of the SharePoint permission levels (SharePoint
Roles) granted to the trustee:

- Read – Right to view/read SharePoint resources
- Write – Right to add or modify SharePoint resources
- Delete – Right to delete SharePoint resources
- Manage – Equivalent to full control over SharePoint resources

If the selected trustee in the top section of the report is a group, the Group Membership pane
displays the group membership, including nested groups.

One table displays Compared to Parent permissions for the selected trustee.
It shows information on explicit permissions granted for the selected resource.

![Compared to Parent table](/images/accessinformationcenter/12.0/resourceaudit/sharepoint/sitecollections/sitepermissionstable.webp)

This table is blank unless an **Explicit Permissions** icon is attached to the resource in the
Resources pane. See the [Resources Pane](/docs/accessinformationcenter/12.0/resource-audit/navigate/resource.md#resources-pane) topic for
additional information. This table is comprised of the same columns as the primary report, with the
exception that it doesn't have the **Roles** column.
