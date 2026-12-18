---
title: Scan SharePoint Online
description: Connect a SharePoint Online tenant with a certificate-based app registration, set up discovery and classification, and find the results in the reports.
sidebar_position: 4
---

Connect one Microsoft 365 tenant's SharePoint Online sites and OneDrive drives to Access Analyzer and set up its two processes: discovery, which collects sites, permissions, and sharing links, and classification, which classifies the documents discovery found. Both start on their own after you add the source. At the end you'll have data in the Data security dashboard and the SharePoint reports.

Access Analyzer calls the source type **SharePoint Online**. It signs in to the tenant as an application with a certificate, so setup alternates between Access Analyzer and the Microsoft Entra app registration.

## Before You Start

**In Entra ID.** You need an administrator who can create an app registration, upload a certificate to it, and grant admin consent for its permissions. The registration needs application permissions that let Access Analyzer read SharePoint sites, their permissions, and their files. Don't create a client secret for it: SharePoint Online sources authenticate only with a certificate, and Access Analyzer generates that certificate for you in step 1.

**The network.** The Access Analyzer server needs outbound HTTPS (TCP 443) to `login.microsoftonline.com`, `graph.microsoft.com`, and your tenant's SharePoint hosts (`<tenant>.sharepoint.com` and `<tenant>-my.sharepoint.com`).

**An Entra ID source for the same tenant.** SharePoint Online discovery records Entra ID users and groups by object ID only. Access Analyzer takes their names and group memberships from the latest completed discovery run of an Entra ID source for the same tenant. Follow [Scan Entra ID](./entra-id.md) first. Without it, the reports can't show names for Entra ID users and groups or expand Entra ID group membership.

**In Access Analyzer.** Sign in with the Admin role.

## 1. Create the Service Account and Its Certificate

SharePoint Online sources use a **Client ID/certificate** service account. Unlike an Entra ID source, which records the tenant ID on the source itself, a SharePoint Online source takes the tenant ID from the service account.

1. In the Microsoft Entra admin center, create an app registration for Access Analyzer.
2. On the registration's **Overview** page, copy the **Application (client) ID** and the **Directory (tenant) ID**.
3. In Access Analyzer, go to **Configuration > Service accounts** and click **Add service account**.
4. In **Name**, enter a unique name, for example `sharepoint-access-analyzer-app`.
5. In **Service account type**, select **Client ID/certificate**.
6. In **Client (application) ID**, paste the **Application (client) ID**.
7. In **Tenant ID**, paste the **Directory (tenant) ID**.
8. Under **Certificate**, leave **Generate for me** selected. When you save the account, Access Analyzer creates a self-signed RSA-2048 certificate valid for one year.
9. Click **Add service account**.
10. In the **Account created and certificate generated** message, note the thumbprint and expiry date.
11. Click **Download certificate (.pem)** and save the file.
12. Click **Done**.

![Add service account drawer with the Client ID/certificate type selected](/images/accessanalyzer/26.1/service-accounts/add-client-id-certificate.webp)

If your organization issues its own certificates, select **Upload my own** instead and provide a `.pem` file, up to 1 MB, that contains both the certificate and its unencrypted private key. Access Analyzer rejects expired certificates and PFX files. The [Client ID and certificate](../../configuration/service-accounts/client-id-certificate.md) page covers both options and what to do when the certificate is due to expire.

## 2. Upload the Certificate to the App Registration

1. In the Microsoft Entra admin center, open the app registration.
2. Under **Certificates & secrets**, upload the `.pem` file you downloaded. It holds only the public certificate.
3. Check that the thumbprint Entra ID shows matches the one from step 1.
4. Add the application permissions Access Analyzer needs.
5. Grant admin consent for the tenant.

:::warning

The generated certificate expires one year after you create the account, and the source's discovery and classification runs fail when it does. When you regenerate or replace it in Access Analyzer, upload the new public certificate to the app registration right away, before the source's next run starts.

:::

## 3. Add the Source

The **Add source** page has four steps for a SharePoint Online source: **Connection**, **Discovery**, **Classification**, and **Schedule**. Click **Next** to move from one step to the next. Access Analyzer saves nothing until you click **Add source** on the last step.

### Connection

1. Go to **Discovery > Sources** and click **Add source**.
2. In **Source type**, select **SharePoint Online**.
3. Under **Details**, enter a **Name**, such as the tenant name, for example `Contoso SharePoint`.
4. Under **Connection**, in **SharePoint domain**, enter the tenant's SharePoint host, for example `contoso.sharepoint.com`.
5. Leave **Azure cloud** at **Azure (Commercial)** unless the tenant is in a government or China cloud.
6. Under **Access**, in **Service accounts**, select the service account you created earlier. You can select more than one: requests rotate across the selected app registrations, each with its own SharePoint request budget.
7. Click **Test connection**. Access Analyzer signs in with the certificate and checks that the registration can reach the tenant. A **Connection successful** message confirms it; a **Connection failed** alert gives the reason. If it fails, confirm that you uploaded the certificate and granted admin consent.
8. Click **Next**.

![Connection step of the Add source page for a SharePoint Online source](/images/accessanalyzer/26.1/sources/add-sharepoint-online.webp)

If a deployed agent carries a label, the step also shows **Agent**. Leave it at **Any agent** unless some agents can't reach the tenant; see [Agent](../../admin/discovery-and-classification/settings.md#agent). Field details are on the [SharePoint Online source](../../configuration/sources/microsoft-365.md) page.

### Discovery

Discovery collects the tenant's site collections, sites, lists, folders, and documents, with their permissions, sharing links, and SharePoint groups. Classification picks its documents from the inventory that discovery builds.

