---
title: "conceptClassifier App Options"
description: "Learn how to view and configure advanced conceptClassifier app options, including Write Mode, manual classification of cleared fields, and ignored users."
sidebar_position: 30
---

# conceptClassifier App Options

This section contains the settings related to conceptClassifier application. As these are advanced
options, click the wrench icon at **Settings** in the bottom-right corner to view
them.

Each option has an associated information popup (the “**i**” symbol next to the option name) which describes what the setting does and how it works.

![core_thumb_0_0](/images/dataclassification/5.8/configuration/core_thumb_0_0.webp)

:::note
To view a complete list of the **Config** settings, click the Details tab. The list also
indicates which values differ from the default setting.
:::


You can configure the following options for the conceptClassifier app:

| Option                                 | Description                                                                                                                                                                                                                                                                                                                                                                                                | Comment                          |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| Write Mode                             | Use to configure the update method that the Classification service uses to update SharePoint documents. Possible options: <ul><li>**Alter audit information**</li><li>Simple Update operation</li><li>**Maintain audit information**</li><li>ValidateUpdateListItem operation</li><li>**Maintain audit information with no alerts (O365 only)**</li><li>SystemUpdate operation</li></ul>       | Applies to SharePoint documents. |
| Manually Classify Cleared Fields       | When enabled, the system marks fields as manually classified if the user clears them. If disabled, the user must manually turn off auto classification to stop the field from updating.                                                                                                                                                                                                              |                                  |
| Hide Sql (Local) Taxonomy Calculations | When disabled, SharePoint View Classifications hides any classifications/calculations (Classic and Modern UI).                                                                                                                                                                                                                                                                   |                                  |
| Ignore Manual Classifications From     | A semicolon-delimetered list of usernames. The product ignores any updates these users make to classification of new documents in SharePoint.                                                                                                                                                                                                                                                                    |                                  |
