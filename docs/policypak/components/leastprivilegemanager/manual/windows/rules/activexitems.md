---
title: "Elevating ActiveX Items"
description: "Use PolicyPak ActiveX rules to permit a CAB file for Standard Users, and click Validate & Add to check whether the CAB is signed."
sidebar_position: 70
---

# Elevating ActiveX Items

:::note
For an overview of Elevating ActiveX Items see the
[Overcome UAC prompts for Active X controls](/docs/policypak/components/leastprivilegemanager/videolearningcenter/basicsandgettingstarted/uacpromptsactivex.md) video.
:::


ActiveX items are still important to many organizations who rely upon them. Even though Internet
Explorer isn’t available anymore, ActiveX controls still work in IE Mode for Windows 10 and 11 with
Edge.

Trying to install ActiveX controls as a Standard User is not allowed.

![A screenshot of a computer Description automatically generated](/images/policypak/leastprivilege/elevate/elevating_activex_items.webp)

![A screenshot of a computer Description automatically generated](/images/policypak/leastprivilege/elevate/elevating_activex_items_1.webp)

You can use ActiveX rules and specify the CAB file you want to permit.

Then, clicking on **Validate & Add** will attempt to determine if the CAB is signed and add that
requirement to the rule.



