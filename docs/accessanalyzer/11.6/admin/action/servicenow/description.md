---
title: "ServiceNow Action: Description"
description: "Write an incident's short description and comments, insert source table fields, and save a template in the Access Analyzer ServiceNow Action."
sidebar_position: 30
---

# ServiceNow Action: Description

The Description page provides details on the incidents entered into a field on the Incident Creation
page. The incident's report includes a description of the incident and related comments, providing
additional feedback to the system administrator. You can save this information to a template.

![ServiceNow Action Module wizard Description page](/images/accessanalyzer/11.6/admin/action/servicenow/description.webp)

Create a report using the following options:

- Short Description – Displays entered words or phrases used to summarize the incident
- Insert Field – Use the dropdown menu to select a field (column) from the source table

    - Click the **blue down arrow** to insert the item into the Short Description section
    - Click the **blue up arrow** to insert the item in to the Comments section
    - Click the file icon with the magnifying glass to preview the sourced table for values. The
      default is 1000 rows.

        ![Sample Source Data window](/images/accessanalyzer/11.6/admin/action/servicenow/samplesourcedata.webp)

- Click the **Clear Template** button to remove content from the Short Description section and
  Comments section
- Comments – Displays entered information that may be helpful to resolve an incident
- Load from Template – Displays preconfigured Short Description and Comments section by name of
  template

    - Click the **Save to Template** link to preserve the Short Description and Comments sections
      for later use under a template name.

        ![Save ServiceNow Template window](/images/accessanalyzer/11.6/admin/action/servicenow/savetemplate.webp)

        Enter a name for the template, and click **OK**.
