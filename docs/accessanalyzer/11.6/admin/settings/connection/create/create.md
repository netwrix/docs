---
title: "Create a Connection Profile"
description: "Create a Connection Profile"
sidebar_position: 10
---

# Create a Connection Profile

To create a Connection Profile:

![Add Connection Profile](/images/accessanalyzer/11.6/admin/settings/connection/profile/addconnectionprofile.webp)

**Step 1 –** Click Add Connection profile at the top of the Connection view.

![Connection - Add Connection Profile](/images/accessanalyzer/11.6/admin/settings/connection/profile/connectionprofilename.webp)

**Step 2 –** A new profile displays in the list with a generic name. Provide a unique, descriptive
name in the Connection profile name textbox.

:::note
Choose a good profile name so that you don't need to change it later. If you change the
profile name after applying it to job groups or jobs, you must go back through those job groups or
jobs and reapply the Connection Profile.
:::


![Add User Credential](/images/accessanalyzer/11.6/admin/settings/connection/profile/addusercredential.webp)

**Step 3 –** Click Add User credential to add credentials to this profile. The User Credentials
window opens.

![User Credentials](/images/accessanalyzer/11.6/admin/settings/connection/profile/activedirectoryaccount.webp)

**Step 4 –** The window options change according to the value for the Selected Account Type field.
Select the appropriate account type and then provide the required information. The account types
are:

- [Active Directory Account for User Credentials ](/docs/accessanalyzer/11.6/admin/settings/connection/create/activedirectory.md)
- [Local Windows Account for User Credentials](/docs/accessanalyzer/11.6/admin/settings/connection/create/localwindows.md)
- [Unix Account for User Credentials](/docs/accessanalyzer/11.6/admin/settings/connection/create/unix.md)
- [SQL Authentication for User Credentials](/docs/accessanalyzer/11.6/admin/settings/connection/create/sql.md)
- [Task for User Credentials](/docs/accessanalyzer/11.6/admin/settings/connection/create/task.md)
- [Azure Active Directory for User Credentials](/docs/accessanalyzer/11.6/admin/settings/connection/create/entraid.md)
- [Dropbox for User Credentials](/docs/accessanalyzer/11.6/admin/settings/connection/create/dropbox.md)
- [Web Services (JWT) for User Credentials](/docs/accessanalyzer/11.6/admin/settings/connection/create/webservices.md)
- [Oracle for User Credentials](/docs/accessanalyzer/11.6/admin/settings/connection/create/oracle.md)
- [Exchange Modern Authentication for User Credentials](/docs/accessanalyzer/11.6/admin/settings/connection/create/exchangemodernauth.md)

To set up the credential for scanning Nasuni Edge Appliances, see the
[Nasuni Credentials for a Connection Profile](/docs/accessanalyzer/11.6/admin/settings/connection/create/nasuni.md) topic.

See the individual account type sections for information on the fields. Then click OK.

![Error Message for Password](/images/accessanalyzer/11.6/admin/settings/connection/profile/passworddifferserror.webp)

:::note
If the entered passwords aren't the same, an error message will pop-up after clicking OK
on the User Credentials window. Click OK on the error message and re-enter the passwords.
:::


![User Credentials](/images/accessanalyzer/11.6/admin/settings/connection/profile/usercredentialslist.webp)

**Step 5 –** Repeat Steps 3-4 until the User Credentials list for this profile is complete.

When Enterprise Auditor authenticates to a target host, it looks at the value of the WindowsDomain
field in the Host Inventory for the target host. It then matches the first credential in the
Connection Profile which matches that domain. If authentication fails, it moves consecutively
through the User Credentials list. It will first match to all credentials listed for target host’s
domain, and then proceed through all other credentials until authentication is successful or there
are no more credentials to try.

:::info
Limit the User Credentials list to a minimal number per profile. A successful authentication
doesn't automatically mean that credential has the permissions required for data collection.
:::


