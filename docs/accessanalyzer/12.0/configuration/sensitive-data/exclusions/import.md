---
title: "Importing False Positive Exclusion Filters"
description: "Import a TXT file of file paths into Access Analyzer to exclude false positives from Sensitive Data reports, scoped to one source and criteria set."
sidebar_position: 40
---

# Importing False Positive Exclusion Filters

Create an import (TXT) file containing a list of file paths for the files to be excluded from
Sensitive Data reports. The text file should have one file path per row. The import file needs to be
scoped to a single solution and a criteria set.

Import a list of False Positive Exclusion Filters:

![Import on False Positives tab](/images/accessanalyzer/12.0/admin/settings/sensitivedata/exclusions/importfilter.webp)

**Step 1 –** Click **Import** to open the Select False Positive Exclusion Filter file to import
window.

![Select False Positive Exclusion Filter file to import window](/images/accessanalyzer/12.0/admin/settings/sensitivedata/exclusions/importfileexplorer.webp)

**Step 2 –** Navigate to the file to import. Select the file and click **Open**. The
Configure Imported False Positive Exclusion Filters window opens.

![Configure Imported False Positive Exclusion Filters window](/images/accessanalyzer/12.0/admin/settings/sensitivedata/exclusions/configureexclusionfilterwindow.webp)

**Step 3 –** Select the repository type from the **Source** dropdown menu.

**Step 4 –** Select the required criteria from the list. You can use the **Search Criteria** textbox
to filter the list by keywords.

**Step 5 –** Click **OK** to confirm configurations. The Configure Imported False Positive Exclusion
Filters window closes.

**Step 6 –** Click **Save** on the Sensitive Data view to save changes.

Access Analyzer now applies the imported list of False Positive Exclusion Filters to Sensitive Data
reports. If
all of the files in the import weren't meant to have the same Source and Criteria set, see the
[Editing False Positive Exclusion Filters](/docs/accessanalyzer/12.0/configuration/sensitive-data/exclusions/edit.md) topic for additional information.
