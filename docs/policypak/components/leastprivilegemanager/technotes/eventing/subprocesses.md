---
title: "Does PolicyPak log sub-processes when launched from within CMD or Powershell?"
description: "Find out whether PolicyPak logs sub-processes launched from CMD or Powershell, and which internal commands like DIR or SET aren't logged."
sidebar_position: 30
---

# Does PolicyPak log sub-processes when launched from within CMD or Powershell?

Yes. In the example below, an elevated command prompt (perhaps elevated by Self Elevate), you can
see the command net stop spooler logged in the event log.

![1335_1_3cd9340de297397c581bc79215cfae2d](/images/policypak/leastprivilege/1335_1_3cd9340de297397c581bc79215cfae2d.webp)

:::note
If you are not seeing this be sure to upgrade to latest CSE.
:::


:::tip
Remember, internal commands like: DIR or SET won't be logged; the command must be an external
command.
:::


