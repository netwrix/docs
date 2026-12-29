---
title: "Role Management"
description: "Learn which roles PolicyPak Cloud lets you assign to company admins, including Authentication Options Admin, Notification Admin, Join Token Manager, and Customer Admin Manager."
sidebar_position: 30
---

# Role Management

PolicyPak Cloud has four roles that you can assign to company admins. You can only assign or remove
a role that you hold yourself.

## View or change an admin's roles

1. In the **Company administrators** list, click **Edit** next to the admin.
2. Select the **Role Management** tab. Each role appears as a checkbox, and a selected checkbox means
   the admin holds that role.
   - **Notification options admin** and **Join Token Manager** always appear.
   - **Customer Admin Manager** appears only if you hold that role.
   - A checkbox is unavailable if you don't hold that role.
3. Select or clear a checkbox, and then click **Yes** to confirm the change.
4. If you assigned **Customer Admin Manager** or **Join Token Manager**, enter a two-factor
   authentication (2FA) code to confirm.

## Assign roles to a new admin

When you add a company admin with **Add company admin**, the **Role Membership** section of the dialog
lists **Authentication options admin**, **Notification Admin**, **Customer Admin Manager**, and
**Join Token Manager**. You can select only the roles you hold.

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
- **Customer Admin Manager**: Required to delete a company admin and, where data destruction is
  enabled, to use data destruction. When adding a company admin requires approval, only a Customer
  Admin Manager can create the request, and another Customer Admin Manager must approve it.

:::note
You can't delete the last company admin who holds the Notification & Logging Options Admin role or
the Join Token Manager role. Assign the role to another admin first.
:::
