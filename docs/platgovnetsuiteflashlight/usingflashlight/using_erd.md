---
title: "Using the ERD"
description: "Use the Flashlight Entity-Relationship Diagram (ERD) to select a record type and see each field's owner, Script ID, and related workflows, forms, and scripts."
sidebar_position: 20
---

# Using the ERD

Use Flashlight's _Entity-Relationship Diagram_ (ERD) to identify all impacts of a given record type
or any single customization.

The ERD documents your whole system, and you can use it to explore your account. The
interactive ERD gives you a visual representation of your account, and you can click into it to view
detailed data. You can see key customization information like the owner and dependencies in a single
view, instead of having to go to the history or system notes.

To access the ERD view:

1. Open **Flashlight** > **Tools** > **ERD**
2. Select a **Record Type**

    ![ERD Filter Options](/images/platgovnetsuiteflashlight/using_flashlight/erd_filters_800x231.webp)

3. Click **Show Record ERD** to generate the diagram.

    ![ERD](/images/platgovnetsuiteflashlight/using_flashlight/erd_800x517.webp)

4. The left panel displays your selected **Record Type**
5. Click any field in the ERD to see:

    - **Scriptid**: Displays the record’s Script ID.
    - **Owner**: The current owner of the record.
    - **Data Type**: Displays the NetSuite Object Type.
    - **Last Modified**: Displays the Date Last Modified if available.
    - **Open record**: Opens the customization record.

6. All Workflows, Forms, and Scripts joined to the selected record are displayed along with any
   associated metadata.
   As you click through the ERD diagram, the associated dependencies are displayed. Use this tool
   to see which customizations a given field on the customization record affects.
