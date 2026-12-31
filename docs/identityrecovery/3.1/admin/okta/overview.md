---
title: "Okta Page"
description: "Okta Page"
sidebar_position: 40
---

# Okta Page

On the Okta page, you can access all the Okta tenants that you configured on the Okta tab of the
Configuration interface. See the [Connect Okta](/docs/identityrecovery/3.1/configuration/okta.md) topic
for additional information.

Click **Okta** in the left pane to open the Okta page.

![Okta page](/images/identityrecovery/3.1/product/okta/okta.png)

Select a tenant from the dropdown menu and expand it to view the supported object types.

Identity Recovery backs up the following Okta object types:

- Users
- Groups
- Devices
- Applications
- Authorization Servers

The page displays the following information:

- Name – The display name of the object
- Description – A description of the object
- Backup Time – The date and time of the most recent backup

You can roll back objects.

Search for an Object

You can find an object in two ways:

- Column Filters – Click a column header to sort the table alphabetically.
  An arrow appears by the column name. Use it to arrange the entries by ascending or descending
  order.
- Search box – Enter a text string in the search box to filter the table for results that contain
  the text.

Rollback an Object

Select and expand a tenant in the left pane and locate the object you want to rollback. Right-click
this object and select **Rollback** on the menu. See the [Rollback Objects](/docs/identityrecovery/3.1/admin/okta/rollback.md) topic for additional information.
