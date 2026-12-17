---
title: "4.Configuration Job Group"
description: "Check Oracle instance configuration settings in Access Analyzer, including database links, tablespace sizes, and remote OS authentication."
sidebar_position: 60
---

# 4.Configuration Job Group

The SQL > 4.Configuration Job Group Is designed to provide insight into potential vulnerabilities
related to Oracle Database Instance configuration settings.

![Configuration Job Group - Oracle](/images/accessanalyzer/11.6/solutions/databases/oracle/configuration/configoverview.webp)

The jobs in the 4.Configuration Job Group are:

- [Oracle_DatabaseLinks Job](/docs/accessanalyzer/11.6/solutions/databases/oracle/configuration/oracle_databaselinks.md)
  – Contains a report that provides information on Database Links where the listed Oracle Server
  can execute remote commands
- [Oracle_DatabaseSizing Job](/docs/accessanalyzer/11.6/solutions/databases/oracle/configuration/oracle_databasesizing.md)
  – Provides details on tablespace file sizes and overall tablespace sizes
- [Oracle_DataDictionaryProtection Job](/docs/accessanalyzer/11.6/solutions/databases/oracle/configuration/oracle_datadictionaryprotection.md)
  – This job is designed to identify if the Oracle data dictionary views are accessible by all the
  schemas or not. Oracle best practice recommendations are to restrict access to data dictionary
  views by default and grant explicit system privilege to access the dictionary views when needed.
- [Oracle_InstanceNameIssues Job](/docs/accessanalyzer/11.6/solutions/databases/oracle/configuration/oracle_instancenameissues.md)
  – This job is designed to find out if the names used for the Oracle database instances conform to
  Oracle recommended best practices. The job also checks to see if the Oracle SID conforms to DISA
  STIG V-61413 – Oracle instance name or SID shouldn't contain Oracle version numbers.
- [Oracle_RemoteOSAuthentication Job](/docs/accessanalyzer/11.6/solutions/databases/oracle/configuration/oracle_remoteosauthentication.md)
  – This job is designed to find out if remote OS authentication is enabled for the targeted Oracle
  database servers
