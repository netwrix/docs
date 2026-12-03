---
title: "Dynamic Collections"
description: "Learn how to set up dynamic collections in Netwrix Threat Prevention from database tables, including the required table location, naming prefix, and schema."
sidebar_position: 20
---

# Dynamic Collections

Certain options in the upper-left corner of the
[Add New Collection Window](/docs/threatprevention/8.1/configuration/collectionmanager/listcollections.md#add-new-collection-window) are only enabled for the
following collection categories:

- Domains & Servers – Dynamic Domains & Servers Collection Table Requirements
- Objects – Dynamic Objects Collection Table Requirements
- Perpetrators and Lockdown Perpetrators – Dynamic Perpetrators Collections Table Requirements
- IP Addresses – Dynamic IP Addresses Collection Table Requirements
- Hosts – Dynamic Hosts Collection Table Requirements
- File Paths – Dynamic File Paths Collection Table Requirements

![Options on the Add New Collection window](/images/threatprevention/8.1/admin/configuration/collectionmanager/addcollectionoptions.webp)

- The **I will provide a list** option button enables the default setting for a static collection. See
  the [Add New Collection Window](/docs/threatprevention/8.1/configuration/collectionmanager/listcollections.md#add-new-collection-window) topic to manually
  add a new collection.
- The **I want a list to come from the database table** option button enables a dynamic collection.
  Enter the table name in the textbox that appears or select it from the dropdown menu.

You can populate the dynamic collection tables manually or with a third-party product, as long as
they meet the table requirements for the intended collection category.

Any policy assigned a dynamic collection uses the current table’s data for the policy
filter, resulting in a dynamic policy.

An active policy recognizes any changes to the selected table’s data when the Agent
communicates with the Threat Prevention Enterprise Manager. This may result in a maximum delay of
five minutes between a change in the table and the Agent refresh.

## Dynamic Domains & Servers Collection Table Requirements

When you use a dynamic Domains & Servers collection, the referenced table must meet the
following requirements:

- Table Location – Must be in the NVMonitorConfig database
- Table Naming Convention – Must have a prefix of ‘dc*domain_server*’
- Table Schema – Must have the following column:

| Column Name      | Column Type     | Column Description                            |
| ---------------- | --------------- | --------------------------------------------- |
| DomainServerName | NVARCHAR (1024) | Name of the domain or server. Can't be null. |

Example table entry for domain:

**ExampleDomain**

Example table entry for server:

**ExampleServer**

:::note
Threat Prevention creates an empty table with the required prefix and schema if the [Table
name] entered doesn't exist in the NVMonitorConfig database.
:::


## Dynamic Objects Collection Table Requirements

When you use a dynamic Object collection, the referenced table must meet the following
requirements:

- Table Location – Must be in the NVMonitorConfig database
- Table Naming Convention – Must have a prefix of ‘dc*ad_objects*’
- Table Schema – Must have the following column:

| Column Name | Column Type     | Column Description                                                 |
| ----------- | --------------- | ---------------- |
| AdObject    | NVARCHAR (1024) | Distinguished name of the Active Directory object. Can't be null. |

Example table entry:

**CN=User,DC=Domain,DC=Local**

:::note
Threat Prevention creates an empty table with the required prefix and schema if the [Table
name] entered doesn't exist in the NVMonitorConfig database.
:::


## Dynamic Perpetrators Collections Table Requirements

When you use a dynamic Perpetrators or Lockdown Perpetrators collection, the referenced table
must meet the following requirements:

- Table Location – Must be in the NVMonitorConfig database
- Table Naming Convention – Must have a prefix of ‘dc*perpetrators*’
- Table Schema – Must have the following columns:

| Column Name    | Column Type     | Column Description                                                                                                                                                                 |
| -------------- | --------------- | --------------------- |
| AccountName    | NVARCHAR (1024) | Distinguished name of the account. Can't be null.                                                                                                                                 |
| AccountSid     | NVARCHAR (184)  | SDDL form of the account Security ID. Can't be null.                                                                                                                              |
| AccountType    | INT             | Account type using the following values: <ul><li>0 = none</li><li>1 = user</li><li>2 = group</li><li>3 = context</li><li>4 = orgRole</li><li>5 = sidtype</li><li>6 = other</li><li>7 = dynamic</li><li>8 = dynamic_group</li></ul> Can't be null. |
| IncludeSubtree | INT             | Indicates whether to include child containers: <ul><li>0 = Child containers NOT included</li><li>1 = Child containers included</li></ul> Can't be null.                                                  |

Example table entry:

**CN=User,DC=Domain,DC=Local | S-1-5-21-1004336348-1177238915-682003330-500 | 3 | 0**

:::note
Threat Prevention creates an empty table with the required prefix and schema if the [Table
name] entered doesn't exist in the NVMonitorConfig database.
:::


## Dynamic IP Addresses Collection Table Requirements

When you use a dynamic IP Addresses collection, the referenced table must meet the following
requirements:

- Table Location – Must be in the NVMonitorConfig database
- Table Naming Convention – Must have a prefix of 'dc*ip_addresses*'
- Table Schema – Must have the following column:

| Column Name | Column Type     | Column Description                   |
| ----------- | --------------- | ------------------------------------ |
| IpAddress   | NVARCHAR (1024) | Address of the host. Can't be null. |

Example table entry:

192.168.1.3

:::note
Threat Prevention creates an empty table with the required prefix and schema if the [Table
name] entered doesn't exist in the NVMonitorConfig database.
:::


## Dynamic Hosts Collection Table Requirements

When you use a dynamic Hosts collection, the referenced table must meet the following
requirements:

- Table Location – Must be in the NVMonitorConfig database
- Table Naming Convention – Must have a prefix of ‘dc*hosts*’
- Table Schema – Must have the following columns:

| Column Name     | Column Type     | Column Description                        |
| --------------- | --------------- | ----------------------------------------- |
| NetbiosHostName | NVARCHAR (1024) | Name of the host                          |
| DnsHostName     | NVARCHAR (1024) | Domain Name System (DNS) name of the host |
| IpAddress       | NVARCHAR (1024) | IP v4 Address of the host                 |
| IpV6Address     | NVARCHAR (1024) | IP v6 Address of the host                 |

\*\*At least one column can't be null.

Example table entry with all fields populated:

**host | host.dc.com | 10.0.10.19 | fe80::4d72:80e9:72cf:425f%10**

Example table entry tjat excludes IP v6 Address:

**host | host.dc.com | 10.0.10.19 | [null]**

Example table entry that excludes IP v4 Address:

**host | host.dc.com | [null]  | fe80::4d72:80e9:72cf:425f%10**

:::note
Threat Prevention creates an empty table with the required prefix and schema if the [Table
name] entered doesn't exist in the NVMonitorConfig database.
:::


## Dynamic File Paths Collection Table Requirements

When you use a dynamic File Paths collection, the referenced table must meet the following
requirements:

- Table Location – Must be in the NVMonitorConfig database
- Table Naming Convention – Must have a prefix of 'dc*file_path*'
- Table Schema – Must have the following columns:

| Column Name    | Column Type     | Column Description                                                                   |
| -------------- | --------------- | --------------------- |
| Path           | NVARCHAR (1024) | File path to the target folder. Can't be null.                                      |
| IncludeSubtree | INT             | Indicates whether Threat Prevention processes subfolders: <ul><li>0 = Not Included</li><li>1 = Included</li></ul> |
| TargetAgent    | NVARCHAR (1024) | Agent that monitors the target server. Can't be null.                               |

Example table entry:

**c:\Windows | 0 | ExampleFSserver**

:::note
Threat Prevention creates an empty table with the required prefix and schema if the [Table
name] entered doesn't exist in the NVMonitorConfig database.
:::


The installation/upgrade process creates two tables for the File Path collections:

- Folders with Sensitive Data Collection – dc_file_path_SensitiveDataFolders table
- Open Shares Collection – dc_file_path_OpenShares table
