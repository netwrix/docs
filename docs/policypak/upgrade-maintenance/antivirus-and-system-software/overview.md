---
title: "AntiVirus and System Software Overview"
description: "Configure third-party antivirus and system software to work with Netwrix PolicyPak and troubleshoot driver prompts and service start errors."
sidebar_position: 1
---

# AntiVirus and System Software Overview

This section provides guidance for configuring third-party antivirus and system-level software to work properly with Netwrix PolicyPak.

## AntiVirus Configuration

Learn how to properly configure antivirus software to avoid conflicts:

- [AntiVirus Configuration Requirements](/docs/policypak/upgrade-maintenance/antivirus-and-system-software/antivirus.md) - How to configure anti-virus or system-level software to work with PolicyPak CSE

## Virtualization and Layering

Special considerations for virtualized environments:

- [Citrix App Layering Integration](/docs/policypak/upgrade-maintenance/antivirus-and-system-software/citrixapplayering.md) - Implementation with Citrix App Layering (formerly Unidesk)

## Common Issues and Solutions

Troubleshoot common problems related to third-party software interference:

- [Digitally Signed Driver Prompts](/docs/policypak/upgrade-maintenance/antivirus-and-system-software/digitallysigneddriver.md) - Why you're prompted about digitally signed drivers and workarounds
- [Service Start Privilege Issues](/docs/policypak/upgrade-maintenance/antivirus-and-system-software/sufficientprivileges.md) - Troubleshooting "insufficient privileges to start system services" errors

## Key Recommendations

- Always configure antivirus software to exclude PolicyPak files and processes
- Test thoroughly in virtualized environments before deployment
- Be aware that some security software may prevent proper CSE operation without proper configuration

