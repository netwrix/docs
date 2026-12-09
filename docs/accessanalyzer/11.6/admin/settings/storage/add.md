---
title: "Add a Storage Profile"
description: "Create a Storage Profile in Enterprise Auditor by entering the SQL Server name, choosing an authentication mode, and setting the database."
sidebar_position: 10
---

# Add a Storage Profile

To create a Storage Profile:

![Add Storage profile option](/images/accessanalyzer/11.6/admin/settings/storage/addprofile.webp)

**Step 1 –** Click **Add Storage profile** at the top of the Storage view.

![New Storage profile added](/images/accessanalyzer/11.6/admin/settings/storage/addprofilename.webp)

**Step 2 –** A new profile line appears in the Storage Profiles list with a generic name. Change the
Profile name to a unique and descriptive name.

![Server Name field](/images/accessanalyzer/11.6/admin/settings/storage/addprofileservername.webp)

**Step 3 –** Enter the SQL **Server name** in the textbox provided. This can be a NetBIOS name, a
fully qualified domain name, or an IP Address. If the SQL Server specified is configured to use a
named instance, provide the **Instance name** in the next textbox.

![Command timeout field](/images/accessanalyzer/11.6/admin/settings/storage/addprofiletimeout.webp)

**Step 4 –** Specify the time in minutes that must expire before Enterprise Auditor halts any SQL
queries running for that amount of time.

![Authentication options](/images/accessanalyzer/11.6/admin/settings/storage/addprofileauthentication.webp)

**Step 5 –** Select the radio button for the appropriate authentication mode. If using **SQL Server
authentication** , provide a **User name** and **Password** in the textboxes.

:::info
When possible, use Windows Authentication. Windows Authentication is more secure
than SQL Server Authentication. See the Microsoft
[Choose an authentication mode](https://learn.microsoft.com/en-us/sql/relational-databases/security/choose-an-authentication-mode) article
for additional information.
:::


| ![Good connection test](/images/accessanalyzer/11.6/admin/settings/storage/addprofilegoodconnection.webp) | ![Bad connection test](/images/accessanalyzer/11.6/admin/settings/storage/addprofilebadconnection.webp) |
| ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Good Connection Test                                                                                                                      | Bad Connection Test                                                                                                                     |

**Step 6 –** Consider testing the credentials provided at this point. By default, Enterprise Auditor
selects the radio button for **Use existing database**. Test the SQL Server connection by clicking
the dropdown arrow for an existing database. If the connection succeeds, a listing of
databases appears. If the connection fails, an error warning displays.

![Database options](/images/accessanalyzer/11.6/admin/settings/storage/addprofiledatabase.webp)

**Step 7 –** Set the database through one of the following options:

- Use existing database – Click this radio button and select a database from this list provided in
  the dropdown menu
- Create new database – Click this radio button and provide a unique, descriptive name in the
  textbox

![Connection report](/images/accessanalyzer/11.6/admin/settings/storage/connectionreport.webp)

**Step 8 –** Click **Apply** and a Connection report window opens. The Connection report checks for
the appropriate permissions and lists any that are missing. If no permissions are present, an error
message appears in the Connection report window. When there is a `Successful connection test`, click
**Close**.

**Step 9 –** If you selected **Create new database**, the new database now exists. If you selected
**Use existing database**, the Storage Profile is now linked to the database. Click **Save** and then
**OK** to complete the creation of the new Storage Profile.

Enterprise Auditor can now use the new Storage Profile.
