---
title: "Reporting"
description: "Learn how PolicyPak Application Settings Manager shows AppSet settings in GPMC reports, including Group Policy Results and Group Policy Modeling reports."
sidebar_position: 20
---

# Reporting

PolicyPak Application Settings Manager supports all GPMC report types. This includes
Group Policy Object Settings reports (seen in our examples), Group Policy Results reports, and Group
Policy Modeling reports.

PolicyPak Application Settings Manager's reports are also available inside third-party
group policy object (GPO) change management tools such as NetIQ GPA, Microsoft AGPM,
Dell/Quest/Scriptlogic GPOadmin, and Quest ActiveAdministrator.

:::note
Video: For an overview of PolicyPak and Change Management utilities like
GPA, AGPM, etc, see
[https://www.policypak.com/integration/endpointpolicymanager-group-policy-change-management-utilities.html](https://www.policypak.com/videos/endpointpolicymanager-using-shares-to-store-your-paks-share-based-storage.html).
:::


Whenever you add a new AppSet to a GPO and create settings, those settings appear in the GPMC
reports. In the figure shown, you can see the report generated when one AppSet is listed inside the GPO.

![reporting_and_what_s_happening](/images/policypak/troubleshooting/applicationsettings/underhood/reporting_and_what_s_happening.webp)

The figure shown. The GPMC reports showing the new Pak that was added to a GPO.

In the figure shown, you can see what is reported inside the GPMC when three AppSets have settings within a
GPO.

![reporting_and_what_s_happening_1](/images/policypak/troubleshooting/applicationsettings/underhood/reporting_and_what_s_happening_1.webp)

The figure shown. Three Paks reported within the GPMC.

Each AppSet's report has two sections: an overall settings section and the representation of the
data within each of the AppSet's tabs. You can see an example of overall settings for the AppSet in
The figure shown. This section also shows the description field (if used) version of PolicyPak DesignStudio that compiled the AppSet and any special flags on the AppSet, including whether
Item-Level Targeting is enabled or not.

![reporting_and_what_s_happening_2](/images/policypak/troubleshooting/applicationsettings/underhood/reporting_and_what_s_happening_2.webp)

The figure shown. The settings in a Pak's report.

As you can see In the figure shown, the settings themselves are reported, as well as any special cases for
the data settings. For instance, you can see that the value of "Minimum password length" is set to
11, the Enforcement mode is set to "Always reapply," and the AppLock™ state is set to "Grayed"

![reporting_and_what_s_happening_3](/images/policypak/troubleshooting/applicationsettings/underhood/reporting_and_what_s_happening_3.webp)

The figure shown. Examples of special settings displayed in the settings details.

However, note that only items with settings that are being delivered appear in the reports, not
every single value that is under AppLock. For instance, in the previous example, you might have only
two values set such as "at least one lower case character" and "at least one numeric character" and
then have performed "ACL Lockdown" over "at least one lower case character." In the reports, you
would not see any other settings, because none of the other settings have any changed values.



