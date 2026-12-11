---
title: "Enable Remote Registry and Windows Management Instrumentation Services"
description: "Set the Remote Registry and Windows Management Instrumentation services to Automatic startup and confirm they show Running status in the Services window."
sidebar_position: 20
---

# Enable Remote Registry and Windows Management Instrumentation Services

**Step 1 –** Navigate to Start > Windows Administrative Tools > Services.

![Services Console](/images/1secure/configuration/computer/manualconfig_genevents_remoteregistry2016.webp)

**Step 2 –** In the Services window, locate the Remote Registry service, right-click it and select
**Properties**.

**Step 3 –** In the Remote Registry Properties dialog box, ensure the Startup type parameter is
set to _Automatic_ and click **Start**.

![Remote Registry Properties dialog box](/images/1secure/configuration/computer/manualconfig_genevents_remoteregistry_start2016.webp)

**Step 4 –** In the Services window, ensure that the Remote Registry service has the _Running_
status.

**NOTE:** Enable the Remote Registry service on the target server.

**Step 5 –** Locate the Windows Management Instrumentation service and repeat these steps.
