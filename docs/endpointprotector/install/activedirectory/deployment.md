---
title: "Creating the Deployment GPO"
description: "Learn how to create the Endpoint Protector 32-bit and 64-bit deployment GPOs in Group Policy Management and add the MSI package through Software Installation."
sidebar_position: 20
---

# Creating the Deployment GPO

To create the deployment Group Policy Objects (GPO), follow these steps:

**Step 1 –** Open the Group Policy Management console, right-click Group Policy Objects and click
New;

**Step 2 –** Add Endpoint Protector 32 bit as the GPO name;

**Step 3 –** Right-click the new GPO and click Edit;

![Creating the Deployment Group Policy Objects](gpoeditor.webp)

**Step 4 –** Expand Computer Configuration / Software Settings and right-click Software
Installation, and then select New/Package;

:::note
When browsing the ‘msi’ file, ensure it is located in a folder shared over your network
and accessible by the computers on your Active Directory.
:::


![Configuring Deployment for Group Policy Objects](gpoconfiguration.webp)

**Step 5 –** Close the Group Policy Object Editor console and repeat the steps for the Endpoint
Protector 64-bit GPO.
