---
title: "Run the Add-On with PowerShell"
description: "Learn how to run the Netwrix Auditor add-on for IBM QRadar in Windows PowerShell, add script parameters, and apply filters to Activity Records."
sidebar_position: 30
---

# Run the Add-On with PowerShell

First, provide a path to your add-on followed by script parameters with their values. Each parameter
is preceded with a dash; a space separates a parameter name from its value. You can skip some
parameters— the script uses a default value unless you explicitly define it. If necessary,
modify the parameters as required.

**To run the add-on with PowerShell:**

**Step 1 –** On computer where you want to execute the add-on, start Windows PowerShell.

**Step 2 –** Enter a path to the add-on, or drag and drop the add-on file into the console
window.

**Step 3 –** Add script parameters. The console will look similar to the following:

Windows PowerShell

Copyright (C) 2014 Microsoft Corporation. All rights reserved.

PS C:\Users\AddOnUser> C:\Add-ons\Netwrix_Auditor_Add-on_for_IBM_QRadar.ps1 - NetwrixAuditorHost
172.28.6.15

**NOTE:** If the script path contains spaces (e.g., _C:\Netwrix Add-ons_), enclose it in double
quotes and insert the ampersand (**&**) symbol in front (e.g., & "_C:\Netwrix Add-ons_").

**Step 4 –** Press **Enter**.

Depending on the number of Activity Records stored in Netwrix Auditor Audit Database execution may
take a while. Ensure the script execution completed successfully. The add-on creates the Netwrix Auditor
**Integration** event log and fills it with events.

By default, the Netwrix Auditor **Integration** event log size is set to **1GB**, and retention is
set to "_Overwrite events as needed_". See the
[Integration Event Log Fields](/docs/auditor/10.9/integrations/siem/ibmqradar/integrationeventlog.md) topic for additional information.

**NOTE:** The add-on trims event records with more than 30,000 characters.

At the end of each run, the script creates the
**Netwrix_Auditor_Event_Log_Export_Add-on_EventIDs.txt** file. It defines mapping between the
Activity Records and related Event IDs . You can use this file to track possible duplicates of Event
IDs created at each script execution. Duplicates, if any, are written to the
**Netwrix_Auditor_Event_Log_Export_Add-on_EventIDsDuplicates.txt** file.

Similarly, the add-on also creates the **Netwrix_Auditor_Event_Log_Export_Add-on_CategoriesIDs.txt**
file that defines mapping between the Data Source and related Category ID.

## Applying Filters

Every time you run the script, Auditor makes a timestamp. The next time you run the script, it will
start retrieving new Activity Records. Consider the following:

- By default, the add-on doesn't apply any filters when exporting Activity Records. If you are
  running the add-on for the first time (there is no timestamp yet) with no filters, it will export
  Activity Records for the last month only. This helps to optimize solution performance during the
  first run. At the end of the first run, the add-on creates the timestamp, and the next run starts
  exporting from that timestamp.

- However, if you specify a time period for exporting Activity Records, the add-on applies this
  filter at the first run and every run after that.
