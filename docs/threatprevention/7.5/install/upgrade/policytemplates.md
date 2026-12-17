---
title: "Upgrade Policy Templates"
description: "Learn how to import new and updated policy templates into Netwrix Threat Prevention after an upgrade, and how to handle duplicate templates and collections."
sidebar_position: 10
---

# Upgrade Policy Templates

When new or updated policy templates are available with a Threat Prevention upgrade, they aren't
automatically imported when you install the latest version. Use the Import feature to update
templates and import new templates.

:::tip
Remember, use these steps when the Templates Update window option was selected as **No** during
the [Upgrade Procedure](/docs/threatprevention/7.5/install/upgrade/overview.md) process.
:::


**Step 1 –** Click **Tools** > **Import** on the menu to open the Import window.

**Step 2 –** In the Select Import File field, use the ellipsis (…) to browse to:

**…\Netwrix\Netwrix Threat Prevention\SIWinConsole**

**Step 3 –** To import all new templates, select the **SI_Template_All** XML file. Click **Open**.

**Step 4 –** The Import window displays information for the templates. Click **Import**.

**Step 5 –** An Import Decision window opens when a duplicate collection or template is found.
Choose between:

- Replace Existing
- Create New
- Add to (for Collections only)
- Skip

**Step 6 –** Check the Apply to All box option to apply the selection to all duplicates found.

:::note
To only import new templates, check the **Apply to All** box and select **Skip**.
:::


**Step 7 –** When the Operation Completed message is displayed, click **OK**.

These new policy templates can now be accessed from under the Templates node in the Navigation pane.
