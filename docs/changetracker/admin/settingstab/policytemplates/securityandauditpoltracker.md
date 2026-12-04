---
title: "Policy Templates: Security and Audit Policy Tracker"
description: "Enable the Security and Audit Policy Tracker in Netwrix Change Tracker to detect changes to Windows security settings and audit policies."
sidebar_position: 90
---

# Policy Templates: Security and Audit Policy Tracker

:::note
This template applies to Windows OS only.
:::


Netwrix Change Tracker can track changes to an extended range of **Security Settings** covered by
the **Audit** and **Security** policies.

You define the majority of critical security settings, user permissions, and audit policy
specifications in the **Local Security Policy**, either directly or via **Group Policy**.

To activate the Tracker, check the **Track security and audit policy settings in this template**
box, define the poll period, and save the settings to the Template. Change Tracker alerts and
reports any changes to the initial baseline.

![PolicyTemplateSecurityAuditPol](/images/changetracker/admin/settings/policytemplates/policytemplatesecurityauditpol.webp)
