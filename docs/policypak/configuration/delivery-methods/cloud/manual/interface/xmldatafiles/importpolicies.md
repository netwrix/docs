---
title: "Import Policies from GPO Backup"
description: "Learn how to import existing on-prem GPOs into PolicyPak Cloud from a zipped GPO backup, choose which policies to keep, and review them in XML Data Files."
sidebar_position: 100
---

# Import Policies from GPO Backup

Video: For a video overview on this section, see:
[How to import GPOs to PolicyPak Cloud](/docs/policypak/configuration/delivery-methods/cloud/videos/upkeepanddailyuse/import.md).

You might have the need to take existing on-prem Group Policy Objects (GPOs) and import their
contents into PolicyPak Cloud. With the **Import Policies from GPO Backup** action,
this can be performed very quickly by following these steps:

![web_interface_and_controls_35_312x477](/images/policypak/cloud/interface/xmldatafiles/web_interface_and_controls_35_312x477.webp)

![web_interface_and_controls_36_312x166](/images/policypak/cloud/interface/xmldatafiles/web_interface_and_controls_36_312x166.webp)

**Step 1 –** Create a GPO backup. A GPO backup can be either a specific, single GPO backed up, or
multiple GPOs backed up at once Either way the maximum file size must be less than 3 MB.

![web_interface_and_controls_37_499x451](/images/policypak/cloud/interface/xmldatafiles/web_interface_and_controls_37_499x451.webp)

**Step 2 –** Back up the GPOs as a compressed (zipped) file to a folder of your choice. .

![web_interface_and_controls_38_624x294](/images/policypak/cloud/interface/xmldatafiles/web_interface_and_controls_38_624x294.webp)

**Step 3 –** To start the import process, select **Import Policies from GPO Backup**, then click
**Select file** and open the ZIP file. Finally, click **Upload** to continue.

![web_interface_and_controls_39_624x453](/images/policypak/cloud/interface/xmldatafiles/web_interface_and_controls_39_624x453.webp)

**Step 4 –** When the upload process is completed, you get the number of GPOs and the number of
policies you can create from them.

![web_interface_and_controls_40_499x257](/images/policypak/cloud/interface/xmldatafiles/web_interface_and_controls_40_499x257.webp)

**Step 5 –** You will see a list of each GPOs, which you can then expand to see a report about each
policy within the GPO and to see what each policy's type is.

![web_interface_and_controls_41_499x273](/images/policypak/cloud/interface/xmldatafiles/web_interface_and_controls_41_499x273.webp)

**Step 6 –** You need to select the checkbox next to the GPOs you want to process (not shown) to
continue. When you do, you are presented with a list of all the policies you could import, and their
types. Then deselect the ones you wish to avoid importing. Every GPO is imported with a name prefix
based on the date, but this can be changed.

![web_interface_and_controls_42_499x305](/images/policypak/cloud/interface/xmldatafiles/web_interface_and_controls_42_499x305.webp)

**Step 7 –** Next, click **Import** to continue. The number of items selected will be imported and
confirmed. If you want to cycle through the process with the same uploaded ZIP and import more
settings, you can click **Yes**. Otherwise, click **No**.

When the process is completed you can see each selected policy to import with its own name and
appearing in the XML Data Files section like any other policy you create.

![web_interface_and_controls_43_500x301](/images/policypak/cloud/interface/xmldatafiles/web_interface_and_controls_43_500x301.webp)

