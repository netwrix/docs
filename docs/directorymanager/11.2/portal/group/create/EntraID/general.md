---
title: "General page"
description: "Set the container, group name with prefix, security type, group type, and description for a new group in Directory Manager on the General page."
sidebar_position: 10
---

# General page

Use this page to specify basic information about the group.

1. Click **Browse** next to the **Container** box to select the container or organizational unit to
   create the group in.

    This field would be read-only if the administrator has predefined a container for creating new
    groups.

2. In the **Group Name** box, provide a name for the group by selecting a prefix and then entering a
   name for the group.

    :::note
    The prefix box is displayed if the administrator has defined the prefixes. See the
    [Group Name Prefixes](/docs/directorymanager/11.2/admincenter/identitystore/configure/prefixes.md)
    topic for additional information.  
    These prefixes, when appended to group names, help standardize the group naming convention
    across the enterprise.
    :::


3. The **Name Preview** is displayed if the prefix list is available and displays a preview of the
   prefix combined with the group name.
4. In the **Security** list, select a security type for the group.
5. Set the group type by selecting an option for **Group Type**

    - **Security** - this group will be used for securing public folders, printers, and other network
      resources.
    - **Distribution** - this group will only be used for email distribution.
    - **Teams** - this group is used to manage Microsoft Teams and their associated channels.
    - **Microsoft 365** - this group will be used to select a set of people to collaborate and use a
      collection of resources.

6. Enter a description for the group in the **Description** box.
7. Click **Next**.
