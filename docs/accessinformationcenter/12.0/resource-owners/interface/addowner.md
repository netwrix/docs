---
title: "Add Owner Window"
description: "Learn how to assign a resource owner in Access Information Center by selecting a calculated probable owner or searching Active Directory for a user."
sidebar_position: 40
---

# Add Owner Window

The Add Owner window opens from either the [Add New Resource Wizard](/docs/accessinformationcenter/12.0/resource-owners/interface/add.md) or the
[Update Resource Wizard](/docs/accessinformationcenter/12.0/resource-owners/interface/update.md). Choose between:

- Select a Probable Owner — Select from a calculated list of probable owners
- Search for Owner — Browsing Active Directory for a user account

## Select a Probable Owner

![Add Owner window showing Probable Owner option](/images/accessinformationcenter/12.0/resourceowners/window/addownerprobable.webp)

Probable owners are calculated from the available data:

- For File System and SharePoint resources

    - Common Managers – Calculated by looking at the users who have created content within the
      resource and their manager as defined in Active Directory
    - Content Owners – Calculated by looking at the users who have created content within the
      resource
    - Active Users – Calculated by looking at the users who have performed activity within the
      resource as identified by Access Analyzer activity audits

- For groups

    - Administrators – Calculated by looking at the Managed By property for the selected group
    - Common Managers – Calculated by looking at the Manager property for the users within the
      selected group

:::note
The Probable Owner categories may or may not be populated with options. For File System or
SharePoint resources, it depends on content and activity data which has been collected by Access
Analyzer. If no content or activity information exists, no owner will be recommended. For Active
Directory resources, it depends on the Managed By property for groups and the Manager property for
users to be set within Active Directory. If these properties are blank, no owner will be
recommended.
:::


Select the owner you want from the list and click **OK**. The Add Owner window closes and the
selected user appears in the Owner list.

## Search for Owner

![Add Owner window showing Search option](/images/accessinformationcenter/12.0/resourceowners/window/addownersearch.webp)

Enter a name in the search field to find and select users from Active Directory, which populates in
a dropdown menu as you type. If multiple domains are known to the application, ensure the correct
domain is selected from the dropdown menu. Click **OK** and the Add Owner window closes. The
selected user appears in the Owner list.
