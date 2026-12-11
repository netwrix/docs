---
title: "Plugins for Additional Actions"
description: "Learn how to add workflow actions in Data Classification using sample or custom plugins, detect plugins on the Plugins tab, and enable them."
sidebar_position: 20
---

# Plugins for Additional Actions

In addition to the common workflow actions provided with the product, you can set up additional
actions using the plugins. Either use sample plugins from the vendor, or create your own custom
plugins. Plugins should be stored in the dedicated folder, under _C:\Program
Files\ConceptSearching\Plugins_.

The following sample plugins (implemented as DLLs) can be provided upon request:

- FTP Migration action
- Http Save Files action
- Twitter action
- SQL Lookup

To search for plugins in the default location, go to the **Plugins** tab and click **Detect Plugins**.

Click the Enable link to enable selected plugins.

![workflowplugins_thumb_0_0](/images/dataclassification/5.7/admin/workflows/workflowplugins_thumb_0_0.webp)

To modify workflow action implemented by a plugin, go to the **Configs** tab and click **Action
Configs** on the left.
