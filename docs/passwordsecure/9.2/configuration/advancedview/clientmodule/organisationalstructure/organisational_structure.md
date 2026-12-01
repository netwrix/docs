---
description: "Learn how to add organisational units, create roles, set permissions, and reset user passwords in the Netwrix Password Secure organisational structure module."
Title: "Organisational structure"
Description: "Organisational structure"
Sidebar_position: 40
---

# Organisational structure

## Organisational structures overview

The storage of passwords or documents always takes place according to the defined organisational
Structures. The module enables complex structures to be defined, which later form the basis for the
Systematic storage of data. It is often possible to define them on the basis of already existing
Organization diagrams for the company or department. It is also possible to use other criteria, such
As the function / activity performed, as the basis for creating hierarchies. It is always up to the
Customer themselves to decide which structure is most useful to the application.

![Organizational structure modul](/images/passwordsecure/9.2/configuration/advanced_view/clientmodule/organisationalstructures/organizational_structures_1-en.webp)

## Relevant rights

The following options are required for adding new organisational structures.

### User rights

- Can add new organisational units
- Display organisational structure module

## Module-specific ribbon functions

The operation of the ribbon differs fundamentally in a couple of aspects to how it works in other
Modules. The following section will focus on only those elements of the ribbon that differ. The
Remaining actions have already be explained for the password module.

![create new user/organisational unit](/images/passwordsecure/9.2/configuration/advanced_view/clientmodule/organisationalstructures/organizational_structures_2-en.webp)

- **New organisational unit/user**: New organisational units or new users can be added via the
  Ribbon, the keyboard shortcut "CTRL + N" or also the context menu that is accessed using the right
  Mouse button. Due to its complexity, there is a separate section for this function:
  [User management](/docs/passwordsecure/9.2/configuration/webapplication/functionalscope/organisationalstructure/user_management.md)
- **Drag & Drop**: If this option has been activated, you can move users or organisational
  Units in list view via drag & drop
- **Permissions**: The configuration of permissions within the organisational structure is important
  Both for the administration of the structure and also as the basis for the permissions in
  Accordance with
  [Inheritance from organisational structures](/docs/passwordsecure/9.2/configuration/advancedview/permissionconceptandprotective/automatedsettingofpermissions/inheritance_from_organizational.md).
  The benefits of
  [Predefining rights](/docs/passwordsecure/9.2/configuration/advancedview/permissionconceptandprotective/predefiningrights/predefining_rights.md) are
  Explained in a separate section.
- **Settings**: The settings can be configured for both users and also organisational units. More
  Information on [User settings](/docs/passwordsecure/9.2/configuration/advancedview/mainmenufc/usersettings/user_settings.md)…
- **Active Directory**: The connection to Active Directory is explained in a dedicated section
  [Active Directory link](/docs/passwordsecure/9.2/configuration/advancedview/clientmodule/organisationalstructure/directoryservices/activedirectorylink/active_directory_link.md)
- **Microsoft Entra ID**: The connection to Microsoft Entra ID is explained in a dedicated section
- **Multi Factor authentication**: Additional security during login is provided through positive
  Authentication based on another factor. More on this subject…
- **Reset password**: Administrators can reset the passwords with which users log in to Netwrix
  Password Secure to a defined value. This is only possible if the connection to Active
  Directory is configured
  Via[End-to-end encryption](/docs/passwordsecure/9.2/configuration/advancedview/clientmodule/organisationalstructure/directoryservices/activedirectorylink/end-to-end_encryption.md). In the
  Alternative [Masterkey mode](/docs/passwordsecure/9.2/configuration/advancedview/clientmodule/organisationalstructure/directoryservices/activedirectorylink/masterkey_mode.md), the
  Authentication is linked to the correct entry of the AD password.

:::note
To reset a user password, membership for the user is a prerequisite.
:::

The following example shows the configuration of a user where only the user themselves is a member.

![permission for user](/images/passwordsecure/9.2/configuration/advanced_view/clientmodule/organisationalstructures/organizational_structures_3-en.webp)

This configuration means that the user password can't be reset by administrators. The disadvantage
Is that if the password is lost there is no technical solution for "resetting" the password in the
System.

:::warning
It isn't recommended to configure the permissions so that only the user themselves has
Membership. No other interventions can be made if the password is then lost.
:::

## Adding local organisational units

Both users and also organisational units themselves can be added as usual via the ribbon
(alternatively via Ctrl + N or via the context menu). These processes are supported by various
Wizards. The following example shows the creation of a new organisational unit:

### Create organisational unit

![Add new organisational unit](/images/passwordsecure/9.2/configuration/advanced_view/clientmodule/organisationalstructures/organizational_structures_4-en.webp)

- **Allocated organisational unit**: If the new object is defined as a **main organisational unit**,
  It isn't allocated to an existing organisational unit
- **Rights template group**: If an already existing organisational unit was selected under
  "allocated organisational unit", you can select one of the existing rights template groups.

:::note
The organisational unit marked in list view will be used as a default. This applies to the
Fields "allocated organisational unit" and also "rights template".
:::

### Create role

![Create role](/images/passwordsecure/9.2/configuration/advanced_view/clientmodule/organisationalstructures/organizational_structures_5-en.webp)

When creating a new organisational unit, the second tab in the wizard lets you directly create
A new role. This role will not only be created but also given "read permission" to the newly created
Organisational unit.

### Configuring rights

![Configuring rights](/images/passwordsecure/9.2/configuration/advanced_view/clientmodule/organisationalstructures/organizational_structures_6-en.webp)

The third tab of the wizard lets you define the permissions for the newly created
Organisational unit. If an allocated organisational unit or a rights template group was defined in
The first tab, the new organisational unit will inherit its permissions. These permissions can be
Adapted if desired.

:::note
The **organisational structure** module is based on the Web Application module of the same
Name. Both modules have a different scope and design but are almost identical to use.
:::
