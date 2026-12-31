---
title: "Uninstall the Application"
description: "Uninstall Netwrix Identity Recovery from the Recovery Application Server, and learn what the uninstall keeps."
sidebar_position: 70
---

# Uninstall the Application

You can uninstall Identity Recovery from the Recovery Application Server.

## Uninstall the application

**Step 1 –** Open **Add/Remove Programs** on the Recovery Application Server and select
**Netwrix Identity Recovery**.

**Step 2 –** Click **Uninstall**. If you open the setup program's **Modify Setup** window instead,
click **Uninstall** there.

**Step 3 –** Follow the prompts to complete the uninstall.

The uninstall stops and removes the **Netwrix Recovery Server** and **Netwrix Recovery Web Console**
services.

## What the uninstall keeps

The uninstall doesn't delete the Identity Recovery SQL Server database. Don't delete the database if you
plan to reinstall Identity Recovery and keep your data.

The Netwrix Recovery Server Backup Agent on a domain controller and the RSAT Extension on a remote machine
are separate installations. Remove them separately on each machine where you installed them.
