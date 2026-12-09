---
title: "Create an HR Connector"
description: "Create an HR connector in Identity Manager by declaring it, adding an Export CSV connection and entity types, then synchronizing and verifying HR data."
sidebar_position: 20
---

# Create an HR Connector

How to create a connector dedicated to the automation of identity management (creation, update,
deletion), via the synchronization of HR data into Identity Manager and internal provisioning. See
the [Connect to a Managed System](/docs/identitymanager/current/configuration/set-up/connect-system) topic for more information about provisioning.

## Overview

### HR connector in the global process

The HR connector is no priority but rather an optimization, handled at the end of the configuration
cycle.

The HR connector is sometimes the first created connector, used to develop the identity repository.

However, the HR connector requires a specific IT infrastructure (agent, proxy, Virtual Machine,
etc.) which can take time to implement, and delay the project's progress.

Moreover, over time it poses a few problems as HR data usually misses crucial information such
as contractor data, or the projects employees are working on. This can mean that:

- the identity repository is filled using several sources. And when creating identities
  automatically from HR data and other sources, you need to specify which properties of each
  identity can be overwritten by a change in HR and which can't. This is to avoid manually changed
  attributes being overwritten by the HR data by mistake. This is very tedious.
- the HR data is rarely up to date early enough to be really useful as a trigger for identity
  creation and deletion. As a result, identities end up being created manually through workflows
  most of the time.

For this reason, build the first iteration of the project upon a manual data upload to
[Create the Workforce Repository](/docs/identitymanager/current/configuration/set-up/initial-identities-loading).

This way, you don't have to wait for the agent's implementation to create the first profiles and
start connecting systems (AD, SAB, SAP, etc.). Value is created faster, and you can focus on IGA
activities such as the review of orphaned and unused accounts, eliminating risk earlier in the
process.

You can still connect HR data later to check consistency between the identity repository and HR
data, through a certification-like process.

### Technical details

An HR connector is considered an inbound connector, as it writes to the central identity repository
inside Identity Manager.

![Inbound System=](/images/identitymanager/connectorcreation_inbound.webp)

As Identity Manager can feed all managed systems, it can also feed itself thanks to specific
connections such as the
[InternalWorkflow](/docs/identitymanager/current/configuration/connectors/references-connectors/internalworkflow)
connection. It means that the corresponding connector can launch workflows within Identity
Manager and keep track.

Typically, an HR connector with such a connection would be able to launch workflows inside Identity
Manager for identity creation, update, and deletion, based on HR files.

## Participants and Artifacts

This operation should be performed in cooperation with HR staff who can access HR data.

| Input                           | Output       |
| ------------------------------- | ------------ |
| Identity Repository. (required) | HR connector |

See the [Create the Workforce Repository](/docs/identitymanager/current/configuration/set-up/initial-identities-loading) topic
for additional information.

## Create an HR Connector

Create an HR connector by proceeding as follows:

1. Outside Identity Manager,
   [Model the Data](/docs/identitymanager/current/configuration/set-up/connect-system/connector-modeling) of your connector.
2. Declare an HR connector using your local agent. See the
   [Create the Connector](/docs/identitymanager/current/configuration/set-up/connect-system/connector-declaration) topic for
   additional information.

    ![HR Connector Declaration](/images/identitymanager/hr_connectordeclaration_v602.webp)

3. Create an Export CSV connection for each HR file to connect. See the
   [Create a Connection](/docs/identitymanager/current/configuration/set-up/connect-system/connection-creation) topic for
   additional information.

    ![HR Connection](/images/identitymanager/hr_connection_v602.webp)

4. [Create an Entity Type](/docs/identitymanager/current/configuration/set-up/connect-system/entity-type-creation) corresponding
   to your model. For example:

    ![HR Entity Type - Scalar Properties](/images/identitymanager/hr_entitytypes_v602.webp)

    ![HR Entity Type - Navigation Properties](/images/identitymanager/hr_entitytypen_v602.webp)

5. Don't forget to reload and [Synchronize Data](/docs/identitymanager/current/configuration/set-up/synchronization) to access
   HR data within Identity Manager.

    ![Reload](/images/identitymanager/entitytypecreation_reload_v522.webp)

    ![Synchronize Job](/images/identitymanager/synchro_executionjobs_v602.webp)

## Verify HR Connector Creation

To verify the process:

1. Launch synchronization.
2. Access the connector's logs (from **Job Results** on the connector's dashboard) to ensure that
   synchronization completed successfully.

    ![Jobs Results](/images/identitymanager/synchro_results_v603.webp)

3. Check that the entity types have been added to the left menu of the home page.

    ![Test Entity Type](/images/identitymanager/hr_validatemenu_v600.webp)

4. Access the relevant entity types (from the menu items on the left of the home page) to check
   synchronized resources, by navigating in the UI from the accounts through a sample of
   associations, via the Eye icon:

    ![Eye Icon](/images/identitymanager/iconeye_v600.svg)

    You should seek configuration validation, not validation of the actual data being synchronized.
