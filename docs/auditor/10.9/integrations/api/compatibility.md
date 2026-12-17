---
title: "Compatibility Notice"
description: "Check your product version, then update add-ons and scripts that use the Netwrix Auditor Integration API to match the new properties in 9.0 and above."
sidebar_position: 130
---

# Compatibility Notice

Ensure to check your product version, and then review and update your add-ons and scripts
that use Netwrix Auditor Integration API. Download the latest add-on version in the Add-on Store.

| Property in 8.0 – 8.5                              | New property in 9.0 and above                                                                                                                                                                                                                                    |
|----------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| XML: `<AuditedSystem></AuditedSystem>`, JSON: `"AuditedSystem"` | XML: `<DataSource></DataSource>`, JSON: `"DataSource"`                                                                                                                                                                                                                |
| XML: `<ManagedObject></ManagedObject>`, JSON: `"ManagedObject"` | XML: `<MonitoringPlan> <Name>Name</Name> <ID>Unique ID</ID> </MonitoringPlan>`, JSON: `"MonitoringPlan" : { "ID": "{Unique ID}", "Name": "Name" }` Now the MonitoringPlan contains two sub-entries: ID and Name. The ID property is optional and is assigned automatically by the product. |
| —                                                  | XML: `<Item> <Name>Item name</Name> </Item>`, JSON: `"Item": {"Name": "Item name"`                                                                                                                                                                                  |

For details about input and output Activity Record structure, see [Activity Records](/docs/auditor/10.9/integrations/api/postdata/activityrecords.md).
