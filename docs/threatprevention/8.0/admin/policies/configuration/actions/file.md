---
title: "File Actions"
description: "Set up a File action in Threat Prevention to send policy event data to a log file in XML or CSV format, with file size limit settings."
sidebar_position: 10
---

# File Actions

A File action can output the event data collected by a policy to a log file.

![Actions tab - Actions Configurations area](/images/threatprevention/8.0/admin/policies/actions/actionsconfigurationsarea.webp)

**Step 1 –** On a policy or template **Actions** tab, click **Add** (+) to open the Add Action
window.

![Policy > Actions tab > Add Actions window](/images/threatprevention/8.0/admin/policies/actions/addactionwindow.webp)

**Step 2 –** In the left pane, select the **File** radio button.

**Step 3 –** Configure the File action:

- Name – Provide a unique, descriptive name for this File action
- Check the box for **Enabled** to allow the policy to send the event data to the file
- Description – Provide a clear and detailed description for this File action. This is optional but
  recommended.
- File Name – Provide a name for the file. Threat Prevention adds the file extension automatically

  - By default, Threat Prevention creates the file at the following location:

**…\Netwrix\Netwrix Threat Prevention\SIEnterpriseManager\output\file**

  - The name can include a full UNC path to place the file at a desired location.

- Select the radio button for the File Output Format you want:
  - XML
  - Comma Delimited (CSV)
- Adjust the File Size Limit and Minimum disk space required for reporting values as desired

  :::note
  Set thresholds for file event consumers to maximize performance and minimize
  individual file sizes. When a file reaches its maximum size, it continues to record data, but
  Threat Prevention deletes the oldest data in the file to make room for the newest.
  :::


  The default file size settings are the following:

  - File Size Limit: 5 MB
  - Minimum disk space required for reporting: 1 MB

**Step 4 –** Click **Save** to apply changes and close the Add Action window.

![Actions tab - File action created](/images/threatprevention/8.0/admin/policies/actions/fileaction.webp)

The Actions tab now displays the configured settings for the specified File action. You can also
directly edit the action configuration through this display.
