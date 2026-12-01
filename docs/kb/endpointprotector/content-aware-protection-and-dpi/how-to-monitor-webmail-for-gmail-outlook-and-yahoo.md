---
description: >-
  Shows you how to enable the Monitor webmail setting in Netwrix Endpoint
  Protector so the product can scan subject and body fields for Gmail, Outlook,
  and Yahoo webmail accessed through browsers.
keywords:
  - monitor webmail
  - Gmail
  - Outlook
  - Yahoo
  - deep packet inspection
  - content aware protection
  - webmail scanning
  - endpoint protector
products:
  - endpointprotector
sidebar_label: "How to Monitor Webmail for Gmail, Outlook, and Yahoo"
tags:
  - content-aware-protection-and-dpi
  - kb
title: 'How to Monitor Webmail for Gmail, Outlook, and Yahoo'
knowledge_article_id: kA0Qk0000002Ay4KAE
---

# How to Monitor Webmail for Gmail, Outlook, and Yahoo

## Overview

This article explains how you can enable the **Monitor webmail** setting in Netwrix Endpoint Protector, which allows subject and body scanning for Gmail, Outlook, and Yahoo webmail in browsers.

## Instructions

1. Navigate to **Content Aware Protection** > **Deep Packet Inspection**.  
2. Toggle the switch to enable the **Monitor webmail** setting.

When you enable this setting, it allows monitoring of the subject and body fields for Gmail, Outlook, and Yahoo webmail accessed through browsers.

![Deep Packet Inspection settings page with Monitor webmail option highlighted](../0-images/ka0Qk000000Drsv_0EMQk00000CB41O.png)

> **NOTE:** If a webmail provider changes its page structure and subject or body extraction stops working, Endpoint Protector uses a JSON parser to locate these fields. See [Monitor Webmail JSON Format Parser Usage](/docs/endpointprotector/configuration/cap_module/deeppacket#monitor-webmail-json-format-parser-usage) for the parser syntax and examples. Only adjust the parser if Monitor webmail stops working — do not change it otherwise.
