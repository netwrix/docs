---
title: "Hyper-V"
description: "Deploy the Endpoint Protector Virtual Appliance on Microsoft Hyper-V 2022 using the VHD format, with steps to create and configure the virtual machine."
sidebar_position: 20
---

# Hyper-V

Hyper-V Tools use the VHD format for virtualization, ensuring seamless integration with
Microsoft environments.

## Implementing Using Microsoft Hyper-V 2022

Follow the steps below to get started with your implementation.

**Step 1 –** Extract the downloaded Endpoint Protector Virtual Appliance .zip package to a location other than the *Documents* or *Downloads* folder and ensure you have ownership of that folder.

**Step 2 -** Open **Hyper-V Manager.**

**Step 3 -** On the right sidebar of the application: click **New \> Virtual Machine**.

![New Virtual Machine](New.png)

**Step 4 -** On the **Before You Begin** screen, click **Next**.

![Before You Begin](beforeyoubegin.png)

**Step 5 -** On the **Specify Name and Location**, give your machine a name then click **Next**.

![Name and Location](namelocation.png)

**Step 6 -** On **Specify Generation**, choose **Generation 1**.

![Generation](generation.png)

**Step 7 -** On the **Assign Memory** screen, leave the default memory or modify it as needed, then click **Next**.

![Memory](memory.png)

Step 8 - On **Configure Networking screen \> Connection**, choose **Default Switch**.

![Default Switch](defaultswitch.png)

**Step 9 -** On **Connect Virtual Hard Disk** choose **Use an existing virtual disk**. Choose a folder where you have ownership. You can use the location from **Step 1**.

![Assign Hard Disks](harddisk.png)

**Step 10 -** Click **Next**.

![Finish](summary.png)

**Step 11 -** Click **Finish** and end the process.
