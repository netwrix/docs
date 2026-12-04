---
title: "I unlicensed my machine by removing a universal license, my machine still appears licensed. Why is this?"
description: "Learn why a machine still appears licensed after you remove a universal license: the Netwrix PolicyPak CSE caches licenses for 24 hours, even if rebooted."
sidebar_position: 50
---

# I unlicensed my machine by removing a universal license, my machine still appears licensed. Why is this?

Modern versions of the Netwrix PolicyPak CSE will cache licenses
for 24 hours, even if rebooted. This is to compensate for errors by admins, or if something was to
manipulate the storage location of licenses before new licenses were put in place.

As such you will still see licenses in place when running `PPUPDATE` command.

![826_1_img-01](/images/policypak/troubleshooting/license/826_1_img-01.webp)

