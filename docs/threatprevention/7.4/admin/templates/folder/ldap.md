---
title: "LDAP Folder Templates"
description: "Review the Threat Prevention LDAP folder templates that detect LDAP queries targeting sensitive accounts, containers, groups, and Service Principal Names."
sidebar_position: 35
---

# LDAP Folder Templates

The LDAP folder contains the following templates:

| Template        | Description        | TAGS |
| ----------- | --------------- | ---- |
| LDAP: Sensitive Accounts      | This policy will detect LDAP queries targeting sensitive accounts, such as Administrator. Add to and delete from this list of accounts in the LDAP Query filter as per specific requirements          | None |
| LDAP: Sensitive Containers    | This policy will detect LDAP queries targeting sensitive containers, such as Domain Controllers. Add to and delete from this list of containers in the LDAP Query filter per specific requirements       | None |
| LDAP: Sensitive Groups        | This policy will detect LDAP queries targeting sensitive groups, such as Domain Admins, Enterprise Admins, and Schema Admins. Add to and delete from this list of groups in the LDAP Query filter per specific requirements | None |
| LDAP: Sensitive SPNs          | This policy will detect LDAP queries targeting sensitive Service Principal Names, such as Exchange and SQL Servers. Add to and delete from this list of SPNs in the LDAP Query filter per specific requirements             | None |
| LDAP: Service Principal Names | Detects attempts to obtain a list of SPN values        | None |
