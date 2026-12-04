---
title: "Elevating Scripts"
description: "Learn how to use PolicyPak Least Privilege Manager to elevate or block scripts, such as BAT, CMD, PS1, JS, JSE, VBS, VBE, and JAR files."
sidebar_position: 40
---

# Elevating Scripts

:::note
For an overview on elevating scripts and preventing scripts from running, which could need
admin rights, see the
[Elevate (or smack down) scripts and Java JAR files](/docs/policypak/components/leastprivilegemanager/videolearningcenter/howtoandtechsupport/scripts.md)
video.
:::


You might need to elevate a script that has contents that would perform admin-only functions, like
editing the Registry, turning on or off Services, and so on. You might also want to block scripts
from running to prevent attacks that originate over email or on USB flash drives. In these cases,
you can use PolicyPak Least Privilege Manager to elevate or block scripts from
running.

Kick off the process to create a policy for scripts by going to **Add** > **New Script Policy**.

![A screenshot of a computer Description automatically generated](/images/policypak/leastprivilege/elevate/elevating_scripts.webp)

The script types that are supported for elevation and for blocking are:

- BAT
- CMD
- PS1
- JS
- JSE
- VBS
- VBE
- JAR

These script types can also be blocked automatically and universally by using the PolicyPak Least Privilege Manager SecureRun™ feature, as described in later topics.



