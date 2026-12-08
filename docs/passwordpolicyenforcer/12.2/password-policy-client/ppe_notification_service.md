---
title: "PPE Notification Service"
description: "Use PPENotificationService.exe to trigger a test notification or run a self test that checks the Windows notifications configuration."
sidebar_position: 20
---

# PPE Notification Service

During the Password Policy Client installation, select the **Windows notifications** component to also install `PPENotificationService.exe`. You can use it to trigger a test notification or run a self test that checks the system configuration.

You can trigger a test notification by running the following command:

```powershell
& 'C:\Program Files\Netwrix\Password Policy Enforcer\PPENotificationService.exe' `
    --test-notification
```

Alternatively, you can run a self test via the following command:

```powershell
& 'C:\Program Files\Netwrix\Password Policy Enforcer\PPENotificationService.exe' `
    --self-test
```
