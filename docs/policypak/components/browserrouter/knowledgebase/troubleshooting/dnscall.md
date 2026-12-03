---
title: "Why does PolicyPak PPExtensionService.exe make a call out to DNS?"
description: "Find why PPExtensionService.exe queries a decommissioned host and how to fix the Item-level Targeting filter in Netwrix PolicyPak Browser Router."
sidebar_position: 240
---

# Why does PolicyPak PPExtensionService.exe make a call out to DNS?

## Problem:

Your production system or network monitoring tools are logging a lot of DNS queries for a
decommissioned host.

In System Monitor (Sysmon) logs there are frequent Event Log entries of `PPExtensionService.EXE`
that is querying that dead host computer' FQDN.

Like in an example screenshot below.

![878_1_image-20211223234143-1](/images/policypak/troubleshooting/browserrouter/878_1_image-20211223234143-1.webp)

## Cause:

The cause of the problem is a Netwrix PolicyPak Browser Router
(PPBR) rule that has an Item-level Targeting (ILT) filter of the decommissioned host computer.

![878_2_image-20211223234143-2](/images/policypak/troubleshooting/browserrouter/878_2_image-20211223234143-2.webp)

## Resolution:

Correct the ILT condition or remove the filter that is in place for that computer.


