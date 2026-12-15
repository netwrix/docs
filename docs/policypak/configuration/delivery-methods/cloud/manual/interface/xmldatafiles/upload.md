---
title: "Upload XML Data File"
description: "Upload an XML data file to PolicyPak Cloud from an exported on-prem policy or pasted text from PolicyPak or Microsoft Group Policy Preferences."
sidebar_position: 60
---

# Upload XML Data File

Video: For an overview of this section, see the following video:
[PolicyPak Cloud: General Tips about On-Prem to PP Cloud Export](/docs/policypak/configuration/delivery-methods/cloud/videos/gettingstarted/onpremiseexport.md).

You can use the **Upload XML Data File** action to create XML data files when you have used an
on-prem MMC editor, have exported the policy, and are ready to use the policy in PolicyPak Cloud. Most on-prem editors have an **Export as XML** option, which will create an XML file
you can save. Otherwise, you can select **View as XML in Notepad**. Once you have the XML file in
either format, you're ready for the next step.

![web_interface_and_controls_15_624x263](/images/policypak/cloud/interface/xmldatafiles/web_interface_and_controls_15_624x263.webp)

Using the "Upload XML Data File" action in PolicyPak cloud, you can then click on
"Choose XML Policy File to add..." and select an XML file. Or you can paste in valid formatted text
from PolicyPak or Microsoft Group Policy Preferences.

![web_interface_and_controls_16_624x277](/images/policypak/cloud/interface/xmldatafiles/web_interface_and_controls_16_624x277.webp)

Then you can edit the description and click **Add** to save your policy as an XML data file within
PolicyPak Cloud.

![web_interface_and_controls_17_312x396](/images/policypak/cloud/interface/xmldatafiles/web_interface_and_controls_17_312x396.webp)

Video: We recommend you watch the following video to understand how to export all the various
Microsoft Group Policy settings for import into PolicyPak Cloud:
[PolicyPakCloud: How to deploy Microsoft Group Policy Settings using PolicyPak Cloud](/docs/policypak/configuration/delivery-methods/cloud/videos/gettingstarted/grouppolicysettings.md).

Video: We recommend you watch the following video to understand how to export PolicyPak settings to PolicyPak Cloud:
[PolicyPakCloud: How to deploy PolicyPak specific settings (using in-cloud editors and exporting from on-prem)](/docs/policypak/configuration/delivery-methods/cloud/videos/gettingstarted/endpointpolicymanagersettings.md).

:::tip
Remember, after XML data files are uploaded, they do not automatically enforce any settings on
users' PCs. In order for settings to be enforced, those XML files should be linked to appropriate
computer groups with computers assigned.
:::

