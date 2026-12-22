---
title: "Netwrix Threat Manager Honeytoken Threats Use Case"
description: "Learn how to copy the LDAP filter for a Honeytoken policy in Threat Manager and paste it into Threat Prevention to configure LDAP monitoring."
sidebar_position: 30
---

# Netwrix Threat Manager Honeytoken Threats Use Case

Use the following procedures to configure LDAP monitoring.

## Obtain the LDAP Monitoring Configuration String

To obtain the LDAP monitoring configuration string:

**Step 1 –** From the Threat Manager homepage, navigate to the Configuration menu and select
Policies.

**Step 2 –** On the Policies page, expand the Honeytokens list and select the related Honeytoken
policy from the Policies list. Or, select the policy from the Policies table in the Overview box.

![honeytoken](/images/threatprevention/8.1/admin/policies/eventtype/usecase/honeytoken.webp)

**Step 3 –** On the Configuration tab of the policy, fill in the requested information and click
**Copy LDAP Filter**. The Copy LDAP Filter button automatically copies to the clipboard the exact string that is
required for Activity Monitor or Threat Prevention, to configure the LDAP events for
this Honeytoken.

![ldapfiltercopiedtoclipboard](/images/threatprevention/8.1/admin/policies/eventtype/usecase/ldapfiltercopiedtoclipboard.webp)

A notification pops up and Threat Manager saves the filter to the clipboard.

## Configure LDAP Monitoring

To configure LDAP monitoring for Threat Manager.

**Step 4 –** In the Threat PreventionAdministration Console , go to **Templates** > **Netwrix Threat
Manager** > **Netwrix Threat Manager for AD LDAP**.

**Step 5 –** Click the **Event Type** tab.

![Netwrix Threat Manager for AD LDAP template – Event Type tab with LDAP Query filter](/images/threatprevention/8.1/admin/policies/eventtype/usecase/ldapmonitoringfortm.webp)

**Step 6 –** Under Event Filters select **LDAP Query**. If the Include LDAP Queries list is empty,
select the other **LDAP Monitoring** event type in the list above.

**Step 7 –** Scroll to the bottom of the Include LDAP Queries list.

**Step 8 –** Select the line below the last existing query filter and paste the string copied from
Threat Manager.

:::tip
You must configure the Honeytoken tab of the
[Netwrix Threat Manager Configuration Window](/docs/threatprevention/8.1/configuration/threatmanagerconfiguration.md)
to successfully send LDAP monitoring data to Threat Manager.
:::
