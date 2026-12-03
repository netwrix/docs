---
title: "Publish Security Page"
description: "Add or remove Report Viewer accounts and manage inherited report viewing permissions in the Access Analyzer Report Configuration wizard."
sidebar_position: 30
---

# Publish Security Page

The Publish Security page of the Report Configuration wizard contains the account names of users
with inherited permissions to view the generated report.

:::note
This page is only enabled if Role Based Access is configured for the Access Analyzer
Console. See the [Role Based Access](/docs/accessanalyzer/12.0/admin/settings/access/rolebased/overview.md) topic for
additional information.
:::


![Publish Security page](/images/accessanalyzer/12.0/admin/report/wizard/publishsecurity.webp)

Roles assigned at the global level are inherited down to the report configuration. Additional report
viewer privileges can also be added at the job group or job levels.

De-select the Include Report Reviewers from this object's parent checkbox to remove all inherited
accounts with the Report Viewer role.

You can add additional users, groups, and service accounts with the Report Viewer role at the Report
level. This gives them the permission to view the specific report in the Web Console. Follow the
steps to add an account.

**Step 1 –** Click **Add**.

![Select User, Service Account, or Group window](/images/accessanalyzer/12.0/admin/report/wizard/addreportviewer.webp)

**Step 2 –** On the Select User, Service Account or Group window, select the account you want and
then click **OK**.

![Report Viewer user added in wizard](/images/accessanalyzer/12.0/admin/report/wizard/reportviewer.webp)

The selected account is added to the list with a Role of Report Viewer.

:::note
The permission for accounts that aren't Inherited can also be removed using the wizard.
To remove an account, select it and then click **Remove**.

:::
