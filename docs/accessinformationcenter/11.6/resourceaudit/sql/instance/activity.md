---
title: "Activity Report"
description: "View activity across an entire instance in Access Information Center, with columns for access time, trustee, operation, access allowed or denied, and path."
sidebar_position: 10
---

# Activity Report

The Activity report at the instance level displays activity across the entire instance logged during
the selected date range.

![Activity report at the instance level](/images/accessinformationcenter/11.6/resourceaudit/sql/instance/instanceactivity.webp)

This report is comprised of the following columns:

- Access Time – Date and timestamp for when the operation occurred
- Trustee Name – Owner of the trustee account
- Trustee Account – Active Directory account associated with the trustee
- Department – Department to which the trustee account belongs
- Title – Trustee’s title as read from Active Directory
- Mail – Trustee’s email account as read from Active Directory
- EmployeeId – Corporate ID for the employee as read from Active Directory
- Description – Description of the trustee object as read from Active Directory
- DistinguishedName – Distinguished name for the trustee account
- ObjectSid – Security ID of the object
- Disabled – True or False if trustee account is disabled
- Deleted – True or False if trustee account is deleted
- Resource – Type of resource
- Operation – Type of operation performed
- Access – Whether the trustee was granted access to execute the operation: **Allowed** or
  **Denied**
- Path – Database object that was acted upon
- Target Path – Query that triggered the activity event to be stored
- Process Name – Not populated in SQL Server reports
