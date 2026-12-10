---
title: "PPE Notification Service"
description: "Use PPENotificationService.exe to trigger a test notification or run a self test that checks the Windows notifications configuration."
sidebar_position: 20
---

# PPE Notification Service

During the Password Policy Client installation, select the **Windows notifications** component to also install `PPENotificationService.exe`. You can use it to trigger a test notification or run a self test that checks the system configuration.

To display a test notification on the screen, run the following command:

```powershell
& 'C:\Program Files\Netwrix\Password Policy Enforcer\PPENotificationService.exe' `
    --test-notification
```

You can also perform a self test with the following command:

```powershell
& 'C:\Program Files\Netwrix\Password Policy Enforcer\PPENotificationService.exe' `
    --self-test
```

The self test writes a report to `C:\Program Files\Netwrix\Password Policy Enforcer\Data\` and a log entry to `C:\Program Files\Netwrix\Password Policy Enforcer\Logs\`.
