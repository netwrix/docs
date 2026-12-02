---
title: "Installation with parameters"
description: "Run the Netwrix Password Secure client installation from the command line and use parameters to deactivate the Windows app, Autofill Add-on, and Offline Add-on."
sidebar_position: 10
---

# Installation with parameters

## Installation with parameters overview

The installation of the Netwrix Password Secure client can also be optionally run on the command
line. This method also requires the transfer of parameters. These can be combined with one another.
In this case, the individual parameters are separated from one another by a blank space. The
parameters listed in the following section let you adapt the type of client installation.

## Running on the command line with parameters

Run the installation via the command line: **MSI-FILE.msi [PARAMETER]**

**Parameter list**

- **INSTALL_WIN_APP="0"**: Deactivates the installation of the Windows app. In the list of
  the components to be installed in the setup, a check mark has not been set but this can be set
  again by the user.
- **INSTALL_AUTOFILL_ADDON="0"**”: Deactivates the installation of the Autofill Add-on. In the list
  of the components to be installed in the setup, a check mark has not been set but this can be set
  again by the user.
- **AUTOFILL_ADDON_AUTOSTART="0"**: Deactivates launching the Autofill Add-on in Windows autostart
- **INSTALL_OFFLINE_ADDON="0"**: Deactivates the installation of the Offline Add-on. In the list of
  the components to be installed in the setup, a check mark has not been set but this can be set
  again by the user.