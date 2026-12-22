---
title: "8.Domains Job Group"
description: "Use the Access Analyzer 8.Domains job group to report on Active Directory permissions on domain objects, certificate templates, and certificate vulnerabilities."
sidebar_position: 100
---

# 8.Domains Job Group

The 8.Domains job group reports on all Active Directory permissions applied to domain objects within
the targeted domains.

![8.Domains Job Group in the Jobs Tree](/images/accessanalyzer/12.0/solutions/activedirectorypermissionsanalyzer/domains/jobstree.webp)

The jobs in the 8.Domains job group are:

- [AD_CertificateAuthorityRights Job](/docs/accessanalyzer/12.0/solutions/activedirectorypermissionsanalyzer/domains/ad_certificateauthorityrights.md) – Provides details on
  certificate enrollment permissions, specifically risky permissions where users have write or
  higher access
- [AD_CertificateTemplates Job](/docs/accessanalyzer/12.0/solutions/activedirectorypermissionsanalyzer/domains/ad_certificatetemplates.md) – Provides details on certificate
  template settings
- [AD_CertificateVulnerabilities Job](/docs/accessanalyzer/12.0/solutions/activedirectorypermissionsanalyzer/domains/ad_certificatevulnerabilities.md) – Highlights vulnerabilities
  in the configuration and permission of the Certificate Authority, certificate templates, and
  Active Directory
- [AD_DomainPermissions Job](/docs/accessanalyzer/12.0/solutions/activedirectorypermissionsanalyzer/domains/ad_domainpermissions.md) – Reports on all Active Directory permissions
  applied to domain objects within the targeted domains
- [AD_DomainReplication Job](/docs/accessanalyzer/12.0/solutions/activedirectorypermissionsanalyzer/domains/ad_domainreplication.md) – Highlights all Active Directory permissions
  applied to domain objects within the targeted domains
