---
title: "ADCS Monitoring"
description: "Set up Threat Prevention to generate events for ADCS certificate requests, and scope them with domain, attribute, success, perpetrator, and host filters."
sidebar_position: 220
---

# ADCS Monitoring Event Type

You can configure the ADCS Monitoring event type to generate an event when Active
Directory Certificate Services (ADCS) receives certificate requests.

The event filters for the ADCS Monitoring event type are:

- Domains/Servers
- ADCS Attributes
- Success
- AD Perpetrator
- Hosts (from)

![Policy window - ADCS Monitoring Event Type](/images/threatprevention/8.1/admin/policies/eventtype/adcsmonitoring.webp)

Each filter tab acts like an "AND" statement for the filter. Threat Prevention treats any filter tab left blank
like an "ALL" for that filter set.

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


## ADCS Attributes Filter

Use the ADCS Attributes filter to set the scope of the policy to only monitor specific certificate attributes or to exclude specific attributes from monitoring.

![Policy window - ADCS Attributes filter](/images/threatprevention/8.1/admin/policies/eventtype/adcsattributes.webp)

Use the buttons in the Include Attributes, Include Collections, Exclude Attributes, and Exclude
Collections areas to edit the lists.

- The Attributes Add (+) button opens the [ADCS Attribute List Window](/docs/threatprevention/8.1/admin/policies/configuration/eventtype/window/adcsattributelist.md).
- The Collection button opens the
  [List of Collections Window](/docs/threatprevention/8.1/configuration/collectionmanager/listcollections.md) to the
  appropriate Collection category.
- The Remove (x) button deletes the selected items from that box.

**Attribute, Operator, and Value**

When you select an attribute, Threat Prevention adds it to the filter and displays a dropdown menu
in the Operation column with **Any Value** selected. You can further scope the attributes to enable the
policy to only capture events based on the new value. Use the Operation and Value columns of the
Include Attributes and Exclude Attributes boxes to achieve this.

The Operation dropdown menu has the following options:

- Any Value – No scoping applied for this attribute
- Equal – Attribute values that are identical to the Value field
- Not Equal – Attribute values that don't match the Value field
- Contains – Attribute value includes the user supplied string (Threat Prevention treats numbers as
  strings) in the Value field
- Not Contain – Attribute values don't include the user supplied string (Threat Prevention treats
  numbers as strings) in the Value field

Select an **Operation** and enter a value in the textbox. 

When you select another attribute, a new row appears, where you can specify an operator and a value
for that attribute. Threat Prevention treats each row as an “OR” statement. If any event matches any of the
attribute filters, then the event data includes all attributes in the list.

:::note
You can't specify more than one value for an attribute and you can't select the same
attribute twice. To use the same attribute again, you have to add the same event type again to the
policy, select that event type and then select a previously used attribute to include in the Add
Attributes filter.
:::

## Success Filter

Use the Success filter to set the policy to monitor only successful events, only failed events, or
both.

![Event Type – Success filter](/images/threatprevention/8.1/admin/policies/eventtype/success.webp)

Select the radio button for the monitoring filter you want:

- Success – Only monitors successful events
- Failure – Only monitors failed events
- Both Success and Failure – Monitors all events that are within the scope of the respective filters
  for the event type

## AD Perpetrator Filter

Use the AD Perpetrator filter for monitoring to set the scope of the policy to only monitor specific
security principals performing certificate requests or to exclude specific security principals from monitoring.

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

## Hosts (from) Filter

Use the Hosts (from) filter for monitoring to set the scope of the policy to only monitor specific
hosts as originators of an event or to exclude specific hosts from monitoring.

![Event Type – Hosts (from) filter](/images/threatprevention/8.1/admin/policies/eventtype/hostsfrom.webp)

Use the buttons in the Include Hosts, Include Collections, Exclude Hosts, and Exclude Collections
areas to edit the lists.

- The Hosts Add (+) button opens the [Select Computer Window](/docs/threatprevention/8.1/admin/policies/configuration/eventtype/window/selectcomputers.md).
- The Collection button opens the
  [List of Collections Window](/docs/threatprevention/8.1/configuration/collectionmanager/listcollections.md) to the
  appropriate Collection category.
- The Remove (x) button deletes the selected items from that box.

:::note
To enable a Dynamic Policy, use the Collection button to select the applicable Dynamic
Collection. See the [Dynamic Collections](/docs/threatprevention/8.1/configuration/collectionmanager/dynamic.md) topic
for additional information.
:::

