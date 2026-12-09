---
title: "What if I accidentally install the 32 bit version of PolicyPak on a 64 bit machine or vice versa?"
description: "Learn how Netwrix PolicyPak MSIs handle an incorrect installation, and how a GPO with WMI filters can deliver the correct version to each computer."
sidebar_position: 10
---

# What if I accidentally install the 32 bit version of PolicyPak on a 64 bit machine or vice versa?

The Netwrix PolicyPak MSIs will not allow you to do so.If you are
utilizing Group Policy to push out the PolicyPak Client Side Extension installation,
you can even configure a GPO to automatically deliver the correct version to each computer by using
the WMI filters option that is built into Group Policy.But even if you don't — nothing "bad" will
happen. The installation simply won't "incorrectly" occur.

