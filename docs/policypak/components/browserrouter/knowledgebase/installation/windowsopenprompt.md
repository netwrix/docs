---
title: "Why does Windows 8 and 10 ask me \"How do you want to open this?\" and how do I make it go away?"
description: "Learn why Windows 8 and 10 ask how to open a link after installing the Netwrix PolicyPak CSE, and how logging off and on lets Browser Router work."
sidebar_position: 10
---

# Why does Windows 8 and 10 ask me "How do you want to open this?" and how do I make it go away?

Immediately after installing the Netwrix PolicyPak CSE on an
endpoint, you might see something like this.

![531_1_image001](/images/policypak/troubleshooting/browserrouter/install/531_1_image001.webp)

This scenario is common when:

1. You hand-install the CSE and immediately start to try PolicyPak Browser Router or
   launch your browsers.
2. You deploy the CSE using a software deployment tool and users are currently still logged on to
   their machines.

So, the PolicyPak CSE itself doesn't require a reboot to start working.

However, for PolicyPak Browser Router to solidify itself as the default browser (to
then perform the routing) you must logoff and log on to pick up this new setting.


