---
title: "Permissions"
description: "Set up the Database and Active Directory service accounts the Access Information Center needs, including the rights required to commit group membership changes."
sidebar_position: 2
---

# Permissions

The Access Information Center needs permissions to the Access Analyzer database and to Active
Directory. Use one account with sufficient rights to each, or use two separate accounts. This
topic refers to these as the Database service account and the Active Directory service account.

- Database service account – Typically, this is the same account that Access Analyzer uses for a
  database service account. Installation requires this credential.

    - If you use a different account, it must have the following permissions:

        - Database Owner
        - Provisioned to use Default Schema of ‘dbo’

    - The Access Information Center supports database connections via TLS 1.2 (SQL Native Client).

- Active Directory service account – Access Information Center login authentication and Resource
  Audits require, at a minimum, that the Active Directory service account can read Active Directory. You configure this credential during installation based on the account you use to
  connect to the database. See the
  [Active Directory Page](/docs/accessinformationcenter/12.0/configuration/activedirectory.md) topic for additional
  information.

**Commit Active Directory Changes**

If you configure and enable this option, the Access Information Center can commit group membership changes within
Active Directory. Committing changes is optional for change modeling, resource owner ad hoc changes,
and the Entitlement Reviews workflow. The Self-Service Access Requests workflow requires it.

For the Access Information Center to commit changes to Active Directory, the Active Directory
service account must have additional rights on the OUs that house the security and distribution
groups you want to manage:

- Allow Read Members
- Allow Write Members

See the [Commit Active Directory Changes](/docs/accessinformationcenter/12.0/configuration/additionalconfig/commitchanges.md) topic for
additional information and best practices.
