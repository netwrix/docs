---
title: "Add Single Database"
description: "Configure Netwrix Data Classification to crawl and classify content in SQL Server, MySQL, PostgreSQL, and Oracle databases using the Database source screen."
sidebar_position: 120
---

# Add Single Database

Use the Database source configuration screen to configure the crawling and classification of
content stored in your Microsoft SQL Server, MySQL, PostgreSQL, and Oracle databases.

Configure and crawl content either with the configured service accounts (IIS Application
Pool User, Windows Services) or with specific connection details.

When crawling the data, the product doesn't support Unicode table names or Unicode primary keys. It
supports primary keys only with the Latin alphabet.

After connecting, you can create an intelligent content mapping, crawling certain fields as
unstructured index text, and other fields as mapped metadata. See the
[Database Configuration Wizard](/docs/dataclassification/5.8/contentconfigurationoverview/introduction/addsource/addsingledatabase/databaseconfigwizard.md) section for instructions on configuring field mappings.

If you want to make other configuration changes before collection of the source occurs, select the **Pause source on creation** checkbox.

![add_database_thumb_0_0](/images/dataclassification/5.8/admin/sources/database/add_database_thumb_0_0.webp)

Complete the following fields:

| Option                   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Connection Type          | Select your connection type: MS SQL, MySQL, PostgreSQL, or Oracle.                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Server                   | Specify the server name of the database system you want to crawl (use "." to indicate the local server).                                                                                                                                                                                                                                                                                                                                                                                                          |
| Database Name            | Specify the name of the database you want to crawl. You can configure multiple databases from the same server.                                                                                                                                                                                                                                                                                                                                                                                                        |
| Authentication Method    | Select authentication method: **Integrated** or **SQL**. <ul><li>With **Integrated** option selected, Netwrix Data Classification (NDC) accesses the database via the NDC Service Account (the account the collector runs as).</li><li>With **SQL** option selected, you specify the user name and password to use when accessing the database.</li></ul> Integrated authentication works only for MS SQL databases.                                                                                                                                                                                                               |
| OCR Processing Mode      | Select processing mode for images in the documents: <ul><li>Disabled – the program doesn't process document images.</li><li>Default – defaults to the source settings if configuring a path or the global setting if configured on a source.</li><li>Normal – the program processes images with normal quality settings.</li><li>Enhanced – upscale images further to allow more accurate results. This provides better accuracy but can lead to longer processing time if the images don't contain text.</li></ul> |
| Source Group             | If you want to add the database source to a source group, select an existing source group or create a new one.                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Pause source on creation | Pauses the source upon creation to allow for further configuration before collection begins.                                                                                                                                                                                                                                                                                                                                                                                                                      |


After you complete the source configuration, the program prompts you to launch the SQL crawling
configuration wizard.
See [Database Configuration Wizard](/docs/dataclassification/5.8/contentconfigurationoverview/introduction/addsource/addsingledatabase/databaseconfigwizard.md) for instructions on mapping fields and configuring crawling.
