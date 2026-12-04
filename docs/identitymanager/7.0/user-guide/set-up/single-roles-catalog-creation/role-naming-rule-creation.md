---
title: "Create **roles** in Bulk"
description: "Create role naming rules in Netwrix Identity Manager to generate single roles and navigation rules in bulk from managed system entitlement names."
sidebar_position: 10
---

# Create **roles** in Bulk

How to create role naming **rules**, which create single **roles** using existing naming conventions from the managed system. See the [Role Mapping](../../../integration-guide/toolkit/xml-configuration/provisioning/rolemapping) topic for additional information.

## Overview

A role naming rule automatically creates single **roles** and the corresponding navigation **rules** based on the name of the corresponding entitlements in the managed system.

Role naming **rules** replace the tedious process of manual role creation. Instead of creating **roles** individually with their navigation **rules**, you can use role naming **rules** to generate **roles** in bulk and thus faster create the single role catalog.

> For example, consider a naming convention in an organization that states that AD groups have
> their cn: `SG_APP_<applicationName>`. An administrator can create a naming rule that indicates that for
> all AD groups starting with `SG_APP_`, the rule creates a role that gives the adequate user the
> corresponding group membership, with `<applicationName>` as a name. For example, the
> application Contoso and the group `SG_APP_Contoso` illustrate this.

**roles** created via role naming **rules** **can still be modified** later in the UI, if needed.

A role naming rule, for a given resource type, creates **roles** and **rules** only for resources which aren't **yet linked to a role or a navigation rule of this resource type**. This implies that:

- role naming **rules** don't overwrite manual changes;
- role naming **rules** can't link more than one resource (so one entitlement) to one role.

If a role naming rule is supposed to create a role that already exists, then a corresponding navigation rule is created **only if** the existing role has the same policy and category as specified in the role naming rule.

## Participants and Artifacts

For a given managed system, integrators may need the help of the **application owners** who know the application's users, entitlements, and data model.

 | Input | Output | 
 | --- | --- | 
 | [Create a Provisioning Rule](../../../user-guide/set-up/provisioning-rule-creation) (required) | Role naming rule Single **roles** Navigation **rules** Categories | 

## Create a Role Naming Rule

Create a role naming rule by proceeding as follows:

1. On the home page, click **Access **rules**** in the **Configuration** section.

    ![Home Page - Access **rules**](/images/identitymanager/home_rules_v602.webp)

2. In the dropdown menu at the top left, choose the entity type to which the future naming rule will
be applied.

    ![Entity Type Choice](/images/identitymanager/provrules_entitytype_v602.webp)

3. Click the **Role Naming Conventions** tab and on the addition button at the top right corner.

    ![Addition Icon](/images/identitymanager/iconadd_v602.svg)

4. Fill in the fields.

    ![Create a Naming Rule](/images/identitymanager/namingrulecreation_newrule_v602.webp)

    - `Policy`:
[Policy](../../../integration-guide/toolkit/xml-configuration/provisioning/policy) in which the rule exists.
    - `Property`: navigation property which will define the actual entitlement in the future
navigation rule.
    - `Identifier`: must be unique among **rules** and without any whitespace.
    - **+ New Rule**: a naming rule is based on the union of **rules**, themselves based on the
intersection of rule items. A rule item specifies one of the conditions that will trigger the enforcement of the naming rule. See the [Role Mapping](../../../integration-guide/toolkit/xml-configuration/provisioning/rolemapping) topic for additional information.
    - `Where Expression`: C# expression returning a boolean to condition the application of the
rule.

Netwrix Identity Manager (formerly Usercube) recommends using this option **only when** the options available in the rule items don't suffice.

    - **Single Role**: single role(s) to be created. See the
[Create a Role Manually](../../../user-guide/set-up/single-roles-catalog-creation/role-manual-creation) topic for additional information.

        - `Identifier`: must be unique among **roles** and without any whitespace. If the defined
identifier is already used, then neither the role nor the rule is created. Can be defined by a property path and/or [Expressions](../../../integration-guide/toolkit/expressions) (mandatory).
        - `Name`: will be displayed in the UI to identify the future single role. Can be defined by
a property path and/or an [Expressions](../../../integration-guide/toolkit/expressions).

    - **Category**: the
[Category](../../../integration-guide/toolkit/xml-configuration/provisioning/category) for the future roles.

        - `Identifier`: either matches an existing category and selects it, or doesn't match and
therefore a new category is created. Can be defined by a property path and/or an expression.
        - `Name`: will be displayed in the UI to identify the category. Ignored if the `Identifier`
attribute matches an existing category's identifier. Can be defined by a property path and/or an expression.
        - ` Parent Identifier`: for a potential parent category. Must match an existing category's
identifier. Can be defined by a property path and/or an expression.
        - `Default Category`: category for the future roles if the category's `Identifier`
attribute isn't filled in or doesn't compute.

    - `Role Policy`: policy in which the future **roles** exist.
    - `Approval Workflow`: represents the number of validations required to assign the future
roles.
    - `Approve Role Implicitly`: needs at least a simple approval workflow. `Implicit` mode bypasses
the approval steps if the person who issues the role request is also the role officer. `Explicit` refuses said bypass. `Inherited` follows the policy decision to approve **roles** implicitly or not.
    - `Hide in Simplified View`: hides the role from the users' **Simplified View** in **View
Permissions** dialog. This setting doesn't apply to **roles** which are either inferred or have workflow states which require manual action.
    - `Comment Management on Permission Review`: to change if different from the role policy.
        > For example:
>
        > ![Example - Naming Rule](/images/identitymanager/namingrulecreation_example_v602.webp)

5. Click **Create** and see a line added on the **rules** page.

## Impact of Modifications

As naming **rules** are applied only to resources that aren't already linked to a role or a navigation rule, neither deletion nor modification in a naming rule can affect the previously created **roles** and **rules**.

## Verify Naming Convention

To verify the process:

1. to take the changes into account, on the appropriate connector's overview page click
**Jobs** > **Apply Naming Conventions**;

    ![Resource Type Jobs](/images/identitymanager/synchro_resourcetype_v602.webp)

2. check that the correct **roles** and **rules** were created.

For **roles**, click **Access **roles**** on the home page in the **Configuration** section.

![Home Page - Access **roles**](/images/identitymanager/home_roles_v602.webp)

Select single **roles** and find the roles you created inside the right category and with the right parameters.

![Access Single **roles**](/images/identitymanager/namingrulecreation_testroles_v602.webp)

> For example:
>
> ![Example - Generated Role](/images/identitymanager/namingrulecreation_exampleroleresult_v602.webp)

For **rules**, click **Access **rules**** on the home page in the **Configuration** section.

![Home Page - Access **rules**](/images/identitymanager/home_rules_v602.webp)

Select navigation **rules** and find the rules you created with the right parameters.

![Access Navigation **rules**](/images/identitymanager/namingrulecreation_testrules_v602.webp)

> For example:
>
> ![Example - Generated Rule](/images/identitymanager/namingrulecreation_exampleruleresult_v523.webp)

