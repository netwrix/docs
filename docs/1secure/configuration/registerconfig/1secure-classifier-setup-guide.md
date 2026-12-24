---
title: "Configure SharePoint Online Classification App"
description: "Deploy the Netwrix 1Secure Classifier in Azure, then use its guided installation page to register it and link it to SharePoint Online."
sidebar_position: 30
---

# Configure SharePoint Online Classification App

The Netwrix 1Secure Classifier runs in your own Azure subscription and classifies SharePoint Online (SPO) content for the **SharePoint Online Data Classification** connector. You deploy the classifier from the Azure Marketplace, then follow the guided installation page that it hosts at its own address. The page checks each setup step and tells you what to fix.

Complete the setup in this order:

1. [Create the connector in 1Secure](#create-the-data-classification-connector)
2. [Deploy the classifier in Azure](#deploy-the-classifier-in-azure)
3. [Open the guided installation page](#open-the-guided-installation-page)
4. [Check the Azure configuration](#check-the-azure-configuration)
5. [Register the classifier in 1Secure](#register-the-classifier-in-1secure)
6. [Link the classifier to SharePoint Online](#link-the-classifier-to-sharepoint-online)

## Prerequisites

### Azure

- A new, empty resource group for the classifier.
- On that resource group, the **Contributor** and **Role Based Access Control Administrator** roles (or **Owner**). Deployment assigns roles to the classifier's managed identity, so **Contributor** alone isn't enough.
- If you choose the restricted role option (see [Deploy the classifier in Azure](#deploy-the-classifier-in-azure)), you also need permission to create role definitions, for example **Owner**. **Role Based Access Control Administrator** alone isn't enough.
- If you [link the classifier manually](#link-the-classifier-manually), a Key Vault role that can add secrets and read certificates in the classifier's Key Vault, such as **Key Vault Secrets Officer** and **Key Vault Certificates Officer**.

### Microsoft Entra ID

- A SharePoint app registration (see [App Registration and Configuration in Microsoft Entra ID](/docs/1secure/configuration/registerconfig/registerconfig.md)), and a role that can manage it and grant admin consent, for example **Application Administrator** or **Cloud Application Administrator**.
- The following application permissions on the app registration, with admin consent granted:

| API | Permissions |
|---|---|
| Microsoft Graph | `InformationProtectionPolicy.Read.All`, `Directory.Read.All`, `Sites.Read.All` (or `Sites.ReadWrite.All`) |
| SharePoint | `Sites.FullControl.All` |
| Office 365 Management APIs | `ActivityFeed.Read` |

A new permission or certificate can take a few minutes to take effect.

### Netwrix 1Secure

- A SharePoint Online source. See [Microsoft 365 Permissions](/docs/1secure/configuration/registerconfig/permissions.md) for the permissions the source needs.

## Create the data classification connector

1. Log in to 1Secure.
2. Go to **Configuration** > **Sources**. If you're a Managed Service Provider (MSP), go to **Configuration** > **Managed organizations**, select the child tenant, then open that tenant's **Sources**.
3. Select the SharePoint Online source's **Connectors**.
4. Select **Add/Edit SharePoint Online Data Classification**.

Keep this page open. You return to it when you [register the classifier](#register-the-classifier-in-1secure).

## Deploy the classifier in Azure

1. In the Azure portal, create a resource group.
2. In the Azure Marketplace, open **Netwrix 1Secure User-Hosted Data Classifier**.
3. Select your **Subscription** and the **Classifier Functions** plan, then click **Create**.

   ![Azure Marketplace listing for the Netwrix 1Secure User-Hosted Data Classifier](/images/1secure/configuration/registerconfig/marketplace-listing.webp)

4. On the **Basics** tab, select the resource group and the **Region**.
5. Enter a **Resource name prefix**, for example `CompanyName-1Secure`. Azure names the main resources from it: `<prefix>-classifier`, `<prefix>-textextraction`, `<prefix>-kv`, `<prefix>-sb-core`, and `<prefix>-ai`.
6. Keep **Enable the guided installation page** selected. If you clear it, the classifier address shows the standard Azure Functions page. You then [get the registration values](#get-the-registration-values-manually) and [link the classifier](#link-the-classifier-manually) manually.
7. Optional: select **Guided Installation Restricted Role**. See [Guided installation role options](#guided-installation-role-options).

   ![Instance details with the region, resource name prefix, and guided installation options](/images/1secure/configuration/registerconfig/instance-details.webp)

8. Click **Review + create**, then **Create**.

The deployment creates the classifier and text extraction Function Apps, a Key Vault, a Service Bus namespace, a storage account, and Application Insights. It also gives the classifier's identity access to the Key Vault and to the Service Bus `1Secure-AccessKey` policy, and sets the text extraction API key.

### Guided installation role options

The guided page can turn itself off and show you the **Register function key** when the classifier's managed identity has access to its own Function App. **Guided Installation Restricted Role** sets which role provides that access:

| Setting | Role assigned on the classifier Function App | What the role can do |
|---|---|---|
| Cleared | The built-in **Website Contributor** role | Change settings, read keys, and restart, stop, or delete the app |
| Selected | A custom role that the deployment creates | Read and change the app's settings and read its function keys. It can't restart, stop, or delete the app |

## Open the guided installation page

The guided installation page checks your setup and shows the remaining steps. To see any installation details, you need a function key, which only people who can manage the app in Azure can get.

:::note
By default, Azure hosts the page at a publicly accessible address. Without IP restrictions, anyone can reach the page, but they can't see installation details without the function key. The page is optional. To limit exposure, use one or both of these options:

- Restrict access to the Function App by IP address in Azure. Allow your own IP address and the 1Secure IP addresses, because 1Secure must reach the classifier at the same address. Contact [Netwrix Support](https://www.netwrix.com/support.html) for the 1Secure IP addresses.
- [Turn off the page](#turn-off-the-guided-installation-page) when you aren't using it, or clear **Enable the guided installation page** when you deploy.
:::

1. In the Azure portal, open the classifier's resource group and select the `<prefix>-classifier` Function App.

   ![Classifier resource group with the classifier Function App highlighted](/images/1secure/configuration/registerconfig/resource-group.webp)

2. On the **Overview** page, copy the **Default domain**. This is the classifier's address.

   ![Overview page of the classifier Function App showing the default domain](/images/1secure/configuration/registerconfig/classifier-overview.webp)

3. Open that address in a browser. The **Verify your classifier setup** page opens.

   ![Verify your classifier setup page with the Function key field](/images/1secure/configuration/registerconfig/verify-setup.webp)

4. Get the `default` key of the `IndexPageSetup` function with one of these methods:
   - **Azure portal:** On the Function App, under **Functions**, select **IndexPageSetup**. Open the **Function Keys** tab and copy the value of the `default` key. The portal opens the **Code + Test** page first and may show an error there. You can ignore it.

     ![Function Keys tab of the IndexPageSetup function showing the default key](/images/1secure/configuration/registerconfig/function-keys.webp)

   - **Azure CLI:** In Azure Cloud Shell (Bash), or a terminal where you ran `az login`, run:

     ```bash
     az functionapp function keys list --subscription <subscription-id> -g <resource-group> -n <app-name> --function-name IndexPageSetup --query default -o tsv
     ```

5. Paste the key into **Function key** and click **Show status**.

The `IndexPageSetup` key only allows the setup checks that this page runs. The browser sends the key to the app over HTTPS and holds it only in the page's memory. Closing or reloading the tab clears it.

### Enter your 1Secure tenancy

The page uses your tenancy IDs to open its links in the right tenant. It reads them in your browser and doesn't send them anywhere.

1. Under **Create 1Secure SPO Data Classification Connector**, select **1Secure Managed Account**, or **1Secure Managing Account** if you're an MSP.
2. Paste the address of any 1Secure page for your tenancy. If you're an MSP, paste the address of a page in the child tenant, or enter the managing and child tenancy IDs.

   ![Classifier Installation tab with the installation status and the tenancy field](/images/1secure/configuration/registerconfig/installation-status.webp)

### Setup sections and check statuses

The **Classifier Installation** tab has three setup sections: **Configure the Classifier in Azure**, **Register the Classifier in 1Secure**, and **Set Up Classifier Link to SPO**. Each section lists its checks with a status:

| Status | Meaning |
|---|---|
| **Passed** | The check succeeded. A section collapses when all its checks pass. |
| **Failed** | The check needs attention. The page shows a fix beside it. |
| **Waiting** | The check hasn't run because an earlier step isn't complete. |

The page repeats the checks every 30 seconds. New role assignments and certificates can take a few minutes to pass. To do a section's steps in the Azure portal instead, click **Complete manually**.

## Check the Azure configuration

**Configure the Classifier in Azure** checks the app settings (text extraction key and address, Key Vault address, and user agent), the Service Bus queue, and the Service Bus connection string. A new deployment should already pass these checks. If a check fails, run the command that the page shows.

If the text extraction API key is missing, run the script that the page shows, or set the key manually:

1. Open the `<prefix>-textextraction` Function App and go to **App keys**.
2. Copy the `default` key.
3. Open the `<prefix>-classifier` Function App and go to **Settings** > **Environment variables**.
4. Set `TextExtraction__ApiKey` to the key you copied.
5. Click **Apply** and confirm.

The app restarts, so the status can take a minute to update.

## Register the classifier in 1Secure

The checks under **Register the Classifier in 1Secure** stay **Failed** until you register.

![Register the Classifier in 1Secure section before registration, with failed checks](/images/1secure/configuration/registerconfig/register-classifier.webp)

1. On the guided page, under **Register the Classifier in 1Secure**, expand **Get registration values for 1Secure**.
2. Return to the connector form that you opened in [Create the data classification connector](#create-the-data-classification-connector).
3. Complete the following fields:

   | 1Secure field | Value |
   |---|---|
   | **Source name** (optional) | A label that identifies the source in the classifier's source list |
   | **Classifier Function App Url** | The classifier's address, for example `https://<prefix>-classifier.azurewebsites.net` |
   | **Service Bus SAS Connection String** | The primary connection string of the Send-only `1Secure-AccessKey` policy on `<prefix>-sb-core` |
   | **Register function key** | The `default` key of the classifier's `UserHostedRegistration` function. 1Secure uses it once to register and doesn't store it |

4. Click **Register in 1Secure**. The remaining connector fields appear after registration succeeds.
5. Save the connector.

The guided page's checks update without a reload, and the **Set Up Classifier Link to SPO** section becomes available.

### Get the registration values manually

Copy the values from the Azure portal if you don't use the guided page, or if the page shows a command instead of a value. A command means that the classifier's identity can't read the value.

- **Service Bus SAS Connection String:** Open the `<prefix>-sb-core` namespace and go to **Shared access policies**. Open `1Secure-AccessKey` and copy the **Primary connection string**. If the policy is missing, create a policy with that name and select only the **Send** claim.
- **Register function key:** Open the `<prefix>-classifier` Function App. Under **Functions**, select **UserHostedRegistration**, open the **Function Keys** tab, and copy the `default` key.

## Link the classifier to SharePoint Online

Register the classifier before you complete this section. Until then, the page shows "No registered source was found."

![Set Up Classifier Link to SPO section with the tenant ID, client ID, and certificate options](/images/1secure/configuration/registerconfig/link-to-spo.webp)

1. In Microsoft Entra ID, open your SharePoint app registration and copy its tenant ID and client ID.
2. On the guided page, under **Set Up Classifier Link to SPO**, select the source from the **Source** dropdown.
3. Enter the **App registration tenant ID** and the **App registration client ID**.
4. Click **Save and upload certificate**. The page saves the IDs in the Key Vault and uploads the classifier's certificate to the app registration. If the certificate is already on the app registration, click **Save only**.
5. In the app registration, add the application permissions listed in [Microsoft Entra ID](#microsoft-entra-id) and click **Grant admin consent**.

To upload the certificate yourself, click **Download certificate (.cer)**, then add the file to the app registration under **Certificates & secrets**.

The page then checks the client and tenant IDs, the Microsoft Graph sign-in, and each required permission. It also checks that the certificate is present and has more than 14 days before it expires. When a source's credentials work, the classifier sends the source's health to 1Secure.

Setup is complete when all three sections show **Passed**.

![Classifier Installation tab with all three setup sections passed](/images/1secure/configuration/registerconfig/installation-complete.webp)

### Link the classifier manually

Use these steps if you don't use the guided page. Register the classifier first. `<guid>` identifies the source in the secret and certificate names.

1. In Microsoft Entra ID, open your SharePoint app registration and copy its tenant ID and client ID.
2. In the Azure portal, open the `<prefix>-kv` Key Vault and go to **Objects** > **Secrets**.
3. Select the `source-auth-key-<guid>-tenant-id` secret and click **New Version**.
4. Paste the tenant ID as the secret value and click **Create**.
5. Select the `source-auth-key-<guid>-client-id` secret and click **New Version**.
6. Paste the client ID as the secret value and click **Create**.
7. Go to **Objects** > **Certificates** and select `sharepoint-auth-<guid>`.
8. Select the current version and click **Download in CER format**.
9. In the app registration, go to **Certificates & secrets** > **Certificates** and click **Upload certificate**.
10. Upload the certificate you downloaded and give it a name.
11. Add the application permissions listed in [Microsoft Entra ID](#microsoft-entra-id) and click **Grant admin consent**.

## Guided page tabs

More tabs appear on the guided page after the installation checks pass.

| Tab | What it does |
|---|---|
| **Classifier Installation** | Shows the three setup sections and their checks. |
| **Classifier Status** | Runs every check again when you click **Check health**. Each failed check says what to fix. |
| **Classifier Required Updates** | Lists optional commands that let the page show the Service Bus connection string and **Register function key**, and that set up log storage in a private `classifier-logs` container. Each command states the role it grants and why. |
| **Add Another Source** | Sets up another SharePoint source. See [Add another source](#add-another-source). |
| **Page Settings** | Turns the guided page off. See [Turn off the guided installation page](#turn-off-the-guided-installation-page). |
| **Troubleshooting** | Shows where to find logs and lists common errors. |

![Classifier Status tab with all checks passed](/images/1secure/configuration/registerconfig/classifier-status.webp)

## Add another source

Each SharePoint source has its own tenant ID, client ID, and certificate, and needs its own registration in 1Secure.

1. On the guided page, open the **Add Another Source** tab.
2. Create the new source's connector in 1Secure.
3. Register the connector with the three values that the tab shows.
4. Click **Check for the new source**.
5. Enter the new source's tenant ID and client ID.

![Add Another Source tab with the steps to create and register the new source](/images/1secure/configuration/registerconfig/add-another-source.webp)

## Turn off the guided installation page

You can turn the page off after setup is complete. To save this setting, the app's identity needs access to its own settings. That access comes from the role chosen at deployment or from the update on the **Classifier Required Updates** tab.

:::warning
You can't return to the guided page after you turn it off. You must turn it on again in the Azure portal.
:::

1. On the guided page, open the **Page Settings** tab.
2. Clear **Guided installation page enabled**.
3. Click **Save**.

![Page Settings tab with the Guided installation page enabled checkbox](/images/1secure/configuration/registerconfig/page-settings.webp)

The classifier address now shows the standard Azure Functions page. To turn the guided page on again:

1. In the Azure portal, open the `<prefix>-classifier` Function App and go to **Settings** > **Environment variables**.
2. Set `Guided_Installation` to `1`.
3. Click **Apply**.

## Troubleshooting

Start with the **Classifier Status** tab, or the **Classifier Installation** tab if setup isn't complete. Each failed check says what to fix.

### Logs

- **Application Insights:** Open the `<prefix>-ai` resource, then **Failures** or **Logs**. Search the `exceptions` and `traces` tables.
- **Log files:** Open the `classifier-logs` container in the storage account, if you set up log storage.
- **Live output:** Open **Log stream** on the classifier Function App.

### Symptoms and errors

| Symptom or error | Fix |
|---|---|
| The connector registers but stays **New** after a successful state crawl | Check Application Insights for classifier errors, then find the error in this table. |
| Classification stays **Pending** | Check that every check on the **Classifier Status** tab passed. Check the `state-classification` queue on `<prefix>-sb-core` for growing active or dead-letter counts. Check Application Insights. |
| The page doesn't load or the app doesn't start | In the classifier Function App, check **Log stream** and **Deployment Center**. The app must be able to pull its image. |
| "That key was not accepted" | Use the `IndexPageSetup` function key of the classifier app, not the text extraction app, and copy it without spaces. The app's `default` host key also works but grants far more access. |
| Registration in 1Secure fails | Enter only the HTTPS address in **Classifier Function App Url**, for example `https://<prefix>-classifier.azurewebsites.net`. Use the connection string of the `1Secure-AccessKey` policy. Check that 1Secure can reach the classifier from outside your network. |
| "No ClientId was specified" (`no_client_id`) | The client ID and tenant ID secrets are missing from the Key Vault. Complete [Link the classifier to SharePoint Online](#link-the-classifier-to-sharepoint-online). |
| `AADSTS700027`: client assertion contains an invalid signature | The certificate on the app registration is missing or wrong. Upload the source's `sharepoint-auth-<source>` certificate. A new upload can take a few minutes to work. |
| `AADSTS700016`: application not found in the directory | The client ID or tenant ID doesn't match the app registration. Copy both again from its **Overview** page. |
| Microsoft Graph or SharePoint returns 403 or "Access denied" | A permission is missing or lacks admin consent. See [Microsoft Entra ID](#microsoft-entra-id). |
| Key Vault returns Forbidden (`ForbiddenByRbac`) | Assign the classifier's identity the **Key Vault Secrets User**, **Key Vault Certificates Officer**, and **Key Vault Crypto User** roles on `<prefix>-kv`. |
| Text extraction returns 401 or times out | Set `TextExtraction__ApiKey` to the text extraction app's `default` key. Check that the app is running and that `TextExtraction__ApiBaseUrl` is its HTTPS address. |
| "The maximum entity size has been reached or exceeded for queue" | The classifier can't process Service Bus messages and the queue is full. See [Empty a full queue](#empty-a-full-queue). |
| "Name or service not known" | An environment variable holds an invalid URL. Check `FileDownload__ClientCredentialsKeyVaultUrl` and `TextExtraction__ApiBaseUrl`. |

### Empty a full queue

Find out why the classifier can't process messages before you empty the queue, or the queue fills again. Check the dead-letter queue and the errors in [Symptoms and errors](#symptoms-and-errors).

:::warning
Purging permanently deletes the waiting messages.
:::

1. In the Azure portal, open the `<prefix>-sb-core` namespace and select the `state-classification` queue.
2. Open **Service Bus Explorer**.
3. Switch **Peek Mode** to **Receive Mode**.
4. Click **Purge messages**.

The classifier processes the classifications on the next crawl.
