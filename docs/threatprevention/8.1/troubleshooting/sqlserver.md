---
title: "Restrict SQL Server Maximum Server Memory"
description: "Learn how to limit SQL Server memory for Threat Prevention by setting maximum server memory to 60-70% of physical RAM in Management Studio."
sidebar_position: 60
---

# Restrict SQL Server Maximum Server Memory

For SQL Server 2012+, restrict the maximum server memory value to 60-70% of the
total physical RAM to avoid a situation where SQL Server will starve other applications of memory.
Follow the instructions to limit the amount of memory SQL Server uses.

![Microsoft SQL Server Management Studio showing database right-click menu](/images/threatprevention/8.1/troubleshooting/sqlservermanagementstudio.webp)

**Step 1 –** In Microsoft SQL Server Management Studio, right-click the SQL Server’s entry in the
Object Explorer pane and select **Properties**.

![Server Properties window](/images/threatprevention/8.1/troubleshooting/serverproperties.webp)

**Step 2 –** On the Memory page of the Server Properties window, modify the **Maximum server memory
(in MB)** value to be 60-70% of the total physical RAM. For example, if the server has 20 GB RAM,
then scope the maximum server memory value to 12-14 GB (12000-14000 MB). Then click **OK** to save
the modification.

The SQL Server is now limited in its memory usage. When you lower maximum server memory, the change
in the amount of memory SQL Server uses may not be immediately apparent. The SQL Server
releases any used memory beyond the newly set maximum gradually.

See the [Best Practices and Troubleshooting](/docs/threatprevention/8.1/troubleshooting/overview.md) topic for additional information.
