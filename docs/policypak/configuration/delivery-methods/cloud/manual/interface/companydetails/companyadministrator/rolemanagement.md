---
title: "Role Management"
description: "Learn which roles PolicyPak Cloud lets you assign to company admins, including Authentication Options Admin, Notification Admin, Join Token Manager, and Customer Admin Manager."
sidebar_position: 30
---

# Role Management

PolicyPak Cloud has four roles that you can assign to company admins. You can only assign or remove
a role that you hold yourself.

To view or change an existing admin's roles, open the admin in **Company Administrators** and select
the **Role Management** tab. The tab lists **Notification options admin** and **Join Token Manager**
for every admin. It lists **Customer Admin Manager** only when you hold that role. You can select a
role's checkbox only if you hold that role.

When you create a new company admin, you can choose the same roles, plus **Authentication options
admin**, in the **Role Membership** section of the new admin dialog.

When you assign the Authentication Options Admin, Customer Admin Manager, or Join Token Manager role,
PolicyPak Cloud asks you to confirm the change with a two-factor authentication (2FA) code.

## Available roles

- **Authentication Options Admin**: Can specify which 2FA options each admin may use and can unlock
  locked admin accounts. This role can also set customer-level portal policies as described in
  [Edit Customer-Level Portal Policies](/docs/policypak/configuration/delivery-methods/cloud/manual/interface/companydetails/editcustomerlevelportalpolicies.md).
  For example, it can force email-based or application-based 2FA for all admins, set the 2FA
  one-time password lifetime, and set the automatic log off on idle time.
- **Notification & Logging Options Admin** (shown as **Notification options admin** or
  **Notification Admin** in the portal): Can use the **Notifications Editor** and view admin logs.
  For more information, see
  [Edit Notification Configuration](/docs/policypak/configuration/delivery-methods/cloud/manual/interface/companydetails/editnotificationconfiguration.md).
- **Join Token Manager**: Can see and use every active join token for the company, and can edit the
  permissions of any join token. Admins without this role can only see join tokens they created,
  tokens they have been granted access to, and public tokens they haven't been restricted from.
  Only a token's creator or a Join Token Manager can change a token's permissions.
- **Customer Admin Manager**: Can create requests to add new company admins and approve or reject
  requests that other admins create. This role is also required to permanently delete a company
  admin and, where data destruction is enabled, to use data destruction.

:::note
You can't delete the last company admin who holds the Notification & Logging Options Admin role or
the Join Token Manager role. Assign the role to another admin first.
:::
