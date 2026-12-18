---
title: Scan Active Directory
description: Add a domain as an Active Directory source, let its discovery run, and use the results in the Active Directory dashboard and file server permission reports.
sidebar_position: 2
---

Add one Active Directory domain as a source. Its discovery reads the domain's users, groups, computers, managed service accounts, and direct group memberships, along with the organizational unit path of each object, and starts on its own after you add the source. The results feed the Active Directory dashboard and the AD Users report, and they let file server permission reports show account and group names instead of security identifiers (SIDs).

One source covers one domain. If you have several domains, repeat the guide for each.

## Before You Start

### Account

Discovery only reads. A regular domain user with the default read access to the domain is enough, with two exceptions that a domain administrator grants once:

- **Read access to delegated Managed Service Accounts (dMSAs)**, if the domain has a Windows Server 2025 domain controller. dMSAs exist only in those domains, and they deny regular users read access by default. Without the grant, discovery skips them. See [Grant read access to dMSAs](../../configuration/sources/active-directory.md#grant-read-access-to-dmsas).
- **List Contents and Read Property on the Deleted Objects container**, if discovery uses **Differential Scan**, which is on by default. Without the grant, differential runs don't detect deleted objects. See [Grant read access to the Deleted Objects container](../../configuration/sources/active-directory.md#grant-read-access-to-the-deleted-objects-container).

### Network

The Access Analyzer server, or the agent that runs the source's discovery, needs one Lightweight Directory Access Protocol (LDAP) port open to a domain controller. The port you choose decides how Access Analyzer secures the connection.

| Port | Protocol | Notes |
|------|----------|-------|
| 389 | LDAP with StartTLS or DIGEST-MD5 authentication | Enter the domain controller's fully qualified domain name (FQDN) in **Host**; DIGEST-MD5 authentication requires an FQDN and doesn't work with an IP address. Works with domain controllers that require LDAP signing. |
| 636 | LDAP over TLS (LDAPS) | Access Analyzer checks the domain controller's certificate only when you turn on **Enforce strict SSL validation**. With it on, the server or agent that runs discovery must trust the certificate. |

When a connection uses TLS, it uses TLS 1.2 or later. On port 389, Access Analyzer first tries StartTLS with a simple bind; if that attempt fails, it retries with DIGEST-MD5 signing. Access Analyzer doesn't use Kerberos. See [Active Directory](../../configuration/sources/active-directory.md#network) for the details.

:::warning
On port 389, if StartTLS and DIGEST-MD5 both fail, Access Analyzer falls back to a simple bind without encryption, which sends the password in cleartext. To rule out the fallback, use port 636.
:::

With **Collect group policy settings** on, the default, discovery also reads each group policy object's settings from the SYSVOL share of the domain controller in **Host**, over SMB on the port in **SMB port** (TCP 445 by default), with NT LAN Manager version 2 (NTLMv2) and the source's username and password. If discovery can't reach that port, the run doesn't fail: discovery records the group policy objects as not read, with the reason.

:::note

Adding a domain as a source has nothing to do with how people sign in to Access Analyzer. Sign-in with Active Directory credentials is a separate setup task; see [Single sign-on](../../configuration/settings/single-sign-on.md).

:::

## 1. Create the Service Account

Active Directory sources use a **Username/password** service account.

1. Go to **Configuration > Service accounts** and click **Add service account**.
2. In **Name**, enter a unique name, for example `svc-ad-sync`.
3. Leave **Service account type** set to **Username/password**.
4. In **Username**, enter the account's user name only, for example `svc-ad-sync`, without a `DOMAIN\` prefix or `@domain` suffix. Access Analyzer supplies the domain from the source's **Domain** field.
5. In **Password**, enter the password.
6. Click **Add service account**.

![Add service account drawer with the Username/password type selected](/images/accessanalyzer/26.1/service-accounts/add-username-password.webp)

If you already created a **Username/password** account for a file server in the same domain and its **Username** is a plain user name with no domain prefix, you can reuse it here; the [Username and password](../../configuration/service-accounts/username-password.md) page covers the details.

## 2. Add the Source

The **Add source** page has three steps for an Active Directory source: **Connection**, **Discovery**, and **Schedule**. Click **Next** to move from one step to the next. Access Analyzer saves nothing until you click **Add source** on the last step.

### Connection

1. Go to **Discovery > Sources** and click **Add source**.
2. In **Source type**, select **Active Directory**.
3. Under **Details**, enter a **Name** for the source, such as the domain name.
4. Under **Connection**, in **Host**, enter a domain controller, for example `dc01.example.com`. Use the FQDN if you connect on port 389.
5. In **Port**, leave 389 or enter 636 for LDAPS.
6. Leave **SMB port** at 445 unless the domain controller listens for SMB on another port. Discovery uses it only to read group policy settings, and **Test connection** doesn't check it.
7. In **Domain**, enter the DNS name of the domain, for example `corp.example.com`.
8. Turn on **Enforce strict SSL validation** when the domain controller's certificate chains to a certificate authority the agent trusts. Leave it off for a lab domain controller with a self-signed certificate.
9. Under **Access**, in **Service account**, select the service account you created earlier.
10. Click **Test connection**. Access Analyzer binds to the domain controller and reads its root directory entry. Success shows the **Connection successful** message; failure shows a **Connection failed** alert with the reason, including a hint when the port and protocol don't match.
11. Click **Next**.

![Connection step of the Add source page for an Active Directory source](/images/accessanalyzer/26.1/sources/add-active-directory.webp)

If a deployed agent carries a label, the step also shows **Agent**. Leave it at **Any agent** unless some agents can't reach the domain controller; see [Agent](../../admin/discovery-and-classification/settings.md#agent). The [Active Directory](../../configuration/sources/active-directory.md) source page describes each field and the connection checks in more depth.

### Discovery

1. On the **Discovery** step, leave the settings at their defaults: **Differential Scan**, **Collect permissions**, **Collect topology**, and **Collect group policy settings** on, and **Workers** 16. With **Differential Scan** on, the first run reads the whole domain; later runs read only the objects that changed since the previous run.
2. Click **Next**.

For example, to reduce the load on a busy domain controller, lower **Workers**, since each worker opens its own LDAP connection. [Active Directory discovery settings](../../admin/discovery-and-classification/settings.md#active-directory-discovery-settings) explains each setting.

### Schedule

There's no start time or frequency to pick. With automatic discovery on, discovery starts its next run as soon as its previous run and that run's report refresh have finished.

1. On the **Schedule** step, leave **Enable automatic discovery** on. It's on for a new source.
2. In **Refresh at least every**, keep 5 days or lower it, for example to 1 day, so that group memberships stay current for the reports that depend on them even when the server is busy with other sources.
3. Click **Add source**.

Access Analyzer saves the source and returns to the Sources page. [Schedule and data freshness](../../admin/discovery-and-classification/schedule-and-freshness.md) explains the refresh interval and blackout schedules.

## 3. Follow the First Run

There's nothing to create or start. With **Enable automatic discovery** on, discovery of the domain starts on its own.

Click the source's row on the Sources page to follow the run on its **Discovery** card, or go to **Discovery > History** and find the row for the source. The list refreshes on its own and shows the run's **Status** and, under **Progress**, how many users, groups, computers, and managed service accounts it read.

![History page listing discovery runs of several sources with their job type, source type, status, progress, duration, and start time](/images/accessanalyzer/26.1/discovery/history.webp)

When collection finishes, the run moves to **Post-processing** while its **Report refresh** step brings the data into the dashboards and reports. Click the run's row to see its two steps, **Discovery** and **Report refresh**. The run reaches **Completed** when the report refresh is done.

If the status is **Failed**, click the run's row, click **Open full view**, and check the **Logs** tab, where authentication problems appear. If the message asks for an FQDN, **Host** holds an IP address and the port is 389: click **Edit source** in the source's dialog and enter the domain controller's name instead. [Run history](../../admin/discovery-and-classification/history.md) lists every status.

## 4. Check the Dashboard and Reports

Go to **Dashboards > Active Directory** and click **Refresh**. In the **Domain** filter, select the domain you added. The dashboard opens with counts for **Domains**, **Users**, **Enabled Users**, **Groups**, and **Direct Memberships**, followed by **Users**, **Groups**, and **All Risks** sections that end in the **Active Directory Risks** table. The [Active Directory dashboard](../../admin/dashboards-reports/dashboards/active-directory.md) page describes each card.

![Active Directory dashboard with Domains, Users, Groups, and risk tiles](/images/accessanalyzer/26.1/dashboards-reports/active-directory-dashboard.webp)

Under **Reports > Identity**, the **Active Directory** tab has the **AD Users** report: every user account with its status, password age, and last logon. The [Identity reports](../../admin/dashboards-reports/reports/identity.md) page describes each column.

![AD Users report](/images/accessanalyzer/26.1/dashboards-reports/report-ad-users.webp)

Discovery of the domain also improves reports you may already be using. After its first run completes, the reports on the **File system** tab under **Reports > Data** resolve SIDs to names, expand group membership, and recognize open access granted through groups such as Domain Users. If you haven't scanned a file server yet, [Scan SMB file servers](./smb-file-servers.md) is the next guide.
