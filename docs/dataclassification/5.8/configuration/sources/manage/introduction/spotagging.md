---
title: "Configuring Tagging"
description: "Configure SharePoint tagging in Netwrix Data Classification: check prerequisites, then use the SharePoint Tagging wizard to apply term set tags to content."
sidebar_position: 10
---

# Configuring Tagging

For a SharePoint source, tagging means automatically populating
[managed metadata fields](https://docs.microsoft.com/en-us/sharepoint/managed-metadata) with
classification attributes from **SharePoint Term Sets** that you registered as taxonomies within
Netwrix Data Classification.

To configure tagging for your SharePoint source, first check the prerequisites and take the
following preparatory steps. You can then launch the specially designed SharePoint Tagging Wizard.

**To check the prerequisites**

1. Ensure you have set up the necessary term sets as described in
   [this Microsoft article](https://docs.microsoft.com/en-us/sharepoint/set-up-new-term-set).
2. Configure one or more managed metadata columns with the libraries that you plan to apply
   auto-classification to. See
   [this Microsoft article](https://support.office.com/en-gb/article/create-a-managed-metadata-column-8fad9e35-a618-4400-b3c7-46f02785d27f)
   for details.
3. Ensure that the term sets you want are registered as taxonomies within the Netwrix Data
   Classification console. See the **Importing Taxonomies - SharePoint** section for details.
4. Install the appropriate SharePoint product in your SharePoint environment
   (typically, the provider-hosted add-In named _conceptClassifierApp_; see the following procedure
   for details).
   This add-on provides a specially designed Wizard that assigns taxonomies to Content Types in
   SharePoint. It also creates the necessary event handlers to keep the classification up to date when
   you add new documents or edit existing documents.

**To configure tagging using the wizard**

1. Click the app to start the **SharePoint Tagging wizard**.

![sharepoint_tagging_wizard_1_thumb_0_0](/images/dataclassification/5.8/configuration/configinfrastructure/sharepoint_tagging_wizard_1_thumb_0_0.webp)

2. Configure the Term Sets that you want to auto-classify. For that, click the **Add** button and
   then select the required Term Sets or fields:

    ![sharepoint_tagging_wizard_2_thumb_0_0](/images/dataclassification/5.8/configuration/configinfrastructure/sharepoint_tagging_wizard_2_thumb_0_0.webp)

3. If needed, select the specific site/list columns you want to restrict auto-classification to.
4. Confirm the selection.
5. Finally, having configured the tagging you want, re-classify the appropriate content so that the
   system writes the tags back to SharePoint.
