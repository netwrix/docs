---
title: "MSP Usage Example"
description: "See how Auditor and the ConnectWise add-on create a ticket automatically when a user, computer, or inetOrgPerson account password is reset."
sidebar_position: 30
---

# MSP Usage Example

Consider a situation when a password is reset for a user, computer, or **inetOrgPerson** account.

After deploying and configuring the add-on as described in this guide, the MSP (Managed Service
Providers) staff member enabled Auditor integration feature:

![Integration API Settings](/images/auditor/10.7/addon/connectwise/integrations_thumb_0_0.webp)

Also, she enabled the ‘**Password Reset**’ alert from the Auditor predefined set of alerts and
specified the add-on launch as response action.

![addon](/images/auditor/10.7/addon/connectwise/addon.webp)

Then a new ticket is automatically created shortly after any account password is reset.

All necessary details about the case are automatically entered into the ConnectWise ticket (_Initial
Description_ field), including the name of the workstation, the name of the account in question, and
the time when the event occurred:

![serviceboard](/images/auditor/10.7/addon/connectwise/serviceboard.webp)
