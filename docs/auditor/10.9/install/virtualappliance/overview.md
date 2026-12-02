---
title: "Virtual Deployment Overview"
description: "Learn how to deploy Netwrix Auditor as a virtual appliance on Microsoft Hyper-V or VMware vSphere, including available configurations and hardware requirements."
sidebar_position: 70
---

# Virtual Deployment Overview

In addition to on-premises deployment, Netwrix Auditor offers a deployment option that can speed
time-to-value by getting Auditor operational in less than 15 minutes.

Virtual appliance — If you run a Microsoft Hyper-V or VMware vSphere, you can deploy Auditor as a
virtual appliance. Virtual appliance is a VM image file with installed Netwrix Auditor. The image is
also configured to use Microsoft Edge as a default web browser.

Navigate to the Netwrix website at
[Netwrix Auditor Virtual Appliance](https://www.netwrix.com/virtual_appliances.html) and download
the Virtual Appliance.

Review the following for additional information:

- Virtual Deployment
- Available Configurations

## Virtual Deployment

This section explains how to import a virtual machine with installed Auditor to your virtual
environment.

Review the following for additional information:

- Requirements to Deploy Virtual Appliance
- [Import Virtual Machine from Image to VMware](/docs/auditor/10.9/install/virtualappliance/importvmware.md)
- [Import Virtual Machine from Image to Hyper-V ](/docs/auditor/10.9/install/virtualappliance/importhyperv.md)

## Available Configurations

The following virtual appliance configurations are available:

| Guest OS                                                     | SQL Server                                                                          |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| Generalized Windows Server 2022 (180-day evaluation version) | Microsoft SQL Server 2019 Express Edition, with native Reporting Services installed |
| Generalized Windows Server 2019 (180-day evaluation version) | Microsoft SQL Server 2019 Express Edition, with native Reporting Services installed |

The virtual appliance also contains Access Information Center for Auditor version installed.

### Considerations and Limitations

- Consider Microsoft limits for evaluation versions of Windows Server. If your deployment is
  offline, you have 10 days to complete online activation, otherwise your Windows evaluation license
  expires, and Auditor virtual appliance will shut down every hour. If the OS has internet access,
  it gets a 180-day trial.

    Provide a valid license key for Windows Server, or go to Microsoft Licensing Activation Center
    to register your license online. Depending on the selected virtual appliance configuration,
    refer to one of the Microsoft articles for additional information:

    - [Windows Server 2022](https://www.microsoft.com/en-us/evalcenter/evaluate-windows-server-2022)
    - [Windows Server 2019](https://www.microsoft.com/en-us/evalcenter/evaluate-windows-server-2019)

    Also, you can register your license by phone. See the following Microsoft article:
    [Microsoft Licensing Activation Centers worldwide telephone numbers](https://www.microsoft.com/en-us/licensing/existing-customer/activation-centers)
    for additional information.

- Microsoft SQL Server Express Edition is only recommended for evaluation, PoC, or small deployments.
  For production deployment planning in bigger environments, refer to requirements and
  recommendations listed in the
  [Requirements for SQL Server to Store Audit Data](/docs/auditor/10.9/requirements/sqlserver.md) section.

## Requirements to Deploy Virtual Appliance

This section lists supported virtualization platforms and default hardware configuration required
for the virtual machine where Auditor virtual appliance will be deployed.

The following requirements are sufficient for evaluation purposes only. See the
[Requirements](/docs/auditor/10.9/requirements/overview.md) topic for additional information.

### Supported Platforms

The following table lists supported virtualization platforms for the virtual appliance deployment:

| Virtual Infrastructure | Supported Version                                                                                                                                                                                                                            |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| VMware vSphere         | - VMware server: ESXi 7.0, 6.7, 6.5, 6.0 - VMware workstation: 11 and 12 You can also add the Virtual Appliance to the Content Library of your VMware Cloud on AWS SDDC and then deploy this Virtual Appliance to the cloud-based ESXi host. |
| Microsoft Hyper-V      | - Microsoft Windows Server 2019 - Microsoft Windows Server 2016 - Microsoft Windows Server 2022                                                                                                                                              |

### Virtual Machine Hardware Requirements

When you deploy Auditor virtual appliance, Auditor creates a pre-configured virtual machine from
the template. The following table lists the default hardware configuration for the VM where you
plan to deploy the virtual appliance:

| Parameter          | Value                                              |
| ------------------ | -------------------------------------------------- |
| General            |                                                    |
| Processor          | 4 cores                                            |
| RAM                | 16 GB                                              |
| HDD                | - Local Disk (C:) 100 GB - Data (D:) 300 GB        |
| VMware only        |                                                    |
| Total Video Memory | 16 MB                                              |
| Network adapter    | vmxnet3                                            |
| Other              | Check and upgrade VMware Tools during power cycle. |
