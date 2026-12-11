---
title: "Dynamic Source Groups — File Servers"
description: "Set up File Servers dynamic source groups in Data Classification with server path, credentials, hidden shares, match rules, and templates."
sidebar_position: 20
---

# Dynamic Source Groups — File Servers

This section contains information on how to configure File Servers dynamic source groups. Toggle
between Basic and Advanced configuration settings by clicking the icons in the Settings button in
the bottom left corner of the page.

![dynamicsourcegroupfs](/images/dataclassification/5.8/admin/sources/sourcegroups/dynamicsourcegroups/dynamicsourcegroupfs.webp)

You can configure the following options for File Servers Dynamic Source Groups:

| Option                           | Description                                                                                                                                                                                                                                       |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Server Path                      | Enter the URL for the File Servers tenant. Entering a tenant here applies the configurations on the Source Configuration page to all source groups you create under the tenant.                                                          |
| Username and Password            | Enter the username and password to authenticate to the server                                                                                                                                                                                     |
| Crawl User-Defined Hidden Shares | Check the box to enable data collection from user-created hidden shares. Uncheck the box to disable this option.                                                                                                                                  |
| Match Rules                      | You must include at least one match rule. Match rules are regular expressions, such as: <ul><li>`\\\\myserver\\sales.*`</li><li>`\\\\myserver\\.*\$`</li></ul>                                                                                    |
| Classification Template          | Search for a Classification Template to apply to Dynamic Source Groups                                                                                                                                                                            |
| Detection Period                 | The Detection Period you set here applies to all File Servers source groups configured under the URL set in the URL text field. Use the slider to change the Detection Period. To disable detection, set the period to **0** days and **0** hours. |
| Re-Index Period                  | The Re-Index Period you set here applies to all File Servers source groups configured under the URL set in the URL text field. Use the slider to change the Re-Index Period. To disable re-indexing, set the period to **0**.                      |
