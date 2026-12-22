---
title: "Manual setting of permissions"
description: "Set permissions manually on existing records in Password Secure: add users and roles, grant Read, Write, and Authorize, and reuse permission templates."
sidebar_position: 10
---

# Manual setting of permissions

## Manual permission settings for records overview

In contrast to the
[Automated setting of permissions](/docs/passwordsecure/current/configuration/advancedview/permissionconceptandprotective/automatedsettingofpermissions/automated_setting_of_permissions.md), the
manual approach doesn't use any automatic processes. This method of setting permissions is thus
performed separately for every record – this process isn't as recommended for newly created data.
To work effectively in the long term, use the automatic setting of permissions. However, the manual setting of permissions is generally used when editing already existing
records.

## Adding additional users with permissions

In the previous section, it was clarified that permissions are granted either directly to the user
or to several users grouped in a role. With this knowledge, the permissions can be set manually. In
the [Passwords](/docs/passwordsecure/current/configuration/advancedview/clientmodule/passwords/passwords.md), there are three different ways to access
the permissions in the list view:

1. Icon in the ribbon
2. Context menu of a data record (right-click)
3. Icon at the right edge of the reading pane

![different ways to access the permissions](/images/passwordsecure/9.2/configuration/advanced_view/permissionconcept/manual_settings/manual-setting-of-permissions-1-en.webp)

:::note
The icon on the right of the reading pane shows the information whether the record is personal
or public. In case of personal data records, the user that is logged on is the only one who has
permissions.
:::

The author is created with all permissions for the record. As described in the
[Permission concept and protective mechanisms](/docs/passwordsecure/current/configuration/advancedview/permissionconceptandprotective/permission_concept_and_protective.md), you can now
add roles and users. 'Right click - Add' inside the userlist or use the ribbon "User and roles" to
add a user. The filter helps you to quickly find those users who should be granted permissions for
the record in just a few steps.

![add user and role](/images/passwordsecure/9.2/configuration/advanced_view/permissionconcept/manual_settings/manual-setting-of-permissions-2-en.webp)

The search [Filter](/docs/passwordsecure/current/configuration/advancedview/operationandsetup/filter/filter.md)opens in a separate tab and can be
configured as usual.

![seach filter](/images/passwordsecure/9.2/configuration/advanced_view/permissionconcept/manual_settings/manual-setting-of-permissions-3-en.webp)

**Multiple selection** is also enabled. It allows to add several users via the Windows standard
Ctrl/Shift + left mouse button.

## Set and remove permissions

By default, all added users or roles receive only the “Read” permission on the record. The “Read”
permission at the beginning is sufficient to view the fields of the data record and to use the
password. "Write" permission lets you edit a data record. **The permission “Authorize” is
necessary to authorize other users to the record**. This is also a requirement for
the[Seals](/docs/passwordsecure/current/configuration/advancedview/permissionconceptandprotective/protectivemechanisms/seals/seals.md).

![setting all permissions example](/images/passwordsecure/9.2/configuration/advanced_view/permissionconcept/manual_settings/manual-setting-of-permissions-4-en.webp)

## Transferring permissions

Right-click a user to copy and transfer permission configurations of users
or roles to others in the context menu. In this context, the use of permission templates is also
very practical. In the “Template” area of ​​the ribbon, you can save configured permissions,
including all users, and reuse them for other records.

![preset menu](/images/passwordsecure/9.2/configuration/advanced_view/permissionconcept/manual_settings/manual-setting-of-permissions-5-en.webp)

The transfer of permissions and their reuse can be an important building block to create and
maintain entitlement integrity. This method can't rule out misconfigurations, but it will minimize
the risk significantly. Of course, the correct configuration of these templates is a prerequisite.

## The add permission

The “add" permission holds a special position in the authorization concept. This permission controls
whether a user/role is permitted e.g. to create a new record within an organisational structure.
Consequently, this permission can only be set in the
[Organisational structure](/docs/passwordsecure/current/configuration/advancedview/clientmodule/organisationalstructure/organisational_structure.md).

## The owner permission

The "owner" permission can be set for a user. This permission is more of **a guarantee**. Once
assigned, there is no way to remove the user or role. This is only possible by the user or the role
itself, as well as by users with the permission “Is database administrator”.

![owner permission](/images/passwordsecure/9.2/configuration/advanced_view/permissionconcept/manual_settings/manual-setting-of-permissions-6-en.webp)

The owner permission prevents other users who have the “Authorize” permission from removing someone
with the owner permission from the record.

**CAUTION:** The owner permission doesn't protect a record from being deleted. Any user who has
deletion permission can delete the record.
