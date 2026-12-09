---
title: "AnyID Connectors Solution"
description: "Use Enterprise Auditor AnyID Connectors to pull identities from CSV, EpicClarity, Paycom, and Salesforce and find where subject data is stored."
sidebar_position: 60
---

# AnyID Connectors Solution

The AnyID Connectors Solution lets you quickly find where data for identities are stored,
reducing the response time to Data Subject Access Requests (DSARs). Integration with third party
repositories lets you perform exact data matching for profiles such as employees, customers,
students, or patients across any data repository.

Data Privacy Engine works in conjunction with Enterprise Auditor Sensitive Data Discovery scans to
create an efficient, secure IdentityIndex™ that privacy, security, and legal professionals can
use to map the location of subject information. Through a series of
preconfigured Identity Connectors, you can extract identity-related attributes about customers
and other potential subjects from verified systems of record like Salesforce, Epic, Peoplesoft, and
Paycom, as well as homegrown or alternative platforms.

Through the creation of a Subject Profile for each individual, Enterprise Auditor’s broad-reaching
Sensitive Data Discovery engine accurately identifies the specific location of a subject’s data
across virtually any cloud or on-premises data repository. With this context, organizations
can perform Data Subject Access Requests (DSARs), prioritize where Privacy by Design
principles are needed most, and confirm when breach attempts and
activities involve consumer, patient, resident, and other subject data.

## Supported Platforms

- CSV
- EpicClarity
- Paycom
- Salesforce

## Location

The AnyID Connectors Solution requires a special Enterprise Auditor license. It can be installed
from the Instant Job Wizard. See the
[Instant Job Wizard](/docs/accessanalyzer/11.6/admin/jobs/instantjobs/overview.md)
topic for additional information.

![AnyID Connectors Solution in the Jobs Tree](/images/accessanalyzer/11.6/solutions/anyid/jobstree.webp)

Once installed into the Jobs tree, navigate to the solution: **Jobs** > **AnyID Connectors**.

## Jobs

The AnyID Connectors Solution provides a series of preconfigured jobs which allow end-users to
integrate with third-party systems of record such as Paycom or Salesforce, to extract a list of
potential data subjects along with relevant bits of PII such as Social Security Number, Address, or
Phone Number.

The jobs within this group create and add to the secure IdentityIndex™, which contains
identity-related attributes about potential subjects. Enterprise Auditor’s Sensitive Data
Discovery engine then uses this index to perform exact data matching against virtually any
cloud or on-premises data repository.

![AnyID Connectors Solution Overview page](/images/accessanalyzer/11.6/solutions/anyid/overviewpage.webp)

The jobs in the AnyID Connectors Solution are:

- [AnyID_CSV Job](/docs/accessanalyzer/11.6/solutions/anyid/anyid_csv.md)
  – Imports a list of identities and attributes from a CSV file. Use this when a native integration
  may not be available, or an export is the best option.
- [AnyID_EpicClarity Job](/docs/accessanalyzer/11.6/solutions/anyid/anyid_epicclarity.md)
  – Collects patient information from Epic including MRNs, SSNs, Subscriber IDs, and Account IDs. An
  account with read access to the underlying Clarity Oracle database is required to run
  queries.
- [AnyID_Paycom Job](/docs/accessanalyzer/11.6/solutions/anyid/anyid_paycom.md)
  – Pulls employee information from Paycom including Name, Address, Date of Birth, and SSN. Contact
  your Paycom administrator to generate the CSV export required for this job.
- [AnyID_Salesforce Job](/docs/accessanalyzer/11.6/solutions/anyid/anyid_salesforce.md)
  – Collects Salesforce Contact details including Phone, Address, Email, and Date of birth. This job
  requires API access to Salesforce to collect this information.

:::note
See the individual job topics for information on recommended configurations.

:::
