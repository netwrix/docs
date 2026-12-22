---
title: "Multilingual Messages"
description: "Configure Password Policy Client in Password Policy Enforcer to display messages in 30 other languages by setting up message templates and rule inserts."
sidebar_position: 50
---

# Multilingual Messages

The Password Policy Client initially displays all messages in English, but you can configure it to
display messages in 30 other languages.

Complete the following steps to configure Password Policy Client for another language.

**Step 1 –** Configure message templates for the new language (see [Customizing Message Templates](/docs/passwordpolicyenforcer/10.2/administration/passwordpolicyclient/customizing_message_templates.md)).

**Step 2 –** Configure rule inserts for each enabled rule (see [Customizing Rule Inserts](/docs/passwordpolicyenforcer/10.2/administration/passwordpolicyclient/customizing_rule_inserts.md)).

![the_password_policy_client_6](/images/passwordpolicyenforcer/10.2/administration/the_password_policy_client_6.webp)

![the_password_policy_client_7](/images/passwordpolicyenforcer/10.2/administration/the_password_policy_client_7.webp)

The Password Policy Client uses the Windows client language settings to determine which language to
display.

:::note
You don't have to create a Password Policy Enforcer policy for each language. Each policy
can have messages defined in multiple languages.

:::
