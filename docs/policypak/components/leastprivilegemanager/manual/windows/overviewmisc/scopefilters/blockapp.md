---
title: "Scenario 2: Specific Rule to Block an App from Being Run, Even as Local System"
description: "Learn how to block PowerShell or PSEXEC with an explicit deny rule on the Computer side in PolicyPak, so the app is blocked for Standard and System."
sidebar_position: 20
---

# Scenario 2: Specific Rule to Block an App from Being Run, Even as Local System

:::note
For an overview of this scenario, see the
[Block PowerShell in General, Open up for specific items](/docs/policypak/components/leastprivilegemanager/videolearningcenter/bestpractices/powershellblock.md)
video demo.
:::


You might want to explicitly block attack vectors such as PSEXEC (which was used in WannaCry) or
entirely block PowerShell.  If you specify to do this only on the User side (or set Computer side
scope to User processed only), then only user processes will be affected.

![A screenshot of a computer Description automatically generated](/images/policypak/leastprivilege/scopefilters/scenario_2_specific_rule_to.webp)

You can shore up this attack vector by making the explicit deny rule on the Computer side.

![A screenshot of a computer Description automatically generated](/images/policypak/leastprivilege/scopefilters/scenario_2_specific_rule_to_1.webp)

When you do, PowerShell is blocked for Standard and System.

![A screenshot of a computer Description automatically generated](/images/policypak/leastprivilege/scopefilters/scenario_2_specific_rule_to_2.webp)



