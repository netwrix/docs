---
title: "Perform Access Certification"
description: "Learn how to perform access certification in Identity Manager by scheduling and executing a campaign to review assigned permissions for auditing purposes."
sidebar_position: 50
---

# Perform Access Certification

How to certify existing access by reviewing a specific range of assigned permissions for auditing purposes.

## Overview

The aim of an access certification campaign is to review specific entitlement assignments for specific identities, in order to certify them and express an audit opinion that justifies their necessity. So, for all relevant permissions, the idea is to specify if these assignments ought to be deleted or not.

There are several ways to arrange an access certification campaign. Among others, through filters you can choose to focus on:

- a certain category of roles;
- a certain type of assignment;
- assignments not certified since a certain date;
- assignments presenting a certain level of risk.

Certification campaigns can be [Access Certification](../../../integration-guide/governance/accesscertification) but the UI described in this guide can be enough on its own. See the [Access Certification](../../../integration-guide/governance/accesscertification) topic for additional information.

## Participants and Artifacts

This operation should be performed in cooperation with the staff in charge of auditing because they know which entitlements need to be reviewed.

 | Input | Output | 
 | --- | --- | 
 | Identity repository (required) [Create Roles in the Role Catalog](../../../user-guide/set-up/single-roles-catalog-creation)(optional) [Manage Risks](../../../user-guide/optimize/risk-management)(optional) | Certified access | 

See the[Create the Workforce Repository](../../../user-guide/set-up/initial-identities-loading)topic for additional information.

## Perform Access Certification

Perform access certification by proceeding as follows:

1. [Schedule a Certification Campaign](../../../user-guide/administrate/access-certification/certification-campaign-scheduling).
2. [Execute a Certification Campaign](../../../user-guide/administrate/access-certification/certification-campaign-execution).

