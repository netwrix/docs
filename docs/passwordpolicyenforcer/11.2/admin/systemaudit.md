---
title: "System Audit and Support"
description: "Run a Password Policy Enforcer audit of domain controllers to check versions, then save a configuration report and export or import PPE settings."
sidebar_position: 40
---

# System Audit and Support

Password Policy Enforcer can run a discovery and testing of your domain controllers for an overview
on PPE health, versions, and logs.

Open the Configuration Console:

Click **Start** > **Netwrix Password Policy Enforcer** > **PPE Configuration**
or
Double click the **PPE Configuration** desktop shortcut.

Click the **System Audit and Support** tile on the Configuration Console dashboard. This feature is
only available when you select **domain** with the [Connect To a Configuration](configconsole.md#connect-to-a-configuration)
configuration setting. System Audit and Support opens on the **Version Tracker** tab.

## Version Tracker

![System Audit and Support Version Tracker tab](/images/passwordpolicyenforcer/11.2/administration/systemaudit.webp)

Click **Run test**. The audit reports the discovered domain controllers and versions.

:::note
If you don't see the **Configuration Timestamp**, contact your network administrator to
set up the firewall to allow Password Policy Enforcer to communicate.
:::


![System Audit results](/images/passwordpolicyenforcer/11.2/administration/systemauditversion.webp)

You can click the export icon to download your results. The file name is
**Audit\_\_**timestamp**\_.xlxs**, and it downloads to the default **Downloads** folder. For large
domains, you can apply filters or use the Search feature to make it easier to navigate your list.

:::note
Enable **debug logging** only when you are actively debugging your system.
Leaving it enabled impacts Password Policy Enforcer performance and uses free disk space to create
the logs.
:::


## Support Tools

Use the **Support Tools** tab to save a configuration report, export/import PPE settings,
and open the property editor.

![System Audit Support Tools tab](/images/passwordpolicyenforcer/11.2/administration/systemaudittools.webp)

- **Policies Configuration Report** saves the configuration as a text file. Browse to the folder
  where you want the report. The default filename is **PPEConfig.txt**.
- **PPE Settings** export your PPE settings for a backup. You can import the settings to replicate
  configurations across systems.
    - **Export** exports the PPE settings to an xml file. Browse to the folder where you want the
      file. The default filename is **PPEExport.xml**.
    - Import imports the settings from an exported xml PPE Settings file. Browse to the location of
      the **PPEExport.xml** file. Click **Open**. A status message appears when complete.
- **Open Property Editor** launches the Property Editor.

    :::note
    Change properties only when Netwrix Support advises you to do so.
    :::


### Property Editor

The Property Editor lets you edit the Password Policy Enforcer configuration. Only use it
when Netwrix Support instructs you to. Access it from the Configuration Console:

**Help** > **Open Property Editor**

**or**

**System Audit and Support** > **Support Tools** > **Open editor**

![Property Editor](/images/passwordpolicyenforcer/11.2/administration/propertyeditor.webp)

- **Policy**: select the policy to edit.
- **Property**: select the property to change.
- **Property ID**: enter the ID supplied by Netwrix Support.
- **Value**: enter the new value supplied by Netwrix Support. Click **Set value**.
