---
title: "Getting Started with Password Policy Enforcer"
description: "Learn what Netwrix Password Policy Enforcer does, which components it includes, and where to go next to install, configure, and try it."
sidebar_position: 10
---

# Getting Started with Password Policy Enforcer

Netwrix Password Policy Enforcer (PPE) rejects new passwords that don't comply with your password policy. If you install the optional [Password Policy Client](components.md#password-policy-client-ppc), users also see which rules their password didn't comply with.

A Windows network has domain and local user accounts. PPE enforces policies for both, but you will most likely use it for domain accounts in Active Directory.

PPE checks a new password before Windows accepts it. It can also keep passwords compatible with other systems and synchronize them with other applications.

## Next steps

1. Review the [components](components.md) that make up PPE.
2. Check the [system requirements](../requirements/requirements.md).
3. [Install the server components](../install/installationserver.md) on your domain controllers.
4. Follow the [quick start](quick-start.md) to create and test your first password policy.
5. [Configure the Configuration Console](../configuration/configconsole.md) and review the [global settings](../configuration/settings.md).
6. [Manage policies](../policies/manage_policies.md) for your users.
