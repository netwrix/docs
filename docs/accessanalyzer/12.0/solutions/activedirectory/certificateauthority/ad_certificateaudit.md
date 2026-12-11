---
title: "AD_CertificateAudit Job"
description: "Learn how the Access Analyzer AD_CertificateAudit job reports access rights to the Certificate Authority, including its analysis tasks, views, and report."
sidebar_position: 20
---

# AD_CertificateAudit Job

The AD_CertificateAudit job provides details on access rights to the Certificate Authority.

## Analysis Tasks for the AD_CertificateAudit Job

Navigate to the **Active Directory** > **7.Certificate Authority** > **AD_CertificateAudit** >
**Configure** node and select **Analysis** to view the analysis tasks.

:::warning
Don't modify or deselect the selected analysis tasks. The analysis tasks are
preconfigured for this job.
:::


![Analysis Tasks for the AD_CertificateAudit Job](/images/accessanalyzer/12.0/solutions/activedirectory/certificateauthority/certificateauditanalysis.webp)

The default analysis tasks are:

- Certificate Authorities – Summarizes the Certificate Authority configuration. Creates the
  SA_AD_CertificateAudit_Authorites view accessible under the job’s Results node.
- Certificate Authority Rights – Provides permissions on the Certificate Authority. Creates the
  SA_AD_CertificateAudit_CARights table accessible under the job’s Results node.

In addition to the tables and views created by the analysis tasks, the AD_CertificateAudit job
produces the following pre-configured report:

| Report                              | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Default Tags | Report Elements                                                                                                                                                                                                                                         |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Certificate Authority Configuration | This report helps identify Certificate Authority configuration risks associated with permissions applied on the Active Directory object level as well as other unintended configurations set on the Certificate Authority level. Additionally, limit the rights on a Certificate Authority to those needed to administer or manage it, and review the ManageCA and ManageCertificate rights for potential misconfiguration. | None         | This report is comprised of three elements: <ul><li>Stacked Bar Chart – Displays a summary of Certificate Authority permissions</li><li>Table – Provides details on Certificate Authorities</li><li>Table – Provides details on access rights</li></ul> |