1. On the **Discovery** step, leave the settings at their defaults for a first run: **Workers** 3, **Differential scan** on, **Collect OneDrive** on, **Include all site collections** selected under **URL scope**, and no entries in **Exclude site collections** or **Exclude URLs**, so discovery covers every site collection and every OneDrive drive. If the app registration has [service prioritization in SharePoint](https://learn.microsoft.com/en-us/sharepoint/sharepoint-prioritization) enabled, set **Workers** to 24 instead.
2. Click **Next**.

To narrow discovery later, click **Edit source** in the source's dialog and open the **Discovery** step. For example, to collect only the marketing site collection, select **Include specific site collections** and enter `https://contoso.sharepoint.com/sites/marketing`; this list takes no wildcards. **Exclude site collections** and **Exclude URLs** accept the `*` wildcard. While automatic discovery is on, a scope change restarts a discovery run in progress, so saving it during a run asks **Save and restart discovery?** first; see [Change settings while a run is in progress](../../admin/discovery-and-classification/index.md#change-settings-while-a-run-is-in-progress). The best **Workers** value is 3 for each service account the source uses, or 24 for an account whose app registration has service prioritization in SharePoint. Beyond those values, raise it only while runs finish without throttling; when SharePoint throttles requests, every worker pauses. With **Differential scan** on, the first discovery run reads every site collection in scope, and later runs read only what changed, from the SharePoint change log. [SharePoint Online discovery settings](../../admin/discovery-and-classification/settings.md#sharepoint-online-discovery-settings) describes each setting.

### Classification

Classification downloads documents from discovery's inventory and runs classifiers against them. By default it classifies only the file types on **Include list** and skips documents larger than 10 MB; both settings are on **Settings > Classification > Files** with **SharePoint** selected in **Source type**; see [Classification settings](../../configuration/settings/application.md#file-server-scanning-and-sharepoint-scanning).

1. On the **Classification** step, under **Classifiers**, select **Specific classifiers** and select the classifiers to run, such as **Credit Cards**. To run every published classifier that has certain labels instead, select **Classifiers matching labels** and enter them under **Classifier labels**.
2. Leave the SharePoint Online settings at their defaults: **Workers** empty, which uses **Classification workers** under **Limits > Advanced** on **Settings > Classification > General**, **Include all site collections**, and **Differential scan** on.
3. Click **Next**.

:::note

The **Classification** step lists only published classifiers. Select the ones you care about before you click **Add source**: with automatic classification on, the first classification run follows the first discovery run.

:::

[Classifiers](../../configuration/classifiers/index.md) describes the built-in classifiers and how to build your own.

### Schedule

There's no start time or frequency to pick. With automatic runs on, each process starts its next run as soon as its previous run and that run's report refresh have finished.

1. On the **Schedule** step, leave **Enable automatic discovery** and **Enable automatic classification** on. Both are on for a new source.
2. Leave **Refresh at least every** at 5 days for each process, or lower it for data that must stay more current, for example to 2 days for discovery. When the server can't run every source at once, the processes nearest the end of their interval go first.
3. Click **Add source**.

![Schedule step of the Add source page with the automatic switch, the refresh interval, and the blackout schedule switch for discovery and classification](/images/accessanalyzer/26.1/discovery/schedule-step.webp)

Access Analyzer saves the source and returns to the Sources page. [Schedule and data freshness](../../admin/discovery-and-classification/schedule-and-freshness.md) explains the refresh interval and blackout schedules.

## 4. Follow the First Runs

There's no scan to create or start. With **Enable automatic discovery** on, discovery of the tenant starts on its own, and classification starts after the first discovery run that ends without failing. A first discovery run of a large tenant takes a while.

Click the source's row on the Sources page to follow the run on its **Discovery** card, or go to **Discovery > History**. The list refreshes on its own, and discovery updates the **Progress** column about every 5 minutes as it reads the tenant. For example, select the tenant in the **Source** filter and **Discover** in the **Job type** filter to list only its discovery runs.

![History page listing discovery runs of several sources with their job type, source type, status, progress, duration, and start time](/images/accessanalyzer/26.1/discovery/history.webp)

If the status is **Failed**, click the run's row, click **Open full view**, and check the **Logs** tab. A sign-in error points at the certificate or the app registration. After you fix the cause, click **Run now** on the source's **Discovery** card to run again right away. [Run history](../../admin/discovery-and-classification/history.md) lists every status.

## 5. Check the Dashboards and Reports

Dashboards and reports don't refresh on their own. Open one and click **Refresh** to reload it; results from a run that has just finished can take some time to appear.

**Dashboards > Data security** shows the tenant in **Total Data Repositories**, **Total Objects Scanned**, **Permissions Analyzed**, **SharePoint Sites by Type**, and **Data Source Inventory**. After the first classification run, **Sensitive Data Findings** and **Sensitive Data by Source** include SharePoint too.

**Reports > Data**, on the **SharePoint** tab, has four reports.

![Data reports page on the SharePoint tab](/images/accessanalyzer/26.1/dashboards-reports/reports-data-sharepoint.webp)

| Report | Needs | What it shows |
|--------|-------|---------------|
| **Shared Links** | Discovery | Anonymous and company-wide sharing links that expose content externally |
| **High-Risk ACLs** | Discovery | Sites and libraries with overly permissive access control entries |
| **Open Access** | Discovery | Content that all authenticated users can reach without restriction |
| **Sensitive Data Overview** | Classification | Sensitive data classifications across SharePoint sites |

**Shared Links** also appears under **Reports > Compliance** for each framework. The other three SharePoint reports appear only on the **Data** page. [Data reports](../../admin/dashboards-reports/reports/data.md) describes every report and its filters, and the [Data security dashboard](../../admin/dashboards-reports/dashboards/data-security.md) page covers each card.
