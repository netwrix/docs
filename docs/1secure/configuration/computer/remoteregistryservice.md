---
title: "Enable Remote Registry Service"
description: "Learn how to set the Remote Registry service to start automatically and confirm it is running on the target server for 1Secure on Windows Server."
sidebar_position: 60
---

# Enable Remote Registry Service

**To enable the Remote Registry service:**

**Step 1 –** Navigate to Start > Windows Administrative Tools > Services.

![Services Console](/images/1secure/configuration/computer/manualconfig_genevents_remoteregistry2016.webp)

**Step 2 –** In the Services window, locate the Remote Registry service, right-click it and select
**Properties**.

**Step 3 –** In the Remote Registry Properties dialog box, ensure the Startup type parameter is
set to _Automatic_ and click **Start**.

![Remote Registry Properties dialog box](/images/1secure/configuration/computer/manualconfig_genevents_remoteregistry_start2016.webp)

**Step 4 –** In the Services window, ensure that the Remote Registry service has the _Running_
status on Windows Server 2012 and above.

:::note
Enable the Remote Registry service on the target server.

:::
