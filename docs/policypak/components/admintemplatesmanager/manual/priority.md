---
title: "Understanding Priority"
description: "Learn how PolicyPak Admin Templates Manager processes policy settings from lowest to highest and how to raise or lower the priority of an AppSet."
sidebar_position: 30
---

# Understanding Priority

PolicyPak Admin Templates Manager enables you to put policy directives inside a single
GPO and within a single collection. This is most useful when used in conjunction with Item-Level
Targeting, as described in the previous section.

![about_policypak_admin_templates_17](/images/policypak/adminstrativetemplates/about_endpointpolicymanager_admin_templates_17.webp)

Here you can see the same policy, **Screen saver timeout**, used three times within the same GPO.
However, each policy directive has **Item-Level Targeting** turned on and specific conditions
associated with it.

We recommend using PolicyPak Admin Templates Manager in the following ways:

- Create multiple policy directives in a collection within a GPO
- Use Item-Level Targeting to set the conditions
- Set a description about that particular AppSet item (see the next section)

![about_policypak_admin_templates_18](/images/policypak/adminstrativetemplates/about_endpointpolicymanager_admin_templates_18.webp)

Occasionally there can be multiple AppSets that have overlapping settings. In that case, ensure that
the delivery of those settings occur in a particular order. As we see above, PolicyPak
Admin Templates Manager enables you to specify the order policy settings are delivered in.

Policy settings within a GPO are processed in order from lowest to highest.

:::note
This is the same way Group Policy Preferences performs ordering as well.
:::


![about_policypak_admin_templates_19](/images/policypak/adminstrativetemplates/about_endpointpolicymanager_admin_templates_19.webp)

To change the priority of a particular AppSet, click on it and select ether **Raise Priority**,
**Lower Priority**, **Maximum Priority**, or **Minimum Priority**.


