---
title: "Other Policy Delivery Mechanisms"
description: "Learn how PolicyPak Cloud licensing works alongside GPO, on-prem, and MDM delivery, and how directives merge when Group Policy conflicts."
sidebar_position: 20
---

# Other Policy Delivery Mechanisms

Licensing for PolicyPak Cloud and other policy deliver mechanisms vary depending on
your purchase.

- For legacy PolicyPak Cloud monthly and PolicyPak Cloud yearly
  customers, when a computer acquires a PolicyPak Cloud license, that computer can
  also receive PolicyPak directives via GPOs as well, without needing an explicit
  PolicyPak on-premise license. A description of this scenario can be found at the
  following link:
  [PolicyPakCloud and PolicyPak OnPremise – Together using PPCloud Licenses](/docs/policypak/configuration/delivery-methods/cloud/videos/usingwithothermethods/onpremise.md).
- For PolicyPak Enterprise and PolicyPak Professional Editions, when a
  computer acquires a PolicyPak Cloud license, the computer will not process on-prem
  or MDM directives as well, unless a corresponding license for that method is acquired as part of
  your purchase agreement.
- For PolicyPak SaaS customers, licenses are only available for PolicyPak Cloud, and on-prem licensing mechanisms are not available.

If the computer is licensed for PolicyPak Cloud and PolicyPak Active
Directory, for example, then all directives are merged together. In the case of a conflict, Group
Policy always wins.

![licensing_with_policypak_cloud_1_624x574](/images/policypak/cloud/licensing/licensing_with_endpointpolicymanager_cloud_1_624x574.webp)

