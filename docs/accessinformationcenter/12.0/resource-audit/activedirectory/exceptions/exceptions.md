---
title: "Exceptions Report"
description: "Review Active Directory exceptions on the domain, such as deeply nested groups and stale membership, in the Access Information Center."
sidebar_position: 20
---

# Exceptions Report

The Exceptions report at the **Exceptions** node provides a list of exceptions found on the domain.
This report includes a Details table.

![Exceptions report](/images/accessinformationcenter/12.0/resourceaudit/activedirectory/exceptions/exceptionsexceptions.webp)

An exception is a problem or risk to Active Directory security. Exceptions include deeply
nested groups and stale membership. This report contains the following columns:

- Server Name – Name of the Domain
- Name – Type of exception found
- Description – Description of the exception type
- Count – Number of this type of exception found on the server

There is one table at the bottom displaying Details for the selected exception:

- Trustee Name – Name of the trustee
- DistinguishedName – Distinguished name for the trustee account
