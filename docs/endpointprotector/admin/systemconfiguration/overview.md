---
title: "System Configuration"
description: "Apply Endpoint Protector server and security updates, download clients, upgrade Windows and macOS clients, and remotely uninstall clients."
sidebar_position: 140
---
# System Configuration

This section includes settings such as Endpoint Protector Clients, Licensing, and
advanced configurations. These settings affect the performance, stability, compliance, and
reliability of Endpoint Protector.

The **API Clients** page lets super administrators create the clients that integrations use to call the REST API. See [API Clients](/docs/endpointprotector/integrations/epp_rest_api/apiclients.md).

## Server Update

From this section, you can apply Endpoint Protector Server Offline Patches and backend security updates. The full procedure, including prerequisites, network requirements, and troubleshooting, is in [Update the EPP Server](/docs/endpointprotector/install/update.md).

![Check and apply the latest security and  Server updates](serverupdate.webp)

### Software Update

Use the **Offline Patch Uploader** button to select the Offline Patches from your computer and install them. See [Software Update](/docs/endpointprotector/install/update.md#software-update).

<a id="required-network-access"></a>
<a id="before-you-apply-updates"></a>
<a id="check-and-apply-backend-updates"></a>
<a id="troubleshoot-backend-security-updates"></a>
<a id="updates-are-not-applied"></a>
<a id="servers-without-internet-access"></a>

### Security Updates

Use this section to check and apply backend security updates, such as the Ubuntu operating system, MySQL, and PHP runtime updates. These updates are separate from the Offline Patches. See [Security Updates](/docs/endpointprotector/install/update.md#security-updates).

## Client Software

The Client download, the upgrade jobs, and the remote uninstall are in the **EPP Client** section. In the console, they are under **System Configuration** > **Client Software**. See [Client Software](/docs/endpointprotector/configuration/eppclients/clientsoftware.md).
