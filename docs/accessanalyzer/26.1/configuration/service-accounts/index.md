---
title: Service Accounts
description: Store the credentials Access Analyzer uses to read your sources and deploy agents, and manage them from one page.
---

A service account is a saved credential that Access Analyzer uses on your behalf: a Windows account that can read a file server, an app registration that can query Entra ID or SharePoint Online, or an SSH username and key. You create the account once, attach it to the sources that need it, and the discovery and classification of those sources authenticate with it. Rotate a password in one place and every source that uses it picks up the change.

Service accounts that read a source need read-only permissions. Access Analyzer collects metadata and permissions from your systems; it doesn't need to change anything there. The exception is the SSH username/key account used to deploy an agent: Access Analyzer signs in with it to install the agent software, so that user needs passwordless `sudo` on the target machine. See [Deploy an agent](../agents/deploy-agent.md).

Manage them at **Configuration > Service accounts**.

![Service accounts list with Name, Account Type, and Created At columns](/images/accessanalyzer/26.1/service-accounts/list.webp)

## The Service Accounts Page

The page lists every account in a table. Enter text in **Search service accounts…** to filter the list, and click **Clear filters** next to it to reset. **Add service account** opens the form.

| Column | What it shows |
|---|---|
| **Name** | The name you gave the account. Sources and the CSV import refer to accounts by this name. |
| **Account Type** | One of the four types; see [Service account types](#service-account-types). |
| **Created At** | When you created the account. The list sorts by this column, newest first, until you click another header. |
| **Last Updated** | When you last saved the account. |
| **Actions** | A menu with **Edit** and **Delete**. |

**Rows per page** offers 10, 25, 50, or 100 rows. Before you add anything, the page reads **No service accounts yet**; if a search matches nothing, it reads **No service accounts match your filters**.

![Service account row menu with Edit and Delete](/images/accessanalyzer/26.1/service-accounts/row-actions.webp)

## Service Account Types

Each account has one type. You choose it when you create the account, and it stays fixed from then on. The type decides which fields the form asks for and which systems the account can authenticate to.

| Type (as shown in the form) | Use it for | Details |
|---|---|---|
| **Username/password** | File Server sources and Active Directory sources | [Username and password](username-password.md) |
| **Client ID/secret** | Entra ID sources | [Client ID and secret](client-id-secret.md) |
| **Client ID/certificate** | SharePoint Online sources | [Client ID and certificate](client-id-certificate.md) |
| **SSH username/key** | A Linux username and an SSH private key. Agent deployment doesn't use it. | [SSH username and key](ssh-key.md) |

For example, a File Server source pointing at `fs01.corp.example.com` needs a Username/password account for a domain user that can read the shares you want to scan. A SharePoint Online source needs a Client ID/certificate account for an app registration in the same tenant.

:::note

The **Service account** list on a source offers only the accounts whose type suits the source type. A source that already holds an account of the wrong type keeps it in the list and shows **Wrong service account type for `<source type>`**, and **Test connection** stays unavailable until you select an account of the right type.

:::

## Secret Handling

Access Analyzer treats passwords, client secrets, SSH private keys, and certificate private keys as write-only. After you save an account, Access Analyzer never displays the value again, in the list or in the edit form. When you edit an account, the secret fields are empty. Leave a field empty to keep the stored value, or enter a new value to replace it.

Access Analyzer keeps secret values in a secret store on the server, separate from the product database, which holds only a reference to each one. Each run receives the reference and resolves it when it starts. For certificate accounts, you can download only the public certificate, never the private key.

If you bulk-add sources with a CSV file, the file names the service account to attach and never contains credentials. See [Import sources from a CSV file](../sources/import-sources.md).

## Add a Service Account

1. Go to **Configuration > Service accounts**.
2. Click **Add service account**. The **Add service account** form opens.
3. In **Name**, enter a name that tells you what the account is for, such as `corp-file-servers`.
4. In **Service account type**, select a type. The form preselects **Username/password**.

   ![Service account type dropdown listing the four account types](/images/accessanalyzer/26.1/service-accounts/add-type-menu.webp)

5. Fill in the fields for that type, as described in [Username and password](username-password.md), [Client ID and secret](client-id-secret.md), [Client ID and certificate](client-id-certificate.md), or [SSH username and key](ssh-key.md).
6. Click **Add service account**.

If you change the type after you've started filling in fields, the **Confirm service account type change** dialog warns that the change clears the values you entered. After you save the account, you can't change its type; create a new account instead.

## Edit a Service Account

1. In the account's **Actions** menu, click **Edit**.
2. Change the name or the non-secret fields as needed.
3. To rotate a secret, enter the new value in the empty field. Leave it empty to keep the current one.
4. Click **Save changes**.

![Edit service account dialog](/images/accessanalyzer/26.1/service-accounts/edit.webp)

### The Update Service Account Dialog

If any source uses the account, the **Update service account?** dialog opens before Access Analyzer saves the change. It lists the sources that use the account under **Affected sources**, the first five by name and then a count of the rest, and says that each one uses the new credentials from its next run. When discovery or classification runs of those sources are in progress, the dialog also counts them and says that they finish with the credentials they started with. The update doesn't stop or restart any run.

For example, after you rotate the password of the account that three file servers use, a discovery run already in progress on one of them finishes with the old password, and that source's next run signs in with the new one.

Click **Update service account** to continue, or **Cancel** to leave the account as it was. To follow the runs of an affected source, go to **Discovery > History** and select the source in the **Source** filter. See [Run history](../../admin/discovery-and-classification/history.md#the-history-page).

## Delete a Service Account

1. In the account's **Actions** menu, click **Delete**.
2. In the **Delete Service account** dialog, confirm that it names the account you mean to delete.
3. Click **Delete Service account**.

The message **Service account deleted** confirms the removal.

### Why a Delete Can Fail

You can't delete an account that's attached to a source. Access Analyzer refuses the request and shows **Failed to delete service account** with a message that sources are using the account. Nothing warns you in advance: the list has no in-use column, and **Delete** stays available in the menu.

To remove such an account:

1. Go to **Discovery > Sources**. The **Service account** column shows which account each source uses.
2. For each source that uses the account, change **Service account** to another account or to **None**. See [Sources](../sources/index.md).
3. Delete the account.
