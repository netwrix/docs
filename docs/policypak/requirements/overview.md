---
title: "Netwrix PolicyPak Requirements"
description: "Prepare the endpoints and management station you need in place before you install Netwrix PolicyPak, including licensing prerequisites."
sidebar_position: 1
---

# Netwrix PolicyPak Requirements

Before you install Netwrix PolicyPak, prepare the machines that receive policies and the machine where you create them. This section covers both.

## Endpoints

An endpoint is a computer that receives PolicyPak policies. Each endpoint needs the PolicyPak Client Side Extension (CSE) installed. For a trial, choose machines that aren't critical or that you can roll back, such as virtual machines.

See [Prepare an endpoint machine to receive PolicyPak policies](/docs/policypak/requirements/prepareendpoint.md).

## Management station

A management station is the machine where you create PolicyPak policies. Netwrix PolicyPak policies are always created in the Group Policy editor, even when you deliver them with an MDM service such as Intune. Use a machine that runs Windows 10 or later, or Windows Server 2019 or later. The PolicyPak Admin Console installer comes in 32-bit, 64-bit, and Arm versions.

See [Prepare a management station to create PolicyPak policies](/docs/policypak/requirements/preparemanagementstation.md).

## Licensing

You don't need a license file to try Netwrix PolicyPak on a few example endpoints. You need one to enable groups of endpoints at a time, such as a whole domain, multiple organizational units (OUs), or all computers in an MDM service. See [Licensing](/docs/policypak/install/licensing/videos/videolearningcenter.md).

{/* TODO: add a supported platforms page covering the operating system and Group Policy versions each component supports. The existing supported-platform articles are in the Knowledge Base. */}
