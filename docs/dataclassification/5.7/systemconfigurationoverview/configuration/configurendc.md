---
title: "MIP Labels Configuration"
description: "Enable MIP labels in Netwrix Data Classification by completing the MIP Configuration wizard and mapping Azure application fields such as Client ID and Tenant."
sidebar_position: 70
---

# MIP Labels Configuration

Netwrix Data Classification supports applying and removing MIP labels as a Workflow action. Perform
the following steps to enable MIP labels:

1. In administrative web console, navigate to System →Config . In the tree view go to System → MIP
   Configuration.
2. Complete the MIP Configuration wizard. Review the following mapping table:

    | Netwrix Data Classification | Microsoft Azure Application parameters (fields)                                                                                 |
    | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
    | Client ID                   | Application (client) ID                                                                                                         |
    | Application Name            | Display name                                                                                                                    |
    | Tenant                      | Directory (tenant) ID                                                                                                           |
    | Certificate Thumbprint      | The certificate thumbprint you copied and stored on this step: [Upload the .CER file to Azure](/docs/dataclassification/5.7/introduction/introduction/configureinfrastructure.md). |
    | Azure Cloud | The Azure Cloud instance to connect to. |

:::note
Migrate and sync any labels and policies in API with O365 Security &
Compliance. See the Microsoft article
[To migrate Azure Information Protection labels](https://docs.microsoft.com/en-us/azure/information-protection/configure-policy-migrate-labels#to-migrate-azure-information-protection-labels) for migration instructions.
:::

:::note
Select **Public** for the majority of Azure tenancies, including Government Community Cloud (GCC). Select **U.S. Government** for GCC High and Department of Defense (DoD) tenancies.
:::


:::note
If you have any problems applying MIP labels, reinstall C++ redistributable with current
.exe file (https://aka.ms/vs/17/release/vc_redist.x64.exe).

:::
