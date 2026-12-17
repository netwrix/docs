---
title: "Moving passwords"
description: "Learn how to move records in Netwrix Password Secure via the ribbon or context menu, and how retaining, overwriting, or extending permissions affects them."
sidebar_position: 30
---

# Moving passwords

## Record movement behavior

Data can be moved within Netwrix Password Secure to another organisational structure. This doesn't
necessarily have to be linked to a change in permissions (the effects are described separately
the following section). Moving records without changing the permissions mainly has effects on the filtering or
search functions for records.

## Move a record

The (marked) records are moved either via the ribbon or via the context menu that is accessed using
the right mouse button.

![moving password](/images/passwordsecure/9.2/configuration/advanced_view/clientmodule/passwords/moving_passwords_1-en.webp)

Multiple records can also be marked and moved. The selected permissions are then valid for all
records in this case.

### Required permissions

No special user rights/settings are required to move records. The “move” right for the
record is the only deciding factor.

![required permissions](/images/passwordsecure/9.2/configuration/advanced_view/clientmodule/passwords/moving_passwords_2-en.webp)

## Effects on existing permissions

![effects on existing permissions](/images/passwordsecure/9.2/configuration/advanced_view/clientmodule/passwords/moving_passwords_3-en.webp)

- **Retain permissions**: The permissions for the record aren't changed by moving it and are
  retained
- **Overwrite permissions**: The permissions for the record are overwritten by the target OU
- **Extend permissions**: The existing permissions are extended to include the permissions for the
  target OU

**CAUTION:** From a technical perspective, all rights will be removed from the record when
overwriting the permissions. The permissions will then be applied to the record in accordance with
the rights template or inheritance from organisational structures. You must note here that
it is theoretically possible to remove your own rights to the record! The rights change will only be
performed if at least one user retains the right to issue permissions as a result. Otherwise, the
rights change will be cancelled with a corresponding message.
