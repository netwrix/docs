---
title: "Register in Microsoft Entra ID"
description: "Learn how to register GroupID in the Microsoft Entra Admin Center so it can access Microsoft Entra ID groups and users, including the required app and role."
sidebar_position: 10
---

# Register in Microsoft Entra ID

To use Microsoft Entra ID, formerly Azure Active Directory, identity provider, GroupID must first be
registered in Microsoft Entra Admin Center portal. The registration grants GroupID access to a
particular Microsoft Entra ID Directory and its data, such as Microsoft Entra ID groups and users.

GroupID requires:

- An application registered for GroupID in Microsoft Entra ID (with the Microsoft Graph API and
  Exchange API permissions).
- A Microsoft Entra ID Directory Role for the service account for the Microsoft Entra ID identity
  store.

    NOTE: See the
    [All Role](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/permissions-reference#all-role)
    section for
    [User Administrator](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/permissions-reference#user-administrator)
    and
    [Exchange Administrator](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/permissions-reference#exchange-administrator)
    role permissions in
    [Microsoft Entra built-in roles](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/permissions-reference#microsoft-entra-built-in-roles).

See Also

- [Registration and Permissions Assignment](/docs/directorymanager/11.0/configureentraid/register/appregister.md)
