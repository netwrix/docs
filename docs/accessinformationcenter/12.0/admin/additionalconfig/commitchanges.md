---
title: "Commit Active Directory Changes"
description: "Set up the Access Information Center to commit Active Directory group membership changes, including the service account rights and least-privilege steps."
sidebar_position: 30
---

# Commit Active Directory Changes

Configure the Access Information Center to commit changes to Active Directory (AD) group
membership. This is required for the Access Requests and Owner ad hoc changes features. It is
optional for the Change Modeling feature and the Resource Reviews workflow.

The Active Directory service account identified on the Active Directory page of the Configuration
interface must not only be a domain user but must also have these minimal rights:

- Allow Read Members on the OUs housing the security and distribution groups to be managed through
  the Access Information Center
- Allow Write Members on the OUs housing the security and distribution groups to be managed through
  the Access Information Center

When you manage File System or SharePoint resources through the Access Information Center (AIC), configure access groups for those resources in the target environment. An access group provides one
of the following access levels to a specific resource: Read, Modify, or Full Control. See the
[Access Groups](/docs/accessinformationcenter/12.0/resourceowners/accessgroups.md) topic for additional information.

:::note
The Access Information Center can only commit group membership changes to domains it has
access to, that is the domain where it resides or domains with a trust that are known to it. Also,
the Active Directory service account must have the required permissions for all applicable domains.
See the [Multiple Domains](/docs/accessinformationcenter/12.0/admin/configuration/activedirectory.md#multiple-domains) topic for
additional information.
:::


## Best Practice for Least Privilege

The following steps outline the best practice for enabling the Access Information Center to commit
Active Directory group membership changes with a least privileged model:

**Step 1 –** Create a domain user which isn't a member of any group other than Domain Users to be
used as the Active Directory service account.

**Step 2 –** Specify this service account on the Active Directory page of the Configuration
interface and check the **Allow this account to make changes to group membership** option. There are
two options for assigning the Active Directory service account:

- Select the **Use the following AD account** option and provide the account name and password. This
  is the least privileged model.
- The **Use the account running this service: [domain]\[username]** option isn't a least privilege
  option, but can be used as the Active Directory service account. See the
  [Active Directory Page](/docs/accessinformationcenter/12.0/admin/configuration/activedirectory.md) topic for additional information.

:::info
The best practice is to create at least two OUs for ease of organization: a
security group OU and a distribution list group OU.
:::


**Step 3 –** Apply delegation to these OUs to grant the minimal rights of **Allow Read Members** and
**Allow Write Members** to the Active Directory service account.

If access groups assigned for resource management through the Access Information Center don't
reside within an OU with the Allow Read Members and Allow Write Members rights delegated to the
Active Directory service account, attempting to change Active Directory membership from within the
Access Information Center will result in an error message. See the
[Service Account Delegation](/docs/accessinformationcenter/12.0/admin/troubleshooting/delegation.md) topic for additional information.
