---
title: "AWS: Login Roles"
description: "Add AWS login roles, import them from a CSV file, and set the maximum session duration so Enterprise Auditor can scan AWS accounts."
sidebar_position: 20
---

# AWS: Login Roles

Use the Login Roles page to add the previously created AWS Roles. It is a wizard page for
the categories of:

- Collect Org data
- Collect IAM data
- Collect S3

![AWS Query Login Roles](/images/accessanalyzer/11.6/admin/datacollector/aws/loginroles.webp)

Add the login roles that will allow Enterprise Auditor to scan the AWS accounts. See the
[Configure AWS for Scans](/docs/accessanalyzer/11.6/requirements/aws/configurescans.md)
topic for additional information. The page has the following options:

- Import From File – Browse to the location of a CSV file from which to import the roles
- Role Name – Enter the name of the role
- Add – Add the role from the Role Name textbox to the list
- Remove – Remove the selected role from the list
- Clear – Remove all roles from the list
- Max Session Duration (hours) – Specify the maximum time the account can be logged in for. This
  value shouldn't exceed the SessionDuration configured for the role in AWS. The default value is 1
  and the maximum value is 12.
