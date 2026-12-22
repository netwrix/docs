---
title: "Microsoft Entra ID State-In-Time Reports"
description: "Review Microsoft Entra ID accounts, groups, group membership, empty groups, and role members with Netwrix Auditor state-in-time reports and their filters."
sidebar_position: 20
---

# Microsoft Entra ID State-In-Time Reports

To instruct Netwrix Auditor to collect data needed for the report, ensure that Collect data for
state-in-time reports option is selected in the corresponding monitoring plan properties. See
[Create a New Monitoring Plan](/docs/auditor/10.9/configuration/monitoring-plans/create.md).

**NOTE:** For Microsoft Entra ID, reports can use only the current date snapshot.

The following Microsoft Entra ID state-in-time reports are available:

- [Entra ID Accounts - Attributes](#entra-id-accounts---attributes)
- [Entra ID Accounts - Effective Group Membership](#entra-id-accounts---effective-group-membership)
- [Entra ID Empty Groups](#entra-id-empty-groups)
- [Entra ID groups and their effective members](#entra-id-groups-and-their-effective-members)
- [Entra ID roles and their members](#entra-id-roles-and-their-members)

## Entra ID Accounts - Attributes

The report shows specific AD attributes for the Microsoft Entra ID (formerly Azure AD) accounts that
meet the specified filtering criteria. Use this report to discover Microsoft Entra ID accounts with
settings that violate company policies or applicable compliance standards.

For this report to function properly, you must enable the Collect data for state-in-time reports
option for the data source in the monitoring plan settings. See the
[Settings for Data Collection](/docs/auditor/10.9/configuration/monitoring-plans/create.md#settings-for-data-collection)
topic for more information.

### Tips to Work with Report

1. Set desired filters in the report header. See the Filters topic for more information.
2. Select as many Accounts details to show as needed. Selected details are shown in the table view
   for each account that comply filtering criteria.
3. Filter on Sort by to bring important accounts' data to front.
4. Add filters by specific attribute values to narrow your report scope. In this case, the report
   shows only accounts that contains these values. See the Reported Attributes topic for more
   information.
5. The report is limited by 2000 records. To view all, create subscription to the report. The
   subscription (email attachment or file uploaded to a file share) will contain complete data.
6. If you have more than 2000 entities within the report scope, sorting might work incorrectly.
   Apply filters to narrow your report scope.

### Filters

You can narrow your reporting scope using multiple filters. Review the full list of available
filters and values:

- Monitoring plan — name of the monitoring plan set to collect data from the AD domain you need.
- Time zone — select you time zone.
- Item — name of the item within your monitoring plan.
- Sort by — list of available sorting parameters.
- Account enabled — select whether you want to see disabled accounts or not.
- Department — provide the name of the department if needed.
- Attribute/Value — list of available AD attributes with the ability to provide specific value.

### Reported Data

For the accounts you selected using filters, the summary section includes:

- Total account count — total number of accounts that meet selected filtering criteria.

- Enabled accounts —total number of enabled accounts that meet selected filtering criteria.
- Disabled accounts —total number of disabled accounts that meet selected filtering criteria.

### Reported Attributes

The following account attributes are reported:

| Attribute (display name in report)       | Microsoft Entra ID attribute mapping        | Possible values                                                    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ---------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Account enabled                          | accountEnabled                              | Yes/No                                                             | Specifies, whether the user account is enabled or disabled: the "true" value indicates that the account is enabled.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Change password on next sign in          | passwordProfile                             | Yes/No                                                             | Specifies the password profile for a user. The password in the profile must satisfy the minimum requirements as specified by the passwordPolicies property. By default, a strong password is required.                                                                                                                                                                                                                                                                                                                                                                                                              |
| Change password on next sign in with MFA | passwordProfile                             | Yes/No                                                             | Specifies the password profile for the user. The password in the profile must satisfy the minimum requirements as specified by the passwordPolicies property. By default, a strong password is required.                                                                                                                                                                                                                                                                                                                                                                                                            |
| City                                     | city                                        | Example: "_London_"                                                | The city where a user is located. Maximum length 128.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Cloud-only                               | onPremisesSyncEnabled                       | Yes/No                                                             | true if this object is synced from any on- premises directory; false if this object was originally synced from any on- premises directory but is no longer synced; null if this object has never been synced from any on-premises directory (default).                                                                                                                                                                                                                                                                                                                                                              |
| Country                                  | country                                     | Example: "_US_"                                                    | The country/region in which the user is located. Example: "US" or "UK". Maximum length 128.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Creation date                            | createdDateTime                             | 1/21/2021 4:08:00 PM                                               | The created date of the user object.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Department                               | department                                  | Example: "_Accounting and Finance_"                                | The name for the department in which the user works. Maximum length is 64 characters.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Display name                             | displayName                                 | Example: "_John Smith_"                                            | The name displayed in the address book for the user. This is usually the combination of the user's first name, middle initial and last name. This property is required when a user is created and it can't be cleared during updates. Maximum length is 256 characters.                                                                                                                                                                                                                                                                                                                                            |
| First name                               | givenName                                   | Example: "_John_"                                                  | The given name (first name) of the user. Maximum length is 64 characters.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Is licensed                              | –                                           | –                                                                  | –                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Last DirSync time                        | onPremisesLastSyncDateTime                  | Example: _3/20/2021 2:13:00 PM_                                    | M Indicates the last time at which the object was synchronized with the on-premises directory; for example: "2013- 02- 16T03:04:54Z". The Timestamp type represents date and time information using ISO 8601 format and is always in UTC time.                                                                                                                                                                                                                                                                                                                                                                      |
| Last name                                | surname                                     | Example: "_Smith_"                                                 | The user's surname (family name or last name). Maximum length is 64 characters.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Licenses                                 | –                                           | Example: _OFFICE 365 E1_                                           | –                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Manager                                  | manager                                     | Example: "_James\_\_Williams_"                                     | The user or contact that is this user's manager.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Manager email                            | –                                           | Example: _JWilliams@gmail.com_                                     | –                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Office                                   | physicalDeliveryOfficeName (officeLocation) | Example: _1068_                                                    | The office location in the user's place of business. Maximum length is 128 characters.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Password last change                     | lastPasswordChangeDateTime                  | Example: _4/6/2021 6:17:00 PM_                                     | The time when this Microsoft Entra ID Plans user last changed their password. The date and time information uses ISO 8601 format and is always in UTC time.                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Password never expires                   | passwordPolicies                            | Yes/No                                                             | Specifies password policies for the user. This value is an enumeration with one possible value being "DisableStrongPassword", which allows weaker passwords than the default policy to be specified. "DisablePasswordExpiration" can also be specified. The two may be specified together; for example: "DisablePasswordExpiration, DisableStrongPassword".                                                                                                                                                                                                                                                         |
| Phone number                             | businessPhones                              | Example: _+1-202-555-155_                                          | The telephone numbers for the user. Although this is a string collection, only one number can be set for this property.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Role membership                          | –                                           | Example: "_Exchange Service Administrator, Company Administrator_" | –                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Sign in names                            | identities                                  | _Example: "user_company.com#EXT#@officenwxqc.onmicrosoft.com"_     | Represents the identities you can use to sign into this user account. An identity can be provided by Microsoft (also known as a local account), by organizations, or by social identity providers such as Facebook, Google, and Microsoft, and tied to a user account. May contain multiple items with the same signInType value. https://docs.microsoft.com/en- us/graph/api/resources/objectid entity?view=graph-rest-1.0                                                                                                                                                                                    |
| Strong password required                 | passwordPolicies                            | Yes/No                                                             | Specifies password policies for the user. This value is an enumeration with one possible value being "DisableStrongPassword", which allows weaker passwords than the default policy to be specified. "DisablePasswordExpiration" can also be specified. The two may be specified together; for example: "DisablePasswordExpiration, DisableStrongPassword".                                                                                                                                                                                                                                                         |
| Title                                    | jobTitle                                    | Example: "_Business development manager_"                          | The user's job title. Max length is 128.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| User principal name                      | userPrincipalName                           | Example: "_user_company.com#EXT#@officenwxqc.onmicrosoft.com_"     | The user principal name (UPN) of wxq the user. The UPN is an Internet- style login name for the user based on the Internet standard RFC 822. By convention, this should map to the user's email name. The general format is alias@domain, where the domain must be present in the tenant's collection of verified domains. This property is required when a user is created. The verified domains for the tenant can be accessed from the verifiedDomains property of organization. NOTE: While this property can contain accent characters, they can cause access issues to first-party applications for the user. |
| User type                                | userType                                    | Example: "_Member_"                                                | A string value you can use to classify user types in your directory, such as "Member" and "Guest".                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

## Microsoft 365 groups in group reports

The **Entra ID Accounts - Effective Group Membership**, **Entra ID Empty Groups**, and **Entra ID
groups and their effective members** reports can show Microsoft 365 groups. Microsoft 365 groups
are the groups that back Microsoft Teams, SharePoint sites, Planner, and Outlook groups.

To show Microsoft 365 groups in these reports:

1. In the monitoring plan, open the Microsoft Entra ID data source settings and select **Collect
   data for state-in-time reports** and **Collect Microsoft 365 groups and their membership**. See
   the [Microsoft Entra ID](/docs/auditor/10.9/configuration/monitoring-plans/microsoftentraid/overview.md#configure-data-source-settings)
   monitoring plan topic for additional information.
2. Wait for the next state-in-time data collection.
3. In the report, select **Microsoft 365** in the **Group type** filter.

For example, to review who has access through Microsoft 365 groups, open the **Entra ID groups and
their effective members** report, select only **Microsoft 365** in **Group type**, and click
**View**.

The following rules apply to Microsoft 365 groups in all three reports:

- **Microsoft 365** isn't selected in the **Group type** filter by default. Saved filters,
  subscriptions, and scheduled exports that existed before the upgrade return the same results as
  before. To include Microsoft 365 groups in them, add **Microsoft 365** to the **Group type**
  filter.
- All three reports show the same type for a group. A group with the `Unified` value in its
  `groupTypes` property is a Microsoft 365 group, even if it's also security-enabled.
- Microsoft 365 groups can't contain other groups, so their members always have the **Directly**
  value in **Means granted**.
- The reports show group members. They don't show group owners. An owner who isn't a member of a
  group doesn't appear in the reports, and the **Entra ID Empty Groups** report lists a Microsoft 365
  group that has an owner but no members.
- The reports show the membership of dynamic Microsoft 365 groups as Microsoft Entra ID evaluated it
  at the time of the last state-in-time data collection.

## Entra ID Accounts - Effective Group Membership

The report lists all groups that a user account is a member of, directly or through a nested group.
For each account, the report shows the group name, the group type, and how the membership is
granted. Use this report to review which Microsoft Entra ID groups give users access, and to check
that group membership complies with your policies.

For this report to function properly, you must enable the **Collect data for state-in-time
reports** option for the data source in the monitoring plan settings. To include Microsoft 365
groups, also enable **Collect Microsoft 365 groups and their membership**. See the
[Microsoft 365 groups in group reports](#microsoft-365-groups-in-group-reports) section for
additional information.

### Filters

| Filter | Description | Default value |
| --- | --- | --- |
| **Monitoring plan** | Name of the monitoring plan set to collect data from the Microsoft Entra ID tenant you need. | – |
| **Item** | Name of the item within your monitoring plan. | – |
| **User name (UPN)** | User principal name of the account. Use `%` as a wildcard. | `%` (all accounts) |
| **Group type** | Types of groups to show: **Distribution**, **Security**, **Mail Enabled Security**, and **Microsoft 365**. | **Distribution**, **Security**, and **Mail Enabled Security** |
| **Membership type** | How membership in the group is maintained: **Assigned** (members are added manually) or **Dynamic** (a membership rule adds members). | **Dynamic** and **Assigned** |
| **Means granted** | How the account gets the membership: **Directly** (the account is a member of the group) or **Via group** (the account is a member of a nested group). | **Directly** and **Via group** |
| **Account enabled** | Whether to show enabled accounts, disabled accounts, or both. | **Yes** and **No** |

### Reported data

For each account, the report shows the account name and the **Total groups count**, followed by a
table with the following columns:

| Column | Description |
| --- | --- |
| **Group name** | Name of the group. |
| **Group type** | Group type and membership type, for example "Security Assigned group, Assigned" or "Microsoft 365 Dynamic group, Dynamic". |
| **Means granted** | **Directly** if the account is a direct member of the group, or **Via group \<group-name\>** if the account is a member of a nested group. |

## Entra ID Empty Groups

The report shows groups that have no user, device, or nested group members. The report considers
only these member types. If permissions are later assigned to an empty group, an attacker who adds
an account to the group gets these permissions. Use this report to review empty groups as part of
security housekeeping.

For this report to function properly, you must enable the **Collect data for state-in-time
reports** option for the data source in the monitoring plan settings. To include Microsoft 365
groups, also enable **Collect Microsoft 365 groups and their membership**. See the
[Microsoft 365 groups in group reports](#microsoft-365-groups-in-group-reports) section for
additional information.

:::note
The report doesn't check group owners. It lists a Microsoft 365 group that has an owner but no
members as empty.
:::

### Filters

| Filter | Description | Default value |
| --- | --- | --- |
| **Monitoring plan** | Name of the monitoring plan set to collect data from the Microsoft Entra ID tenant you need. | – |
| **Items** | Names of the items within your monitoring plan. | – |
| **Group name** | Name of the group. Use `%` as a wildcard. | `%` (all groups) |
| **Group type** | Types of groups to show: **Distribution**, **Security**, **Mail Enabled Security**, and **Microsoft 365**. | **Distribution**, **Security**, and **Mail Enabled Security** |
| **Sort By** | Sort the report by **Group** or **Group Type**. | **Group** |

### Reported data

The report groups the results by item name and shows the following columns:

| Column | Description |
| --- | --- |
| **Group** | Name of the empty group. |
| **Group type** | **Distribution**, **Security**, **Mail Enabled Security**, or **Microsoft 365**. This report doesn't show the membership type. |

## Entra ID groups and their effective members

The report lists Microsoft Entra ID groups with their type and description, and the users that
belong to these groups directly or through nested groups. For each member, the report shows the
user name, employee details, how the membership is granted, the user type, and the user origin. Use
this report for group membership attestation.

For this report to function properly, you must enable the **Collect data for state-in-time
reports** option for the data source in the monitoring plan settings. To include Microsoft 365
groups, also enable **Collect Microsoft 365 groups and their membership**. See the
[Microsoft 365 groups in group reports](#microsoft-365-groups-in-group-reports) section for
additional information.

### Filters

| Filter | Description | Default value |
| --- | --- | --- |
| **Monitoring plan** | Name of the monitoring plan set to collect data from the Microsoft Entra ID tenant you need. | – |
| **Item** | Name of the item within your monitoring plan. | – |
| **Group name** | Name of the group. Use `%` as a wildcard. | `%` (all groups) |
| **Group type** | Types of groups to show: **Distribution**, **Security**, **Mail Enabled Security**, and **Microsoft 365**. | **Distribution**, **Security**, and **Mail Enabled Security** |
| **Membership type** | How membership in the group is maintained: **Assigned** (members are added manually) or **Dynamic** (a membership rule adds members). | **Dynamic** and **Assigned** |
| **User name \<UPN\>** | Display name and user principal name of the member. Use `%` as a wildcard. | `%` (all users) |
| **User type** | **Guest**, **Member**, or **Undefined**. | All values |
| **User origin** | **Cloud-only** for accounts created in Microsoft Entra ID, or **Hybrid AD** for accounts synchronized from on-premises Active Directory. | All values |
| **Means granted** | **Directly** (the user is a member of the group) or **Via group** (the user is a member of a nested group). | **Directly** and **Via group** |
| **Account enabled** | Whether to show enabled accounts, disabled accounts, or both. | **Yes** and **No** |

### Reported data

For each group, the report shows the group name, the **Group type** (for example "Security
Assigned group, Assigned" or "Microsoft 365 Assigned group, Assigned"), and the **Group
description**, followed by a table of members with the following columns:

| Column | Description |
| --- | --- |
| **User name \<UPN\>** | Display name and user principal name of the member. |
| **Employee details** | Job role, manager, and department of the member. |
| **Means granted** | **Directly** if the user is a direct member of the group, or **Via group \<group-name\>** if the user is a member of a nested group. |
| **User type** | **Guest**, **Member**, or **Undefined**. |
| **User origin** | **Cloud-only** or **Hybrid AD**. |

## Entra ID roles and their members

The report shows Microsoft Entra ID roles in your organization and the accounts (members or guests)
that each role is assigned to. Use this report to detect unwarranted role assignments and to review
the security of your Microsoft Entra ID organization.

For this report to function properly, you must enable the **Collect data for state-in-time
reports** option for the data source in the monitoring plan settings.

### Filters

| Filter | Description | Default value |
| --- | --- | --- |
| **Monitoring plan** | Name of the monitoring plan set to collect data from the Microsoft Entra ID tenant you need. | – |
| **Item** | Name of the item within your monitoring plan. | – |
| **User name \<UPN\>** | Display name and user principal name of the account. Use `%` as a wildcard. | `%` (all accounts) |
| **User type** | **Guest**, **Member**, or **Undefined**. | All values |
| **User origin** | **Cloud-only** or **Hybrid AD**. | All values |
| **Role** | Name of the role. Use `%` as a wildcard. | `%` (all roles) |
| **Show empty** | Whether to show roles that have no assigned accounts. | **No** |

### Reported data

For each role, the report shows the role name as a heading, followed by the accounts the role is
assigned to, with the following columns:

| Column | Description |
| --- | --- |
| **User name \<UPN\>** | Display name and user principal name of the account. |
| **Job role** | Job title of the account. |
| **Manager** | Manager of the account. |
| **Department** | Department of the account. |
| **User type** | **Guest**, **Member**, or **Undefined**. |
| **User origin** | **Cloud-only** or **Hybrid AD**. |