![Arrange Priority](/images/accessanalyzer/11.6/admin/settings/connection/profile/moveupdown.webp)

There are Move Up and Move Down buttons for arranging priority within the User Credentials list.

![Apply local login credentials](/images/accessanalyzer/11.6/admin/settings/connection/profile/usewindowsaccountoption.webp)

**Step 6 –** (Optional): At the bottom of the Connection view, is the Use the Windows account that
Enterprise Auditor runs with before trying the user credentials above option. This option is per
Connection Profile. If checked, Enterprise Auditor applies the local login credentials before any
of the credentials saved to the Connection Profile.

:::note
If a data collector uses an applet, uncheck this option.
:::


**Step 7 –** After you add and order the user credentials, click Save and then OK to confirm the
changes to the Connection Profile.

The new Connection Profile is now visible in the Profile list and available for use at the job group
or job level.

## Edit User Credentials within a Connection Profile

To edit user credentials within a Connection Profile:

![Edit Connection Profile](/images/accessanalyzer/11.6/admin/settings/connection/profile/editusercredentials.webp)

**Step 1 –** Select the Connection Profile you want to modify from the Profile list. Remember,
changing the Connection Profile name breaks job groups or jobs that are assigned this profile.

**Step 2 –** Select the user credential you want to edit from the User Credentials list. Click Edit.

![User Credentials](/images/accessanalyzer/11.6/admin/settings/connection/profile/selectaccounttype.webp)

**Step 3 –** Modify the information in the User Credentials window. For the password, choose between
the Use the existing password option or the Specify a new password below option. Click OK.

**Step 4 –** After you edit the Connection Profile's user credentials as desired, click Save and then
OK to confirm the changes to the Connection Profile.

Enterprise Auditor now uses the edited user credentials for authentication to target hosts for this
Connection Profile.

## Delete a User Credential from a Connection Profile

To delete a user credential from a Connection Profile:

![Delete User Credentials](/images/accessanalyzer/11.6/admin/settings/connection/profile/deleteusercredentials.webp)

**Step 1 –** Select the Connection Profile you want to modify from the Profile list. Remember,
changing the Connection Profile name breaks job groups or jobs that are assigned this profile.

**Step 2 –** Select the user credential you want to edit from the User Credentials list. Click Delete.

![Confirmation message for deletion](/images/accessanalyzer/11.6/admin/settings/connection/profile/deleteusercredentialsconfirm.webp)

**Step 3 –** Click OK to confirm the deletion.

**Step 4 –** The selected credential is no longer visible in the User Credentials list. Click Save
and then OK to confirm the changes to the Connection Profile.

The deleted user credentials are no longer available for authentication to target hosts for this
Connection Profile.

## Set a Default Connection Profile

The default profile is marked with the green checkmark.

![defaultconnectionprofile](/images/accessanalyzer/11.6/admin/settings/connection/profile/defaultconnectionprofile.webp)

To set a new default Connection Profile:

![Set a Default Connection Profile](/images/accessanalyzer/11.6/admin/settings/connection/profile/setasdefaultconnectionprofile.webp)

**Step 1 –** Select the profile you want in the Connection Profile list and click Set as default.

**Step 2 –** The green checkmark moves. Click Save and then OK to confirm the changes.

This Connection Profile now serves as the default Connection Profile.

## Delete a Connection Profile

To delete a Connection Profile:

![Delete a Connection Profile](/images/accessanalyzer/11.6/admin/settings/connection/profile/deleteconnectionprofile.webp)

**Step 1 –** Select the profile from the Connection Profile list and click Delete.

![Confirmation message for deletion](/images/accessanalyzer/11.6/admin/settings/connection/profile/deleteconnectionprofileconfirm.webp)

**Step 2 –** Click OK to confirm the deletion.

**Step 3 –** The selected profile is no longer visible in the Connection Profiles list. Click Save
and then OK to confirm the changes.

The deleted Connection Profile is no longer available for authentication to target hosts.
