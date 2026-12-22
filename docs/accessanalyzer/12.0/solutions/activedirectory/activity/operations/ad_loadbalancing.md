---
title: "AD_LoadBalancing Job"
description: "Use the Access Analyzer AD_LoadBalancing Job to see what percent of LDAP, Replication, Authentication, and Changes traffic each domain controller handles."
sidebar_position: 40
---

# AD_LoadBalancing Job

The AD_LoadBalancing Job analyzes each domain controller's traffic to show what percent of all LDAP,
Replication, Authentication, and Changes traffic that particular machine handles. This helps you
identify domain controllers that are overused relative to others in the domain, or unused domain
controllers that you can decommission.

## Analysis Task for the AD_LoadBalancing Job

Navigate to the **Active Directory** > **6.Activity** > **Operations** > **AD_LoadBalancing** >
**Configure** node and select **Analysis** to view the analysis tasks.

:::warning
Don't modify or deselect the selected analysis tasks. The analysis tasks are
preconfigured for this job.
:::


![Analysis Task for the AD_LoadBalancing Job](/images/accessanalyzer/12.0/solutions/activedirectory/activity/operations/loadbalancinganalysis.webp)

The default analysis task is:

- Domain Controller Traffic – Creates the SA_AD_LoadBalancing_DomainControllers table accessible
  under the job’s Results node

In addition to the tables created by the analysis tasks, the AD_LoadBalancing Job produces the
follow pre-configured reports:

| Report             | Description                                                                                                                                 | Default Tags                                               | Report Elements                                                                                                                                                                                                                        |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Domain Controllers | This report identifies the distribution of change events and authentication events between domain controllers in the monitored environment. | CCPA GDPR SOX HIPPA PCI-DSS GLBA ITAR FERPA FISMA ISO27001 | This report is comprised of three elements: <ul><li>Bar Chart – Displays top DCs by authentication traffic</li><li>Bar Chart – Displays top DCs by change traffic</li><li>Table – Displays domain controller traffic details</li></ul> |
