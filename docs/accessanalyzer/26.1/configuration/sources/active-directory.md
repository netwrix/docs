---
title: Active Directory
description: Add an Active Directory source to collect a domain's users, groups, computers, managed service accounts, and memberships over LDAP or LDAPS.
sidebar_position: 2
---

An **Active Directory** source points Access Analyzer at one Active Directory domain. Discovery reads the domain's users, groups, computers, managed service accounts, and direct group memberships over the Lightweight Directory Access Protocol (LDAP), along with the organizational unit each object sits in, and stores them for the [Identity reports](../../admin/dashboards-reports/reports/identity.md) and the [Active Directory dashboard](../../admin/dashboards-reports/dashboards/active-directory.md). With its default settings, discovery also reads the permissions on directory objects, the forest's topology and policy data, and the settings of each group policy object; see [Discovery](#discovery).

An Active Directory source also completes your file server data. Discovery of File Server sources records who has access as security identifiers (SIDs); discovery of the domain those accounts belong to turns the SIDs into names in the reports. See [SMB file servers](smb-file-servers.md).

One source covers one domain. Access Analyzer reads the domain partition of the domain controller you point it at; it doesn't follow trusts or query the Global Catalog. For a forest with several domains, add one source per domain.

For an end-to-end walkthrough, see [Scan Active Directory](../../getting-started/guides/active-directory.md).

## Prerequisites

### Service Account

Active Directory sources use a [Username and password](../service-accounts/username-password.md) service account.

| Right | Why |
|---|---|
| **Read** access to the directory tree (the default access Active Directory grants Authenticated Users) | Discovery walks the domain's organizational units and containers and reads user, group, computer, group Managed Service Account (gMSA), and standalone Managed Service Account (sMSA) objects and their attributes over LDAP. With **Collect permissions** on, it also reads each object's security descriptor. |
| **Read** on delegated Managed Service Account (dMSA) objects, granted at the domain root for descendant objects of the `msDS-DelegatedManagedServiceAccount` class | Unlike other objects, dMSAs grant Authenticated Users no access by default, so discovery can't see them without this grant. dMSAs need a domain controller running Windows Server 2025; in a domain without them, skip this grant. See [Grant read access to dMSAs](#grant-read-access-to-dmsas). |
| **List Contents** and **Read Property** on the Deleted Objects container | Differential discovery runs read the Deleted Objects container to find objects deleted since the previous run, including deleted dMSAs. Without these rights, a differential run logs a warning and doesn't detect deletions; the next full run still removes deleted objects from the data. Discovery with **Differential Scan** turned off doesn't need these rights. See [Grant read access to the Deleted Objects container](#grant-read-access-to-the-deleted-objects-container). |
| **Read** access to the configuration partition | With **Collect topology** on, discovery reads the forest's sites, subnets, site links, domain controllers, certificate templates, and certification authorities from the configuration partition. |
| **Read** access to the SYSVOL share and to each group policy object's folder in it | With **Collect group policy settings** on, discovery reads each group policy object's settings from the SYSVOL share of the domain controller over SMB; see [Network](#network). |

Discovery only reads. Apart from the rights in the table, a regular domain user needs no delegation. Don't add the account to Domain Admins or another privileged group.

#### Grant Read Access to dMSAs

A domain administrator grants the right once, at the root of the domain, so that it covers every dMSA in every organizational unit, including dMSAs created later. Run the following in PowerShell with the Active Directory module, replacing `svc-access-analyzer` with the service account's username:

```powershell
Import-Module ActiveDirectory
$domainDn = (Get-ADDomain).DistinguishedName
$classGuid = [guid](Get-ADObject -SearchBase (Get-ADRootDSE).schemaNamingContext `
    -Filter "lDAPDisplayName -eq 'msDS-DelegatedManagedServiceAccount'" -Properties schemaIDGUID).schemaIDGUID
$sid = (Get-ADUser -Identity 'svc-access-analyzer').SID
$acl = Get-Acl -Path "AD:\$domainDn"
$rule = New-Object System.DirectoryServices.ActiveDirectoryAccessRule($sid,
    [System.DirectoryServices.ActiveDirectoryRights]::GenericRead,
    [System.Security.AccessControl.AccessControlType]::Allow,
    [System.DirectoryServices.ActiveDirectorySecurityInheritance]::Descendents, $classGuid)
$acl.AddAccessRule($rule)
Set-Acl -Path "AD:\$domainDn" -AclObject $acl
```

The equivalent `dsacls` command, for a domain `corp.example.com` with NetBIOS name `CORP`, is:

```
dsacls "DC=corp,DC=example,DC=com" /I:S /G "CORP\svc-access-analyzer:GR;;msDS-DelegatedManagedServiceAccount"
```

Without the grant, dMSAs are missing from the data. Group memberships that include a dMSA point to an account that discovery didn't store, and the user or computer account that a dMSA replaced shows only the dMSA's identifier in its `supersededById` attribute (see [dMSA migration links](#dmsa-migration-links)). gMSAs and sMSAs aren't affected.

The grant lets the account read dMSA objects, not their passwords. The dMSA class denies everyone read access to the managed password, and Access Analyzer never requests it.

#### Grant Read Access to the Deleted Objects Container

Active Directory hides the Deleted Objects container and denies read access to it by default. Even a domain administrator can't read or change the container's permissions without first taking ownership of it, so the grant takes two `dsacls` commands, run as a domain administrator. For example, for a domain `corp.example.com`:

```
dsacls "CN=Deleted Objects,DC=corp,DC=example,DC=com" /takeownership
dsacls "CN=Deleted Objects,DC=corp,DC=example,DC=com" /G CORP\svc-access-analyzer:LCRP
```

Until the administrator takes ownership, `dsacls` can't read the container's permissions and fails with **Insufficient access rights to perform the operation**. See the Microsoft [Searching for Deleted Objects](https://technet.microsoft.com/en-us/library/cc978013.aspx) article and [Dsacls](https://technet.microsoft.com/en-us/library/cc771151(v=ws.11).aspx) reference for the full procedure.

When you create the service account, enter the plain username without a domain prefix, for example `svc-access-analyzer`. The domain goes in the source's **Domain** field; Access Analyzer combines the two in the form the domain controller expects for the sign-in method it uses. If the username includes a domain, as in `CORP\svc-access-analyzer` or `svc-access-analyzer@corp.example.com`, Access Analyzer uses that domain instead of the source's **Domain** field when it signs in.

### Network

The agent that runs the source's discovery connects to the domain controller on the port you enter in **Port**:

| Port | Protocol | What happens |
|---|---|---|
| 389 | LDAP | Access Analyzer tries three sign-in methods in order and uses the first one that succeeds. First, StartTLS: it upgrades the connection to Transport Layer Security (TLS) 1.2 or later and performs a simple bind inside it. Second, DIGEST-MD5 with signing, which satisfies domain controllers that require LDAP signing. DIGEST-MD5 needs the domain controller's fully qualified domain name (FQDN) in **Host** and doesn't work with an IP address. Third, a simple bind without encryption. |
| 636 | LDAP over SSL (LDAPS) | Access Analyzer opens a TLS 1.2 or later connection and performs a simple bind inside it. |

Access Analyzer also treats port 3269, the Global Catalog's LDAPS port, as LDAPS. It treats every other port as plain LDAP and uses the 389 behavior.

Access Analyzer validates the domain controller's certificate on LDAPS and StartTLS connections only when you select **Enforce strict SSL validation** on the source. With it selected, the certificate must validate against a certificate authority the agent trusts. On port 389, a StartTLS connection whose certificate fails validation moves on to DIGEST-MD5.

:::warning
On port 389, when StartTLS and DIGEST-MD5 both fail, Access Analyzer falls back to a simple bind without encryption. The service account's password and the directory data then cross the network in cleartext. To rule out the fallback, connect on port 636.
:::

While **Collect group policy settings** is on, discovery also connects to the domain controller named in **Host** on TCP port 445, or the port you enter in **SMB port**, to read group policy settings from the SYSVOL share. It signs in with NT LAN Manager version 2 (NTLMv2) and the service account's username and password, and doesn't use Kerberos. When it can't reach the port or sign in, discovery records the group policy objects as not read, with the reason, and the run doesn't fail.

Any agent can run the source's discovery unless you pin the source to an agent label in the **Agent** field of the **Connection** step. Pin a label only when some agents can't reach the domain controller; see [Agent](../../admin/discovery-and-classification/settings.md#agent).

## Add an Active Directory Source

1. Go to **Discovery > Sources**.
2. Click **Add source**. The **Add source** page opens on its **Connection** step.
3. In **Source type**, select **Active Directory**.
4. Under **Details**, enter a **Name** and, optionally, a **Description** and **Labels**; see [Labels](labels.md).
5. Under **Connection**, fill in the fields in the following table.
6. Under **Access**, in **Service account**, select the account you set up for this domain.
7. If the step shows **Agent**, keep **Any agent** unless only some agents can reach the domain controller.
8. Click **Test connection** and wait for **Connection successful**.
9. Click **Next**, and review the collection and worker settings on the **Discovery** step; see [Discovery](#discovery).
10. Click **Next**. On the **Schedule** step, keep **Enable automatic discovery** on so that the source keeps collecting, and set **Refresh at least every**; see [Schedule and data freshness](../../admin/discovery-and-classification/schedule-and-freshness.md).
11. Click **Add source**.

For example, for the domain `corp.example.com` and its domain controller `dc01.corp.example.com`, enter `Corp domain` as the **Name**, `dc01.corp.example.com` as the **Host**, and `corp.example.com` as the **Domain**. Leave **Port** at 389 and **SMB port** at 445, and select the service account for `svc-access-analyzer`.

![Connection step of the Add source page with Active Directory selected](/images/accessanalyzer/26.1/sources/add-active-directory.webp)

| Field | Required | What to enter | Default |
|---|---|---|---|
| **Host** | Yes | The hostname or IP address of a domain controller, for example `dc01.example.com`. Use the FQDN when connecting on port 389. | None |
| **Port** | Yes | The LDAP port, 1 to 65535: 389 for LDAP, or 636 for LDAPS. | 389 |
| **SMB port** | No | The SMB port of the domain controller, 1 to 65535. Discovery uses it only to read group policy settings from the SYSVOL share while **Collect group policy settings** is on. **Test connection** doesn't check it. | 445 |
| **Domain** | Yes | The DNS name of the Active Directory domain, for example `corp.example.com`. Access Analyzer uses it to sign in when the username doesn't include a domain, and to build the search base if the domain controller doesn't report one. | None |
| **Enforce strict SSL validation** | No | Select to validate the domain controller's certificate on LDAPS and StartTLS connections. Leave clear to accept any certificate, such as a self-signed one. | Clear |

With **Enable automatic discovery** on, the new source needs no further action: its first discovery run is queued when you click **Add source**.

:::note

Changing **Host** or **Domain** on an existing source shows the warning **Data collected so far won't follow this change**. Data already collected stays with the previous host and domain. To rename the source, change **Name** instead.

:::

## What Test Connection Checks

**Test connection** connects to the domain controller on the selected port and binds with the service account's credentials, using the same sequence of sign-in methods as discovery. It doesn't read any objects, so a successful test doesn't confirm the account's read access, its read access to dMSAs, its rights on the Deleted Objects container, or its access to the SYSVOL share. The button becomes available after you've entered **Host**, **Port**, and **Domain** and selected a service account.

Success shows the message **Connection successful**. Failure shows **Connection failed** with the reason. These failures are common:

- On port 389 with an IP address in **Host**, sign-in can fail; the message then starts with `DIGEST-MD5 and SIMPLE authentication failed` and asks you to use an FQDN instead of an IP address.
- On port 636, a message that starts with `LDAPS/TLS handshake` means the TLS connection failed before sign-in. If it says the server responded but not with TLS, the port isn't an LDAPS port. If it says the handshake didn't complete, the connection reset during the handshake: a TLS-inspecting proxy or endpoint security agent between the agent and the domain controller can cause this, as can a domain controller that doesn't offer LDAPS or, with **Enforce strict SSL validation** selected, a certificate that doesn't validate. Exempt the domain controller from TLS inspection, check that it offers LDAPS on 636 with a valid certificate, clear **Enforce strict SSL validation**, or connect on port 389 instead.
- On port 636, a message that starts with `Authentication failed` means the domain controller rejected the credentials. Check the service account's username and password.

## Discovery

You set these on the source's **Discovery** step. [Active Directory discovery settings](../../admin/discovery-and-classification/settings.md#active-directory-discovery-settings) lists them with the other source types' settings.

| Setting | Default | Effect |
|---|---|---|
| **Differential Scan** | On | Reads only the directory objects that changed since the previous run, based on the domain controller's update sequence number (USN). Topology data and group policy settings are still read on every run. Turn it off to read the whole domain on every run. See [Differential and full syncs](#differential-and-full-syncs). |
| **Collect permissions** | On | Reads the security descriptor of every user, group, computer, managed service account, organizational unit, container, and the domain head, so the permission reports can show who holds which rights on which object. Objects whose descriptor discovery can't read are counted and logged. |
| **Collect topology** | On | Reads the forest topology and policy data that the domain reports use: sites, subnets, site links, domain controllers, trusts, group policy objects and their links, and certificate templates and certification authorities. The service account needs read access to the configuration partition. |
| **Collect group policy settings** | On | Reads the settings of each group policy object from the SYSVOL share of the domain controller, over TCP port 445 or the **SMB port**. Needs **Collect topology** on. |
| **Workers** | 16 | The number of concurrent workers, from 1 to 16. Each worker opens its own LDAP connection to the domain controller. Lower the value to reduce the load on the domain controller. |

### Differential and Full Syncs

With **Differential Scan** turned on, the first discovery run reads the whole domain and saves the domain controller's highest committed update sequence number (USN). Each later run reads only the users, groups, computers, managed service accounts, and organizational units whose USN changed since the previous run. When an organizational unit changes, for example because someone renamed or moved it, the run reads every object under it again so that their paths stay current. With **Collect topology** on, a differential run still reads the topology and policy data in full, apart from the schema, which it reads only when its version has changed. With **Collect group policy settings** on, every run reads the settings of the group policy objects that **Collect topology** finds.

A discovery run reads the whole domain even with **Differential Scan** turned on in these cases:

- No earlier run of the source saved its state, as on the first run.
- A different domain controller answers than on the previous run, for example after you change **Host** to another domain controller.
- The domain controller's highest committed USN is lower than the saved one, for example after you restore the domain controller from a backup.
- The domain controller doesn't report its highest committed USN.
- **Collect permissions**, **Collect topology**, or **Collect group policy settings** is on but hasn't completed a run yet, as on the first run after you turn one on.
- An Access Analyzer upgrade changed the data discovery writes.

When a discovery run finishes with errors, Access Analyzer keeps the previous USN, so the next differential run reads the same changes again.

A differential run marks users, groups, computers, and managed service accounts as deleted when it can read the Deleted Objects container; see [Service account](#service-account). It doesn't remove memberships that ended since the previous run. Ended memberships, and objects whose deletion a differential run couldn't see, stay in the data until the next full run that completes without errors. To run a full discovery, turn off **Differential Scan** on the source's **Discovery** step. While automatic discovery is on, saving that change restarts a run in progress; see [Change settings while a run is in progress](../../admin/discovery-and-classification/index.md#change-settings-while-a-run-is-in-progress).

## Collected Attributes

Discovery finds objects by walking the domain's organizational units and containers, and each object records the path of the organizational unit or container that holds it. The tables in this section cover these objects:

- **Users:** objects of the `user` class in the `person` category.
- **Groups:** objects of the `group` class.
- **Computers:** objects in the `computer` category, including domain controllers.
- **Managed service accounts:** objects of the `msDS-GroupManagedServiceAccount` (gMSA), `msDS-ManagedServiceAccount` (sMSA), and `msDS-DelegatedManagedServiceAccount` (dMSA) classes. Discovery reads dMSAs only when the service account has read access to them; see [Grant read access to dMSAs](#grant-read-access-to-dmsas).

Discovery also stores contacts, organizational units and containers, fine-grained password policies, and the domain's identity and default policy settings. With the **Collect permissions**, **Collect topology**, and **Collect group policy settings** settings on, it stores the security descriptors, the topology and policy objects, and the group policy settings that [Discovery](#discovery) describes. This section doesn't list the attributes of these objects.

Discovery doesn't read password hashes. It never requests the managed password attributes of service accounts (`msDS-ManagedPassword`, `msDS-ManagedPasswordId`, and `msDS-ManagedPasswordPreviousId`) or the list of accounts allowed to retrieve a gMSA's password (`msDS-GroupMSAMembership`).

Each discovery run records direct group memberships only, read from each group's `member` attribute, including groups with more members than one LDAP response returns. Membership in an account's primary group, usually Domain Users for a user and Domain Computers for a computer, isn't part of that attribute, so discovery records it only as the account's `primaryGroupId`. After each discovery run, its report refresh rebuilds the report tables and expands nested groups into effective memberships.

The following tables are a reference list of what discovery reads from Active Directory and stores. The **Attribute** column shows the name Access Analyzer stores the value under, and **Source** shows the LDAP attribute it comes from. Access Analyzer stores times in Coordinated Universal Time (UTC) and leaves an attribute empty when Active Directory has no value for it. Access Analyzer stores some values as JavaScript Object Notation (JSON) list text, for example `["HTTP/web01", "HTTP/web01.corp.example.com"]`; their descriptions say JSON list.

Each record also carries identifiers and timestamps that Access Analyzer uses to track which source and run wrote it and whether the object was deleted; they aren't listed.

### All Objects

Users, groups, computers, and managed service accounts all carry these attributes, except where a description says otherwise.

| Attribute | Source | Description |
|---|---|---|
| `name` | `displayName` for users and `name` for groups, falling back to `sAMAccountName`. For computers and managed service accounts, `sAMAccountName` without its trailing `$`, falling back to the common name | The name reports show for the object, for example `Jane Roe` for a user or `WS01` for a computer. |
| `sourceSystemId` | `objectSid` | The security identifier (SID), for example `S-1-5-21-1004336348-1177238915-682003330-1104`. File Server discovery records permissions by SID, and reports match the two to show names. When an object has no readable SID, Access Analyzer stores its distinguished name instead. |
| `objectGuid` | `objectGUID` | The object's GUID, which stays the same when someone renames or moves the object. |
| `adSamAccountName` | `sAMAccountName` | The pre-Windows 2000 logon name, for example `jane.roe` for a user or `WS01$` for a computer. For a user without one, Access Analyzer stores the common name. |
| `description` | `description` | The object's description. |
| `emailAddress` | `mail` | The email address, in lowercase. Users and groups only. |
| `adDistinguishedName` | `distinguishedName` | The distinguished name (DN), for example `CN=Jane Roe,OU=Staff,DC=corp,DC=example,DC=com`. |
| `cn` | Derived from the distinguished name | The common name: the first `CN=` component of the distinguished name, for example `Jane Roe`. |
| `adCanonicalName` | `canonicalName` | The canonical name, for example `corp.example.com/Staff/Jane Roe`. |
| `adOuPath` | Derived from `canonicalName` | The canonical name without the object's own name: the path of the organizational unit or container that holds the object, for example `corp.example.com/Staff`. |
| `adDomain` | Derived from the domain's `nETBIOSName` | The NetBIOS name of the domain, in uppercase, for example `CORP`. |
| `domainCanonicalName` | Derived from the domain's `canonicalName` | The DNS name of the domain, in lowercase, for example `corp.example.com`. |
| `createdDate` | `whenCreated` | When the object was created. |
| `modifiedDate` | `whenChanged` | When the object last changed. |
| `adminCount` | `adminCount` | `1` when the object is, or once was, a member of a protected administrative group such as Domain Admins. Active Directory doesn't reset it when the object leaves the group. |
| `primaryGroupId` | `primaryGroupID` | The relative identifier (RID) of the object's primary group, for example `513` for Domain Users or `515` for Domain Computers. Groups don't have one. |

### Users

| Attribute | Source | Description |
|---|---|---|
| `displayName` | `displayName` | The display name, for example `Jane Roe`. When it's empty, Access Analyzer stores the `sAMAccountName`. |
| `userPrincipalName` | `userPrincipalName` | The user principal name (UPN), in lowercase, for example `jane.roe@corp.example.com`. |
| `firstName` | `givenName` | The first name. |
| `lastName` | `sn` | The last name. |
| `jobTitle` | `title` | The job title. |
| `department` | `department` | The department. |
| `company` | `company` | The company. |
| `office` | `physicalDeliveryOfficeName` | The office location. |
| `streetAddress` | `streetAddress` | The street address. |
| `city` | `l` | The city. |
| `stateOrProvince` | `st` | The state or province. |
| `postCode` | `postalCode` | The postal code. |
| `country` | `c` | The two-letter country code, for example `US`. |
| `primaryContactNumber` | `telephoneNumber` | The main telephone number. |
| `otherContactNumbers` | `mobile` | The mobile phone number. |
| `employeeId` | `employeeID` | The employee ID. |
| `managerDn` | `manager` | The distinguished name of the user's manager. |
| `legacyExchangeDn` | `legacyExchangeDN` | The legacy Exchange address of the mailbox, for example `/o=Corp/ou=Exchange/cn=Recipients/cn=jroe`. |
| `extensionAttribute1` through `extensionAttribute15` | `extensionAttribute1` through `extensionAttribute15` | The 15 custom attributes that Exchange and many directory tools use for organization-specific data. Access Analyzer stores each one that holds a value other than blank space. |
| `userAccountControl` | `userAccountControl` | The account control flags as a number, for example `512` for a normal enabled account. The next four attributes decode individual flags. |
| `disabled` | Derived from `userAccountControl` | `true` when the account is disabled (flag `0x2`). |
| `passwordRequired` | Derived from `userAccountControl` | `false` when the account doesn't require a password (flag `0x20`), so it can have an empty password. |
| `accountCannotBeDelegated` | Derived from `userAccountControl` | `true` when **Account is sensitive and cannot be delegated** is set (flag `0x100000`). |
| `smartcardRequired` | Derived from `userAccountControl` | `true` when the user must sign in with a smart card (flag `0x40000`). |
| `msDsUserAccountControlComputed` | `msDS-User-Account-Control-Computed` | Account flags that Active Directory calculates when queried, as a number, such as locked out (`16`) and password expired (`8388608`). Access Analyzer stores it only when at least one flag is set. |
| `passwordLastChanged` | `pwdLastSet` | When the password last changed. |
| `forcePasswordChange` | Derived from `pwdLastSet` | `true` when the user must change the password at next sign-in. |
| `accountExpires` | `accountExpires` | When the account expires. Empty when the account never expires. |
| `isLocked` | Derived from `lockoutTime` | `true` when `lockoutTime` holds a lockout time. Active Directory can leave `lockoutTime` set after the lockout period ends, so `msDsUserAccountControlComputed` is the more precise lockout indicator. |
| `lockedDateTime` | `lockoutTime` | When the account was locked out. |
| `badPwdCount` | `badPwdCount` | The number of failed password attempts, as counted by the domain controller the source points at. |
| `badPasswordTime` | `badPasswordTime` | When the last failed password attempt happened on the domain controller the source points at. |
| `lastActive` | `lastLogonTimestamp`, or `lastLogon` when that's empty | The user's last sign-in, used for the user's last activity in reports. Active Directory replicates `lastLogonTimestamp` to every domain controller but updates it only periodically, so by default it can trail the most recent logon by up to 14 days. |
| `lastLogon` | `lastLogon` | The last sign-in that the domain controller the source points at processed. |
| `lastLogoff` | `lastLogoff` | The last sign-out. Most domains don't maintain this attribute, so it's usually empty. |
| `workingHours` | `logonHours` | The hours the user is allowed to sign in, as a hexadecimal string of the 21-byte logon hours bitmap: one bit for each hour of the week, in UTC. Empty when sign-in isn't restricted. |
| `logonWorkstations` | `userWorkstations` | The computers the user is allowed to sign in to, as a JSON list. Empty when sign-in isn't restricted to specific computers. |
| `servicePrincipalName` | `servicePrincipalName` | The service principal names (SPNs) registered on the account, as a JSON list. An account with SPNs runs a service and is a target for Kerberoasting, an attack in which any domain user requests a service ticket for the account and tries to crack the account's password offline. |
| `msDsAllowedToDelegateTo` | `msDS-AllowedToDelegateTo` | The services the account can act on behalf of other users to, for Kerberos constrained delegation, as a JSON list of SPNs. |
| `msDsAllowedToActOnBehalfOf` | `msDS-AllowedToActOnBehalfOfOtherIdentity` | The accounts allowed to act on behalf of other users to this account, for resource-based constrained delegation. Access Analyzer stores it without decoding, as a JSON list that holds the raw security descriptor bytes. |
| `msDsSupportedEncryptionTypes` | `msDS-SupportedEncryptionTypes` | The Kerberos encryption types the account supports, as a number, for example `24` for AES128 and AES256. |

### Groups

| Attribute | Source | Description |
|---|---|---|
| `displayName` | `name`, or `sAMAccountName` when that's empty | The group's name. |
| `adGroupScope` | Derived from `groupType` | The group scope: `Global`, `DomainLocal`, or `Universal`. |
| `isSecurityEnabled` | Derived from `groupType` | `true` for a security group, `false` for a distribution group. |
| `isMailEnabled` | Derived from `mail` | `true` when the group has an email address. |
| `memberCount` | Derived from `member` | The number of direct members. |

### Computers

| Attribute | Source | Description |
|---|---|---|
| `displayName` | `sAMAccountName` without its trailing `$`, falling back to the common name | The computer's name, for example `WS01`. |
| `dnsHostName` | `dNSHostName` | The fully qualified DNS name, in lowercase, for example `ws01.corp.example.com`. |
| `operatingSystem` | `operatingSystem` | The operating system name, for example `Windows Server 2025 Datacenter`. |
| `operatingSystemVersion` | `operatingSystemVersion` | The operating system version, for example `10.0 (26100)`. |
| `userAccountControl` | `userAccountControl` | The account control flags as a number, for example `4096` for a workstation or member server and `532480` for a domain controller. The next three attributes decode individual flags. |
| `disabled` | Derived from `userAccountControl` | `true` when the computer account is disabled (flag `0x2`). |
| `passwordRequired` | Derived from `userAccountControl` | `false` when the account doesn't require a password (flag `0x20`). |
| `accountCannotBeDelegated` | Derived from `userAccountControl` | `true` when **Account is sensitive and cannot be delegated** is set (flag `0x100000`). |
| `passwordLastChanged` | `pwdLastSet` | When the computer account's password last changed. Domain members change it automatically, every 30 days by default, so an old value suggests a computer that no longer connects to the domain. |
| `lastActive` | `lastLogonTimestamp` | The computer's last sign-in to the domain. As for users, it can trail the most recent logon by up to 14 days. |
| `servicePrincipalName` | `servicePrincipalName` | The SPNs registered on the computer account, as a JSON list. |
| `msDsAllowedToDelegateTo` | `msDS-AllowedToDelegateTo` | The services the computer can act on behalf of other users to, for Kerberos constrained delegation, as a JSON list of SPNs. |
| `msDsAllowedToActOnBehalfOf` | `msDS-AllowedToActOnBehalfOfOtherIdentity` | The accounts allowed to act on behalf of other users to this computer, for resource-based constrained delegation. Access Analyzer stores it without decoding, as a JSON list that holds the raw security descriptor bytes. |
| `hostServiceAccountDns` | `msDS-HostServiceAccount` | The distinguished names of the managed service accounts associated with the computer, as a JSON list. |
| `hostServiceAccountIds` | Derived from `msDS-HostServiceAccount` | The Access Analyzer identifiers of the same managed service accounts, as a JSON list, so reports can link a computer to the service accounts it hosts. |

### Managed Service Accounts

Managed service accounts are accounts that Active Directory manages the password for. Access Analyzer stores the three types as one kind of object and records the type in `serviceAccountType`.

| Attribute | Source | Description |
|---|---|---|
| `serviceAccountType` | The object's class | `gMSA` for a group Managed Service Account, `sMSA` for a standalone Managed Service Account, or `dMSA` for a delegated Managed Service Account. |
| `displayName` | `sAMAccountName` without its trailing `$`, falling back to the common name | The account's name, for example `svc-web`. |
| `dnsHostName` | `dNSHostName` | The account's DNS name, in lowercase. gMSAs and dMSAs have one; sMSAs usually don't. |
| `managedPasswordInterval` | `msDS-ManagedPasswordInterval` | How often Active Directory changes the account's password, in days, for example `30`. |
| `userAccountControl` | `userAccountControl` | The account control flags as a number. The next four attributes decode individual flags. |
| `disabled` | Derived from `userAccountControl` | `true` when the account is disabled (flag `0x2`). |
| `accountCannotBeDelegated` | Derived from `userAccountControl` | `true` when **Account is sensitive and cannot be delegated** is set (flag `0x100000`). |
| `trustedForDelegation` | Derived from `userAccountControl` | `true` when the account is trusted for unconstrained Kerberos delegation (flag `0x80000`). |
| `trustedToAuthForDelegation` | Derived from `userAccountControl` | `true` when the account can use constrained delegation with any authentication protocol, also called protocol transition (flag `0x1000000`). |
| `passwordLastChanged` | `pwdLastSet` | When Active Directory last changed the account's password. |
| `lastActive` | `lastLogonTimestamp` | The account's last sign-in. As for users, it can trail the most recent logon by up to 14 days. |
| `servicePrincipalName` | `servicePrincipalName` | The SPNs registered on the account, as a JSON list. |
| `msDsAllowedToDelegateTo` | `msDS-AllowedToDelegateTo` | The services the account can act on behalf of other users to, for Kerberos constrained delegation, as a JSON list of SPNs. |
| `msDsSupportedEncryptionTypes` | `msDS-SupportedEncryptionTypes` | The Kerberos encryption types the account supports, as a number, for example `16` for AES256 only. |

### dMSA Migration Links

On Windows Server 2025, an administrator can migrate an existing user or computer service account to a dMSA. Active Directory then links the two accounts, and discovery stores both sides of the link: on the dMSA, which account it replaced, and on the replaced account, which dMSA replaced it.

| Attribute | Stored on | Source | Description |
|---|---|---|---|
| `delegatedMsaState` | dMSAs | `msDS-DelegatedMSAState` | The dMSA's migration state: `1` while a migration is in progress, `2` when it's complete, or `3` for a dMSA created without a migration. |
| `precededByDn` | dMSAs | `msDS-ManagedAccountPrecededByLink` | The distinguished name of the account the dMSA replaced. |
| `precededById` | dMSAs | Derived from `msDS-ManagedAccountPrecededByLink` | The Access Analyzer identifier of the account the dMSA replaced. |
| `supersededByDn` | Users and computers | `msDS-SupersededManagedAccountLink` | The distinguished name of the dMSA that replaced the account. |
| `supersededById` | Users and computers | Derived from `msDS-SupersededManagedAccountLink` | The Access Analyzer identifier of the dMSA that replaced the account. |
| `supersededServiceAccountState` | Users and computers | `msDS-SupersededServiceAccountState` | The migration state on the replaced account: `1` while the migration is in progress, or `2` when it's complete. |

For example, after an administrator migrates the user `svc-legacy-app` to the dMSA `svc-app`, the dMSA's `precededByDn` holds the distinguished name of `svc-legacy-app`, and the user's `supersededByDn` holds the distinguished name of `svc-app`. Both state attributes are `2`.

### Group Memberships

Each membership record links one group to one of its direct members: a user, group, computer, or managed service account.

| Attribute | Source | Description |
|---|---|---|
| `groupId` | Derived from the group's `objectSid` | Identifies the group. |
| `memberId` | Derived from the `member` value | Identifies the member by its SID, or by its GUID or distinguished name when the member has no SID. Access Analyzer identifies a member from another domain or forest by its own SID, so an Active Directory source for that domain resolves it. |
