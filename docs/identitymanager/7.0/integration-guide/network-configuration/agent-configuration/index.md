---
title: "Agent Configuration"
description: "Learn how to configure Identity Manager Agent and protect credentials with RSA encryption, CyberArk Vault, or Azure Key Vault, plus how settings files merge."
sidebar_position: 20
---

# Agent Configuration

Identity Manager Agent's configuration includes connection information to the managed systems and to the Server. Protection of sensitive credentials can be achieved through RSA encryption, storing information within a CyberArk Vault, or using an Azure Key Vault safe.

## Configuration Files

The Agent configuration uses two sets of settings: the agent **appsettings** set and the **appsettings.agent** set.

1. The [Application Settings](../../../integration-guide/network-configuration/agent-configuration/appsettings) set is written either to the Agent's working
directory appsettings.json file or as environment variables. See the [Architecture](../../../integration-guide/architecture) topic for additional information.
2. The [appsettings.agent](../../../integration-guide/network-configuration/agent-configuration/appsettings-agent) set is written as environment variables or to
the appsettings.agent.json files from the Agent's working directory.
3. There are two additional files involved in the _Agent_'s configuration to protect sensitive data:
appsettings.encrypted. agent. json and appsettings.cyberark.agent.json. See the [RSA Encryption](../../../integration-guide/network-configuration/agent-configuration/rsa-encryption) and [CyberArk's AAM Credential Providers ](../../../integration-guide/network-configuration/agent-configuration/cyberark-application-access-manager-credential-providers)topics for additional information.

## Protect Credentials

Managed system credentials are sensitive information. Identity Manager offers three strategies to protect sensitive data.

### RSA encryption

Any Agent configuration setting value can be encrypted using `Usercube-Protect-X509JsonValue` and `Usercube-Protect-X509JsonFile` tools. An encrypted value is then written to the appsettings.encrypted.agent.json file.

It means that any sensitive setting value that the user chooses to protect this way won't be written to the appsettings.agent.json file but to the appsettings.encrypted.agent.json file.

### CyberArk Vault

Any Agent configuration setting value can be encrypted using Identity Manager's CyberArk integration.

When you choose to protect sensitive setting value that the user chooses to protect this way won't be written to the appsettings.agent.json file but stored within a CyberArk Vault.

### Azure Key Vault safe

Any Agent configuration setting value can be encrypted using Identity Manager's Azure Key Vault integration.

When you choose to protect sensitive setting value that the user chooses to protect this way won't be written to the appsettings.agent.json file but stored within an Azure Key Vault safe.

## Merge Priority

Because of the credential protection system, the Agent connection information to managed systems can be written to the following configuration sources:

- The appsettings.agent.json file which contains plain text, non-encrypted setting information.
- The appsettings.encrypted.agent.json file which contains encrypted setting information.
- An [Azure Key Vault](../../../integration-guide/network-configuration/agent-configuration/azure-key-vault) safe.
- A CyberArkVault referenced by the appsettings.cyberark.agent.json file.
- The appsettings. connection.json file.

Each configuration source is loaded one after the other, in the following order:

1. appsettings.agent.json
2. appsettings.encrypted.agent.json
3. _Azure Key Vault_ safe
4. _CyberArk Vault_
5. appsettings.connection.json

If a json key is defined in multiple configuration source, only the last loaded json key is preserved to build the final configuration.

