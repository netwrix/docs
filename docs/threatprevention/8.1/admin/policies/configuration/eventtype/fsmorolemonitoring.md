---
title: "FSMO Role Monitoring"
description: "Configure the FSMO Role Monitoring event type in Threat Prevention to generate events when domain controllers acquire or relinquish FSMO roles."
sidebar_position: 130
---

# FSMO Role Monitoring Event Type

The FSMO Role Monitoring event type generates events based on policy rules when domain controllers
acquire or relinquish specified FSMO (Flexible Single Master Operation) roles.

The event filters for the FSMO Role Monitoring event type are:

- FSMO Operations
- FSMO Roles
- Domains/Servers
- AD Perpetrator
- Rule Preview

![Policy window - FSMO Role Monitoring Event Type](/images/threatprevention/8.1/admin/policies/eventtype/fsmorolemonitoring.webp)

Each filter tab acts like an "AND" statement for the filter. Threat Prevention treats any filter tab left blank
like an "ALL" for that filter set.

## FSMO Operations Filter

Use the FSMO Operations filter to capture events when a domain controller acquires a FSMO role or
when someone seizes a FSMO role from a domain controller.

![Policy window - FSMO Operations filter](/images/threatprevention/8.1/admin/policies/eventtype/fsmooperations.webp)

Select the **All** checkbox to generate events when a domain controller acquires or relinquishes a
FSMO role.

When you select it, Threat Prevention automatically checks both the Acquire and Relinquish checkboxes.

- Check the **Acquire** checkbox to generate events when a domain controller acquires a FSMO role.
- Check the **Relinquish** checkbox to generate events when a domain controller relinquishes a FSMO
  role.

## FSMO Roles Filter

On the FSMO Roles filter, select the specific FSMO role assignments for a domain controller to
monitor.

![Policy window - FSMO Roles filter](/images/threatprevention/8.1/admin/policies/eventtype/fsmoroles.webp)

Check the **All** checkbox to include all FSMO roles for monitoring or select specific roles:

- Forest – Select this checkbox to include the following FSMO roles that function at the forest
  level

  - Schema Master
  - Domain Naming Master

- Domain – Select this checkbox to include the following FSMO roles that function at the domain
  level

  - PDC Emulator
  - RID Master
  - Infrastructure Master

See the Netwrix
[Understanding the Five FSMO Roles and Their Impact on Active Directory](https://blog.netwrix.com/2021/11/30/what-are-fsmo-roles-active-directory/)
article for additional information.

## Domains/Servers Filter

Use the Domains/Servers filter to set the scope of the policy to specific domains and/or servers or
to exclude specific domains and/or servers.

![Event Type - Domains/Servers Monitoring filter](/images/threatprevention/8.1/admin/policies/eventtype/domainsserversmonitoring.webp)

Use the buttons in the Include and Exclude areas to edit the lists.

- The Add (+) buttons open the [Select Domains and Servers Window](/docs/threatprevention/8.1/admin/policies/configuration/eventtype/window/selectdomainsservers.md).
- The Collection button opens the
  [List of Collections Window](/docs/threatprevention/8.1/configuration/collectionmanager/listcollections.md) to the
  appropriate Collection category.
- The Remove (x) button deletes the selected items from that box.

:::note
To enable a Dynamic Policy, use the Collection button to select the applicable Dynamic
Collection. See the [Dynamic Collections](/docs/threatprevention/8.1/configuration/collectionmanager/dynamic.md) topic
for additional information.
:::


## AD Perpetrator Filter

Use the AD Perpetrator filter for monitoring to set the scope of the policy to only monitor specific
security principals committing changes or to exclude specific security principals committing changes
from monitoring.

![Event Type - AD Perpetrator Monitoring filter](/images/threatprevention/8.1/admin/policies/eventtype/adperpetratormonitoring.webp)

Use the buttons in the Include Perpetrators, Include Collections, Exclude Perpetrators, and Exclude
Collections areas to edit the lists.

- The Perpetrators Add (+) button opens the
  [Select Active Directory Perpetrators Window](/docs/threatprevention/8.1/admin/policies/configuration/eventtype/window/perpetrators.md).
- The Collection button opens the
  [List of Collections Window](/docs/threatprevention/8.1/configuration/collectionmanager/listcollections.md) to the
  appropriate Collection category.
- The Remove (x) button deletes the selected items from that box.

:::note
To enable a Dynamic Policy, use the Collection button to select the applicable Dynamic
Collection. See the [Dynamic Collections](/docs/threatprevention/8.1/configuration/collectionmanager/dynamic.md) topic
for additional information.
:::


**Sub Tree**

![Sub-Tree option in event type filters](/images/threatprevention/8.1/admin/policies/eventtype/subtree.webp)

When you add contexts, a Sub-Tree checkbox displays. Check it to apply the filter to the parent
and all child contexts. Uncheck it to apply the filter to the listed context only.

## Rule Preview Filter

The Rule Preview filter displays a summary of the selected filter options. You use this primarily
for troubleshooting.

![Event Type - Rule Preview filter](/images/threatprevention/8.1/admin/policies/eventtype/rulepreview.webp)

The text displayed represents the rules created based on the policy’s selected filters. Each row is
a selected filter. Notice the Word Wrap checkox. If checked, a filter statement may cover multiple
rows so that all of it is visible.
