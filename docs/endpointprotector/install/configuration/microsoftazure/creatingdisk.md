---
title: "Creating the Disk"
description: "Create a managed disk in Azure from the Netwrix-provided blob URL, then build the Endpoint Protector virtual machine and connect to it by its public IP."
sidebar_position: 20
---

# Creating the Disk

Before starting the Endpoint Protector Virtual Machine, you have to prepare a disk and a Virtual
Machine. To create a disk, follow these steps.

**Step 1 –** From the top right side of the page, go to All resources and click +Create;

![createdisk](createdisk.webp)

**Step 2 –** Search the marketplace for Managed Disks;

![marketplace](marketplace.webp)

**Step 3 –** Go to Managed Disks and select Create;

![manageddisk](manageddisk.webp)

**Step 4 –** To create a managed disk, provide the following information

- Subscription - select Pay-As-You-Go
- Resource group – select the previously created one
- Disk name – add a name for the storage account
- Region – select the region nearest the location of the computers that Endpoint Protector will
  protect
- Availability Zone
- Source type - select Storage Blob
- Source subscription - select Pay-As-You-Go
- Source blob – enter the URL you received from Netwrix after you provided the key and URL.
- OS type - select Linux
- Security type – select Standard
- VM generation – select Generation 1
- Size - select 128 GB

**Step 5 –** Click Review + Create and wait for the disk creation success message.

![A screenshot of a computer

Description automatically
generated](createmanageddisk.webp)

## Creating the Virtual Machine

To start the Endpoint Protector Virtual Machine in Azure, follow these steps:

**Step 6 –** Go to the All resources page, select the newly created disks and then click Create VM

![createvm](createvm.webp)

**Step 7 –** To create the Virtual Machine, provide the following information:

- On the Basics tab, fill in the following:

    - Subscription – select Pay-As-You-Go
    - Resource group – select the group used when creating the disk
    - Virtual Machine Name – enter a name for the Virtual Machine
    - Size - select the virtual machine profile closest to the recommended requirements for the
      disk file

![A screenshot of a computer

Description automatically
generated](newvm.webp)

- On the Networking tab, fill in the following:

    - Public IP - click Create new and select Basic SKU and Static Assignment.
    - Select inbound ports – add HTTP (80) and HTTPS (443)

**Step 8 –** Click Review + create and then Create.

:::note
For Additional Features, select HDD instead of SSD to avoid unnecessary payments for an unused SSD
attached to the Virtual Machine.
:::


![A screenshot of a computer

Description automatically
generated](publicip.webp)

**Step 9 –** After the deployment finishes, go to Virtual Machines on the right side and select
the Endpoint Protector image.

![connetctip](connetctip.webp)

**Step 10 –** Open a web browser and connect to the Public IP address assigned to the Endpoint
Protector image.

:::tip
A static public IP keeps the address stable when the virtual machine restarts, but not when you migrate to a new virtual machine. Create a DNS record for a fully qualified domain name (FQDN) that points to the public IP, and configure clients and integrations with the FQDN. See [Use an FQDN Instead of an IP Address](/docs/endpointprotector/install/overview#use-an-fqdn-instead-of-an-ip-address).
:::
