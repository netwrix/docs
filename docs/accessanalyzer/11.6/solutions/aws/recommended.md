---
title: "Recommended Configuration for the AWS Solution"
description: "Configure the AWS Solution in Enterprise Auditor: set the Connection Profile, schedule frequency, run order, and analysis parameters."
sidebar_position: 10
---

# Recommended Configuration for the AWS Solution

The AWS Solution is configured to inherit settings from the global Settings node. The Connection
Profile must be assigned before job execution. After it is assigned to the job group, it can be run
directly or scheduled.

**Dependencies**

For AWS IAM Auditing:

- AWS Permissions must be configured on the target databases.

    - See the
      [Configure AWS for Scans](/docs/accessanalyzer/11.6/requirements/aws/configurescans.md)
      topic for information on configuring Roles within AWS and obtaining an Access Key
    - See the
      [Target Amazon Web Service Requirements, Permissions, and Ports](/docs/accessanalyzer/11.6/requirements/aws/target.md)
      topic for additional information on permissions

For AWS S3 Sensitive Data Discovery Auditing:

- Sensitive Data Discovery Add-On installed on the Enterprise Auditor Console server

    - See the
      [Sensitive Data Discovery Add-On Installation](/docs/accessanalyzer/11.6/install/sensitivedatadiscovery/overview.md)
      topic for additional information

Some of the 0.Collection job group queries can be scoped to target specific S3 Objects. However, the
SA_AWS_Instances table must be populated before you scope the queries. Therefore, run the
AWS_S3Scan job manually before you scope the S3 queries.

**Target Host**

The AWS Data Collector identifies AWS instances via the created Roles and therefore doesn't require
a host list to be assigned. No target host is required (assign Local Host).

**Connection Profile**

The AWS Data Collector requires a specific set of permissions. The account used can be either a Web
Services (JWT) account or an Amazon Web Services account. After the account has been provisioned,
create a custom Connection Profile containing the credentials for the targeted environment. See the
[Amazon Web Services for User Credentials](/docs/accessanalyzer/11.6/admin/settings/connection/create/aws.md)
topic for additional information.

The Connection Profile is assigned under the **AWS** > **Settings** > **Connection** node. It is set
to **Use Default Profile**, as configured at the global Settings level. However, if this isn't the
Connection Profile with the necessary permissions for targeting the AWS instances, click the
**Select one of the following user defined profiles** option and select the appropriate Connection
Profile.

See the
[Connection](/docs/accessanalyzer/11.6/admin/settings/connection/overview.md)
topic for additional information on creating a Connection Profile.

**Access Token**

To create the Connection Profile, you need the **Access Key ID** and the **Secret Access Key**
that the Amazon Web Services application generated. See the
[Configure AWS for Scans](/docs/accessanalyzer/11.6/requirements/aws/configurescans.md)
topic for additional information.

**Schedule Frequency**

Schedule the AWS job group to run weekly or daily, depending on the amount of data in the
environment. If there are frequent AWS changes within the target environment, you can run it
more often. It is best to rerun it anytime AWS changes might have occurred.

**History Retention**

Not supported.

**Multi Console Support**

Not supported.

**Run Order**

The jobs in the 0.Collection job group must be run first and in order. The other job groups can be
run in any order, together or individually, after running the 0.Collection job group.

:::info
Run the solution at the top level.
:::


**Run at the Solution Level**

The jobs in the AWS job group should be run together and in order by running the entire solution,
instead of the individual jobs.

**Run at the Job Group Level**

For environments with a large amount of S3 data, it may be desirable to run the 3.AWS_S3Scan job and
the 4.AWS_S3SDDScan job less frequently than the other jobs in the 0.Collection job group.

**Query Configuration**

The following queries in the 0.Collection job group require the created AWS Roles to be added to the
Login Roles page:

- [1.AWS_OrgScan Job](/docs/accessanalyzer/11.6/solutions/aws/collection/1.aws_orgscan.md)
- [2.AWS_S3Scan Job](/docs/accessanalyzer/11.6/solutions/aws/collection/2.aws_s3scan.md)
- [3.AWS_IAMScan Job](/docs/accessanalyzer/11.6/solutions/aws/collection/3.aws_iamscan.md)

The following queries in the 0.Collection job group can be modified to limit the depth of the scan:

- [2.AWS_S3Scan Job](/docs/accessanalyzer/11.6/solutions/aws/collection/2.aws_s3scan.md)
- [4.AWS_S3SDDScan Job](/docs/accessanalyzer/11.6/solutions/aws/collection/4.aws_s3sddscan.md)

**Analysis Configuration**

This solution can be run with the default analysis configuration. However, the following parameters
can be modified:

- The `@STALETHRESHOLD` parameter determines the number of days after which content is considered
  stale. It is set to default of 60 days. The `@STALETHRESHOLD` parameter can be customized in the
  following analysis tasks:

    - **2. Users** > **AWS_StaleUsers** > **Stale Users** Analysis Task
    - **3.Groups** > **AWS_StaleGroups** > **Stale Groups Details** Analysis Task
    - **4.Roles** > **AWS_StaleRoles** > **Stale Roles Details** Analysis Task

**Workflow**

The following is the recommended workflow:

**Step 1 –** Configure and assign the Connection Profile.

**Step 2 –** Configure the Scan query to add the AWS Roles to the Login Roles page.

**Step 3 –** (Optional) Modify query configurations for the 0.Collection job group to limit the scan
depth.

**Step 4 –** (Optional) Modify analysis task parameters for the reporting jobs.

**Step 5 –** Schedule the AWS job group to run as desired.

**Step 6 –** Review the reports generated by the AWS job group.
