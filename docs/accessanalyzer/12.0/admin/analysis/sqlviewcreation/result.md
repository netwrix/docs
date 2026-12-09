---
title: "SQLViewCreation: Result Type"
description: "Choose whether Access Analyzer outputs the combined data from two sourced tables as a SQL table or view, and set the result name on the Result Type page."
sidebar_position: 80
---

# SQLViewCreation: Result Type

Use the Result Type page to choose a SQL database table or view for the result’s output.

![View and Table Creation Analysis Module wizard Result Type page](/images/accessanalyzer/12.0/admin/analysis/sqlviewcreation/resulttype.webp)

The options on this page determine the visual representation and name of the combined data from the
two sourced tables. Select from the following two options:

- Create Table – Creates a table output for the resulting dataset
- Create View – Creates a view output for the resulting dataset

Access Analyzer provides a default name of `SA_[job name]_Result` in the name field. You can
customize this name for the resulting table or view.

The name must start with `SA` for Access Analyzer to recognize it as a table or view.

After selecting the resulting table or view’s visual representation and name, click **Next**.
