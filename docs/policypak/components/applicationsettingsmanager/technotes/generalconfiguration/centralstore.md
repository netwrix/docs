---
title: "How can I use the PolicyPakCentral store (if I was already using the PolicyPak Local store?)"
description: "Learn how to move from the PolicyPak Local store to the central store by creating a folder in SYSVOL and copying your PolicyPak dll files into it."
sidebar_position: 120
---

# How can I use the PolicyPakCentral store (if I was already using the PolicyPak Local store?)

Netwrix PolicyPak should be integrated with the central store in
most cases.To do this, simply create a folder in the SYSVOL directory on any one of your replicating
domain controllers within your network called "PolicPak". Then copy the PolicyPak dll
files that currently reside in your local storage and paste them into that folder.

Here is the how-to video:
[Working with Others and using the Central Store](/docs/policypak/components/applicationsettingsmanager/videos/centralstoresharing/centralstorework.md)


