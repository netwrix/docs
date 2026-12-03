---
title: "Step 2: Maintenance Options"
description: "Choose maintenance options for Data Classification, including whether to shrink the Text.cse file on Rebuild Index and re-run the product configuration wizard."
sidebar_position: 20
---

# Step 2: Maintenance Options

Specify options for the operation you have selected.

| Operation selected | Available options                                                                                  | Details                                                                                                                                                                                                                 |
| ------------------ | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Rebuild Index**  | **Shrink the "text.cse" file?** - **Shrink** - **Don't Shrink** (default)                          | Selecting **Shrink** will rebuild the _Text.cse_ file, removing any fragmentation. **Shrink** will require sufficient disk space to process (up to the existing size of _Text.cse_) and may take some time to complete. |
| All operations     | **Would you like to re-run the product configuration wizard?** - **Run** - **Don't Run** (default) | Select **Run** if you want to re-configure this instance by going through the initial steps of the product configuration. This will pause all sources.                                                        |

![cleaner_step_2_thumb_0_0](/images/dataclassification/5.6.2/utilities/cleaner_step_2_thumb_0_0.webp)
