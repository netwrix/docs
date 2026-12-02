---
title: "Configure Advanced Audit Policies"
description: "Set up advanced audit policies in Local Security Policy to capture Who and When values for system changes, and enable Audit Logon and Audit Logoff."
sidebar_position: 50
---

# Configure Advanced Audit Policies

You can configure advanced audit policies instead of local policies. Either type is required if you
want to get the "Who" and "When" values for the changes to the following monitored system
components:

- Audit policies
- File shares
- Hardware and system drivers
- General computer settings
- Local users and groups
- Services
- Scheduled tasks
- Windows registry
- Removable storage media

To monitor Windows Server logon activity, you must also configure the Audit Logon and Audit Logoff advanced audit policies. 

## Configure Security Options

Setting up both basic and advanced audit policies may lead to incorrect audit reporting. To force
basic audit policies to be ignored and prevent conflicts, enable the _Audit: Force audit policy
subcategory settings_ policy.

To enforce advanced policies:

**Step 1 –** On the audited server, open the Local Security Policy snap-in and navigate to Start >
Windows Administrative Tools > Local Security Policy.

**Step 2 –** Navigate to Security Settings > Local Policies > Security Options and locate the Audit:
Force audit policy subcategory settings policy.

![Local Security Policy snap-in ](/images/1secure/configuration/computer/manualconfig_fileserver_graudit_secpol2016.webp)

**Step 3 –** Double-click the policy and enable it.

## Configure Advanced Audit Policy in Local Security Policy

Advanced audit policies are integrated with Group Policies, so they can be applied via Group Policy
Object or Local Security Policies. The procedure below describes how to apply Advanced policies via
Local Security Policy console.

**Step 1 –** On the audited server, open the **Local Security Policy** snap-in and navigate to
Start > Windows Administrative Tools >Local Security Policy.

**Step 2 –** In the left pane, navigate to Security Settings > Advanced Audit Policy Configuration >
System Audit Policies.

**Step 3 –** Configure the following audit policies.

| Policy Subnode     | Policy Name                                                                                                                          | Audit Events |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------ |
| Account Management | <ul><li>Audit Security Group Management</li><li>Audit User Account Management</li></ul>                                              | "Success"    |
| Object Access      | <ul><li>Audit Handle Manipulation</li><li>Audit Other Object Access Events</li><li>Audit Registry</li><li>Audit File Share</li></ul> | "Success"    |
| Policy Change      | <ul><li>Audit Audit Policy Change</li></ul>                                                                                          | "Success"    |
| Logon/Logoff       | <ul><li>Audit Logoff</li><li>Audit Logon</li></ul>                                                                                   | "Success"<br/>"Success and Failure" |