---
title: "Reverting the AppSet"
description: "Learn how PolicyPak Application Settings Manager settings revert when you move a user account to an OU the GPO doesn't affect and log back in."
sidebar_position: 60
---

## Reverting the AppSet

Let's simulate what would happen if the user changes job roles or the GPO is no longer applied.

**Step 1 –** Find the account you're using within the OU. Use Active Directory Users and Computers
to move the account to another OU. Find the account, right-click on it, and select "Move," as seen
In the figure shown.

![policypak_application_settings_16](/images/policypak/applicationsettings/preconfigured/quickstart/endpointpolicymanager_application_settings_16.webp)

The figure shown. Moving user accounts to a different OU.

**Step 2 –** Move the user account to an OU that will not be affected by the GPO. Then, as the user
on the target computer, log off and then log back in. Since the GPO no longer affects the location
that this user has access to, the GPO's settings should revert when applicable. The results should
be as follows:

- The AppLock is gone (indicating that all checkboxes and Cameras are clickable).
- The "Minimum password length" spinbox is unlocked and is now changeable.
- The first checkbox has reverted to original value (unchecked).
- Other checkboxes are left as they are (not reverted).
- Users can manage all settings now that PolicyPak Application Settings Manager ACL
  Lockdown™ has been removed.

Results are shown In the figure shown.

![policypak_application_settings_17](/images/policypak/applicationsettings/preconfigured/quickstart/endpointpolicymanager_application_settings_17.webp)

The figure shown. The settings have been reverted to their original values.

Congratulations! This completes your initial Quickstart of PolicyPak Application
Settings Manager with PolicyPak DesignStudio. Continue onward to learn about
additional PolicyPak Application Settings Manager features.

Jump to the section, "PolicyPak Application Settings Manager: DesignStudio
Quickstart," in Appendix B: PolicyPak Application Manager DesignStudio Guide if you'd
like to take the Quickstart tour of how to create your own AppSets for your own applications.



