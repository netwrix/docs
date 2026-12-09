---
title: "Billable Users"
description: "Review the 1Secure Billable Users report on enabled Active Directory and Entra ID accounts, apply filters, and export results as an XLSX file."
sidebar_position: 110
---

# Billable Users

A Billable Users report provides information on the billable accounts – the enabled Active
Directory/Microsoft Entra ID (formerly Azure AD) accounts for your organization. See the
[Billable Accounts](/docs/1secure/admin/organizations/billableaccounts.md) topic for additional information.

| Icon                                                                                                            | Description                                                                                                                                                                      |
| --------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ![businessuserslock](/images/1secure/admin/searchandreports/businessuserslock.webp) | Lock Icon. It shows that the business users can't view the report. See the [Add Users](/docs/1secure/admin/organizations/addingusers/addingusers.md) topic for additional information on the business users. |

## Review a Report

**To review a billable users report:**

**Step 1 –** On the Home page, click the **Users** of your organization. The **System** > **Billable
Users** page opens. By default, it populates the data with the Users of your organization.

- Dashboard for Managing Organization

![billableusersreportmanagingorg](/images/1secure/admin/searchandreports/billableusersreportmanagingorg.webp)

- Dashboard for Managed Organization

![billableaccountsmanagedorg](/images/1secure/admin/organizations/billableaccountsmanagedorg.webp)

:::note
You can also access the report by navigating to the **Reports** > **System** page.
:::


![BU Report screen](/images/1secure/admin/searchandreports/billableusersreport.webp)

**Step 2 –** If necessary, you can filter the provided data. Select a filter, operator, and value
from the Filter, Operator, and Value dropdown menus respectively.

:::note
You must specify three columns: Filter, Operator, and Value. You can also select more than
one filter. To review the Operator filter options, see the
[Filter Operators ](/docs/1secure/admin/searchandreports/filteroperators.md)topic for additional information.
:::


**Step 3 –** Click **Search**.

:::note
You can also export a report to your email by clicking **Export** in the upper right
corner of the page. The report is sent as an XLSX file to your login email.
:::


## Filter Descriptions

This table provides a list of filters and descriptions.

| Filter      | Description                                                                                                                                                                             |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Account     | Limits your search to a specific account. Account is an instance of a user, specific to a source. For example:<br /> User = John.Smith <br /> Account = AD User: John.Smith / Azure User: John.Smith |
| User        | Limits your search to a specific user.                                                                                                                                                  |
| Source Type | Specify the source type of the user: <br /><ul><li>AD User</li><li>Azure User</li><li>Windows Local User</li></ul>                                                                                                        |
