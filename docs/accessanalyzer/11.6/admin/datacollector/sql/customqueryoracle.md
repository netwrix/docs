---
title: "SQL: Custom Oracle Query"
description: "Configure the Custom Oracle Query page in the Access Analyzer SQL Data Collector wizard, including the Convert CDB to DBA option, SQL query, and row limit."
sidebar_position: 80
---

# SQL: Custom Oracle Query

The Custom Query page for a Custom Oracle Query contains the same options as the Custom Query page
for a custom SQL query, with the addition of the **Convert CDB to DBA on non-container databases**
checkbox. It is a wizard page for the Custom Oracle Query category.

![SQL Data Collector Wizard Custom Query page for a Custom Oracle Query](/images/accessanalyzer/11.6/admin/datacollector/sql/customqueryoracle.webp)

The configurable options are:

- Test Database:

    - Data Source – Select the host\instance from the dropdown menu
    - Database – Select the database from the dropdown menu

        - Convert CDB to DBA on non-container databases

- SQL Query textbox – Enter the custom SQL script
- Validate Query – Click to test the query, results display in the box
- Row limit – Enter a number to limit the rows the query is tested on
