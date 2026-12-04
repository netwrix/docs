---
title: "Simulation"
description: "Learn how Identity Manager simulations let you assess the impact of role and rule changes with simulation reports before you confirm or cancel them."
sidebar_position: 150
---

# Simulation

Simulations aim to assess the impact of a modification in the role model, i.e. any modification of a role or rule, before it is applied.

## Overview

Identity Manager's simulations gather roles and rules which are to be created, modified or deleted, without being inserted in the actual role model straight away. More specifically, a simulation can involve:

- [Resource Correlation Rule](../../integrations/toolkit/xml-configuration/provisioning/resourcecorrelationrule.md)
and [Resource Classification Rule](../../integrations/toolkit/xml-configuration/provisioning/resourceclassificationrule.md);
- Scalar rules and navigation rules;
- [Resource Type](../../integrations/toolkit/xml-configuration/provisioning/resourcetype.md) rules;
- [Single Role](../../integrations/toolkit/xml-configuration/provisioning/singlerole.md) and
[Bundle](../../integrations/toolkit/xml-configuration/provisioning/compositerole.md);
- [Single Role Rule](../../integrations/toolkit/xml-configuration/provisioning/singlerolerule.md)and
[Bundle Rule](../../integrations/toolkit/xml-configuration/provisioning/compositerolerule.md).

A simulation can also be created by the role mining tool for the automation of role assignments. See the [Perform Role Mining](../../configuration/optimize/assignment-automation/role-mining.md) topic for additional information.

Through simulation, integrators can:

1. create, modify or delete roles and rules in a given policy;

Only one simulation can be active per policy.

2. observe via simulation reports the impact on the whole system, i.e. both assignments and
provisioning results, before the changes are applied;
3. decide to confirm or cancel changes.

Netwrix Identity Manager (formerly Usercube) recommends using simulation whenever performing an action (creation/modification/deletion) on the role model.

## Perform a Simulation

See the [Perform a Simulation](./perform-a-simulation.md) for additional information.

