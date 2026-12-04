---
title: "Configure Local Audit Policies"
description: "Set Success auditing for account management, object access, and policy change in the Local Security Policy snap-in for 1Secure."
sidebar_position: 30
---

# Configure Local Audit Policies

You can choose to configure local audit policies or advanced audit policies. See the
[Configure Advanced Audit Policies](/docs/1secure/configuration/computer/advancedpolicy.md) topic for additional information.

**To configure local audit policies:**

**Step 1 –** On the audited server, open the Local Security Policy snap-in: navigate to Start >
Windows Administrative Tools > Local Security Policy.

**Step 2 –** Navigate to Security Settings > Local Policies > Audit Policy.

**Step 3 –** Configure the following audit policies.

| Policy Name              | Audit Events |
| ------------------------ | ------------ |
| Audit account management | "Success"    |
| Audit object access      | "Success"    |
| Audit policy change      | "Success"    |

The local audit policy is now configured.

![Local Security Policy snap-in](/images/1secure/configuration/computer/manualconfig_ws_local_audit_policies2016.webp)
