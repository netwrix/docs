---
title: "Box: Additional Scoping"
description: "Use the Access Analyzer Box Additional Scoping wizard page to limit the Scan Box Permissions scan by depth, from the root level down."
sidebar_position: 50
---

# Box: Additional Scoping

Use the Additional Scoping page to limit the scan by depth. It is a wizard
page for the Scan Box Permissions category.

![Box DC Wizard Additional Scoping page](/images/accessanalyzer/11.6/admin/datacollector/box/additionalscoping.webp)

Configure the scan depth level:

- Limit scanned depth to: [number] level – Select the checkbox and set the scan depth level to the
  desired depth. If this checkbox isn't selected, then the entire Box environment will be scanned,
  according to the
  [Box: Exclusions Page](/docs/accessanalyzer/11.6/admin/datacollector/box/exclusions.md)
  settings. If the scoping depth is set to **0** then only root will be scanned. Each increment will
  add another level of depth from root level.
