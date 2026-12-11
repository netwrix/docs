---
title: "Sensitive Data Discovery"
description: "Integrate Netwrix Auditor with Netwrix Data Classification to generate reports, configure alerts, and search for sensitive data across supported data sources."
sidebar_position: 80
---

# Sensitive Data Discovery

Sensitive Data Discovery integrates Auditor with Netwrix Data Classification.
Use it to generate reports, configure alerts, and search for sensitive data
collected and classified with Netwrix Data Classification (NDC). For more information about NDC, see:

- [Netwrix Data Classification Documentation](https://helpcenter.netwrix.com/category/dataclassification)

You can configure the integration for the following Auditor data sources:

### SharePoint platforms

- SharePoint
- SharePoint Online

### File Storage Systems

- Windows File Servers
- EMC
- Netapp
- Nutanix Files
- Qumulo
- Synology

### Databases

- SQL Server

The following integration options are available:

- NDC SQL Database Provider – This integration lets users generate State-in-Time reports
  showing data categories for the sensitive data classified with Netwrix Data Classification.
  Available for File storage systems, SharePoint, and SharePoint Online.
- NDC Endpoint Provider – This integration lets users receive alerts triggered by specific
  events related to the sensitive data classified with Netwrix Data Classification. When enabled,
  Netwrix users can also browse sensitive data with the search. Available for File storage systems
  (including Windows file server, EMC, NetApp, Nutanix File server, Synology, and Qumulo),
  SharePoint Online, and SQL Server.

This section lists all requirements for monitoring plans configuration and required versions of
Netwrix Auditor and Netwrix Data Classification. Also, it lists requirements for the accounts used
by Sensitive Data Discovery.

## Permissions for Integration with Netwrix Data Classification

The account must have the following rights and permissions:

- The Database datareader server role on the SQL Server instance where the NDC SQL database
  resides.

Netwrix recommends using different accounts to connect to the SQL Server instances where NDC SQL
database and Categories database reside.

:::note
Netwrix Data Classification and Netwrix Auditor integration (NDC Provider) does
not support Single Sign-On. Disable Single Sign-On in Netwrix Data Classification so that the
account used by the NDC Provider can authenticate.
:::

The account you are using for integration should have Rest API access in the Netwrix Data
Classification. You can add it in **NDC console > Settings > Users**. Refer to the
[Netwrix Data Classification documentation](https://helpcenter.netwrix.com/category/dataclassification)
for additional information.

## Requirements for Monitoring Plans in Netwrix Auditor

For File Storage Systems:

- Monitoring plan for File Servers data source with activity audit enabled in Netwrix Auditor
- Netwrix Data Classification instance configured to crawl from the same source (naming must exactly
  match)

For SharePoint:

- Monitoring plan for SharePoint data source with activity audit enabled in Netwrix Auditor
- Netwrix Data Classification instance configured to crawl from the same source

For SharePoint Online:

- Monitoring plan for SharePoint Online data source with activity audit enabled in Netwrix Auditor
- Netwrix Data Classification instance configured to crawl from the same source

For SQL Server:

- Monitoring plan for SQL Server data source with activity audit enabled in Netwrix Auditor
- Netwrix Data Classification instance configured to crawl from the same source

## Software Requirements

| Component                   | Version |
| --------------------------- | ------- |
| Netwrix Auditor             | 10.0+   |
| Netwrix Data Classification | 5.6.1+  |

## Enable and configure Sensitive Data Discovery

This section explains how to enable and configure Sensitive Data Discovery to
include sensitive data in Netwrix Auditor reports, search, and alerts.

Ensure that your account meets the requirements and has all server roles assigned. Follow these
steps to enable and configure Sensitive Data Discovery:

**Step 1 –** In Netwrix Auditor, navigate to **Settings** in the upper right corner.

**Step 2 –** Select **Sensitive Data Discovery**.

**Step 3 –** Configure the following settings:

- Enable NDC SQL Database Provider – Select Enable in the Connect to NDC SQL database field and then
  click Configure to specify NDC SQL database connection settings.
- SQL Server instance – Specify the name of the SQL Server instance where the NDC SQL database
  resides
- Database – Specify the name of the database (NDC SQL database by default)
- Authentication – Select the authentication type you want to use to connect to the SQL Server
  instance:

    - Windows authentication
    - SQL Server authentication

- User name – Specify the account to use to connect to the SQL Server instance. For example,
  _WORKSTATIONNDC/integrator_.
- Password – Provide a password for that account
- Enable NDC Endpoint Provider – Select Enable in the Connect to NDC via API field and then click
  Configure to specify NDC endpoint connection settings.

    - NDC Web Console address – Provide the URL of your Netwrix Data Classification web console. For
      example: _http://workstationndc/conceptQS_.
    - User name – Provide the name of the account to use to connect to the NDC web console. For
      example, _WORKSTATIONNDC/integrator_. A user must have both the 'REST API User' and
      'Superuser' permissions in NDC. See the User Management topic in the
      [Netwrix Data Classification Documentation](https://helpcenter.netwrix.com/category/dataclassification)
      for additional information.
    - Password – Provide a password for that account

## Run Data Collection and Review Sensitive Data


**Step 1 –** Navigate to your File storage system, SharePoint, SharePoint Online, or SQL Server
monitoring plan.

**Step 2 –** Run data collection.

**Step 3 –** Consider that data collection for SharePoint Online may take a while.

**Step 4 –** Perform some changes and run data collection again.

**Step 5 –** Review sensitive data.

Netwrix suggests the following integration scenarios:

For NDC SQL Database Provider:

Review your sensitive data in Data Discovery and Classification reports. See the following
Netwrix Auditor help center article for more information about these reports:
[Data Discovery and Classification Reports](/docs/auditor/10.8/admin/reports/types/datadiscoveryclassification.md).

For NDC Endpoint Provider:

:::note
Shortly after the data collection, Netwrix Auditor reports changes related to sensitive content
without data categories. For example, if a user adds some sensitive data to the SharePoint Online
document that initially doesn't contain sensitive data, Netwrix Auditor reports this as a document
modification with an empty "_data categories_" field. Similarly, if a user creates a new document
containing sensitive data on a file server, Netwrix Auditor reports this as a file add with an
empty "data categories" field. In this case, you must wait until Netwrix Auditor processes
information collected by NDC. This takes a while depending on the number of processed objects in
your infrastructure and the reindexing settings configured in Netwrix Data Classification. See the Manage
Sources and Control Data Processing topic in the
[Netwrix Data Classification Documentation](https://helpcenter.netwrix.com/category/dataclassification)
for additional information.
:::

- Browse your data with Netwrix search.
- Click the **Select** column in the Tools menu and review data categories (taxonomies) of your
  sensitive documents.
- Use filtering capabilities to narrow your search results. See the
  [Use Filters in Advanced Mode](/docs/auditor/10.8/admin/search/filteradvanced.md) topic for additional information.
- Create an alert triggered by specific actions with your sensitive data.

:::tip
Netwrix recommends enabling a threshold to trigger the new alert. In this case, Netwrix Auditor
sends a single alert instead of many. This can be helpful when Netwrix Auditor detects
many activity records matching the filters you specified. See the
[Alerts](/docs/auditor/10.8/admin/alertsettings/overview.md) topic for additional information.
:::
