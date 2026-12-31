---
title: "Audit Logs Page"
description: "View an audit trail of user actions in Identity Recovery, including the action, affected object, account, and event time, and expand any event for details."
sidebar_position: 70
---

# Audit Logs Page

The Audit Logs page provides an audit trail of the actions performed by users in Identity Recovery.

Click **Auditing** in the left pane to open the Audit Logs page. Only users with the Administrator role
see **Auditing** and can open the page.

![Audit Logs Page](/images/identityrecovery/3.1/product/auditing.png)

The page displays the following information for each event:

- Action – The action perpetrated by the account
- Object – The name of the object affected by the change
- Account – The account that made the change
- Event Time – The time the action was performed

To view the details of an event, click the arrow next to it to expand it.

## Audited Events

The Audit Logs page records the following actions.

| Event | Recorded when |
|---|---|
| Save Domain Configuration | A user saves the backup configuration of a domain |
| Remove Domain Configuration | A user removes a domain configuration |
| Save Forest Configuration | A user saves a forest |
| Remove Forest Configuration | A user removes a forest |
| Save Tenant Configuration | A user saves an Entra tenant configuration |
| Remove Tenant Configuration | A user removes an Entra tenant configuration |
| Save Storage Container | A user saves an Azure Storage container |
| Remove Storage Container | A user removes an Azure Storage container |
| Save Server Backup Configuration | A user saves the backup configuration of a domain controller |
| Remove Server Backup Configuration | A user removes the backup configuration of a domain controller |
| Add Account Role | A user adds an account to a role |
| Modify Account Role | A user changes the role of an account |
| Remove Account Role | A user removes an account from a role |
| Object Rollback Performed | A user rolls back an Active Directory object |
| Object Recovery Performed | A user recovers an Active Directory object |
| Rollback Entra Object | A user rolls back an Entra ID object |
| Restore Entra Object | A user restores a deleted Entra ID object |
| SaveOktaTenantConfiguration | A user saves an Okta tenant configuration |
| RemoveOktaTenantConfiguration | A user removes an Okta tenant configuration |
| RollbackOktaObject | A user rolls back an Okta object |
