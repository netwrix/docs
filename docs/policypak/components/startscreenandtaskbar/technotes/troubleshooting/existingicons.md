---
title: "I use Partial/Merge mode, and expected existing icons to be maintained, but instead they were wiped out. What happened?"
description: "Learn why existing icons were wiped out in Partial/Merge mode, and how Netwrix PolicyPak Start Screen & Taskbar Manager treats apps pinned by Enterprise."
sidebar_position: 30
---

# I use Partial/Merge mode, and expected existing icons to be maintained, but instead they were wiped out. What happened?

This can occur if you're doing something else to manage the Start Layout \*\*BEFORE\*\* Netwrix PolicyPak Start Screen & Taskbar Manager is involved.

In short, there are two categories of Start Screen items:

- Default Windows groups and applications, or groups and applications pinned by user;
- Applications pinned by Enterprise (regardless of the method they were added: MDM, Group Policy,
  import-startlayout script during OSD, etc);

Items that fall into the second category "Applications pinned by Enterprise" are wiped out when new
layout is applied by PolicyPak Start Screen & Taskbar Manager.


