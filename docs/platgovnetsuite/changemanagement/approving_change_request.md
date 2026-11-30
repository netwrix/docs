---
title: "Approving a Change Request"
description: "Approve or reject a Change Request in Platform Governance for NetSuite and see how statuses change, including administrator overrides."
sidebar_position: 120
---

# Approving a Change Request

Approvers are populated from the Change/Approval Policy for the Change Request. Approval
notifications are sent when the Change Request owner advances the status to **Pending Approval**.
Approvers must be [licensed](/docs/platgovnetsuite/installation/license_manager.md) Platform Governance for
NetSuite users and have the correct
[role permissions](/docs/platgovnetsuite/installation/setting_permissions.md) if they are using a custom
(non-Strongpoint) role.

![change_request_approving_change_request](/images/platgovnetsuite/change_management/change_request_approving_change_request.webp)

1. Approver receives an email with a link to the Change Request.
2. When the Change Request opens, **Approve** and **Reject** buttons are available at the top of the
   form:

    - If all approvers approve the Change Request, the status changes to **Approved** or **Approved (Override)** if an administrator approved it. Implement the changes specified by the Change Request.
    - If an approver rejects the Change Request, the status changes to **Rejected**. Return the Change Request to **In Progress**, edit it, and reset it to **Pending Approval** if there are errors or omissions.

3. Change Request owner
   [Completes and Validates the Change Request](/docs/platgovnetsuite/changemanagement/completing_validating_change_request.md).

:::note
Administrators can approve a Change Request. The status is set to **Approved (Override)** and the
administrator's name is displayed in the **Approval Override By** field. If the **Block Approval of Own Change Request** is enabled, Administrators can't override their own change requests.
:::

:::note
After the Change Request is approved, you can't change the customizations attached to the Change
Request.
:::
