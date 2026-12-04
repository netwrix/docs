---
title: "Tag Threat Actions"
description: "Learn how to use Threat Manager actions to add or remove tags on objects associated with a threat and add or remove a user from a blocking policy."
sidebar_position: 40
---

# Tag Threat Actions

The following action targets Threat Manager.

### Tag Object

This action adds tags to objects associated with a threat.

![tagobject](/images/threatmanager/3.0/administration/playbooks/action/tagobject.webp)

- Tags – Select the tags to apply to the object.
- Action – Specify whether to add or remove tags. If not specified, the tag is added.
- Objects – Select which objects to tag. If not specified, the user who triggered the threat is
  used.

### Manage Blocking Policy

This action adds or removes a user from a blocking policy.

![manageblockingpolicy](/images/threatmanager/3.0/administration/playbooks/action/manageblockingpolicy.webp)

- Users – The users to have their RDP Session ended. If not specified, the user who triggered the
  threat is used. Select the users from the dropdown.
- Credential – The domain credential used to run the action. Domain credentials are populated by
  credential profiles that are created on the Integrations page. If not specified, the action runs
  under the credentials of the action. Select the credentials from the dropdown.
- Policy Name - The name of the Threat Prevention blocking policy.
- Operation - Whether to add or remove the user from the blocking policy.
