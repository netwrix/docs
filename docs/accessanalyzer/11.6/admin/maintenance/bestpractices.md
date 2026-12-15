---
title: "Best Practices"
description: "Learn what to do and avoid in Enterprise Auditor, such as scoping queries, using service accounts, and what details to give support."
sidebar_position: 50
---

# Best Practices

With any new product, a few pointers can help you get started effectively. Here are some tips to
help you become an effective user of Enterprise Auditor quickly.

## Do

The following is a list of best practices to use for Enterprise Auditor:

- Read all Job and Job Group descriptions and instructions before running any solution
- Scope all collection queries to target just the objects, locations, or hosts you want to
  collect information from
- Run new solutions against a single host or subset of data before running against all to ensure
  proper operation, configuration, and output of each job
- Use service accounts (if possible) containing the proper permissions to access the
  information you want to audit rather than personal user accounts (this will reduce “access denied”
  warnings due to insufficient privileges)
- Set a username and password for any scheduled task
- Ensure the account Enterprise Auditor is running as has proper SQL permissions (refer to the
  Enterprise Auditor System Requirements & Installation Notes document for details)
- Set a connection profile inside the Job “properties” menu for any job that runs using the Exchange
  Metrics data collector
- Check the “Messages” table within any Job’s “Results” node if reports don't generate or
  collection doesn’t appear to be working properly
- Configure history settings at the Job level (as opposed to at the Global or Job Group level) to
  avoid unnecessary storage consumption within SQL
- Contact Netwrix Support with ANY questions you have

## Don't

The following is a list of practices to avoid for Enterprise Auditor.

- Don't change Job or Job Group names within the Job Tree
- Don't attempt to run an entire Solution Set without configuring your scoping options first
- Don't confuse WARNINGS for errors in data collection. Warnings are purely informational
- Don't change the name of your Enterprise Auditor database
- Don't edit a job’s configuration or open any query or analysis rule while that job is running
- Don't use the Fully Qualified Domain Name of a host when manually entering hosts to run queries
  against; instead, use the Common Name
- Don't enable “Debug” logging unless needed for additional troubleshooting
- Don't change the database Enterprise Auditor writes to at the global level; instead, change the
  database at the job level if desired

### Contact Support

When the checklist items don't resolve the issue, contact support with as much applicable
information as possible from the following information. A hot fix may already exist for
the product.

**What is the version of the Access Analyzer application?**   
Within the Console, navigate to Help > About. The Version number is the build number
 
**What is the version of the Solution Set (if applicable)?**  
Within the File System go to %sainstalldir%DC > Find Data Collector DLL > Right-click and go to Properties > Details > File Version 

**What is the version of the Data Collector that has the issue**  
Within the File System go to %sainstalldir%DC > Find Data Collector DLL > Right-click and go to Properties > Details > File Version

**What is the version of Analysis Module that has the issue?**  
Within the File System go to %sainstalldir%PrivateAssemblies > Find Analysis Module DLL > Right-click and go to Properties > Details > File Version

**What is the version of Action Module that has the issue?**  
Within the File System go to %sainstalldir%Actions > Find Action Module DLL > Right-click and go to Properties > Details > File Version

**What is the Operating System and Version of the Access Analyzer Console server?**  
For example: Windows Server 2012 R2 Standard, Server 2016 R2 

**What is the Operating System and Version of the Target Host?**   
For example: Windows Server 2012 R2 Standard, Server 2016 R2 

**What is the Application Version (if applicable) i.e. Exchange, SharePoint, etc**  

**Did it ever work? Has anything changed?**  
For example” OS Updates, Console Updates, Permission Changes, etc.  

**Use the Export function within Access Analyzer to send the job or job group, which includes the Job log and SA_Debug log to the support engineer working the case**  
See the Export Job to Zip Archive Window section for additional instruction.

**Are there any errors in the Messages Table?**  
Jobs > [Solution] > [Job Group and/or Job] > Status > Messages table

**Are there any messages in the ConnectStatus Table?**  
Jobs > [Solution] > [Job Group and/or Job] > Status > ConnectStatus table 
