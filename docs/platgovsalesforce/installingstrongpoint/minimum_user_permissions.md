---
title: "Minimum User Permissions"
description: "See which Salesforce system permissions Strongpoint for Salesforce needs beyond the Minimum Access profile to run scanners, configure Data Tracking, or both."
sidebar_position: 5
---

# Minimum User Permissions

Strongpoint requires the following system permissions in addition to the **Minimum Access -
Salesforce** standard profile. The table lists each permission and whether Strongpoint needs it to
run the scanners, to configure the Data Tracking tool, or both.

Assign these permissions before you [set access and permissions](/docs/platgovsalesforce/installingstrongpoint/setting_access_permission.md)
for a user.

| System Permission                              | Required for Scanner | Required for Data Tracking |
| ----------------------------------------------- | :-------------------: | :--------------------------: |
| API Enabled                                     | **&#10003;**           | **&#10003;**                 |
| Apex REST Services                              | **&#10003;**           |                               |
| Assign Topics                                   |                        | **&#10003;**                 |
| Author Apex                                     |                        | **&#10003;**                 |
| Connect Organization to Environment Hub         |                        | **&#10003;**                 |
| Convert Leads                                   |                        | **&#10003;**                 |
| Create and Customize Dashboards                 |                        | **&#10003;**                 |
| Create and Customize List Views                 |                        | **&#10003;**                 |
| Create and Customize Reports                    | **&#10003;**           | **&#10003;**                 |
| Create and Set Up Experiences                   |                        | **&#10003;**                 |
| Create Dashboard Folders                        |                        | **&#10003;**                 |
| Create Report Folders                           |                        | **&#10003;**                 |
| Create Topics                                   |                        | **&#10003;**                 |
| Customize Application                           | **&#10003;**           |                               |
| Delete Topics                                   |                        | **&#10003;**                 |
| Edit Events                                     |                        | **&#10003;**                 |
| Edit My Dashboards                              |                        | **&#10003;**                 |
| Edit My Reports                                 |                        | **&#10003;**                 |
| Edit Tasks                                      |                        | **&#10003;**                 |
| Edit Topics                                     |                        | **&#10003;**                 |
| Import Leads                                    |                        | **&#10003;**                 |
| Import Solutions                                |                        | **&#10003;**                 |
| Lightning Experience User                       | **&#10003;**           |                               |
| Manage Categories                               |                        | **&#10003;**                 |
| Manage Custom Permissions                       | **&#10003;**           |                               |
| Manage Dashboards in Public Folders             |                        | **&#10003;**                 |
| Manage Public Classic Email Templates           |                        | **&#10003;**                 |
| Manage Public Documents                         |                        | **&#10003;**                 |
| Manage Public List Views                        |                        | **&#10003;**                 |
| Manage Reports in Public Folders                |                        | **&#10003;**                 |
| Modify All Data                                 |                        | **&#10003;**                 |
| Modify Metadata Through Metadata API Functions  | **&#10003;**           | **&#10003;**                 |
| Run Reports                                     | **&#10003;**           | **&#10003;**                 |
| Transfer Leads                                  |                        | **&#10003;**                 |
| Transfer Record                                 |                        | **&#10003;**                 |
| Use Team Reassignment Wizards                   |                        | **&#10003;**                 |
| View All Data                                   | **&#10003;**           | **&#10003;**                 |
| View Dashboards in Public Folders               | **&#10003;**           | **&#10003;**                 |
| View Event Log Files                            | **&#10003;**           | **&#10003;**                 |
| View Reports in Public Folders                  | **&#10003;**           | **&#10003;**                 |
| View Roles and Role Hierarchy                   | **&#10003;**           | **&#10003;**                 |
| View Setup and Configuration                    | **&#10003;**           | **&#10003;**                 |
