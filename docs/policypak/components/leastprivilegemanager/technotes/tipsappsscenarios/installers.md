---
title: "How do I elevate installers that are classified as Installers but not Applications? Like Ninite, 7z, or Self-Extract?"
description: "Add keywords with an ADMX setting in Netwrix PolicyPak Least Privilege Manager to set the Ninite installer as an elevated Application Executable."
sidebar_position: 60
---

# How do I elevate installers that are classified as Installers but not Applications? Like Ninite, 7z, or Self-Extract?

The problem is when you elevating an application but it keeps giving the UAC prompt.

![723_1_uac](/images/policypak/leastprivilege/elevate/723_1_uac.webp)

Netwrix PolicyPak Least Privilege Manager detects Application
Installers by searching for default keywords in FileDescription, ProductName, OriginalFileName,
InternalName or Comments from File Information.It also searches for keywords in Description section
from File Manifest (if exists).

Default keywords are **Setup**, **Installer**, **Install**, **Upgrade**, **Update**, **SFX**,
**7zS**, **Self-Extract**.

You can extend this list by enabling the PolicyPak ADMX setting and entering required
keywords. If you don't know how to enable PolicyPak ADMX settings then see this link:
[Troubleshooting with ADMX files](/docs/policypak/misc/videos/troubleshooting/admxfiles.md)

In this example we are going to show you how to set Ninite installer as an elevated Application
Executable.

**Step 1 –** Open **Properties** to view Ninite installer File Description keyword.

![723_2_image-20201103180355-1](/images/policypak/leastprivilege/elevate/723_2_image-20201103180355-1.webp)

**Step 2 –** Browse the following location under PolicyPak ADMX Setting and set it as
shown in the screenshot:

- Location:

  `Computer Configuration\Administrative Templates\PolicyPak ADMX Settings\Client-Side Extension\Least Privilege Manager\`

- Settings name:

  Use additional keywords to detect Application Installers

![723_3_image-20201103180355-2](/images/policypak/leastprivilege/elevate/723_3_image-20201103180355-2.webp)


