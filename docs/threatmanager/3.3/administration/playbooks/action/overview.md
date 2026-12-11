---
title: "Action Configuration for Playbook Steps"
description: "Learn how to add preconfigured actions as playbook steps in Threat Manager, including the Action Type list, Continue on Error option, and target action types."
sidebar_position: 70
---

# Action Configuration for Playbook Steps

When adding preconfigured actions as steps in a playbook, the configuration information required
depends upon the action selected. When Add Step is selected on the Playbooks page, a box with the
following information is displayed:

![genericactionstep](/images/threatmanager/3.0/administration/playbooks/action/genericactionstep.webp)

- Display Name – Populates with the name of the Action Type selected
- Action Type – A dropdown list containing all preconfigured actions that can be selected to add as
  a playbook step
- Add – Click this button to add the step to the playbook
- Continue on Error – Select this checkbox to execute the next step if the current step fails

Once an Action Type is selected, additional configuration options are displayed.

Threat Manager has the following preconfigured actions:

- [Active Directory Target Actions](/docs/threatmanager/3.3/administration/playbooks/action/activedirectory.md)
- [Entra ID Target Actions](/docs/threatmanager/3.3/administration/playbooks/action/entraid.md)
- [Local Host Target Actions](/docs/threatmanager/3.3/administration/playbooks/action/localhost.md)
- [Tag Threat Actions](/docs/threatmanager/3.3/administration/playbooks/action/tag.md)
- [Third-Party Applications Target Actions](/docs/threatmanager/3.3/administration/playbooks/action/thirdparty.md)
- [Windows File System Target Actions](/docs/threatmanager/3.3/administration/playbooks/action/windowsfileserver.md)
- [Windows Server Target Actions](/docs/threatmanager/3.3/administration/playbooks/action/windowsserver.md)
