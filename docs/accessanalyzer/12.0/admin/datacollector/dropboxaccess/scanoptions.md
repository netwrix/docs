---
title: "DropboxAccess: Scan Options"
description: "Generate an Access Token on the DropboxAccess Scan Options page so Access Analyzer can scan your Dropbox environment, then use it in a Connection Profile."
sidebar_position: 40
---

# DropboxAccess: Scan Options

Use the Scan Options page to authorize Access Analyzer to generate an Access Token allowing the
DropboxAccess Data Collector to access and scan an organization’s Dropbox environment. The
Connection Profile uses the Access Token as its credential.

:::note
You only need to generate the Access Token once, before the first job that uses the DropboxAccess
Data Collector in a query.
:::


The Scan Options page is a wizard page for the following categories:

- Scan Dropbox Access
- Scan for Sensitive Content

To create the Access Token:

![Dropbox Access Auditor Data Collector Wizard Scan Options page](/images/accessanalyzer/12.0/admin/datacollector/dropboxaccess/scanoptions.webp)

**Step 1 –** Click the **Authorize** button to access the Dropbox Authentication page.

![Dropbox Log in page](/images/accessanalyzer/12.0/admin/datacollector/dropboxaccess/scanoptionsdropboxlogin.webp)

**Step 2 –** On the Dropbox Authentication page, log in as the Team Administrator.

![Copy Access Token](/images/accessanalyzer/12.0/admin/datacollector/dropboxaccess/scanoptionsaccesstoken.webp)

**Step 3 –** After Dropbox generates the Access Token, click **Copy to Clipboard**. Click **Next**
to finish choosing the configuration options or click **Cancel** to close the Dropbox Access Auditor
Data Collector Wizard.

Create a Connection Profile using this access token as the credential. See the
[Custom Dropbox Connection Profile & Host List](/docs/accessanalyzer/12.0/admin/datacollector/dropboxaccess/configurejob.md) topic for additional information on
configuring the Dropbox credential.

:::tip
Assign this Connection Profile to the job group or job that targets the Dropbox environment.
:::
