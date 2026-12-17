---
title: "ServiceNow Action: Description"
description: "Write an incident's short description and comments in the Access Analyzer ServiceNow Action, insert source table fields, and save or load templates."
sidebar_position: 30
---

# ServiceNow Action: Description

The Description page provides details on the incidents entered into a field on the Incident Creation
page. The incident's report includes a description of the incident and related comments to provide
additional feedback to the system administrator. You can also save these to a template.

![ServiceNow Action Module wizard Description page](/images/accessanalyzer/12.0/admin/action/servicenow/description.webp)

Create a report using the following options:

- Short Description – Displays entered words or phrases used to summarize the incident
- Insert Field – Use the dropdown menu to select a field (column) from the source table

    - Click the **blue down arrow** to insert the item into the Short Description section
    - Click the **blue up arrow** to insert the item in to the Comments section
    - Click the file icon with the magnifying glass to preview the sourced table for values. The
      default is 1000 rows.

        ![Sample Source Data window](/images/accessanalyzer/12.0/admin/action/servicenow/samplesourcedata.webp)

- Click the **Clear Template** button to remove content from the Short Description section and
  Comments section
- Comments – Displays entered information that may be helpful to resolve an incident
- Load from Template – Displays preconfigured Short Description and Comments section by name of
  template

    - Click the **Save to Template** link to preserve the Short Description and Comments sections
      for later use under a template name.

        ![Save ServiceNow Template window](/images/accessanalyzer/12.0/admin/action/servicenow/savetemplate.webp)

        Enter a name for the template, and click **OK**.
