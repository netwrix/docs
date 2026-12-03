---
title: "How do I fix \"\">PolicyPak Browser Router Chromium Extension\" was automatically disabled.\" message in Chrome or Edge?"
description: "Fix the Netwrix PolicyPak Browser Router extension being automatically disabled in Chrome or Edge by adding it to the extension installation allow list policy."
sidebar_position: 180
---

# How do I fix "">PolicyPak Browser Router Chromium Extension" was automatically disabled." message in Chrome or Edge?

If you get the message ""Netwrix PolicyPak Browser Router
Chromium Extension" was automatically disabled" like this… This article will show you the
workaround.

![759_1_img-01_950x299](/images/policypak/troubleshooting/error/browserrouter/759_1_img-01_950x299.webp)

To adjust for this, make sure that the PolicyPak Browser Router extension(s) you use
are explicitly added to the policy named "Allow specific extensions to be installed".

You can use this chart to see the PolicyPak Browser Router Extension you should allow
to install:
[What is the Chrome Extension ID for all the published versions of PolicyPak Browser Router Client Side Extension?](/docs/policypak/components/browserrouter/knowledgebase/troubleshooting/chromeextensionid.md)

In this screenshot, the PolicyPak Extension is the third one listed.

Note in this screenshot this is being done on the USER side for EDGE:

![759_3_img-02](/images/policypak/troubleshooting/error/browserrouter/759_3_img-02.webp)

But you may also perform the operation per computer on the COMPUTER side (For EDGE) as follows.

![759_5_img-03](/images/policypak/troubleshooting/error/browserrouter/759_5_img-03.webp)

Additionally, this same problem can occur in Chrome and hence, you would use the same value, but
using the Chrome ADMX setting. Here is the setting "Configure extension installation allow list" on
the Computer side.

![759_7_img-04](/images/policypak/troubleshooting/error/browserrouter/759_7_img-04.webp)

And here is "Configure extension installation allow list" on the User side.

![759_9_img-05](/images/policypak/troubleshooting/error/browserrouter/759_9_img-05.webp)


