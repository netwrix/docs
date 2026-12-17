---
title: SharePoint Online
description: Add a SharePoint Online source to scan the sites, documents, sharing settings, and permissions of a Microsoft 365 tenant, including OneDrive.
sidebar_position: 4
---

A **SharePoint Online** source points Access Analyzer at the SharePoint Online service of one Microsoft 365 tenant. Discovery crawls the tenant's site collections, including OneDrive personal sites, and records sites, lists, libraries, folders, documents, sharing settings, sharing links, permissions, and SharePoint groups. Classification opens the documents and looks for sensitive data patterns.

Authentication uses an app registration with a certificate rather than a client secret, so the setup has one extra step: you upload the service account's public certificate to the app registration in the Microsoft Entra admin center.

For an end-to-end walkthrough, see [Scan SharePoint Online](../../getting-started/guides/sharepoint-online.md).

## Prerequisites

### App Registration

In the Microsoft Entra admin center, register an application in the tenant that owns the SharePoint Online sites. Access Analyzer uses the OAuth 2.0 client credentials flow, so no user signs in. On the app registration:

1. Copy the **Application (client) ID** and the **Directory (tenant) ID** from **Overview**.
2. Under **API permissions**, add the following application permissions:

   | API | Permission | Description |
   |---|---|---|
   | Microsoft Graph | `Sites.Read.All` | Read items in all site collections; discovery uses it to find the tenant's root site and list every site collection |
   | Microsoft Graph | `Directory.Read.All` | Read directory data; discovery uses it to read the guest access setting for Microsoft 365 groups and to check whether a group-connected site belongs to a team in Microsoft Teams |
   | SharePoint | `Sites.FullControl.All` | Full control of all site collections; SharePoint Online has no read-only application permission that includes permission entries, so discovery needs this permission to read the tenant's sharing settings and the permissions on every site collection |

3. Grant admin consent for the tenant.
4. Leave **Certificates & secrets** for later: you upload the certificate after creating the service account in Access Analyzer.

:::note
Registering the application and granting admin consent requires a user account with the **Global Administrator**, **Application Administrator**, or **Cloud Application Administrator** role.
:::

### Service Account

