---
description: "Learn how Password Secure applications map record fields to website login fields, and how to create an application when data entry without one doesn't work."
Title: "Applications"
Description: "Applications"
Sidebar_position: 10
---

# Applications

## Applications overview

Data can be entered on many websites without further configuration. The website is scanned in order
To find data entry fields in which the user name and password can then be entered. No further steps
Are thus necessary. For websites where data can't be entered directly, you must create an
Application manually. These applications correspond to working guidelines that precisely define
Which information should be entered into which target field. The full script that describes the
Assignment is called an “**application**”.

![registration with and without application](/images/passwordsecure/9.2/configuration/browseradd-ons/applications/installation_with_parameters_142-en.webp)

The diagram starts with the user navigating to a website. The application server is then checked to
See whether a record has been saved for this website for which the registered user also
Has the required permissions. If this is the case, the information required for the login is sent to
The Browser Extension in encrypted form. The password is only decrypted in the add- on shortly
Before it is entered. There are two ways in which the information is entered: **Data entry without
Application** and **Data entry with application**.

Data entry without application

The data entry without application process is sufficient for most websites because the fields can be
Directly assigned (mapping). The system checks in the background whether a login mask has been found
For any websites visited. The URL is now used to check if there are any records in the linked
Websites that would fit the page. It is only necessary for the hostname including the domain suffix,
Such as .de or .com, to match. The data are then entered. In this case, the user name is transmitted
To the first user name field that can be found on the page. The password is also entered into the
First password field found on the page. If automatic login has been activated in the settings, this
Is also performed by clicking the login button.

#### Data entry with application

It isn't possible to automatically recognise the fields that must be filled on some websites. An
Application needs to be created in these cases. If more than two fields need to be transferred, it
Is also necessary to create an application. In this context, “application” means instructions that
Are used to enter information into the fields. It thus assigns fields in the record to the
Associated fields on the website. This mapping process only needs to be configured once. The
Applications is responsible for entering data in the fields on the website from then on. In the
Following example, the data entry process is performed from the client. This is also
Possible via [Browser Add-ons](/docs/passwordsecure/9.2/configuration/browseraddons/browser_add-ons.md). The procedure remains the same.

![installation_with_parameters_143](/images/passwordsecure/9.2/configuration/browseradd-ons/applications/installation_with_parameters_143.webp)

The URL is checked to see whether the record matches the web page. It is only necessary for the
Hostname including the domain suffix (“.de” or “.com”) to match.

## Creating applications

:::warning
The user right Can add new web applications is required to create applications
:::

If the login mask on a website can't be automatically completed, you must manually create
An application. To create an application, the desired website is first opened. The add-on is then
Started via the relevant icon. The menu item “Create application\* can be found here

![create application](/images/passwordsecure/9.2/configuration/browseradd-ons/applications/installation_with_parameters_144-en.webp)

A modal window now opens. The actual application is now created here.

![modal application window](/images/passwordsecure/9.2/configuration/browseradd-ons/applications/installation_with_parameters_145-en.webp)

The following options are available:

- **Advanced options** lets you define a delay separately for each field when entering the
  Data. This is sensible when the process of entering the data would otherwise not run smoothly on
  Sluggish websites.
- The **Move** setting lets you change the position of the modal window if it covers the login
  Window

To capture, click the first field to be filled on the website. It will be directly added to the
List in the modal window. For better identification, fields that belong together are marked in
Colour.

![choosed application field](/images/passwordsecure/9.2/configuration/browseradd-ons/applications/installation_with_parameters_146-en.webp)

The field type (e.g. INPUT) and the field label are displayed in the field itself. In addition, an
Action is proposed which fits the field type, such as e.g. entering the user name. The action can
Be adjusted if required. Once all fields have been captured, the system checks whether the
Actions are correct. Finally, the application can be saved.

![example for a application](/images/passwordsecure/9.2/configuration/browseradd-ons/applications/installation_with_parameters_147-en.webp)

The saved application is now available for the user and can be used via the add-on.
