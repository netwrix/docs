---
title: "MenuItem"
description: "Learn how to configure a MenuItem in Identity Manager, including its identifier, display name, icon code, parent menu item, linked workflow, and URI properties."
sidebar_position: 7
---

A menu item displays grouped navigation actions.


## Examples
```xml
    <MenuItem Identifier="View_AD_Entry" DisplayName_L1="AD Entry">
        <MenuItem Identifier="View_AD_Entry_ResetPassword" DisplayName_L1="Reset Password" IconCode="Edit" Workflow="AD_Entry_ResetPassword" />
    </MenuItem>
```


## Properties

|Property|Details|
|---|---|
| DisplayName_L1 optional | **Type:** String **Description:** Display name of the menu item in language 1 (up to 16). |
| EntityType optional | **Type:** Int64 **Description:** Represents the linked entity type. |
| IconCode optional | **Type:** String **Description:** Code of one of [Microsoft's fabric icons](https://developer.microsoft.com/en-us/fluentui#/styles/web/icons#available-icons) to be displayed with the menu item. **Note:** on Microsoft page, see the icons' codes by moving the mouse over the icons, or using the detailed view. |
| Identifier required | **Type:** String **Description:** Unique identifier of the item. |
| IsExpandedByDefault <span class="optionalAttribute">default value: true</span> | **Type:** Boolean **Description:** Is an expanded by default menu item. |
| IsSelfForm <span class="optionalAttribute">default value: false</span> | **Type:** Boolean **Description:** Is a self form menu item. |
| ParentMenuItem optional | **Type:** Int64 **Description:** Defines the parent menu item. Five ParentMenuItem are hard coded: - Dashboard: Allow to display MenuItem in dashboard (Home page) - Nav: Allow to display MenuItem in navigation section (the left part in dashboard) - UserMenu: Allow to display MenuItem in links list on click user account in the top right corner - Reports: Define all the reports downloadable in the application - Top: Allow to display MenuItem in top bar of the application, between "Home" and "My tasks" |
| ReportQuery optional | **Type:** Int64 **Description:** Represents the linked report query. |
| URI optional | **Type:** String **Description:** Represents the menu URI. |
| Workflow optional | **Type:** Int64 **Description:** Represents the linked workflow. |
