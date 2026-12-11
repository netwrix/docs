---
title: "Protection Policies Page"
description: "Use the Privilege Secure Protection Policies page to create policies that monitor local groups and remove members not on the allowed list."
sidebar_position: 30
---

# Protection Policies Page

The Protection Policies page is accessible from the Navigation pane under Policy. It shows the
configured protection policies, which are used to monitor local groups on a resource for changes.
Only users or groups added to the protection policy are permitted. When the resource is scanned, any
local group members that aren't listed on the
[Allowed Members Tab for Protection Policies](/docs/privilegesecure/4.2/admin/interface/protectionpolicies/allowedmembers.md) are removed
from the resource.

It is also possible to add the action _Invoke Protection Policy_ to the Post Session group of an
activity. This proactively runs all protection policies that apply to the target resource when
the session completes, instead of waiting for the scheduled sync. See the
[Activities Page](/docs/privilegesecure/4.2/admin/interface/activities/activities.md) topic for additional information.

![Protection policies page](/images/privilegesecure/4.2/accessmanagement/admin/policy/page/page_4.webp)

The pane on the left side of the page displays a list of the configured protection policies. This
pane has the following features:

- Search — Searches the table or list for matches to the search string. When matches are found, the
table or list is filtered to the matching results.
- Blue + button — Create a new protection policy. See the Add Protection Policy topic for additional
information.
- Copy icon — Create a new protection policy based on the current selection. Icon appears when the
policy is hovered over.
- Trashcan icon — Deletes the protection policy. Icon appears when policy is hovered over. A
confirmation window displays.

The selected protection policy details display at the top of the main pane:

- Name — Displays the name of the policy
- Description — Description of the policy

If any of these settings are modified, Save, and Cancel buttons appear. Click **Save** to
commit the modifications. Click **Cancel** to discard the modifications.

The tabs at the bottom of the main pane are for associating Resource, Members, and Schedule to the
protection policy. See the following topics for additional information:

- [Resources Tab for Protection Policies](/docs/privilegesecure/4.2/admin/interface/protectionpolicies/resources/resources.md)
- [Allowed Members Tab for Protection Policies](/docs/privilegesecure/4.2/admin/interface/protectionpolicies/allowedmembers.md)
- [Schedule Tab for Protection Policies](/docs/privilegesecure/4.2/admin/interface/protectionpolicies/schedule.md)
