---
title: "Exchange2K: MAPI Settings"
description: "Enter MAPI settings that connect Enterprise Auditor to target Exchange servers, including a mailbox and client access server, and test the connection."
sidebar_position: 40
---

# Exchange2K: MAPI Settings

Use the MAPI Settings page to enter configurations to connect to target Exchange servers. By
default, Enterprise Auditor connects to Exchange using System Attendant. For Exchange 2010 and 2013,
enter a mailbox and a client access server to make a MAPI connection. You only need to configure
these settings if you haven't already configured them at the Global Settings level. It is a wizard
page for the categories of:

- Exchange Organization > Users
- Mailbox Stores
- Public Folders
- OrphanedMailboxes
- OrphanedPublicFolders

![Exchange 2K+ Data Collector Wizard MAPI Settings page](/images/accessanalyzer/11.6/admin/datacollector/exchange2k/mapisettings.webp)

Configure the Connection Setting by selecting from the following:

- Use Global settings:
- System Attendant (2003 & 2007)
- Use the mailbox associated with the Windows account that Enterprise Auditor is run with
- Exchange Mailbox (2010 and newer)
- Client Access Server

Enter a server to Test Connection Setting:

- Exchange Server – Enter the Exchange Mailbox Server to use to test the connection setting to make
  sure that there is access to the server entered
- Test connection setting – Click to test the connection to the Exchange server

The box at the bottom of the page displays information regarding the test connection in progress.
