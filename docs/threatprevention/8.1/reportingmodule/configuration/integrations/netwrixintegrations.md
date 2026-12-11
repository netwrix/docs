---
title: "Netwrix Integrations"
description: "Add, edit, and view Netwrix integrations in the Netwrix Threat Manager Reporting Module, including the default source for Investigations."
sidebar_position: 60
---

# Netwrix Integrations Page

The Netwrix Integrations page within the Integrations interface lists the products for which the
application is configured to connect.

Use the gear icon in the upper right corner of the console to open the Configuration menu. Then
select **Integrations** to open the Integrations interface.

Click **Netwrix Integrations** in the navigation pane to view a list of the Netwrix products already
integrated with the Netwrix Threat Manager Reporting Module, if any.

![Integrations interface on the Netwrix Integration page](/images/threatprevention/8.1/reportingmodule/configuration/integrations/page_2.webp)

With integrations to other Netwrix products, you can run Investigations on the event data within
the connected database. When you add a Netwrixintegration, the selection for Default Data Source
identifies which database is the default source for Investigation reports. You can change it by
selecting a different database from the dropdown menu. The table provides the following
information:

- Name – The name of the integration, as supplied when it was added
- Host – The name of the database host
- Catalog – The name of the database
- Profile – The Name of the Credential Profile assigned to the integration
- Description – Integration description, as supplied when it was added

To view integration details or make modifications, select an integration from the list or under
Netwrix Integrations in the navigation pane.

## Add a Netwrix Integration

:::note
Before adding a Netwrix Integration, you must first configure a Credential Profile with
credentials properly provisioned for connecting to the database. See the
[Reporting Module Server Requirements](/docs/threatprevention/8.1/requirements/reportingserver.md) topic for the
permissions. See the [Credential Profile Page](/docs/threatprevention/8.1/reportingmodule/configuration/integrations/credentialprofile.md) topic for additional
information on creating a profile.
:::


To add a Netwrix product for integration:

**Step 1 –** Use the gear icon in the upper right corner of the console to open the Configuration
menu. Then select **Integrations** to open the Integrations interface.

**Step 2 –** On the Integrations interface, click Add New Integration in the navigation pane. The
Add New Integration window opens.

![Add New Integrations window with the Netwrix Integration type selected](/images/threatprevention/8.1/reportingmodule/configuration/integrations/addnewintegration.webp)

**Step 3 –** In the Type dropdown list, select Netwrix Integration.

**Step 4 –** Enter the following information:

- Name – Provide a unique, descriptive name of the integration
- Description – Provide an Integration description
- Database Host – Enter the database server hostname (NetBIOS name, FQDN, or IP address) with the
  instance name or non-standard port, if applicable, in one of the following formats:

  - No named instance, use `[SQLHostName]`, for example `NT-SQL02`
  - Named instance, use `[SQLHostName]\[SQLInstanceName]`, for example `NT-SQL02\Netwrix`
  - No named instance with non-standard port, use `[SQLHostName],[PortNumber]`, for example
    `NT-SQL02,72`
  - Named instance with non-standard port, use `[SQLHostName]\[SQLInstanceName],[PortNumber]`, for
    example `NT-SQL02\Netwrix,72`

- Credential Profile – Select the Credential Profile by name from the dropdown menu. This was
  pre-created in the Credential Profiles page.
- Configuration Catalog Name – Enter the name of the configuration database. By default, this is set
  to the name of the Threat Prevention database, `NVMonitorConfig`.
- Catalog Name – Enter the name of the database. By default, this is set to the name of the Threat
  Prevention database, `NVMonitorData`.
- Integration Service URL – Don't modify this. It is the URL for the service endpoint, by
  default `http://localhost:55558`.
- Show Deleted Policies – When you check this option, deleted policies show on the Policy Sync
  tab of this Netwrix integration.
- Default Source – When checked, the database is the default source for Investigation reports. You
  can't deselect this option for the first integration you configure.

**Step 5 –** Click **Test Connection** to ensure connection to the database. This takes a
moment. Then a message appears in the upper right corner of the console indicating a successful
or failed connection. If successful, move on to the next step. If it fails, recheck your entries for
errors and repeat this step until the connection succeeds.

**Step 6 –** Click Add. The Add New Integration window closes.

The Netwrix Integration appears in the Integrations navigation pane.

:::note
For integration with Netwrix Threat Prevention, you can add both the main `NVMonitorData`
database and the archive database, if you configured one.
:::


## Netwrix Integration Details

To view the details of a Netwrix product integration.

**Step 7 –** Use the gear icon in the upper right corner of the console to open the Configuration
menu. Then select **Integrations** to open the Integrations interface.

