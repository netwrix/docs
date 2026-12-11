---
title: "Exchange Lockdown Considerations"
description: "Learn how Threat Prevention Exchange Lockdown policies handle existing connections and Outlook delegation, and how to block Send on Behalf of changes."
sidebar_position: 40
---

# Exchange Lockdown Considerations

When an Exchange Lockdown policy is first enabled, operations that are expected to be locked down by
the policy may not be blocked due to existing connections. Ensure the users are logged off before
testing the blocking behavior of the policy. The following is the safest way to resolve existing
connections and ensure that events intended to be blocked are being blocked:

- For Outlook – Restart the MSExchangeRPC service
- For w3wp clients (e.g. OWA, PowerShell, EWS, ECP, ActiveSync) – Restart IIS

## Delegations through Outlook

In Microsoft Outlook 2010, delegation through Outlook performs three operations:

![Delegates window](/images/threatprevention/8.0/troubleshooting/delegates.webp)

- The delegate acquires **Send on Behalf of** permission for the user’s mailbox
- Outlook updates the ACLs for individual mailbox folders with the permissions that were set for the
  delegate on the Delegates tab
- Outlook creates a hidden rule in the user’s inbox to forward incoming meeting and task requests
  and responses to the delegate

The first option doesn't use an Exchange API. Therefore, this action can't be blocked by an
[Exchange Lockdown Event Type](/docs/threatprevention/8.0/admin/policies/configuration/eventtype/exchangelockdown.md) policy. However, you can
block this behavior by creating a corresponding
[Active Directory Lockdown Event Type](/docs/threatprevention/8.0/admin/policies/configuration/eventtype/activedirectorylockdown.md)
policy to block any **Send on Behalf of** permission changes.

Netwrix recommends using the following event filters on the respective Active Directory Lockdown
policy:

- On the AD Event Filter tab:

  - Operations – All (Object Add, Object Deleted, Object Modified, and Object Moved or Renamed)

- On the AD Classes and Attributes Filter tab:

  - Block Attributes – publicDelegates

**Impact of Lockdown Policies**

When both the Exchange Lockdown policy and the Active Directory Lockdown policy are enabled,
performing delegation or folder permission changes will result in warnings.

![warning](/images/threatprevention/8.0/troubleshooting/warning.webp)

The Active Directory Lockdown policy will block the Send on Behalf of permission changes.

![Inbox Properties window](/images/threatprevention/8.0/troubleshooting/inboxproperties.webp)

A message will appear as follows:

![permissionnotsaved](/images/threatprevention/8.0/troubleshooting/permissionnotsaved.webp)

The Exchange Lockdown policy blocks the folder permission changes.

Both lockdown policies working together block changes to existing connections.
