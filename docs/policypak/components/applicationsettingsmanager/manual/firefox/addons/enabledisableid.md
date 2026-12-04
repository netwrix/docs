---
title: "Using the ID to Enable or Disable Add-Ons"
description: "See how PolicyPak uses a GUID or friendly name to enable or disable add-ons, with a snippet that disables the Clearly extension from Evernote."
sidebar_position: 20
---

# Using the ID to Enable or Disable Add-Ons

The following snippet will disable all add-ons except extensions, and then will disable the
"Clearly" extension from Evernote by its ID (GUID or friendly name).

```
readable@evernote.com, enable
{47c11ff1-bbce-4481-83be-54e0c0adfda7}, disable
In the next section, we will give you some tips on how to find the GUID or friendly name of your extensions.
```



