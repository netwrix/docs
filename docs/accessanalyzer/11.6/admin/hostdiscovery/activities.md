---
title: "Host Discovery Queries Activities Pane"
description: "Use the Access Analyzer Activities pane to create, edit, delete, run, stop, suspend, and schedule Host Discovery queries and view generated host lists."
sidebar_position: 20
---

# Host Discovery Queries Activities Pane

The Activities pane provides several options for managing Host Discovery queries.

![Activities pane](/images/accessanalyzer/11.6/admin/hostdiscovery/activities.webp)

The options are:

- Create Query – Opens the Host Discovery Wizard to create a new query
- Edit Query – Opens the Host Discovery Wizard with the selected query’s configuration
- Delete Query – Deletes the selected query and its generated host list

    - A confirmation window displays. Click **Yes** to complete the deletion

- Run Query – Begins an immediate execution of the selected query
- Stop Query – Stops the selected query which is running

    - No action occurs if the query is **Idle**

- Suspend Query Queue – Removes the selected query from a scheduled queue

    - The Activities pane listing changes to **Resume Query Queue**. Click again to resume scheduled
      queue.

- Schedule – Opens the Schedule wizard to schedule query execution

    - See the
      [Schedule](/docs/accessanalyzer/11.6/admin/settings/schedule.md)
      topic for additional information on the Schedule wizard

- View Host List – Opens the
  [Host Management](/docs/accessanalyzer/11.6/admin/hostmanagement/overview.md)
  node directly to the selected query’s generated host list

You can also access these options through a pop-up menu by right-clicking a query. You can also
access **Create Query** and **Suspend Query Queue** through a pop-up menu by right-clicking the
**Host Discovery** node.
