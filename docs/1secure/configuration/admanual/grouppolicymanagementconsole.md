---
title: "Group Policy Management Console"
description: "Install GPMC on the Netwrix Cloud Agent computer to audit Group Policy on Windows Server 2012 and above, Windows 8.1, or Windows 10."
sidebar_position: 80
---

# Group Policy Management Console

Group Policy Management Console is an administrative tool for managing Group Policy across the
company. To audit Group Policy, install Group Policy Management Console on the computer where
Netwrix Cloud Agent resides.

**To install GPMC on Windows Server 2012 and above:**

1. Navigate to **Start** > **Control Panel** > **Programs and Features** > **Turn Windows features
   on or off**.
2. In the **Add Roles and Features Wizard** dialog that opens, proceed to the **Features** tab in
   the left pane, and then select **Group Policy Management**.
3. Click **Next** to proceed to confirmation page.
4. Click **Install** to enable it.

**To install GPMC on Windows 8.1 and Windows 10:**

1. Download and install the Remote Server Administrator Tools for your OS. The tools include Group
   Policy Management Console:

    - [Windows 8.1](http://www.microsoft.com/en-us/download/details.aspx?id=39296)
    - [Windows 10](https://www.microsoft.com/en-us/download/details.aspx?id=45520)

2. Navigate to **Start** > **Control Panel > Programs and Features** > **Turn Windows features on or
   off**.
3. Navigate to **Remote Server Administration Tools** > **Feature Administration Tools** and select
   **Group Policy Management Tools**.
