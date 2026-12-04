---
title: "SUDO"
description: "Create a PolicyPak SUDO rule so a standard user can run SUDO commands without an admin password, using the Elevate action."
sidebar_position: 40
---

# SUDO

:::note
See the
[PolicyPak Cloud and SUDO support](/docs/policypak/components/leastprivilegemanager/videolearningcenter/macintegration/sudosupport.md)
video and the
[PolicyPak Cloud Mac + SUDO Using Wildcard Example](/docs/policypak/components/leastprivilegemanager/videolearningcenter/macintegration/wildcards.md)
video for an overview of this section.
:::


The point of SUDO policies is to enable a standard user to perform SUDO commands without needing to
provide actual admin credentials. In this example the user wants to perform the command

```
Sudo mkdir /Users/Sudo/test1 but is blocked with a password request.
```

![A screenshot of a computer Description automatically generated](/images/policypak/mac/scenarios/sudo.webp)

To overcome this, create a SUDO rule like this one:

:![A screenshot of a computer Description automatically generated](/images/policypak/mac/scenarios/sudo_1.webp)

The Actions are:

- Deny Execution — Blocks the running of matching SUDO commands
- Allow Execution — Running SUDO commands is limited according to the system configuration. The
  PolicyPak MacOS client logs the user's actions
- Elevate — SUDO commands run without administrator password request, applicable for admin and
  standard users.

For this example policy, choose **Elevate**.

After the policy is synced, the result on the client can be seen here, where the same command now
runs without password requirement.

![A screenshot of a computer Description automatically generated](/images/policypak/mac/scenarios/sudo_2.webp)



