---
title: "Okta"
description: "Connect an Okta org to AI Security with a service app or an API token so it can read app integrations, their grants, and the org's API tokens."
sidebar_position: 67
---

# Okta

Connect Okta so AI Security can read one Okta org's app integrations, their assignments and grants, and the org's API tokens. One source reads one org, so connect each org as its own source. There are two ways to connect:

* **Service app**, recommended. You create an API service app in Okta, grant it read scopes and an admin role, and enter its client ID and private key in AI Security. The app belongs to the org, not to a person. AI Security signs in with the key and reads with a token that lasts one hour and carries only the read scopes in [Grant the scopes](#grant-the-scopes).
* **API token**. A token you create as an Okta admin, which Okta calls an SSWS token. It has no scopes of its own: it acts with the admin role of the person who creates it, and it stops working when that person is deactivated.

## Before you start

* Sign in to the Okta Admin Console as a Super Administrator. Only a Super Administrator can grant Okta API scopes to an app and assign it an admin role.
* Have an Okta administrator role that can manage applications. An account with a lesser role can't see the **Applications** page.
* Know the org's address, for example `https://acme.okta.com`. It must be https and on okta.com or okta-emea.com.
* Have a password manager open for the private key or the token.

## Connect with a service app

### Create the app in Okta

1. In the Okta Admin Console, select **Applications and Resources > Applications**, and click **Create App Integration**.
2. Select **API Services**, and click **Next**.
3. Enter a name, for example "Netwrix 1Secure AI Security". Keep **Use Okta-generated client ID**, and click **Save**. Okta selects the Client Credentials grant for you.
4. On the **General** tab, in **Client Credentials**, click **Edit**. **Client authentication** is set to **Client secret**. Select **Public key / Private key**.
5. In the **Public keys** section, **Configuration** shows **Save keys in Okta** selected. Keep it, and click **Add key**.
6. Choose 2048-bit or 4096-bit (Recommended). Either works. Click **Generate new key**.
7. Copy the private key into your password manager. Okta shows it once. AI Security accepts it as a JSON Web Key (JWK) or in Privacy-Enhanced Mail (PEM) format. Click **Done**.
8. Click **Save**.
9. Under **General Settings**, click **Edit**, clear **Require Demonstrating Proof of Possession (DPoP) header in token requests**, and click **Save**. Okta selects it by default on a new app, and AI Security doesn't send that header yet.
10. Note the **Client ID** on the **General** tab.

### Grant the scopes

On the app's **Okta API Scopes** tab, click **Grant** beside each of the seven scopes in the table. Grant only these. Each is read-only.

| Scope | What AI Security reads with it |
|-------|--------------------------------|
| `okta.apps.read` | Every app integration, and the people and groups assigned to each. Required: without it nothing is read and the test fails. |
| `okta.appGrants.read` | Each app's scope grants. |
| `okta.roles.read` | The admin roles held by apps and people, the admin roster, and the app's own roles. |
| `okta.apiTokens.read` | The org's API tokens. |
| `okta.users.read` | The people who own apps and tokens, by login, and whether each is still active. |
| `okta.logs.read` | The System Log, for when each token and app was last used and who created each app. |
| `okta.orgs.read` | The org's name, for report headers. |

A scope you don't grant is read as not granted: the test names it, and the scan lists the read as skipped.

### Assign the admin role

1. On the app's **Admin roles** tab, click **Edit assignments**.
2. In **Role**, select **Read-only Administrator**, and click **Save Changes**.

Okta enforces the scope and the role together, so the app needs both. Read-only Administrator is the least role that reads the apps, users, System Log, and org settings. With it, Okta may still refuse three reads: the admin roles, the admin roster, and each app's scope grants. Okta answered those reads only to a Super Administrator when they were tested with an API token. A refused read is listed as skipped, and the rest of the scan is complete.

### Add the service app in AI Security

1. In AI Security, select **Sources**.
2. In **Search platforms**, enter "Okta".
3. In the Okta row, click **Connect**. The **Connect Okta** dialog opens.
4. In **Okta domain**, enter the org address, with https://. The address also names this source.
5. In **Connect using**, keep **Service app**.
6. In **Client ID**, enter the app's client ID.
7. In **Private key**, paste the whole private key: the JWK from `{` to `}`, or the PEM from the `-----BEGIN` line to the `-----END` line.
8. Click **Connect**. The dialog saves the source, shows "Saved. Testing the connection.", and then shows the result of the test.
9. Click **Done**.

## Connect with an API token

### Create the API token in Okta

1. In the Okta Admin Console, select **Security > Administrators**, and assign the service account the Super Administrator role. Read-only Administrator reads only the apps, users, and groups. Without Super Administrator, the reads of admin roles and scope grants described in [Permissions](#permissions) are incomplete.
2. Super Administrator also covers the API token list. Skip this step if you assigned it. If you keep Read-only Administrator instead, also give the service account a custom admin role that includes the `okta.users.apitokens.read` permission.
3. Sign in to the Admin Console as the service account.
4. Select **Security > API > Tokens**, and click **Create token**.
5. Enter a name, for example "Netwrix 1Secure AI Security", and create the token.
6. Copy the **Token value**. Okta shows it once.

:::warning
A token stops working when the admin who created it is deactivated. Create the token as a service account that stays active.
:::

### Add the token in AI Security

1. In AI Security, select **Sources**.
2. In **Search platforms**, enter "Okta".
3. In the Okta row, click **Connect**. The **Connect Okta** dialog opens.
4. In **Okta domain**, enter the org address, with https://. The address also names this source.
5. In **Connect using**, select **API token**.
6. In **API token**, paste the token value.
7. Click **Connect**, then **Done** after the test answers.

A source connected with an API token before the service app was offered keeps working as it was, and opens on **API token** when you click **Edit**.

## Check the source

The org address must be a public https address under `okta.com` or `okta-emea.com`, for example `https://acme.okta.com`. AI Security refuses a private or reserved address, a single-label name, a name in an internal zone such as `.local` or `.internal`, and plain http.

Select the Okta row to see the source.

| Line | What it shows |
|------|---------------|
| Credential | "Readable". |
| Last test | "Succeeded" and the date of the test. With a service app, any scope you haven't granted is listed under it as "Optional, not granted". |
| Last scanned | "Never", then "Succeeded", with anything the scan couldn't read listed as skipped, such as a refused read or an app's detail that didn't read. "Partly scanned" appears when a list was cut short. |

A service app reads its own admin roles, so a scan states how much of the org it could see. A token can't tell AI Security which admin role bounds it, so every scan with a token shows a warning and reports the token's visibility as unknown. It isn't a failure, and nothing needs fixing. The scan says: "Okta publishes no documented endpoint that identifies the calling token or its owner, so the admin role bounding what this scan could see is unknown." The results are complete for what the token's role can see.

To change how a source connects, click **Edit**, pick the other way in **Connect using**, and enter its settings. AI Security keeps only the way you saved last.

## What this connector reads

* Every app integration, and for OAuth service apps, their scope grants and admin roles. If there are more apps than a scan checks, the scan lists how many it didn't check as skipped, and keeps the apps an earlier scan read.
* The people and groups assigned to each app, including assignments to everyone. The scan records an app assigned to Okta's built-in Everyone group as assigned to everyone, and doesn't list its people one by one.
* The org's active API tokens, who created each, and that admin's roles.
* How many people hold Super Administrator. An issue about that count appears on **Okta workspace settings**, the org itself, rather than on one of its apps or tokens. It has no owner. See [Issues](/docs/1secureaisecurity/admin/pages/issues.md).
* Each API token's last use, from the Okta system log, because Okta's token list has no last-used field. Also when each app was created and by whom.
* The owner behind each app or token as a login, and whether that person is still active.
* The org's name, for report headers.

### What it never touches

* AI Security never writes to Okta.
* Token values. Okta's token list returns none.
* System log reads are limited to the following events, inside the System Log's retention.
  * Events made with each API token.
  * Events made by an OAuth app acting as itself.
  * App token grants.
  * App creation.
  * An app's lifecycle changes: deactivation, a new client secret or key, consent grants, and admin role grants.
* Any user's password, factors, or sessions.
* AI Security leaves part of each Okta rate limit for your own integrations.

## Permissions

| Read | Service app scope | Admin role it needs | Scan without it |
|------|-------------------|---------------------|-----------------|
| Apps, their users and groups | `okta.apps.read` | Read-only Administrator, the least role that answers. | Nothing is read and the test fails. |
| Admin roles, and the admin roster | `okta.roles.read` | Okta answered these reads only to a Super Administrator when tested with an API token: it refused them to Read-only Administrator, to Application Administrator, and to a custom role holding `okta.iam.read`. | An app's or a token's actual reach is unknown, and the Super Administrator count is unknown. |
| The org's API tokens | `okta.apiTokens.read` | A role that includes the `okta.users.apitokens.read` permission, such as a custom admin role carrying it. | API tokens are unknown, not zero, and no dormant token finding is raised. |
| Each app's scope grants | `okta.appGrants.read` | As for the admin roles. | An app's grants are unknown, not none. |
| Owners by login | `okta.users.read` | Read-only Administrator. | Owners appear as Okta user IDs, and the scan doesn't flag a departed owner. |
| The system log | `okta.logs.read` | Read-only Administrator. | The scan derives a token's last use from its expiry, which is less exact. |
| The org's name | `okta.orgs.read` | Read-only Administrator. | Reports carry no org name. |

An API token has no scopes: it reads with the admin role alone, so for a token only the role column applies. A service app needs the scope and the role together.

Read-only Administrator reads the apps, users, and groups, but Okta answered the admin roles, the admin roster, and the app scope grants only to a Super Administrator in testing with an API token. Those reads feed the Super Administrator spread finding, the overscoped app finding, and the sign-on signal. For the API token list, AI Security names the permission `okta.users.apitokens.read` rather than a role, because Okta doesn't document which standard roles carry it.

## If the test fails

| What you see | What it means | What to do |
|--------------|---------------|------------|
| "No credential is stored for this source." or "The credential is missing settings this platform needs." | The address, or the client ID and private key, or the token, isn't stored. | Click **Edit**, and enter them. |
| "The stored credential can't be used. Enter it again." | The stored credential can't be used. | Click **Edit**, and enter it again. |
| "The platform refused the credential. It is wrong, expired or revoked." | With a token: Okta refused it as wrong, revoked, expired from disuse, or its admin was deactivated. | Create a new token as the service account, and enter it under **Edit**. |
| "The platform refused the credential. It is wrong, expired or revoked.", and under it "Okta refused the app. Check the client ID, that the private key matches a public key on the app, and that the scanner's clock is right." | Okta refused the service app's sign-in. | Check the client ID on the app's **General** tab. If the key was lost, add a new key on the app and enter its private key under **Edit**. |
| The same sentence, with "Okta asked for a DPoP proof. On the app's General tab, clear Require Demonstrating Proof of Possession." | The app requires a DPoP proof, which AI Security doesn't send. | Clear the setting, as step 9 of creating the app describes, then click **Test again**. |
| The same sentence, with "Grant the app the Okta API scopes in the guide, on its Okta API Scopes tab." | The app holds none of the scopes. | Grant the scopes in [Grant the scopes](#grant-the-scopes), then click **Test again**. |
| The same sentence, with "The private key could not be read. Paste the key Okta showed you, in PEM or JWK format." | The private key isn't a whole RSA key in PEM or JWK format. | Paste the whole key under **Edit**. |
| "The credential works, but access was denied. A permission is missing." | Okta accepted the credential and refused the app list, or the list came back empty. Under it, the test says what to give. For a service app without the scope: "Grant the app the okta.apps.read scope, on its Okta API Scopes tab." For a service app without a role that reads apps: "Assign the app the Read-only Administrator role, on its Admin roles tab." For a token: "Give the API token's admin the Okta Read-only Administrator role." For an empty list: "Check that the org has app integrations and that the credential's admin role covers them." | Give what the test names. For a token, create a new token after you assign the role. If the org has apps, check the role's resource set. |
| "Succeeded", with "Optional, not granted:" and a list of scopes | The service app reads, and Okta said these scopes aren't granted to it. Their reads are skipped on each scan. | Grant the scopes on the app's **Okta API Scopes** tab, then click **Test again**. |
| "The credential works, but Okta refused part of what the scan reads." | The test doesn't raise this, because the test reads only the app list. A later read that Okta refuses shows on the scan instead. | See "If the scan skips something or warns" in this article. |
| "A setting is invalid. Addresses must start with https:// on the platform's domain." | The address isn't https, or isn't on okta.com or okta-emea.com, or its name resolves to a private address. AI Security refuses a custom domain or a preview org. | Use the org's okta.com or okta-emea.com address. |
| "The platform didn't answer, or said it is down or busy." | Okta didn't answer. | Test again later. |
| "The platform slowed down the test. Wait a few minutes and test again." | Okta rate limited the read. This is a warning, not a missing permission. | Wait a few minutes, then click **Test again**. |
| "The platform didn't answer in time." | Okta didn't answer in time. | Click **Test again**. |
| "A live connection test isn't available for this platform. All required settings are entered." | AI Security has no live test for this platform. | Run a scan to check the credential. |
| "The test failed on our side. Try again." | The test couldn't finish. | Test again. If it repeats, contact Netwrix Support. |

### If the scan skips something or warns

A scan that reads to the end lists what it couldn't read as skipped, and its source reads "Succeeded". Only a read that stopped short reads "Partly scanned".

| What you see | What it means | What to do |
|--------------|---------------|------------|
| "Succeeded", with the read skipped, for example "The API tokens in this Okta org, so unused tokens are not found." | Okta refused a read described in the Permissions section. The line under it names the role or permission, for example "Create the API token as an admin whose role includes okta.users.apitokens.read." | Give the service app the scope and role the table names, or the token's service account the role, then scan again. |
| "Partly scanned", with "Part of this Okta org, because Okta slowed the scanner down." skipped | Okta rate limited a read. AI Security starts a follow-on scan itself. The scan says: "The inventory is incomplete this run, not absent". The line says: "Wait for the next scan, which reads it again." | Nothing. It fills in on the next scan. |
| "Succeeded", with "The Okta app, user or API token [name]." skipped, naming one app, user, or token owner | Okta refused one item while others of its kind read: an app's grants, assignments, or admin roles, a user, or a token owner's roles. The scan says: "one per item read was refused, or could not be made, so what the detail names is unknown this run rather than bounded: an app's scope grants, assignments or admin roles, a user, or a token owner's roles. Where other items of the same kind read, the scope is granted and the refusal is about that one item; check it, then scan again." | Check the item the detail names, then scan again. The role permission is already in place. |
| "Succeeded", with "The Okta app, user or API token [app id]." skipped | An app states no OAuth client ID, so AI Security couldn't look up its admin roles and its reach is unknown. | Check the app the detail names in the Okta Admin Console, then scan again. |

## Security notes

* AI Security stores the private key or the token when you click **Connect** and never shows it again.
* The private key never leaves the scanner. It signs a short request to the org's token endpoint, and Okta answers a token that lasts one hour. AI Security sends that token, and an API token, only to the org address you entered, which it checks before anything is sent.
* To revoke a service app, deactivate the app under **Applications and Resources > Applications** in Okta, or delete its key. To revoke a token, select **Security > API > Tokens** in Okta and revoke it, or deactivate the service account. **Disconnect** on the source removes it from AI Security.
