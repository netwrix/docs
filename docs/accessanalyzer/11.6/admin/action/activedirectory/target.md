---
title: "Active Directory Action Target"
description: "Select the Enterprise Auditor source table fields and field types that identify the target Active Directory objects for an action."
sidebar_position: 10
---

# Active Directory Action Target

Use the Target (Identification Criteria) page to select one or more fields (columns) in the
Enterprise Auditor source table that uniquely identifies the target Active Directory objects upon
which to perform the action. This process enables Enterprise Auditor to locate those objects within
Active Directory. The textbox displays added fields.

![Active Directory Action Module Wizard Target page](/images/accessanalyzer/11.6/admin/action/activedirectory/target.webp)

Use the following options to configure the action:

- Add – Adds the selected field and field type to the Selections pane
- Delete – Removes the highlighted operation from the Selection pane
- Field – The name of the column in the Enterprise Auditor source table. Select the field that
  uniquely identifies the target AD objects (represented by rows in the Enterprise Auditor table).
  The dropdown list displays the fields from the source data table specified on the Action
  Properties page. The list excludes any default fields such as HOSTSTATUS, on which you can't
  perform actions.
- Field Type – The type of data contained in the specified field. Enterprise Auditor must know the
  data type of the selected field. Otherwise, errors may appear upon execution of the action
  and report results may be incomplete. The dropdown list contains the following field types:

    - Distinguished Name or DN
    - GUID
    - SID
    - WindowsID
    - E-Mail
    - Employee (employeeID)

:::note
While one field is usually sufficient to identify AD objects, if you specify multiple fields, you
can use each field type only once.
:::
