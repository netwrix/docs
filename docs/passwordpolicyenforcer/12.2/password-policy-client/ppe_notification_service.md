---
title: "PPE Notification Service"
description: "Use PPENotificationService.exe to trigger a test notification or run a self test that checks the Windows notifications configuration."
sidebar_position: 20
---

# PPE Notification Service

During the Password Policy Client installation, select the **Windows notifications** component to also install `PPENotificationService.exe`. You can use it to trigger a test notification or run a self test that checks the system configuration.

You can trigger a test notification popping up on the screen by running the following command:

```powershell
& 'C:\Program Files\Netwrix\Password Policy Enforcer\PPENotificationService.exe' `
    --test-notification
```

You can also perform a self test with the following command:

```powershell
& 'C:\Program Files\Netwrix\Password Policy Enforcer\PPENotificationService.exe' `
    --self-test
```

It will generate a report and a log entry, saving them into `C:\Program Files\Netwrix\Password Policy Enforcer\Logs\` and `C:\Program Files\Netwrix\Password Policy Enforcer\Data\`, respectively.
