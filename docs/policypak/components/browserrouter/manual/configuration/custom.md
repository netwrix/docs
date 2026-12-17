---
title: "Using Custom Policies"
description: "Learn how to use custom policies in PolicyPak Browser Router to route websites to browsers like Opera and Vivaldi or to virtualized browsers."
sidebar_position: 50
---

# Using Custom Policies

Custom policies are useful in a variety of situations. The most common situation concerns a user who
wants to route a website to a browser that isn't Internet Explorer, Edge, Chrome, or Firefox. For
instance, Opera and Vivaldi are two browsers you may have installed on endpoints that you want to
route to.

:::note
For an overview of using custom policies, see the following video:
[Browser Router with Custom Browsers](/docs/policypak/components/browserrouter/videolearningcenter/citrixvirtualapps/custombrowsers.md).
:::


You might also want to route websites to virtualized browsers. In this example you can see a
virtualized Firefox. To route to virtualized browsers, simply take the icon's launch target and copy
it.

![about_policypak_browser_router_19](/images/policypak/browserrouter/policy/about_endpointpolicymanager_browser_router_19.webp)

Then, using PolicyPak Browser Router, make a custom route and paste the target path
into the **Custom Browser Path** field.

![about_policypak_browser_router_20](/images/policypak/browserrouter/policy/about_endpointpolicymanager_browser_router_20.webp)

This technique works for most virtualized browsers such as Microsoft App-V, VMware ThinApp, etc.
Note that once a virtualized browser is opened, PolicyPak Browser Router cannot route
away from those browsers and then back to real browsers. This is because PolicyPak
Browser Router's helper extensions are not installed in the virtualized browser.


