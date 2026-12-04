---
title: "SharePoint On-Premise Activity Auditing Configuration"
description: "Enable SharePoint event auditing for each site collection so Netwrix Access Analyzer can audit it, with user requirements and steps."
sidebar_position: 20
---

# SharePoint On-Premise Activity Auditing Configuration

Enable SharePoint Event Auditing for each site collection that the Netwrix Activity Monitor
monitors or that Netwrix Access Analyzer (formerly Enterprise Auditor) audits.

## User Requirements

Following are the SharePoint On-Premise user requirements:

- Local Administrator on SharePoint server (that hosts Central Administration)
- SharePoint SQL server, which includes login on SharePoint Admin, Config, and all content
  databases, with the following role permissions:

    - SharePoint 2013+

        - SPDataAccess

    - SharePoint 2010

        - db_owner

## Enable Event Auditing

Follow the steps for each site collection within a SharePoint 2013 through SharePoint 2019 farm.

**Step 1 –** Select Settings > Site settings.

**Step 2 –** Under Site Collection Administration, click Go to top level site settings.

**Step 3 –** On the Site Settings page, under Site Collection Administration, select Site collection
audit settings.

**Step 4 –** On the Configure Audit Settings page, in the Documents and Items section select the
events to be audited.

**Step 5 –** Still on the Configure Audit Settings page, in the List, Libraries, and Site section
select the events to be audited.

**Step 6 –** Click OK to save the changes.

SharePoint creates the audit logs that the Netwrix Activity Monitor monitors and/or that Access
Analyzer audits. See the Microsoft
[Configure audit settings for a site collection (SharePoint 2013/2016/2019)](https://support.office.com/en-us/article/Configure-audit-settings-for-a-site-collection-a9920c97-38c0-44f2-8bcb-4cf1e2ae22d2)
article for additional information.
