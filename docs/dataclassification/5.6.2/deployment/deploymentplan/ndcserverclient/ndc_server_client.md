---
title: "NDC Server"
description: "Learn how to deploy Netwrix Data Classification Server on a physical server or a VMware or Hyper-V virtual machine, and plan for CPU load and IIS."
sidebar_position: 10
---

# NDC Server

Netwrix Data Classification **Server** can be deployed on a physical server or on a virtual machine
in the virtualized environment on VMware or Microsoft Hyper-V platform.

When planning for NDC Server, consider a significant CPU load during data processing. Thus,
installing NDC Server on a highly-loaded production machine isn't recommended. For more
information, refer to
[Hardware Requirements](/docs/dataclassification/5.6.2/deployment/requirements/hardware_requirements.md).

**Web-based client** (management console) is always installed together with the NDC Server, so the
IIS server role must be enabled on the target machine. For more information, refer to
[Software Requirements](/docs/dataclassification/5.6.2/deployment/requirements/software_requirements.md).

**NOTE:** For evaluation and PoC purposes, Netwrix provides a _virtual appliance_ — a virtual
machine image with pre-installed Netwrix Data Classification on Generalized Windows Server 2016
(180-day evaluation version) and Microsoft SQL Server 2017 Express. For details, see
[Requirements to Deploy Virtual Appliance](/docs/dataclassification/5.6.2/deployment/appliance/nvap_system_requirments.md).

Remember that for production environments, your NDC Server and database server must meet the
[Requirements to Install Netwrix Data Classification](/docs/dataclassification/5.6.2/deployment/requirements/requirements_intro.md).
Virtual appliance configuration is insufficient for production and isn't recommended for that
purpose.

To balance the load while indexing and classifying data in large-size and extra-large
environments (with over 16 million objects to process), deploy multiple NDC Servers and configure **Distributed Query Server** mode for them.
[See Configuring NDC Servers Cluster and Load Balancing with DQS Mode for more information.](/docs/dataclassification/5.6.2/deployment/deploymentplan/ndcserverclient/distributed_query_server_mode.md)
