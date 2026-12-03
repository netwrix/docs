---
title: "Add New Resource Wizard"
description: "Use the Add new resource wizard in Access Information Center to select a resource, assign owners, add a description, and set access groups."
sidebar_position: 10
---

# Add New Resource Wizard

Click the **Add** button in the Resource Owners interface to open the Add new resource wizard.

![Add new resource wizard page showing 1. Select Resources page](/images/accessinformationcenter/11.6/resourceowners/wizard/selectresource.webp)

It contains five pages:

-   **1. Select Resource** — Select the resource or group to be managed by the owner
-   **2. Select Owners** — Select Owners from Active Directory
-   **3. Description** — Optionally enter a note describing the resource
-   **4. Access Groups** — Optionally enable Access Requests and Owner Ad Hoc changes for this resource.
       To manage File System or SharePoint resources through the AIC, configure access groups for those resources in the target environment. An access group
       provides one of the following access levels to a specific resource: Read, Modify, or Full
       Control.

    :::note
    This feature requires the Access Information Center to be configured to commit
    changes in Active Directory. Additionally, resource based groups must be set up on the resource.
    See the
    [Commit Active Directory Changes](/docs/accessinformationcenter/11.6/admin/additionalconfig/commitchanges.md) topic
    for additional information.
    :::


-   **5. Summary** — This page provides a preview of the settings selected within the wizard

See the [Add a Resource](#add-a-resource) topic for additional information.

## Add a Resource

To add resources one at a time and assign owners:

**Step 1 –** In the Resource Owners interface, click **Add**. The Add new resource wizard opens.

![Add new resource wizard page showing 1. Select Resources page](/images/accessinformationcenter/11.6/resourceowners/wizard/selectresource.webp)

**Step 2 –** On the Select Resource page, select the resource to be managed. Then click **Next**.

- Search field – Begin typing the name of the resource:
    - For File System, enter a share UNC path starting with “\\”
        - For example, \\example\share
    - For SharePoint, enter the site URL starting with “http://”
        - For example, http://farm.corp.com
    - For groups, enter the group name in NTAccount format [DOMAIN\GROUP]
        - For example, acme\app.group
- Browse option – Navigate through the resource tree to select the File System or SharePoint
  resource you want.

![Add new resources wizard showing 2. Select Owners page](/images/accessinformationcenter/11.6/resourceowners/wizard/selectowners_1.webp)

**Step 3 –** On the Select Owners page, click **Add** to browse for an owner. Repeat this step to
add multiple owners. See the
[Add Owner Window](/docs/accessinformationcenter/11.6/resourceowners/interface/addowner.md)
topic for additional information.

![Add new resources wizard with the 2. Select Owners page showing multiple owners selected](/images/accessinformationcenter/11.6/resourceowners/wizard/selectownerswithowners.webp)

**Step 4 –** When you select only one owner, it becomes the Primary by default. When
you select multiple owners, the first owner in the list is the Primary owner. Use the arrow
buttons to order the owners. Use the **Add** and **Remove** buttons to modify the list of owners.
When the owners list is complete, click **Next**. The table has several columns with information on
the owners:

- Owner Name — Name of the assigned owner
- Owner Account — sAMAccountName associated with the owner, as read from Active Directory
- Owner Title — Trustee's title as read from Active Directory
- Owner Mail — Trustee's email address as read from Active Directory
- Owner Department — Trustee's department as read from Active Directory
- Confirmed — Indicates whether the assigned owner has confirmed ownership of that resource.
  Hover over the icons to display tool-tips indicating whether the resource ownership has been
  confirmed, declined, pending response, or that a confirmation has not been requested.

![Add new resource wizard showing 3. Description page](/images/accessinformationcenter/11.6/resourceowners/wizard/description_1.webp)

**Step 5 –** On the Description page, optionally add a description for the resource in the textbox.
Then click **Next**.

![Add new resource wizard showing 4. Access Groups page](/images/accessinformationcenter/11.6/resourceowners/wizard/accessgroups_1.webp)

**Step 6 –** On the Access Groups page, optionally enable Access Requests and Owner Ad Hoc changes
for this resource:

- Allow access requests — Check this option to enable your domain users to make self-service access
  requests for this resource
- Allow owners to change access — Check this option to enable the owner to make ad hoc access
  changes for this resource

![Add new resource wizard showing 4. Access Groups page with groups configured](/images/accessinformationcenter/11.6/resourceowners/wizard/accessgroupsconfigured.webp)

**Step 7 –** To manage File System or SharePoint resources through the AIC, configure access groups for those resources in the target environment. An access group
provides one of the following access levels to a specific resource: Read, Modify, or Full Control.
If either option in Step 6 is selected for this resource, you must set a group for at
least one access level. Select the access level you want and click **Change**. The Select Group
Window opens. Select the group you want and click **OK**. The Select Group window closes and the
group appears in the table. Repeat this step for each access level desired. See the
[Select Group Window](/docs/accessinformationcenter/11.6/resourceowners/interface/selectgroup.md)
topic for additional information.

**Step 8 –** Click **Next** to continue.

![Add new resource wizard showing 5. Summary page](/images/accessinformationcenter/11.6/resourceowners/wizard/summary_1.webp)

**Step 9 –** On the Summary page, review the settings and click **Next**. The Access Information
Center begins to process the ownership configuration.

![Add new resource wizard completed page](/images/accessinformationcenter/11.6/resourceowners/wizard/completed_2.webp)

**Step 10 –** The action status displays on the page. When the task has completed (100%), click
**Close**. The Add new resource wizard closes.

This resource is now being managed through the Access Information Center.
