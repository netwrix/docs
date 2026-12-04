---
title: "Licence Tool recommends I enforce the links on the licensing GPOs. Should I do this, and why is this recommended?"
description: "Find out why Netwrix PolicyPak On-Prem licensing GPOs should have enforced links, so license data reaches target machines despite Block Inheritance."
sidebar_position: 120
---

# Licence Tool recommends I enforce the links on the licensing GPOs. Should I do this, and why is this recommended?

Netwrix PolicyPak On-Prem licenses are contained within GPOs.
Since GPOs can be blocked using Block Inheritance, we always recommend you enforce the GPO's links
which contain PolicyPak licensing data.

In this way, the GPO's licensing content will always be delivered to target machines, even if Block
Inheritance is used in the OU structure.

As such, License Tool automatically recommends and performs enforcement of the GPOs links when
license files are installed into the GPO.

Below all PolicyPak Licenses are contained within one GPO. But you might have multiple
licensing GPOs, all which need to be enforced.

![168_1_image0013](/images/policypak/license/activedirectory/168_1_image0013.webp)