**Step 8 –** On the Integrations interface, click **Netwrix Integrations** in the navigation pane to
view a list of the already integrated Netwrix products.

**Step 9 –** Select a product from the table or the navigation pane to view the integration details.

![Integrations interface on the Netwrix Integrations details page](/images/threatprevention/8.1/reportingmodule/configuration/integrations/details_2.webp)

The page displays the following information:

- Name and Description – The box at the top displays the name and description of the integration

  - Edit – The edit button in the upper right corner of the box changes those fields from
    read-only to editable. See the Edit Integration Name and Description topic for additional
    information.
  - Delete – The delete button in the upper right corner of the box opens the Delete Stealthbits
    Integration window to confirm the action

- Configuration – Displays the settings entered for the selected integration. To modify the
  settings, see the Configuration Tab topic.
- Policy Sync – Displays information on the last policy sync executed. See the Policy Sync Tab topic
  for additional information.

### Configuration Tab

The Configuration tab displays the settings entered for the selected integration.

![Netwrix Integration Details on the Configuration tab](/images/threatprevention/8.1/reportingmodule/configuration/integrations/configurationtab.webp)

The tab provides the following settings:

- Database Host – Displays the name of the database host in the supplied format
- Credential Profile – Displays the Credential Profile by name
- Configuration Catalog Name – Displays the name of the configuration database
- Catalog Name – Displays the name of the database
- Integration Service URL – Displays the URL for the service endpoint. Don't modify it.
- Show Deleted Policies – When you check this option, deleted policies show on the Policy Sync
  tab of this Netwrix integration.
- Default Source – Indicates whether the database is the default source for Investigation reports
- Test Connection – Click **Test Connection** to ensure connection to the database. This takes a
  moment. Then a message appears in the upper right corner of the console indicating a
  successful or failed connection.

The Save button is enabled when you modify any settings. Click it to commit the changes before
leaving the page.

### Policy Sync Tab

The Policy Sync tab displays information on the last policy sync executed.

![Netwrix Integration Details on the Policy Sync tab](/images/threatprevention/8.1/reportingmodule/configuration/integrations/policysynctab.webp)

The tab provides the following information:

- Last Sync – Displays the date timestamp of the last sync
- Policies – The table displays the following information:

  - Name – The name of the Threat Prevention policy
  - Enabled – Indicates if the policy is enabled (true) or disabled (false)
  - Report to Database – Indicates if the policy is sending events to the Threat Prevention SQL
    database
  - Deleted – Indicates if the policy is deleted (true) or not deleted (false)
  - Description – The description of the policy as read from Threat Prevention

## Edit Integration Name and Description

To edit a Netwrix Integration name and/or description.

**Step 1 –** Use the gear icon in the upper right corner of the console to open the Configuration
menu. Then select **Integrations** to open the Integrations interface.

**Step 2 –** On the Integrations interface, click Netwrix Integrations and select the desired
Netwrix Integration.

**Step 3 –** Click the **Edit** button in the upper right corner of the name and description box.

![Name and Description box for a Netwrix Integration in Edit mode](/images/threatprevention/8.1/reportingmodule/configuration/integrations/editnetwrixintegration.webp)

**Step 4 –** Type in the top field to modify the integration name.

**Step 5 –** Type in the bottom field to modify the integration description.

**Step 6 –** Click the **Save** button.

The Netwrix Integration now uses the modified name and/or description.

## Modify Netwrix Integration Configuration

To modify the configuration for the selected integration:

![Netwrix Integration Details on the Configuration tab](/images/threatprevention/8.1/reportingmodule/configuration/integrations/configurationtab.webp)

**Step 1 –** On the Integrations interface, click Netwrix Integrations and select the desired
Netwrix Integration.

**Step 2 –** The Configuration tab opens, where you can make the modification you want.

**Step 3 –** To modify the Database Host, modify the value by typing in the textbox.

**Step 4 –** To modify the Credential Profile, select the Credential Profile by name from the
dropdown menu. This was pre-created in the Credential Profiles page.

:::note
If you modify the Credential Profile for a domain, click **Test Connection** to ensure
connection to the database. This takes a moment. Then a message appears in the upper right
corner of the console indicating a successful or failed connection.
:::


**Step 5 –** For the Configuration Catalog Name, modify the value by typing in the textbox.

**Step 6 –** For the Catalog Name, modify the value by typing in the textbox.

:::tip
Don't modify the Integration Service URL value .
:::


**Step 7 –** Check or uncheck the Show Deleted Policies box as desired.

**Step 8 –** The Save button is enabled when you modify any settings. Click it to commit the
changes before leaving the page.

You have now committed the changes to the Configuration.
