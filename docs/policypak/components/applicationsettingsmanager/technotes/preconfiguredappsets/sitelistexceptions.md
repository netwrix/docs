---
title: "Java: Java Site List Exceptions just stopped working. What can I do to fix this?"
description: "Fix a Java Site Exceptions list that stopped working in PolicyPak by deleting the errant zero-byte file Java creates, then running GPupdate to refresh."
sidebar_position: 460
---

# Java: Java Site List Exceptions just stopped working. What can I do to fix this?

Sometimes Java will create an errant file which prevents Java Site Exceptions list from working as
expected.

The file is zero bytes and found in

```
appdatalocallowsunjavadeploymentsecurity
```

For manual testing on one machine, delete that file, then run GPupdate to refresh.

See if Java Site exceptions starts to work.

![46_1_tip-if-java-site-lists-stop-working](/images/policypak/troubleshooting/applicationsettings/java/46_1_tip-if-java-site-lists-stop-working.webp)


