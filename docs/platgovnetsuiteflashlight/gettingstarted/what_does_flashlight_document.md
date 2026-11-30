---
title: "What Does Flashlight Document?"
description: "See which NetSuite customizations Flashlight documents fully, partially, or not at all, including scripts, workflows, and saved searches."
sidebar_position: 50
---

# What Does Flashlight Document?

There are three outcomes for customizations Flashlight finds in the system:

- Captured and Documented
- Partially Documented
- Not Documented

## Captured and Documented in the Customization Record

Flashlight captures the following critical metadata related to your account customizations:

- Custom Records and Custom Record Fields
- Custom Fields (for example, Body, Item, Entity, Column, Item Number and Other Field)
- Mass Updates (except for mass update schedule information)
- Saved Searches (fields, criteria, joins with scripts/workflows and formulas)
- Unlocked and Unencrypted Script Records (for example, Client, User Event, Scheduled, Suitelets, and
  Workflow Action)
- Locked Script Records (however related dependencies can't be established)
- Forms (Entry and Transaction)
- Script Deployments
- Script Library
- User Roles
- Workflows

## Partially Documented in the Customization Record

Flashlight partially documents the following NetSuite objects. They aren't fully documented for
one or more of the following reasons:

- Record types don't have a NetSuite API that exposes the full customization data to Flashlight's
  spider
- Records are standard objects which can't be changed

| Object                | Category         | Description                                                                                                                                                                              |
| --------------------- | ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Custom Report         | Other            | Custom Reports are documented including the report name, type, and the date the report was last modified. Flashlight can't document changes to the report itself.  |
| Standard Column Field | Standard Objects | Customization records are created only for Standard objects that are in use by scripted objects such as Workflows or Scripts. These are tracked to identify the automation dependencies. |
| Standard Sublist      | Standard Objects | Customization records are created only for Standard objects that are in use by scripted objects such as Workflows or Scripts. These are tracked to identify the automation dependencies. |

## Not Documented in the Customization Record

| Object                 | Category                    | Description                                                                                                                                                                                  |
| ---------------------- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Custom Sublist         | Other                       | This is the sublist that is displayed on the form.                                                                                                                                           |
| HTML File              | Web Related                 | Files that are part of the web site if the customer is using the Netsuite eCommerce modules, SiteBuilder, or SuiteCommerce Advanced.                                                         |
| Integration            | External System/Integration | Information relating to integrations to external systems aren't documented.                                                                                                                 |
| Item/Category Template | Web Related                 | Applies to companies that use SiteBuilder.                                                                                                                                                   |
| JavaScript File        | Web Related                 | These are JavaScript files in the file cabinet that are often used for automation on websites. Applies to customers using Netsuite eCommerce modules, SiteBuilder, or SuiteCommerce Advanced. |
| Layout                 | Web Related                 | Applies to companies that use SiteBuilder                                                                                                                                                    |
| Scorecard Report       | Other                       | Applies to dashboard objects.                                                                                                                                                                |
| Scriptlet              | Deprecated                  | NetSuite has deprecated these object types and they are no longer in use.                                                                                                                |
| Web Tag                | Web Related                 | Applies to companies that use SiteBuilder                                                                                                                                                    |
| Web Site               | Web Related                 | The metadata that defines the web site for customers using the Netsuite eCommerce modules, SiteBuilder, or SuiteCommerce Advanced.                                                           |