SharePoint Online sources use a [Client ID and certificate](../service-accounts/client-id-certificate.md) service account, or several; see [Several service accounts](#several-service-accounts). It carries the **Client (application) ID**, the **Tenant ID**, and a certificate. The tenant ID belongs to the service account, not the source; the source records only the SharePoint domain and the cloud. Under **Certificate**, choose one of two options:

- **Generate for me** (default). Access Analyzer generates a self-signed RSA-2048 certificate, valid for one year, when you save the account. Click **Download certificate (.pem)** on the confirmation step.
- **Upload my own**. Provide a single `.pem` file, up to 1 MB, containing the certificate and its unencrypted private key. Access Analyzer doesn't accept `.pfx` files or password-protected keys.

After you save the account, upload the public certificate to the app registration:

1. In the Microsoft Entra admin center, open the app registration.
2. Go to **Certificates & secrets**.
3. Upload the public certificate.

Discovery and classification can't authenticate until the certificate is on the app registration. Repeat the upload whenever you regenerate or replace the certificate.

#### Several Service Accounts

A SharePoint Online source takes up to 16 service accounts under **Service accounts**, all of the Client ID and certificate type and all for app registrations in the same tenant. Each app registration has its own SharePoint request budget, and requests rotate across the accounts, so more accounts let the source run more workers before SharePoint throttles it. Set up each additional app registration and service account the same way as the first. With 3 workers per account, up to 8 accounts is the safe maximum on a tenant with up to 1,000 licenses; beyond 8, runs get no faster and SharePoint returns steady server-busy (503) errors. Larger tenants have higher limits.

If SharePoint rejects one account's credentials during a run, the run continues with the other accounts.

### Entra ID Source for Names and Group Members

Discovery records a Microsoft Entra ID user or group that holds a permission by its object ID only. It doesn't read the account's name or a group's members. That information comes from an [Entra ID](entra-id.md) source for the same tenant: the report refresh at the end of each SharePoint Online discovery run expands Entra ID groups using the memberships that the most recent discovery of the Entra ID source collected. Without one, the reports can't show names for Entra ID users and groups or expand Entra ID group membership. Add an Entra ID source for the tenant, and let its first discovery run complete before you add the SharePoint Online source.

### Network

The agent that runs the source's discovery and classification needs outbound HTTPS access to Microsoft's sign-in service, to Microsoft Graph, and to three SharePoint hosts of the tenant: the one you enter in **SharePoint domain**, its OneDrive counterpart, and its SharePoint admin counterpart, for example `contoso.sharepoint.com`, `contoso-my.sharepoint.com`, and `contoso-admin.sharepoint.com`. The admin host serves the tenant's sharing settings and site collection properties.

The sign-in and Graph hosts depend on the **Azure cloud** you select:

| Azure cloud | Sign-in | Microsoft Graph | SharePoint domain suffix |
|---|---|---|---|
| **Azure (Commercial)** and **Azure Government (GCC)** | `login.microsoftonline.com` | `graph.microsoft.com` | `sharepoint.com` |
| **Azure Government (GCC High)** | `login.microsoftonline.us` | `graph.microsoft.us` | `sharepoint.us` |
| **Azure Government (DoD)** | `login.microsoftonline.us` | `dod-graph.microsoft.us` | `sharepoint-mil.us` |
| **Azure China (21Vianet)** | `login.chinacloudapi.cn` | `microsoftgraph.chinacloudapi.cn` | `sharepoint.cn` |

Any agent can run the source's discovery and classification unless you pin the source to an agent label in the **Agent** field of the **Connection** step. Pin a label only when some agents can't reach these hosts; see [Agent](../../admin/discovery-and-classification/settings.md#agent).

## Add a SharePoint Online Source

1. Go to **Discovery > Sources**.
2. Click **Add source**. The **Add source** page opens on its **Connection** step.
3. In **Source type**, select **SharePoint Online**.
4. Under **Details**, enter a **Name**.
5. Add a **Description** and **Labels** if you want them; see [Labels](labels.md).
6. Under **Connection**, enter the **SharePoint domain**.
7. If the tenant isn't in the commercial cloud, change **Azure cloud**.
8. Under **Access**, in **Service accounts**, select the service account you created, and any more accounts for the same tenant; see [Several service accounts](#several-service-accounts).
9. If the step shows **Agent**, keep **Any agent** unless only some agents can reach the tenant.
10. Click **Test connection** and wait for **Connection successful**.
11. Click **Next**, and review the URL scope and worker settings on the **Discovery** step; see [Discovery](#discovery).
12. Click **Next**, and choose the classifiers and settings on the **Classification** step; see [Classification](#classification).
13. Click **Next**. On the **Schedule** step, keep **Enable automatic discovery** and **Enable automatic classification** on so that the source keeps collecting, and set **Refresh at least every**; see [Schedule and data freshness](../../admin/discovery-and-classification/schedule-and-freshness.md).
14. Click **Add source**.

For example, for the tenant whose root site is `https://contoso.sharepoint.com`, enter `Contoso SharePoint` as the **Name** and `contoso.sharepoint.com` as the **SharePoint domain**, leave **Azure cloud** at **Azure (Commercial)**, and select the service account that holds the certificate of the Contoso app registration.

![Connection step of the Add source page with SharePoint Online selected](/images/accessanalyzer/26.1/sources/add-sharepoint-online.webp)

The **Connection** fields:

| Field | Required | What to enter | Default |
|---|---|---|---|
| **SharePoint domain** | Yes | The host of the tenant's root SharePoint site, for example `contoso.sharepoint.com`. Enter the root host, not the OneDrive (`-my`) or admin (`-admin`) host. It must belong to the tenant of the service accounts' app registrations. | None |
| **Azure cloud** | No | The Azure cloud environment that hosts the tenant: **Azure (Commercial)**, **Azure Government (GCC)**, **Azure Government (GCC High)**, **Azure Government (DoD)**, or **Azure China (21Vianet)**. | Azure (Commercial) |

With **Enable automatic discovery** on, the new source needs no further action: its first discovery run is queued when you click **Add source**. With **Enable automatic classification** on, classification follows once a discovery run of the source has ended without failing.

Changing **SharePoint domain** on an existing source shows the warning **Data collected so far won't follow this change**: data already collected stays with the old domain. To rename the source, change **Name** instead.

## Test Connection

**Test connection** signs in to the tenant with each service account's client ID and certificate. The button becomes available after you enter a **SharePoint domain** and select a service account. With several service accounts, the test checks every account, even after one fails, and fails when an account belongs to a different tenant than the others; the reason names each account that failed. For each account, the test runs these checks in order and stops at the first one that fails:

<!-- vale off -->
| Check | Message when it fails |
|---|---|
| The service account's certificate contains a certificate and an unencrypted private key | **There was an error with the certificate.** |
| Microsoft Graph returns the tenant's root site | **Failed to determine SharePoint admin URL from root site.** |
| The app registration holds the permissions listed in [App registration](#app-registration) | **Credentials do not contain the required permissions:** followed by each missing permission, for example `Microsoft Graph: Sites.Read.All` |
| **SharePoint domain** is the root site host of the tenant the credentials belong to | **The source's SharePoint domain `<domain>` is not the root site host of the tenant the credentials belong to (`<root host>`); fix the domain or use that tenant's app registration.** |
| SharePoint REST returns the root site | **SharePoint REST returned HTTP `<status>` for the root site.** |
<!-- vale on -->

The permissions check also accepts a broader permission in place of each one: `Directory.ReadWrite.All` for `Directory.Read.All`, and `Sites.ReadWrite.All`, `Sites.Manage.All`, or `Sites.FullControl.All` for the Microsoft Graph `Sites.Read.All`.

Success shows the message **Connection successful**. Failure shows an alert titled **Connection failed** with the reason. When signing in fails, the reason starts with **Authentication failed:** and includes the error from the Microsoft identity platform.

## Discovery

Discovery collects everything within the URL scope you set on the source's **Discovery** step. With **Differential scan** on, the default, a run after the first collects only what changed since the last successful run, read from the SharePoint change log: new, changed, moved, and deleted objects, and every permission, group membership, and sharing link change. Discovery runs in full the first time, when its scope settings change, when the last successful run is more than 50 days old (SharePoint keeps about 60 days of changes), and when its saved state is missing. It collects in full any site collection it hasn't collected before. Turn **Differential scan** off to collect everything on every run. [Collected attributes](#collected-attributes) lists every value discovery stores.

Discovery skips some content on every run, whatever the scope:

- Archived site collections, the content type hub, and the root site of the OneDrive host. For the SharePoint admin site collection, discovery records the site collection and its permissions but not its contents.
- The permissions and contents of a site collection locked with **No access**. Discovery records the site collection itself, with its URL, type, lock state, and sharing settings, so reports can show that it exists and is locked.
- Lists and libraries with no items, the hidden **Sharing Links** list, and system lists and libraries such as **Site Pages**, **Site Assets**, **Style Library**, **Preservation Hold Library**, and anything under `_catalogs` or `_layouts`.

<details>
<summary>Built-in exclusion patterns for sites, lists, folders, and documents</summary>

Discovery skips every object whose URL matches one of these patterns, whatever **Include hidden items** is set to. The `*` wildcard matches any run of characters.

- `*/_catalogs*`
- `*/_layouts*`
- `*/SitePages*`
- `*/SiteAssets*`
- `*/User Photos*`
- `*/Style Library*`
- `*/IWConvertedForms*`
- `*/TaxonomyHiddenList*`
- `*/FormServerTemplates*`
- `*/PublishedFeed*`
- `*/Access Requests*`
- `*/Sharing Links*`
- `*/Lists/SharePointHomeCacheList*`
- `*/Lists/userActivityFeedHiddenList*`
- `*/Lists/notificationSubscriptionHiddenList*`
- `*/Social/FollowedContent*`
- `*/PreservationHoldLibrary*`
- `*/Reference *`
- `*/Collection *`
- `*/Social/Private/FollowedSites*`

</details>

While **Include hidden items** is off, the default, discovery also leaves out what SharePoint hides or uses to run its sites, so the results show user content and real exposure. It skips system site collections such as the search center and the app catalog. From the following content, it records only the items whose permissions differ from their list's and the items that carry a sharing link:

- Hidden lists and system lists
- Page and template files, such as `.aspx` and `.master` files
- Rows of lists other than document libraries

**Include hidden object URLs** collects specific hidden items in full, such as one hidden list, without turning on **Include hidden items**.

The source's discovery settings control the scope:

| Setting | Default | Effect |
|---|---|---|
| **Workers** | 3 | Concurrent workers, from 1 to 32. Each worker sends its own SharePoint requests. The best value is 3 times the number of service accounts the source uses, because each service account has its own SharePoint request budget. Give a service account whose app registration has [service prioritization in SharePoint](https://learn.microsoft.com/en-us/sharepoint/sharepoint-prioritization) 24 workers. |
| **Differential scan** | On | Collects only what changed since the last successful run, read from the SharePoint change log. Turn it off to collect everything on every run. |
| **Include site collections** | **Include all site collections** | Under **URL scope**. Select **Include specific site collections** and enter exact site collection URLs, such as `https://contoso.sharepoint.com/sites/marketing`, to collect only those. Wildcards aren't accepted here. Matching ignores case and a trailing slash. |
| **Exclude site collections** | Empty | Site collections to skip. Supports the `*` wildcard, for example `*.sharepoint.com/sites/archive`. |
| **Exclude URLs** | Empty | URL patterns for subsites, lists, libraries, folders, documents, and list items to skip within the collected site collections. Supports the `*` wildcard. A pattern matches the whole URL, ignoring case, so a pattern without a wildcard matches only the object at exactly that URL. To skip a library or folder and everything in it, end the pattern with `/*`, for example `https://contoso.sharepoint.com/sites/hr/Shared Documents/*`. |
| **Collect OneDrive** | On | Includes OneDrive personal sites while **Include site collections** is set to **Include all site collections**. When you list specific site collections, discovery covers exactly those, including any OneDrive URL you list, and this setting has no effect. |
| **Include hidden items** | Off | Also collects what SharePoint hides or uses to run its sites, such as system site collections, hidden lists, system lists, and page and template files. |
| **Include hidden object URLs** | Empty | URL patterns of hidden items to collect in full even while **Include hidden items** is off, such as one hidden list or system site collection. Supports the `*` wildcard. A pattern also covers everything under the URL it names. |

Exclude rules take precedence over include rules: discovery skips a site collection that matches both. Every setting except **Workers** and **Differential scan** changes what discovery collects, so while automatic discovery is on, saving a change to one restarts a run in progress. [SharePoint Online discovery settings](../../admin/discovery-and-classification/settings.md#sharepoint-online-discovery-settings) lists the same settings with the other source types'.

More workers finish sooner but use up each service account's SharePoint request budget faster. When SharePoint or Microsoft Graph throttles a request, the service account that sent it pauses for the time the service asks for, or for an increasing delay when it doesn't say. With one service account, every worker pauses; with several, the request moves to another service account that isn't paused. Access Analyzer retries a request that fails with a temporary server error after an increasing delay, up to six attempts in total. Beyond 3 workers for each service account, or 24 for one with service prioritization, raise **Workers** only while discovery runs without throttling.

Service prioritization in SharePoint is a Microsoft 365 pay-as-you-go service that raises an app's SharePoint resource limits to between 2 and 10 times the regular limits, so SharePoint throttles the app after every other app in the tenant. A SharePoint Administrator or Global Administrator enables it for the app registration's **Application (client) ID**, in the Microsoft 365 admin center or with SharePoint Online PowerShell, after connecting a billing policy backed by an Azure subscription. Microsoft bills the app's requests above the regular limits. Access Analyzer doesn't detect whether an app is prioritized, so set **Workers** yourself. See [Service prioritization in SharePoint](https://learn.microsoft.com/en-us/sharepoint/sharepoint-prioritization) for the prerequisites, pricing, and setup steps.

## Classification

Classification reads the contents of the documents that discovery found and runs the [classifiers](../classifiers/index.md) chosen on the source's **Classification** step against them. It starts only after a discovery run of the source has ended without failing; on a new source, the first classification run follows the first discovery run. Its settings narrow which documents it reads:

| Setting | Default | Effect |
|---|---|---|
| **Workers** | Empty | Documents downloaded and classified at once, from 1 to 50. Leave it empty to use **Classification workers** under **Limits > Advanced** on **Settings > Classification > General**. More workers can finish sooner but draw more on each service account's SharePoint request budget, so SharePoint may throttle the run. |
| **Include site collections** | **Include all site collections** | Under **URL scope**. Select **Include specific site collections** and enter exact site collection URLs to classify only their documents. Wildcards aren't accepted here. |
| **Exclude site collections** | Empty | Site collections whose documents to skip. Supports the `*` wildcard. |
| **Exclude URLs** | Empty | URL patterns for sites, lists, folders, and documents to skip. Supports the `*` wildcard; a pattern without a wildcard matches only the object at exactly that URL. |
| **Differential scan** | On | Reads only documents whose content changed since classification last read them. Access Analyzer compares the content hash that SharePoint keeps for each file. |

With **Differential scan** on, the first classification run of a source still reads every qualifying document, because classification hasn't read anything yet. Later runs read only what changed. See [SharePoint Online classification settings](../../admin/discovery-and-classification/settings.md#sharepoint-online-classification-settings) for how these settings appear on the step.

Classification skips empty documents, and the SharePoint settings on **Settings > Classification > Files**, described in [Classification settings](../settings/application.md#file-server-scanning-and-sharepoint-scanning), decide which other documents it reads. It skips documents larger than **Maximum file size** (10 MB by default). While **File type filter** is set to **Include list**, the default, it reads only documents whose extension is on **Include list**; with **Exclude list** selected, or with an empty include list, it skips documents whose extension is on **Exclude list**. When the tenant throttles requests, classification backs off and retries.

The collected data drives the [Data security dashboard](../../admin/dashboards-reports/dashboards/data-security.md) and the SharePoint [Data reports](../../admin/dashboards-reports/reports/data.md).

## Collected Attributes

This section is a reference list of what discovery reads from SharePoint Online and stores. The **Attribute** column shows the name Access Analyzer stores the value under, and **Source** shows the SharePoint or Microsoft Graph property it comes from. Dates are in Coordinated Universal Time (UTC), and a date is empty when SharePoint reports none or reports a value before 1900 or after 2299.

Each record also carries identifiers, links to its parent object, path segments, and timestamps that Access Analyzer uses to track the object across runs and rebuild its URL; they aren't listed.

### Tenant

One record per tenant, read from the SharePoint tenant administration API on the admin host and from Microsoft Graph.

| Attribute | Source | Description |
|---|---|---|
| `name` | Derived from `RootSiteUrl` | Host of the tenant's root site, for example `contoso.sharepoint.com`. |
| `sourceSystemId` | Service account **Tenant ID**, or Graph `organization.id` | Directory (tenant) ID of the tenant, a globally unique identifier (GUID). When the service account holds a tenant name instead of a GUID, Access Analyzer reads the ID from Microsoft Graph. |
| `spoSharingCapabilities` | `SharingCapability` | External sharing level for SharePoint across the tenant: `Disabled` (people in your organization only), `ExistingExternalUserSharingOnly` (existing guests only), `ExternalUserSharingOnly` (new and existing guests, who must sign in), or `ExternalUserAndGuestSharing` (anyone, including links that don't require sign-in). Access Analyzer also stores this value as a tenant-wide setting that the reports read. |
| `spoOdbSharingCapabilities` | `ODBSharingCapability` | External sharing level for OneDrive across the tenant, with the same values as `spoSharingCapabilities`. |
| `everyoneClaimVisible` | `ShowEveryoneClaim` | `true` when people pickers offer the **Everyone** claim, which lets people share with every user, including guests. |
| `allUsersClaimVisible` | `ShowAllUsersClaim` | `true` when people pickers offer the **All Users** claim. |
| `allowGuestsInGroupsAccess` | Graph group setting `AllowGuestsToAccessGroups` | `true` when guests in Microsoft 365 groups can access group content. Access Analyzer records `true` when the setting isn't defined or can't be read, which matches the Microsoft 365 default. |
| `sharingDomainRestrictionMode` | `SharingDomainRestrictionMode` | How the tenant limits sharing by domain: `None`, `AllowList` (sharing only with the listed domains), or `BlockList` (sharing with every domain except the listed ones). |
| `sharingAllowedDomains` | `SharingAllowedDomainList` | Comma-separated domains that external sharing is limited to. |
| `sharingBlockedDomains` | `SharingBlockedDomainList` | Comma-separated domains that external sharing is blocked for. |

### Site Collections

One record per site collection in scope. Sharing and script settings come from the tenant administration API; the rest comes from the site's own SharePoint REST API.

| Attribute | Source | Description |
|---|---|---|
| `name` | `Web.Title` | Title of the site collection's root site. When the title is empty, or the site collection is locked with **No access**, the last segment of the URL. |
| `description` | `Web.Description` | Description of the root site, when it has one. |
| `createdDate` | Root web `Created` | When the site collection was created. Empty for a site collection locked with **No access**. |
| `modifiedDate` | Root web `LastItemUserModifiedDate` | When a user last changed an item in the site collection's root site. SharePoint doesn't update this value for system changes, such as its own updates to hidden lists, so it reflects the last real change. Empty for a site collection locked with **No access**. |
| `sourceSystemId` | Graph `site.webUrl` | Full URL of the site collection, for example `https://contoso.sharepoint.com/sites/marketing`. |
| `spoSiteId` | `Site.Id` | ID of the site collection, a GUID. |
| `spoWebId` | `Web.Id` | ID of the site collection's root site, a GUID. |
| `spoCollectionType` | Derived from Graph `isPersonalSite`, the URL, and the Microsoft 365 group | Kind of site collection: `Personal` for a OneDrive personal site, `Team` for a site connected to a team in Microsoft Teams, `Admin` for the SharePoint admin site, or `Default` for every other site, including communication sites and group-connected sites without a team. |
| `externalSharingPolicy` | `SharingCapability` (site properties) | External sharing level of this site collection, with the same values as the tenant's `spoSharingCapabilities`. |
| `accessBlocked` | `LockState` (site properties) | `true` when the site collection is locked with **No access**. Discovery records such a site collection without its permissions or contents. |
| `writesBlocked` | `Site.ReadOnly`, or the **No access** lock | `true` when the site collection is read-only, including when it's locked with **No access**. |
| `spoLockStatus` | Derived from `Site.ReadOnly` and `LockState` (site properties) | Lock state of the site collection: `NoLocked`, `ReadOnly` when it's read-only, `AddContentPrevented` when it's locked against new content (`NoAdditions`), or `NoAccess` when it's locked with **No access**. |
| `spoDenyAddAndCustomizePages` | `DenyAddAndCustomizePages` | Custom script setting: `Enabled` means users can't add custom scripts, `Disabled` means they can, and `Unknown` means SharePoint didn't report it. |
| `sharingDomainRestrictionMode` | `SharingDomainRestrictionMode` (site properties) | How this site collection limits sharing by domain: `None`, `AllowList`, or `BlockList`. |
| `sharingAllowedDomains` | `SharingAllowedDomainList` (site properties) | Comma-separated domains that sharing from this site collection is limited to. |
| `sharingBlockedDomains` | `SharingBlockedDomainList` (site properties) | Comma-separated domains that sharing from this site collection is blocked for. |

### Sites

One record per subsite below a site collection's root site.

| Attribute | Source | Description |
|---|---|---|
| `name` | `Web.Title` | Title of the subsite. When the title is empty, the last segment of the URL. |
| `description` | `Web.Description` | Description of the subsite, when it has one. |
| `createdDate` | `Web.Created` | When the subsite was created. |
| `modifiedDate` | `Web.LastItemUserModifiedDate` | When a user last changed an item in the subsite. SharePoint doesn't update this value for system changes. |
| `sourceSystemId` | `Web.Url` | Full URL of the subsite. |
| `spoSiteId` | Derived from the parent site collection | ID of the site collection the subsite belongs to. |
| `spoWebId` | `Web.Id` | ID of the subsite, a GUID. |

### Lists and Libraries

One record per list or library that holds at least one item. Access Analyzer records a list as a document library when its base template (`List.BaseTemplate`) is 101, and as a list otherwise.

| Attribute | Source | Description |
|---|---|---|
| `name` | `List.Title` | Display name of the list or library, for example `Documents`. |
| `sourceSystemId` | Derived from `List.RootFolder.ServerRelativeUrl` | Full URL of the list's root folder, for example `https://contoso.sharepoint.com/sites/hr/Shared Documents`. |
| `spoListId` | `List.Id` | ID of the list or library, a GUID. |
| `createdDate` | `List.Created` | When the list or library was created. |
| `modifiedDate` | `List.LastItemUserModifiedDate` | When a user last changed an item in the list or library. SharePoint doesn't update this value for system changes. |

### Folders, Documents, and List Items

One record per item in a collected list or library. Access Analyzer classifies each item by the name of its content type: a document when the name is `Document`, `Documento`, `Dokument`, `Asset Portal Document`, or `Know-How Collection`, a folder when it's `Folder`, `Cartella`, or `Ordner`, and a list item otherwise.

| Attribute | Source | Description |
|---|---|---|
| `name` | `FileLeafRef` | File or folder name, or the item's last URL segment. |
| `sourceSystemId` | Derived from `FileRef` | Full URL of the item. |
| `createdDate` | `Created` | When the file, folder, or list item was created in SharePoint. |
| `modifiedDate` | `Modified` | When the file, folder, or list item was last changed. |
| `spoDocumentId` | `UniqueId` | Unique ID of a document, a GUID. Classification uses it to download the file. Folders and list items don't carry it. |

### Permission Sets and Sharing Links

A permission set records that an object has its own permissions. Every site collection gets one; a subsite, list, library, folder, document, or list item gets one only when it doesn't inherit permissions from its parent. Each sharing link on a folder, document, or list item gets a separate set of its own type, which carries the link attributes in the following table.

| Attribute | Source | Description |
|---|---|---|
| `permissionGrantId` | Object `Id` or `UniqueId`, or link `ShareId` | For a role assignment set, the object's own GUID. For a sharing link, the link's share ID. |
| `linkType` | Derived from link `Scope` | Who the link works for: `Anonymous` (anyone with the link), `Organization` (people in your organization), or `SpecificPeople` (the people it was sent to). |
| `sharingType` | Derived from `IsEditLink`, `IsReviewLink`, and `BlocksDownload` | What the link allows: `CanEdit`, `CanReview`, `CannotDownload` (view only, without downloading), or `CanView`. |
| `isActive` | `IsActive` and `Expiration` | `true` when SharePoint reports the link as active and its expiry date hasn't passed. |
| `allowsAnonymousAccess` | `AllowsAnonymousAccess` | `true` when the link works without signing in. |
| `requiresPassword` | `RequiresPassword` | `true` when the link requires a password. |
| `hasExternalGuestInvites` | `HasExternalGuestInvitees` | `true` when the link was sent to people outside the organization. |
| `linkExpirationDate` | `Expiration` | When the link expires, in UTC. Empty when the link doesn't expire. |
| `createdDate` | `Created` | When the link was created, in UTC. |
| `modifiedDate` | `LastModified` | When the link was last changed, in UTC. |
| `createdById` | `CreatedBy` | Principal who created the link. |
| `modifiedById` | `LastModifiedBy` | Principal who last changed the link. |

### Permissions

One record per principal on each permission set. For a role assignment set, a principal's rights are the combination of every permission level assigned to it on the object. Access Analyzer leaves out assignments that grant only **Limited Access**, and gives the **Site Collection Administrators** group full control on every object that has its own permissions. A sharing link grants rights to the **Anonymous Users** group for an anyone link, to the **Authenticated Users** group for a people-in-your-organization link, or to each person a specific-people link was sent to. An edit link grants the rights of the Contribute permission level, a view or review link those of Read, and a link that blocks downloads a restricted set of view rights.

| Attribute | Source | Description |
|---|---|---|
| `principalId` | `RoleAssignments.Member`, or link principals and invitees | The principal that holds the rights: a SharePoint group, an Entra ID user or group (by object ID), or a user that Entra ID doesn't manage. |
| `permissionMask` | Derived from `RoleDefinition.BasePermissions` | Combined SharePoint base permission mask, stored as a signed 64-bit number. Full control is `9223372036854775807`. |
| `permissionTypes` | Derived from `permissionMask` | One entry for each SharePoint base permission the mask grants, such as `ViewListItems` or `ManagePermissions`. |
| `listAllowed` | Derived from `permissionMask` | `true` when the mask grants `ViewListItems`. |
| `readAllowed` | Derived from `permissionMask` | `true` when the mask grants any of `ViewVersions`, `ViewPages`, `EnumeratePermissions`, `CreateAlerts`, or `ViewUsageData`. |
| `writeAllowed` | Derived from `permissionMask` | `true` when the mask grants any right that adds or changes content or structure: `AddListItems`, `EditListItems`, `ManageLists`, `CancelCheckout`, `ManageSubwebs`, `AddAndCustomizePages`, `CreateGroups`, `EditMyUserInfo`, `UpdatePersonalWebParts`, `AddDelPrivateWebParts`, `ApplyStyleSheets`, or `ApplyThemeAndBorder`. |
| `deleteAllowed` | Derived from `permissionMask` | `true` when the mask grants any of `DeleteListItems`, `DeleteVersions`, `ManageLists`, `CancelCheckout`, `AddAndCustomizePages`, or `AddDelPrivateWebParts`. |
| `manageAllowed` | Derived from `permissionMask` | `true` when the mask grants any of `ManageLists`, `ApproveItems`, `ManagePermissions`, `ManageWeb`, `ManageAlerts`, or `ManageSubwebs`. |
| `adminAllowed` | Derived from `permissionMask` | `true` when the mask grants `ManageLists`. |
| `limitedAccessAllowed` | Derived from `permissionMask` | `true` when the mask grants any of `ViewFormPages`, `BrowseUserInfo`, `UseRemoteAPIs`, `UseClientIntegration`, or `Open`, the rights behind the **Limited Access** permission level. |
| `memberRole` | Derived from the member's login name | `Owner` when the principal is the owners of a Microsoft 365 group, otherwise `Member`. |

### Principals

Discovery records SharePoint groups, claim-based groups such as **Everyone**, and users that Entra ID doesn't manage, such as guests invited by email. Entra ID users and groups appear in permissions and memberships by object ID only; an [Entra ID](entra-id.md) source records their details.

| Attribute | Source | Description |
|---|---|---|
| `name` | `Group.Title`, or the user's email or `LoginName` | Group title, or the email address or login name of a user that Entra ID doesn't manage. |
| `displayName` | `Group.Title`, or the user's email or `LoginName` | Name shown in the reports. |
| `emailAddress` | `User.Email` | Email address of a user that Entra ID doesn't manage, when SharePoint has one. |
| `sourceSystemId` | `LoginName` | SharePoint login name of the group or user. |
| `spoGroupId` | `Group.Id` | Numeric ID of a SharePoint group within its site collection. Access Analyzer adds three groups to every site collection: `-1` **Site Collection Administrators**, `-2` **Anonymous Users** (holders of anyone links), and `-3` **Authenticated Users** (holders of people-in-your-organization links). |
| `spoSiteCollectionId` | Derived from `Site.Id` | ID of the site collection the group belongs to. |
| `spoOwnerTitle` | `Group.OwnerTitle` | Name of the group's owner. |
| `memberCount` | Derived from `Group.Users` | Number of direct members of a SharePoint group. For **Site Collection Administrators**, the number of site collection administrators. |
| `wellKnownGroupType` | Derived from `LoginName` | For a claim that stands for a broad audience, which one: **Everyone**, **Everyone except external users**, **Authenticated Users**, or one of the two **All Users** claims. |

### SharePoint Group Memberships

One record per member of each SharePoint group, and per site collection administrator in the **Site Collection Administrators** group.

| Attribute | Source | Description |
|---|---|---|
| `groupId` | `Group.Id` | The SharePoint group. |
| `memberId` | `Group.Users`, or `IsSiteAdmin` site users | The member: an Entra ID user or group (by object ID) or a user that Entra ID doesn't manage. |
| `memberSet` | Derived from the member's login name | `Owners` when the member is the owners of a Microsoft 365 group, otherwise `Members`. |

### Classification Attributes

Classification locates each document by the `spoDocumentId` and URL that discovery stored. For each document it reads, it also records SharePoint's content hash for the file (`vti_streamhash`), which classification compares while **Differential scan** is on to tell whether the document changed.
