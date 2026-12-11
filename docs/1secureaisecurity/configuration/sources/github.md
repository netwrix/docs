---
title: "GitHub"
description: "Connect a GitHub organization to AI Security with a GitHub App of your own or a classic token to read apps, tokens, deploy keys, Actions, and Copilot."
sidebar_position: 47
---

# GitHub

Connect GitHub so AI Security can read one organization's non-human access: installed GitHub Apps, tokens, deploy keys, Actions settings and runners, and Copilot. There are two ways to connect:

* **GitHub App**, recommended. You create a GitHub App on the organization, give it read-only permissions, install it, and enter its App ID and private key in 1Secure. The GitHub App belongs to the organization, not to a person, and 1Secure reads with a token that lasts one hour and asks for read-only access each time.
* **Personal access token (classic)**. A token you create as an organization owner. It acts as you and holds whatever scopes you give it. Use it where you need the reads only a classic token gets, listed under [What a GitHub App can't read](#what-a-github-app-cant-read).

## Before you start

* Sign in to github.com as an owner of the organization.
* Know the organization's login: the part after github.com/ in its address.
* Have a password manager open for the private key or the token. GitHub shows each once.

## Connect with a GitHub App

### Create the GitHub App

1. Click your profile picture, then **Your organizations**, then **Settings** beside the organization.
2. In the left sidebar, click **Developer settings**, then **GitHub Apps**, then **New GitHub App**.
3. In **GitHub App name**, enter a name, for example "Netwrix 1Secure AI Security".
4. In **Homepage URL**, enter your organization's address, for example `https://github.com/<organization login>`.
5. Under **Webhook**, clear **Active**, so the GitHub App receives no webhook events. 1Secure takes none.
6. Under **Permissions**, set each permission in the following table to **Read-only**. Leave every other permission at **No access**.
7. Under **Where can this GitHub App be installed?**, select **Only on this account**.
8. Click **Create GitHub App**.

| Section | Permission | Access | What 1Secure reads with it |
|---------|------------|--------|----------------------------|
| Organization permissions | **Members** | Read-only | Owners and members, which every scan starts from. Required. |
| Organization permissions | **Administration** | Read-only | Installed GitHub Apps, the Actions policy, and the settings only an owner sees. Required. |
| Organization permissions | **Self-hosted runners** | Read-only | Self-hosted runners. Required. |
| Organization permissions | **Personal access tokens** | Read-only | Fine-grained personal access tokens with access to the organization, and their repositories. Required. |
| Organization permissions | **GitHub Copilot Business** | Read-only | Copilot seats and settings. Optional: without it, Copilot seats are unknown. |
| Organization permissions | **Organization Copilot metrics** | Read-only | The custom agents, Model Context Protocol (MCP) servers, and skills Copilot used, from the usage report. Optional: without it, they are unknown. |
| Repository permissions | **Metadata** | Read-only | The repositories the GitHub App is installed on. Required. |
| Repository permissions | **Administration** | Read-only | Deploy keys on those repositories. Required. |
| Repository permissions | **Actions** | Read-only | Workflow runs on those repositories. Required. |
| Repository permissions | **Copilot agent settings** | Read-only | The Copilot coding agent's configuration on those repositories. Optional: without it, coding agents are unknown. |

### Generate a private key

1. On the GitHub App's settings page, in the left sidebar, click **Credentials**, then **Key pairs**.
2. Click **New key**. GitHub downloads the private key as a `.pem` file.
3. Keep the file in your password manager. 1Secure needs its whole contents.

The same settings page shows the App ID. Note it.

### Install the GitHub App on the organization

1. In the organization's **Settings**, click **Developer settings**, then **GitHub Apps**, and click **Edit** beside the GitHub App.
2. Click **Install App**, then click **Install** beside the organization.
3. Choose **All repositories**, or **Only select repositories** and pick them. 1Secure reads deploy keys and workflow runs only on the repositories you choose.
4. Click **Install**.

### Add the GitHub App in 1Secure

1. In AI Security, select **Sources**.
2. In **Search platforms**, enter "GitHub".
3. In the GitHub row, click **Connect**. The **Connect GitHub** dialog opens.
4. In **Organization login**, enter the organization login. It also names this source. If you paste the organization's github.com address, 1Secure keeps the login alone.
5. In **Connect using**, keep **GitHub App**.
6. In **App ID**, enter the App ID.
7. In **Private key**, paste the whole contents of the `.pem` file, from the `-----BEGIN` line to the `-----END` line.
8. Leave **Installation ID** empty. 1Secure finds the installation from the organization.
9. Click **Connect**. The dialog saves the source, shows "Saved. Testing the connection.", and then shows the result of the test.
10. Click **Done**.

### What a GitHub App can't read

GitHub documents two reads for a classic personal access token only. GitHub's list of what a GitHub App can call doesn't include them:

* The organization audit log, which gives what GitHub Apps, tokens, and the Actions identity did, who installed each GitHub App, and who changed a coding agent's MCP servers. With a GitHub App, these agents show last used dates and no runs, the GitHub Apps name no installer, and those changes name nobody.
* The classic personal access tokens and SSH keys authorized under Security Assertion Markup Language (SAML) single sign-on. With a GitHub App they are unknown, never none.

A GitHub App reads what a classic token can't: the fine-grained personal access tokens with access to the organization, which GitHub lists only to a GitHub App.

## Connect with a personal access token (classic)

The token acts as you. If you can, use a token from a dedicated account so that nobody's daily work shares its API rate limit.

### Create the token in GitHub

1. Open your profile menu, and select **Settings > Developer settings > Personal access tokens > Tokens (classic)**.
2. Click **Generate new token**, then **Generate new token (classic)**.
3. In **Note**, enter a name, for example "Netwrix 1Secure AI Security".
4. Choose an **Expiration**.
5. Select `admin:org`, which includes `read:org`.
6. Select `repo` for private deploy keys and workflow runs, and `manage_billing:copilot` for Copilot seats.
7. On GitHub Enterprise Cloud, select `read:audit_log` for what GitHub Apps and tokens did and who installed each GitHub App.
8. Click **Generate token**, and copy the token.
9. If the organization enforces Security Assertion Markup Language (SAML) single sign-on, click **Configure SSO** beside the token, and click **Authorize** beside the organization.

### Add the token in 1Secure

1. In AI Security, select **Sources**.
2. In **Search platforms**, enter "GitHub".
3. In the GitHub row, click **Connect**. The **Connect GitHub** dialog opens.
4. In **Organization login**, enter the organization login.
5. In **Connect using**, select **Classic personal access token**.
6. In **Personal access token (classic)**, paste the token.
7. Click **Connect**, then **Done** after the test answers.

### Check the source

Select the GitHub row to see the source.

| Line | What it shows |
|------|---------------|
| Credential | "Readable". |
| Last test | "Succeeded". With a classic token, "Warning" when the token reads members and not the owner-only settings, because `admin:org` is missing. |
| Last scanned | "Never", then "Succeeded", with anything the scan couldn't read listed as skipped. "Partly scanned" when a listing was cut at the page limit. With a classic token, the skipped items normally include the fine-grained tokens. With a GitHub App, they normally include the audit log reads. |

To change how a source connects, click **Edit**, pick the other way in **Connect using**, and enter its settings. 1Secure keeps only the way you saved last.

## What this connector reads

* The organization's owners and members, and its default repository permission and two-factor requirement. The members, by login or public email, also place GitHub Copilot users seen by an endpoint product under this organization. The placement is by membership, not by key.
* The GitHub Apps installed on the organization.
* Classic personal access tokens and SSH keys authorized for the organization, if it uses SAML single sign-on on GitHub Enterprise Cloud. Classic token only.
* Fine-grained personal access tokens with access to the organization, and their repositories. GitHub App only.
* Deploy keys on each repository, either read or write, the same repositories each scan. With a GitHub App, only the repositories it is installed on. Where there are very many, the scan lists the rest as skipped, and keeps their deploy keys from an earlier scan.
* The Actions policy: the workflow token's default permission, allowed actions, the OpenID Connect subject template, and self-hosted runners.
* Copilot: seats, who holds them, activity, and the coding agent's configuration per repository.
* The custom agents, Model Context Protocol (MCP) servers, and skills that Copilot used, from the latest usage report. The scan keeps each one that the report named on at least one day, with how often it was used. For an MCP server, the count is connection attempts, not tool calls. The scan doesn't keep plugins and slash commands, or activity that GitHub groups under other or custom. Names appear only from Copilot CLI 1.0.97 or later and for report days after October 22, 2026.
* What a GitHub App, a token, or the Actions identity did, from the organization audit log, 30 days back on the first scan and from the last read after that. The scan keeps only events that a machine credential made. GitHub serves the audit log on GitHub Enterprise Cloud only, and the source reads it with a classic token only.
* Who installed each GitHub App, from the install events in the same audit log, over the 180 days it keeps. The scan names only a person, by public email where the member publishes one and by login otherwise. A GitHub App installed earlier, or by a bot, names no installer.
* Who changed the MCP servers of a repository's Copilot coding agent and when, from the same audit log over the same 180 days. The event names the person and the repository, never the servers.
* Each workflow run on the repositories read: workflow, event, status, and times. The scan keeps no commit, message, or pull request.

An issue about the workflow token's default permission, allowed actions, or the Copilot seat policy appears on **GitHub workspace settings**, once per organization, rather than on the Copilot agent or the Actions identity. It has no owner. See [Issues](/docs/1secureaisecurity/admin/pages/issues.md).

GitHub lists fine-grained personal access tokens only to a GitHub App, so with a classic token they are reported as unknown, and on an organization without SAML single sign-on so are classic tokens. With a GitHub App, the audit log reads and the SAML authorizations are unknown instead. A scan lists what is unknown as skipped, and its source still reads "Succeeded".

### What the connector never touches

* It never writes. Every call is a read.
* It reads no repository contents, no secrets, and no workflow files.
* Of a token, it keeps the last eight characters at most. It drops deploy key material and keeps only the key's type and a hint.
* GitHub gives each token an hourly allowance. For a classic token, use a token from a dedicated account, so that nobody's daily work shares the allowance.

## Permissions

A GitHub App's permissions are in the table under [Create the GitHub App](#create-the-github-app). A classic token's scopes are in the following table.

| Token scope or plan | What AI Security reads with it | Scan without it |
|---------------------|--------------------------------|-----------------|
| `read:org`, on a token owned by an organization owner | Members, owners, the OpenID Connect template, and Copilot. | AI Security reads nothing and the test fails. |
| `admin:org` | GitHub App installations, the Actions policy, runners, and the owner-only organization settings. | Those are unknown, never none. |
| `repo` | Deploy keys on private repositories, and workflow runs. | Private repositories' deploy keys are unknown, and the Actions identity shows no runs. |
| `read:audit_log`, on GitHub Enterprise Cloud | Reads GitHub App, token, and Actions activity, GitHub App installs, and MCP server changes. | These agents show last used dates and no runs, and GitHub Apps name no installer. |
| `manage_billing:copilot`, or `read:org` | Copilot seats and metrics. | Seats are unknown. |
| `read:org`, and the organization's Copilot usage metrics policy turned on | The custom agents, MCP servers, and skills that Copilot used. Names appear only from Copilot CLI 1.0.97 or later and for report days after October 22, 2026. | They are unknown, never none. |
| Copilot Business or Enterprise | Copilot seats. | Seats are unknown. |
| Copilot Pro+, Business, or Enterprise | The coding agent's configuration per repository. | The coding agent's configuration is unknown, never none. |
| GitHub Enterprise Cloud with SAML single sign-on | Classic personal access tokens and SSH keys authorized for the organization. | Those authorizations aren't read. |

GitHub ships no read-only variant of `admin:org`. AI Security only reads.

## If the test fails

| What you see | What it means | What to do |
|--------------|---------------|------------|
| "No credential is stored for this source." or "The credential is missing settings this platform needs." | The token or the organization isn't stored. | Click **Edit**, and enter both. |
| "The stored credential can't be used. Enter it again." | AI Security can't use the stored credential. | Click **Edit**, and enter both again. |
| "GitHub refused the App ID or private key. Check both, then test again." | GitHub refused the GitHub App's signed token: the App ID or the private key is wrong, or the key was deleted. | Click **Edit**, and enter the App ID and the whole `.pem` file again, or generate a new key. |
| "The GitHub App isn't installed on this organization. Install it, then test again." | The GitHub App isn't installed on the organization, or the installation ID given isn't this GitHub App's. | Install the GitHub App on the organization, or leave **Installation ID** empty. |
| "The GitHub App's installation is suspended. Unsuspend it in GitHub, then test again." | GitHub refused the installation, which it does when the installation is suspended. | In the organization's **Settings**, under **Third-party Access**, click **GitHub Apps**, click **Configure** beside the GitHub App, and click **Unsuspend**. Then click **Test again**. |
| "The GitHub App is missing a permission 1Secure reads with." | The installation doesn't hold a required permission. The test lists each one under "Give the GitHub App read-only access to:". | Set each listed permission to **Read-only** on the GitHub App, then click **Test again**. |
| "The platform refused the credential. It is wrong, expired or revoked." | GitHub refused the classic token. | Generate a new token, and enter it under **Edit**. |
| "No GitHub organization named [login]. Use the name from its address." | GitHub answered that no organization has that login. A personal account's name answers the same way. | Click **Edit**, and enter the organization's login, the part after github.com/ in its address. |
| "The credential works, but access was denied. A permission is missing." | GitHub accepted the classic token and refused the owner list. Under it, the test says: "Connect a classic personal access token owned by an organization owner." Where GitHub's answer shows the token has no organization scope, the test also lists `admin:org` under "The credential needs these scopes:". | Add the scopes listed to the token. Otherwise, check that the token's owner is an organization owner and the organization login is right. |
| "This is a fine-grained token. Create a classic token with the scopes below." | GitHub refused a fine-grained personal access token. The test lists `admin:org`, `repo`, and `read:audit_log` under "The credential needs these scopes:". | Create a token under **Tokens (classic)** with those scopes, as [Create the token in GitHub](#create-the-token-in-github) describes, and enter it under **Edit**. |
| "Authorize the token for single sign-on to this organization, then test again." | The organization enforces SAML single sign-on and the token isn't authorized for it. | Click **Configure SSO** beside the token in GitHub, click **Authorize** beside the organization, then click **Test again**. |
| "The credential works, but GitHub refused part of what the scan reads." | Members answered and the owner-only settings didn't. The test says: "Grant the token admin:org." | Add `admin:org` to the token. |
| "The platform didn't answer, or said it is down or busy." | GitHub didn't answer. | Test again later. |
| "The platform slowed down the test. Wait a few minutes and test again." | GitHub slowed the test down, which it can answer with a 403 as well as a 429. The test shows "Warning". This isn't a missing permission. | Wait a few minutes, and click **Test again**. |
| "The platform didn't answer in time." | GitHub didn't answer in time. | Click **Test again**. |
| "A live connection test isn't available for this platform. All required settings are entered." | AI Security has no live test for this platform. | Run a scan to prove the GitHub App or the token. |
| "The test failed on our side. Try again." | The test couldn't finish. | Try again. If it keeps failing, contact Netwrix Support. |

### If the scan skips something or warns

A scan that reads to the end lists what it couldn't read as skipped items, and its source reads "Succeeded". A read that stopped short, such as a list cut at the page limit, reads "Partly scanned". If the scan reads a long audit log in several scans, it continues where it stopped on the next scan.

| What you see | What it means | What to do |
|--------------|---------------|------------|
| "Succeeded", with a skipped item and what to do on its line, most often "The fine-grained personal access tokens with access to this GitHub organization." followed by "Review them under Personal access tokens in the organization's GitHub settings." | Something was unknown, most often the fine-grained tokens, which GitHub lists only to a GitHub App, never to a classic token. | Review fine-grained tokens in the organization's GitHub settings, or connect with a GitHub App. For the rest, add the scope or permission the line names. The table under [Permissions](#permissions) lists each one. |
| "Succeeded", with a skipped item that names the item, such as "The GitHub member, token or repository octo-org/app.", and the line says: "Check the token's access to that member, token or repository, then scan again." | GitHub refused one item while the organization's other reads answered: a member's profile, a fine-grained token's repositories, or a repository's deploy keys or Copilot coding agent settings. What the detail names is unknown this run, not absent. | Scan again. If GitHub refuses the same item again, check the token's or the GitHub App's access to that repository or member. |
| "Succeeded", with "The custom agents, MCP servers and skills Copilot used in this GitHub organization." skipped. | GitHub refused the usage report, or its download. | With a classic token, grant `read:org` on a token owned by an organization owner. With a GitHub App, give the GitHub App **Organization Copilot metrics** access. Either way, check 1Secure can reach GitHub's report downloads. |
| "Succeeded", with "The Copilot coding agents of each repository, because GitHub did not answer the preview request." skipped. | GitHub didn't serve a repository's Copilot coding agent settings. | With a classic token, check that it belongs to an organization owner. With a GitHub App, check its **Copilot agent settings** permission. Then send the support details to Netwrix Support. |

## Security notes

* AI Security stores the private key and the token encrypted when you click **Connect** and never shows them again. The source shows the App ID and the organization, and says only whether the key or the token is set.
* With a GitHub App, AI Security signs a short-lived request with the private key and exchanges it for a token that lasts one hour and asks for read-only access. It never sends the key itself.
* AI Security sends everything only to api.github.com. It downloads the Copilot usage report from the signed link GitHub hands back, without the credential.
* If GitHub refuses a read mid-scan, the scan says what to fix. For a GitHub App, check that it's installed on the organization, isn't suspended, and holds every permission listed.
* To revoke a GitHub App, uninstall it from the organization. To replace its key, generate a new one under **Credentials > Key pairs**, enter it in 1Secure, then delete the old one. GitHub keeps at least one key on a GitHub App. To revoke a token, delete it under **Personal access tokens** in GitHub. **Disconnect** on the source removes either from 1Secure.
