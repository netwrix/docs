---
title: "AD_AuthenticationProtocol Job"
description: "See which authentication protocols are in use and which services and computers may be affected if you disable NTLM in Access Analyzer."
sidebar_position: 10
---

# AD_AuthenticationProtocol Job

The AD_Authentication Job shows what protocols are being used to authenticate across the environment
and will help to identify what services and computers may be affected if you disable NTLM.

## Analysis Tasks for the AD_AuthenticationProtocol Job

Navigate to the **Active Directory** > **6.Activity** > **Operations** >
**AD_AuthenticationProtocol** > **Configure** node and select **Analysis** to view the analysis
tasks.

:::warning
Don't modify or deselect the selected analysis tasks. The analysis tasks are
preconfigured for this job.
:::


![Analysis Tasks for the AD_AuthenticationProtocol Job](/images/accessanalyzer/12.0/solutions/activedirectory/activity/operations/authenticationprotocolanalysis.webp)

The default analysis tasks are:

- Summarize Protocol Usage – Creates the SA_AD_AuthenticationProtocol_Summary table accessible under
  the job’s Results node
- Summarize Host Protocol Usage – Creates the SA_AD_AuthenticationProtocol_Hosts table accessible
  under the job’s Results node

In addition to the tables created by the analysis tasks, the AD_AuthenticationProtocol Job produces
the follow pre-configured reports:

| Report                   | Description                                                          | Default Tags                                               | Report Elements                                                                                                                                                |
| ------------------------ | -------------------------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Authentication Protocols | Track the prevalence of NTLM versus Kerberos within the environment. | CCPA GDPR SOX HIPPA PCI-DSS GLBA ITAR FERPA FISMA ISO27001 | This report is comprised of two elements: <ul><li>Pie – Displays authentication protocols</li><li>Table –  Displays authentication protocols summary</li></ul> |
