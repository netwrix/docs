---
title: "Nasuni Edge Appliance Activity Auditing Configuration"
description: "Generate a Nasuni API Access Key in the Filer Management Interface or Management Console so Activity Monitor can audit Nasuni Edge Appliance activity."
sidebar_position: 70
---

# Nasuni Edge Appliance Activity Auditing Configuration

Generation of an API Access Key is required for Nasuni activity monitoring. The Nasuni Edge
Appliance generates its own audit trail. An API Access Key is used by the Activity Monitor to form a
network connection to the appliance. Nasuni will then stream event data to the activity agent. See
[Nasuni Support Documentation](https://www.nasuni.com/support/) for additional information.

**Configuration Checklist**

Complete the following checklist before configuring activity monitoring of Nasuni Edge Appliances.
Instructions for each item of the checklist are detailed within the following topics.

**Checklist Item 1: Generate Nasuni API Access Key**

- Generate an API Access Key for each Nasuni Edge Appliance to be monitored through one of the
  following:

    - Nasuni Filer Management Interface
    - Nasuni Management Console

**Checklist Item 2: Activity Monitor Configuration**

- Deploy the Activity Monitor activity agent to a Windows proxy server

## Generate a Nasuni API Access Key in the Filer Management Interface

Use the following steps to generate a Nasuni API Access Key.

**Step 1 –** Within the **Configuration** menu, under **USERS & SECURITY**, select API Access Keys.
The API Access Keys page opens.

**Step 2 –** Click Add API Key button. The Add API Key window opens.

**Step 3 –** Enter a Name for thekey; for example, the name of the application.

**Step 4 –** Click Create Key.

**Step 5 –** In the Successfully Generated API Key window, copy the Key Passcode.

Both the Key Name and the Key Passcode are required by the Activity Monitor to connect to
the Nasuni Edge Appliance. After you generate the API Key, configure and enable
monitoring with the Activity Monitor console.

:::note
Nasuni API key names are case sensitive. When providing them, ensure they are entered in
the exact same case as generated.
:::


## Generate a Nasuni API Access Key in the Management Console

Use the following steps to generate a Nasuni API Access Key.

**Step 1 –** Click Filers and select API Keys from the menu on the left. The Filer API Access Key
Settings page opens.

**Step 2 –** Click New API Key button. The Add API Access Key window opens.

**Step 3 –** From the Filer dropdown menu, select the Nasuni Edge Appliance you want to monitor. Then enter a
Name for the key; for example, the name of the application.

**Step 4 –** Click Add API Key.

**Step 5 –** A message appears which includes the Key Passcode; copy the Key Passcode.

Both the Key Name and the Key Passcode are required by the Activity Monitor to connect to
the Nasuni Edge Appliance. After you generate the API Key, configure and enable
monitoring with the Activity Monitor console.

:::note
Nasuni API key names are case sensitive. When providing them, ensure they are entered in
the exact same case as generated.

:::
