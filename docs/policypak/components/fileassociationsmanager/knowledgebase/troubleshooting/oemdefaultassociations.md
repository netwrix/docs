---
title: "What happens if I use MDT, or in-box Group Policy or MDM to set OEMDefaultAssociations.XML BEFORE PolicyPak File Associations Manager ?"
description: "Learn why setting file associations in the image or with in-box Group Policy wins over PolicyPak File Associations Manager, and what to remove."
sidebar_position: 30
---

# What happens if I use MDT, or in-box Group Policy or MDM to set OEMDefaultAssociations.XML BEFORE PolicyPak File Associations Manager ?

If you attempt to:

- Pre-set the file associations in the image or
- Set using Group Policy via the "Set a default associations configuration file" or
- Attempt to set it using MDM…

Then that method will win over PolicyPak File Associations Manager, and you will not
get the PolicyPak File Associations Manager benefits.

Therefore, use only PolicyPak File Associations Manager and not the above methods to
achieve File Associations goals. Remove any in-box Group Policy settings, etc, which are attempting
to set File Associations and use only PolicyPak to do it.

![660_1_faq4-img1](/images/policypak/fileassociations/660_1_faq4-img1.webp)


