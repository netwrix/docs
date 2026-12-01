---
title: "Group Management"
description: "Use the Directory Manager portal to create static groups, Smart Groups, and Dynasties, manage group ownership and membership, and set group expiry policies."
sidebar_position: 70
---

# Group Management

Use Directory Manager portal to manage directory groups, which include both static groups
and Smart Groups. You can:

- Create static groups, Smart Groups and Dynasties.
- Manage the type, scope, security type, and ownerships of groups.
- Manage group membership dynamically.
- Specify an expiry policy for groups. This policy defines the period for which the group remains
  active. When the period is over, the group becomes inactive and is locked for all activities.
- Groups can also be moved between domains within a single forest.

Examples of directory groups include distribution lists and security groups.

Directory Manager portal updates Smart Groups and Dynasties on the basis of user-defined queries.
When directory information changes, Directory Manager portal automatically updates the appropriate
groups, thus ensuring that groups are never out of date.

This allows administrators to maintain large groups without having to manually add and remove
members.

:::note
You must [Log in](/docs/directorymanager/11.1/portal/login.md#log-in) before using it for group management.
:::


:::note
When two identity stores (say, ID1, and ID2) are connected to the same domain (for example,
demo1.com), then objects in demo1.com would have a distinct state in ID1 and ID2. For example, an
object’s state (such as expiry policy, Smart Group criteria, additional owners, etc.) would be
different in both identity stores.

:::
