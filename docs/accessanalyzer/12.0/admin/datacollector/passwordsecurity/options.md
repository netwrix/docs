---
title: "PasswordSecurity: Options"
description: "Configure Access Analyzer scan options for SSL communication with Active Directory, historical password analysis, and cleartext password return."
sidebar_position: 20
---

# PasswordSecurity: Options

The Options page provides format options for returned data.

![Password Security Data Collection Wizard Scan options page](/images/accessanalyzer/12.0/admin/datacollector/passwordsecurity/options.webp)

The configurable scan options are:

- Encrypt communications with Active Directory (SSL) – Enables communication to the domain
  controller over SSL
- Analyze historical passwords – Scans historical passwords stored in Active
  Directory

    :::warning
    Enabling the following option returns clear text passwords and stores them in the
    Access Analyzer database for the following exceptions: **Clear Text Password**, **Potential
    Keytab Password**, and **Weak Password** (when leveraging a plaintext password dictionary).
    :::


- Return cleartext passwords when possible – Returns stored clear-text passwords to the Access
  Analyzer database
