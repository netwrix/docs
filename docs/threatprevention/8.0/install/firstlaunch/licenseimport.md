---
title: "Import the License"
description: "Learn how to import a Threat Prevention license key by saving the .key file to the SIEnterpriseManager folder, and when to restart Enterprise Manager."
sidebar_position: 10
---

# Import the License

Threat Prevention comes with a temporary 6-day license.

**Step 1 –** Contact your Netwrix Sales Representative and request for a license key.

:::note
The .key file from sales must contain 'stealthintercept' in its name for Threat Prevention
to recognize it and convert it to a .lic file.
:::


**Step 2 –** Save the license key file to the following folder:

**…\Netwrix\Netwrix Threat Prevention\SIEnterpriseManager**

![Import License](/images/threatprevention/8.0/install/importlicense.webp)

**Step 3 –** The SIEnterpriseManager service automatically recognizes and imports the file.

**Step 4 –** (Optional) Restarting Enterprise Manager is often required after importing a new
license key as that would stop the application from alerting about the expired license.

The license key has been successfully imported. The organization’s license information is available
on the [License Manager Window](/docs/threatprevention/8.0/admin/navigation/licensemanager.md).
