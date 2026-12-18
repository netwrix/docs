---
title: Scan Entra ID
description: Register an application for Access Analyzer, add the tenant as an Entra ID source, let its discovery run, and open the Entra ID identity reports.
sidebar_position: 3
---

Connect a Microsoft Entra ID tenant to Access Analyzer as a source. Its discovery reads the tenant's users, groups (including dynamic membership rules), directory roles, and memberships, and starts on its own after you add the source. The results appear in the **Entra Users** and **Entra Groups** reports, and they let Access Analyzer calculate effective permissions for SharePoint Online sources of the same tenant.

Access Analyzer signs in to the tenant as an application, not as a user, so the first job is an app registration with a client secret.

## Before You Start

**In Entra ID.** You need an administrator who can create an app registration and grant admin consent for its permissions. The registration needs Microsoft Graph application permissions that let Access Analyzer read users, groups, and directory roles; discovery never writes to the directory. When you add the source, **Test connection** checks that the app has the permissions it needs.

**The network.** The Access Analyzer server needs outbound HTTPS (TCP 443) to the Microsoft sign-in and Microsoft Graph endpoints for your tenant's cloud.

**In Access Analyzer.** Sign in with the Admin role.

:::note

Registering this application doesn't let people sign in to Access Analyzer with their Microsoft accounts. Set that up separately under [Single sign-on](../../configuration/settings/single-sign-on.md).

:::

## 1. Register an Application in Entra ID

1. In the Microsoft Entra admin center, create an app registration for Access Analyzer.
2. On the registration's **Overview** page, copy the **Application (client) ID** and the **Directory (tenant) ID**. You need both in later steps.
3. Under **Certificates & secrets**, create a client secret.
4. Copy the secret value; Entra ID shows it only once.
5. Under **API permissions**, add the Microsoft Graph application permissions that grant read access to users, groups, and directory roles.
6. Grant admin consent for the tenant.

Record the secret's expiry date. When you rotate it, update the service account you create in the next section.

## 2. Create the Service Account

Entra ID sources use a **Client ID/secret** service account. The tenant isn't part of the account; you enter it on the source in the next section.

1. Go to **Configuration > Service accounts** and click **Add service account**.
2. In **Name**, enter a unique name, for example `entra-access-analyzer-app`.
3. In **Service account type**, select **Client ID/secret**.
4. In **Client (application) ID**, paste the **Application (client) ID** from the registration.
5. In **Client secret**, paste the secret value.
6. Click **Add service account**.

![Add service account drawer with the Client ID/secret type selected](/images/accessanalyzer/26.1/service-accounts/add-client-id-secret.webp)

The [Client ID and secret](../../configuration/service-accounts/client-id-secret.md) page covers editing the account when you rotate the secret.

## 3. Add the Source

The **Add source** page has three steps for an Entra ID source: **Connection**, **Discovery**, and **Schedule**. Click **Next** to move from one step to the next. Access Analyzer saves nothing until you click **Add source** on the last step.

### Connection

1. Go to **Discovery > Sources** and click **Add source**.
2. In **Source type**, select **Entra ID**.
3. Under **Details**, enter a **Name**, such as the tenant's primary domain, for example `contoso.onmicrosoft.com`.
4. Under **Connection**, in **Tenant ID**, paste the **Directory (tenant) ID**.
5. In **Azure cloud**, leave **Azure (Commercial)** selected. If the tenant is in a government or China cloud, select **Azure Government (GCC)**, **Azure Government (GCC High)**, **Azure Government (DoD)**, or **Azure China (21Vianet)** instead.
6. Under **Access**, in **Service account**, select the account you created in the previous section.
7. Click **Test connection**. Access Analyzer signs in as the application and validates its permissions. Success shows a **Connection successful** message; failure shows a **Connection failed** alert with the reason.
8. Click **Next**.

![Connection step of the Add source page for an Entra ID source](/images/accessanalyzer/26.1/sources/add-entra-id.webp)

If a deployed agent carries a label, the step also shows **Agent**. Leave it at **Any agent** unless some agents can't reach Microsoft Graph; see [Agent](../../admin/discovery-and-classification/settings.md#agent). Field details are on the [Entra ID](../../configuration/sources/entra-id.md) source page.

### Discovery

1. On the **Discovery** step, leave **Workers** at 8. Entra ID has no differential mode: every run reads the whole tenant.
2. Click **Next**.

[Entra ID discovery settings](../../admin/discovery-and-classification/settings.md#entra-id-discovery-settings) describes the setting.

### Schedule

There's no start time or frequency to pick. With automatic discovery on, discovery starts its next run as soon as its previous run and that run's report refresh have finished.

1. On the **Schedule** step, leave **Enable automatic discovery** on. It's on for a new source.
2. In **Refresh at least every**, keep 5 days or lower it, for example to 1 day, so that the group memberships the SharePoint reports rely on stay current even when the server is busy with other sources.
3. Click **Add source**.

Access Analyzer saves the source and returns to the Sources page. [Schedule and data freshness](../../admin/discovery-and-classification/schedule-and-freshness.md) explains the refresh interval and blackout schedules.

## 4. Follow the First Run

There's nothing to create or start. With **Enable automatic discovery** on, discovery of the tenant starts on its own.

Click the source's row on the Sources page to follow the run on its **Discovery** card, or go to **Discovery > History** and find the row for the source. The list refreshes on its own; the status moves from **Pending** through **Running** and **Post-processing** to **Completed**, and **Progress** shows how many directory objects discovery read.

![History page listing discovery runs of several sources with their job type, source type, status, progress, duration, and start time](/images/accessanalyzer/26.1/discovery/history.webp)

If the status is **Failed**, click the run's row, click **Open full view**, and check the **Logs** tab. A sign-in error points at the client ID, secret, or tenant ID; a permission error means the app registration is missing a Graph permission or its admin consent. After you fix the cause, click **Run now** on the source's **Discovery** card to run again right away. [Run history](../../admin/discovery-and-classification/history.md) lists every status.

## 5. Check the Reports

Go to **Reports > Identity** and open the **Entra ID** tab.

![Identity reports page on the Entra ID tab](/images/accessanalyzer/26.1/dashboards-reports/reports-identity-entra-id.webp)

| Report | What it shows |
|--------|---------------|
| **Entra Users** | User accounts with multi-factor authentication (MFA) status, licenses, and sign-in activity |
| **Entra Groups** | Groups with their membership, type, and assigned licenses |

Neither report has filters; open one and click **Refresh** to load the latest discovery results. Entra ID data has no dashboard of its own, and the Active Directory dashboard covers on-premises domains only.

If you plan to add SharePoint Online, do it after this source's first discovery run has completed. The [Scan SharePoint Online](./sharepoint-online.md) guide explains how the two fit together. [Identity reports](../../admin/dashboards-reports/reports/identity.md) describes each report's columns.
