---
title: "ADInventory: Category"
description: "Use the ADInventory Category page in Access Analyzer to choose a task: Scan Active Directory, Update SQL Indexes, Remove Tables, or Drop Domain."
sidebar_position: 20
---

# ADInventory: Category

Use the category page to identify which Active Directory task to perform.

![Active Directory Inventory DC Wizard Category page](/images/accessanalyzer/12.0/admin/datacollector/adinventory/category.webp)

The categories include the following tasks:

- Scan Active Directory – Scans Active Directory objects and imports the information into SQL Server
  database, creating the standard reference tables. This task is also responsible for maintaining
  the schema for tables and views. This is the standard option for this data collector.
- Update SQL Indexes – Reorganizes or rebuilds indexes in the Access Analyzer SQL storage database.
  When you select this option, the next wizard page is the Results page.
- Remove Tables – Removes all tables and views from SQL Server database. Use this option for
  troubleshooting. When you select this option, the next wizard page is the Summary page. See the
  [Clear ADInventory Tables](/docs/accessanalyzer/12.0/admin/datacollector/adinventory/cleartables.md) topic for more information.
- Drop Domain – Remove host domain related data from SQL server

:::note
The Scan Active Directory category is the pre-configured setting for the .Active Directory
Inventory Job Group. Therefore, accessing the Active Directory Inventory DC Wizard from the query
within that job group doesn't display the Category wizard page.

:::
