---
title: "Set Up"
description: "Set up Identity Manager step by step: load identities, connect a managed system, synchronize data, create provisioning rules, and build the role catalog."
sidebar_position: 20
---

# Set Up

- [Install the Development Environment](../../user-guide/set-up/development-environment-installation)

How to connect to Identity Manager's SaaS environment to set up the development environment.

- [Create the Workforce Repository](../../user-guide/set-up/initial-identities-loading)

How to initiate the repository for workforce identities by loading identities into Identity Manager with the right attributes.

- [Configure Unique Property Generation](../../user-guide/set-up/initial-identities-loading/generate-unique-properties)

How to configure Identity Manager to generate unique identifiers, mails, and logins for any user who doesn't have them already.

- [Load Identities to Identity Manager](../../user-guide/set-up/initial-identities-loading/load-identities)

How to load identities into Identity Manager for the first time using a basic data model in the form of a template MS Excel file.

- [Template Description](../../user-guide/set-up/initial-identities-loading/template-description)

Description of the MS Excel template for the creation of the identities repository.

- [Adjust the Workforce Data Model](../../user-guide/set-up/initial-identities-loading/adjust-datamodel)

How to select the properties to be part of the data model for the workforce repository (therefore displayed in the UI), and choose their optimal displaying mode.

- [Configure a User Profile](../../user-guide/set-up/user-profile-configuration)

How to tweak the permissions for actions within Identity Manager, for a standard set of basic Identity Manager profiles.

- [Configure Onboarding Workflows](../../user-guide/set-up/configure-workflows)

How to adjust the parameters of onboarding workflows.

- [Connect to a Managed System](../../user-guide/set-up/connect-system)

How to create a new connector using the provided SaaS agent.

- [Model the Data](../../user-guide/set-up/connect-system/connector-modeling)

How to choose the appropriate model for a connector's data.

- [Create the Connector](../../user-guide/set-up/connect-system/connector-declaration)

How to create the technical container of a connector.

- [Create a Connection](../../user-guide/set-up/connect-system/connection-creation)

How to create a connection inside a connector and choose the appropriate package.

- [Create an Entity Type](../../user-guide/set-up/connect-system/entity-type-creation)

How to create an entity type that corresponds to the connector model.

- [Synchronize Data](../../user-guide/set-up/synchronization)

How to launch data synchronization, i.e. read managed systems' data and load it into Identity Manager.

- [Categorize Resources](../../user-guide/set-up/categorization)

How to correlate managed systems' resources with identities, classifying resources into resource types.

- [Create a Resource Type](../../user-guide/set-up/categorization/resource-type-creation)

How to create the container for future correlation and classification rules inside a given managed system.

- [Correlate Resources](../../user-guide/set-up/categorization/correlation)

How to define correlation rules to match up resources across systems, usually accounts with their owner.

- [Classify Resources](../../user-guide/set-up/categorization/classification)

How to define classification rules to classify remaining uncorrelated resources, assigning them resource types.

- [Create a Provisioning Rule](../../user-guide/set-up/provisioning-rule-creation)

How to define scalar rules, navigation rules and/or query rules to compute and provision target resources values from source resources values.

- [Create Resources](../../user-guide/set-up/provisioning-rule-creation/resource-creation)

How to define resource type rules to create new (target) resources for given users, computing, and provisioning their properties based on source resources.

- [Compute a Scalar Property](../../user-guide/set-up/provisioning-rule-creation/scalar-property-computation)

How to define scalar rules to compute and provision the values of scalar properties for target resources based on source resources.

- [Compute a Navigation Property](../../user-guide/set-up/provisioning-rule-creation/navigation-property-computation)

How to define navigation rules and/or query rules to compute and provision the values of navigation properties for target resources based on source resources.

- [Create Roles in the Role Catalog](../../user-guide/set-up/single-roles-catalog-creation)

How to define single roles to model entitlements, and organize them inside the role catalog, basis of the role model.

- [Create Roles in Bulk](../../user-guide/set-up/single-roles-catalog-creation/role-naming-rule-creation)

How to create role naming rules, which create single roles using existing naming conventions from the managed system.

- [Create a Category](../../user-guide/set-up/single-roles-catalog-creation/category-creation)

How to structure roles into categories.

- [Create a Role Manually](../../user-guide/set-up/single-roles-catalog-creation/role-manual-creation)

How to create single roles manually.

- [Assign Users a Profile](../../user-guide/set-up/user-profile-assignment)

How to assign Identity Manager's access permissions to users through profiles.

- Manage Role Officers

How to manage role officers to ensure the approval for entitlement assignments.

