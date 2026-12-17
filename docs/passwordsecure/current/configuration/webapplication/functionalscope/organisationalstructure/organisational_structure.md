---
title: "Organisational structure module"
description: "Learn how the Password Secure Web Application organisational structure module manages users, the Active Directory connection, Radius, and predefined rights."
sidebar_position: 30
---

# Organisational structure module

The following functions are available in the **organisational structure module**:

- Adding/editing/deleting/authorizing users / organisational structures
- Notifications
- Drag & Drop
- Filter
- Quick view
- User settings
- User rights
- Changing passwords
- Print

:::note
The Web Application module organisational structure is based on the client module of the same
name. Both modules have a different scope and design but are almost identical to use.
:::

## AD connection in the Web Application

The Active Directory connection in the Web Application works similiar to the Client. In the chapter
[Active Directory link](/docs/passwordsecure/current/configuration/advancedview/clientmodule/organisationalstructure/directoryservices/activedirectorylink/active_directory_link.md)
you can find further information.

![Organisational structure WebClient](/images/passwordsecure/9.2/configuration/web_application/functional_scope/organisational_structure/installation_with_parameters_160-en.webp)

The Web Application offers the following functions:

- Import
- Manual synchronisation
- Manage profiles

###### Radius

You can reach the Radius server, if the import is in the Masterkey mode. The Radius server will be
provided in the Active Directory profile and will therefore deliver the possible authentication
methods in future. You will find further informations in the
[RADIUS authentication](/docs/passwordsecure/current/configuration/advancedview/clientmodule/organisationalstructure/directoryservices/activedirectorylink/radius_authentication.md)
chapter.

![installation_with_parameters_161](/images/passwordsecure/9.2/configuration/web_application/functional_scope/organisational_structure/installation_with_parameters_161.webp)

###### Predefining rights

To **predefine rights** in the Web Application, the procedure is the same as in the Client.
[Predefining rights](/docs/passwordsecure/current/configuration/advancedview/permissionconceptandprotective/predefiningrights/predefining_rights.md))

Go to the module organisational structure to choose the organisation unit for which the rights shall
be predefined. Then choose **Predefine rights** in the menu bar.

![installation_with_parameters_162](/images/passwordsecure/9.2/configuration/web_application/functional_scope/organisational_structure/installation_with_parameters_162.webp)

**Creating the first template group:** A modal window will appear after clicking on the icon for
adding a new template group (green arrow) in which a meaningful name for the template group should
be entered.

![installation_with_parameters_163](/images/passwordsecure/9.2/configuration/web_application/functional_scope/organisational_structure/installation_with_parameters_163.webp)

Now you can add the appropriate roles and users.

![installation_with_parameters_164](/images/passwordsecure/9.2/configuration/web_application/functional_scope/organisational_structure/installation_with_parameters_164.webp)

You can add users and roles in different ways:

- Add the appropriate roles and users at the toolbar under **Search and add**.
- Click the loupe to see all the users and roles.

![installation_with_parameters_165](/images/passwordsecure/9.2/configuration/web_application/functional_scope/organisational_structure/installation_with_parameters_165.webp)
