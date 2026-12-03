---
title: "Preparation Tool"
description: "Use the Directory Manager preparation tool to install prerequisite software and Windows features on a machine, and check each item as Passed or Failed."
sidebar_position: 10
---

# Preparation Tool

The preparation tool installs all prerequisites software on a machine to prepare it for Directory
Manager.

## Run the Preparation Tool first time on a fresh machine

To run the Directory Manager preparation tool:

Step 1 – Open Directory Manager 11.2 Prerequisites Tool folder from the Directory Manager
Installation package.

Step 2 – Run directorymanagerPrereqTool.exe file. It launches the Preparation Tool.

![Preparation Tool Welcome page](/images/directorymanager/11.2/install/installer/welcome.webp)

Step 3 – Read the welcome message and click **Next**.

![Ready to Begin page](/images/directorymanager/11.2/install/installer/readytobegin.webp)

Step 4 – The Ready to begin page lists the required software and Windows features that the
Preparation Tool has identified for Directory Manager. Click **Install** to begin.

![Preparing the machine](/images/directorymanager/11.2/install/installer/wearepreparing.webp)

Step 5 – On the preparation page the progress bar shows
the installation progress while prerequisites are installed.

![Ready to install](/images/directorymanager/11.2/install/installer/readytoinstall.webp)

The You are ready to install Directory Manager! page displays the status of each prerequisite software and
Windows feature as Passed or Failed.

Expand the node for a perquisite to view its details.

- A Passed prerequisite has one of these statuses:

    - was already installed (no action taken)
    - Configured Successfully

- For a Failed prerequisite, read the given message and take appropriate action. That done, click
  **Retry** to verify whether the prerequisite has been installed.

Step 6 – After viewing the information, click **Close**.

If you are installing the prerequisites for the first time, a message to restart the machine is
displayed. Click **OK** to restart.

## Run the Preparation Tool on a Directory Manager server

If you have an earlier version of Directory Manager 11 installed on a machine, then before running
the preparation tool ensure no version other than the following prerequisite versions is installed.
Otherwise, uninstall them manually:

- Microsoft .NET Desktop Runtime 10.0.10
- Microsoft ASP.NET Core Hosting Bundle 10.0.10
- Microsoft Access Database Engine 2016
- Microsoft Access Database Engine version later to 2016
- PowerShell 7.6.3
- Exchange Online Management 3.10.1

    If a higher version is installed, uninstall that using the following cmdlet:

    `uninstal-Module-Name exchangeonlinemanagement -force`

- Microsoft Edge Webview2 Rnntime

    :::note
    If you need to re-run the preparation tool, uninstall this component first.
    :::


After uninstalling the prerequisites, follow the steps given in the
[Run the Preparation Tool first time on a fresh machine](#run-the-preparation-tool-first-time-on-a-fresh-machine)
section.
