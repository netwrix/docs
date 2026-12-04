---
title: "Modify the Identity Data Model"
description: "Update the identity data model in Usercube by running a data model scan that suggests removing empty properties, then verify the changes."
sidebar_position: 10
---

# Modify the Identity Data Model

How to make data model properties evolve according to the organization's needs.

## Overview

The identity data model must contain all the information needed to manage identities and their
permissions, and only the information strictly required for this purpose.

You already considered the data needed for identity management during:

- the
  [initial identities loading](/docs/identitymanager/6.1/user-guide/set-up/initial-identities-loading/index.md)
  and the creation of the identity repository;
- [connector modeling](/docs/identitymanager/6.1/user-guide/set-up/connect-system/connector-modeling/index.md)
  which is the analysis phase before connector creation;
- [entity type creation](/docs/identitymanager/6.1/user-guide/set-up/connect-system/entity-type-creation/index.md)
  which is the technical implementation of the connector model.

The data model established during these steps might change to evolve alongside the needs of the
connected systems, the management strategy, and any change in the organization such as a change of
structure, a new division, etc.

This part is about integrating these changes in the existing data model.

### Dimensions

Usercube calls
[dimensions](/docs/identitymanager/6.1/integration-guide/role-assignment/conformingassignmentcomputation/index.md#dimensions)
the attributes that assignment rules rely on. They are essential criteria that differentiate users
in order to give them the appropriate roles.

### Personal data security

Only professional data should be used in the identity data model, not personal data.

## Participants and Artifacts

Integrators are able to perform an identity update if they master the new data model.

| Input                                                                                                                                                                   | Output                      |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| [Initial identities loading](/docs/identitymanager/6.1/user-guide/set-up/initial-identities-loading/index.md) (required) New identity data model (required) | Updated identity data model |

## Add or Modify Properties

The data model can be updated in the UI via a feature scanning the data model. This scan performs an
analysis on the data previously imported through the Excel file. It detects properties which are
always empty and suggests to remove them from the data model, for clarity purposes.

> For example, some systems don't store phone numbers. Then, scanning the data model will allow
> Usercube to suggest removing the property about phone numbers. Note that Usercube only provides
> suggestions but makes no decision. You could choose to keep the phone number property anyway in
> order to fill it later.

NETWRIX recommends updating the data model through the scan feature, as this feature is driven by
Usercube's suggestions.

However, the identity data model can also be updated through the directory's entity types, following
the previously given
[instructions for entity type creation](/docs/identitymanager/6.1/user-guide/set-up/connect-system/entity-type-creation/index.md).

### Through a data model scan

Add or modify properties within the identity data model by proceeding as follows:

1. On the home page, click on **Settings** in the **Configuration** section.

    ![Home Page - Configuration](/images/identitymanager/6.1/user-guide/set-up/user-profile-configuration/home_settings_v523.webp)

2. Access the data model on the **Workforce** > **Data Model** page.
3. Change the display option to show or hide properties in the identity repository.

    ![Scan Data Model - Display Option](/images/identitymanager/6.1/user-guide/optimize/identity-datamodel-modification/datamodelmodif_scan_v600.webp)

4. After your changes are complete, click on the Save icon at the top.

    ![Save Icon](/images/identitymanager/6.1/user-guide/set-up/user-profile-configuration/iconsave_v602.svg)

5. Click on the **Reload** button to apply the recent changes to the application.

    ![Reload Button](/images/identitymanager/6.1/user-guide/set-up/initial-identities-loading/generate-unique-properties/reload_v603.webp)

## Delete Properties

Integrators should keep in mind that the fields that they want to delete might be used in connectors
or other places they didn't think about. Existing assignments might be impacted.

Usercube suggests the removal only of empty fields. In this case, there is nothing to worry about.

## Verify Data Model Modification

In order to verify the process:

- Check manually a sample in the user directory accessible from the home page. You should verify at
  least your own sheet and the sheets assigned to your hierarchy.

    ![Home - Directory User](/images/identitymanager/6.1/user-guide/set-up/configure-workflows/home_directoryuser_v523.webp)

- Check that every organization still has a manager. Organizations are accessible in the department
  directory accessible from the home page.

    ![Home - Directory Department](/images/identitymanager/6.1/user-guide/set-up/initial-identities-loading/load-identities/home_directorydepartment_v523.webp)

    ![List of Departments](/images/identitymanager/6.1/user-guide/set-up/initial-identities-loading/load-identities/initialload_departments_v602.webp)

    If the system contains numerous organizations, it is also possible to list them with their
    managers through the
    [Query module](/docs/identitymanager/6.1/user-guide/administrate/reporting/index.md).

- [Create reports](/docs/identitymanager/6.1/user-guide/administrate/reporting/index.md)
  with indicators, for example, on the number of workers per type or per organization (through
  Usercube's predefined reports, the Query module or Power BI), to ensure that Usercube's content
  sticks to reality.
