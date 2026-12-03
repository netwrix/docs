---
title: "NoSQL: Category"
description: "Review the Sensitive Data, MongoDB, and NoSQL query categories, and the Sensitive Data Discovery Add-on needed on the Enterprise Auditor Console."
sidebar_position: 20
---

# NoSQL: Category

The Category page in the NoSQL Data Collector Wizard lists the following query categories,
sub-divided by auditing focus:

![NoSQL Data Collector Wizard Category Page](/images/accessanalyzer/11.6/admin/datacollector/nosql/category.webp)

The query categories are:

- Sensitive Data

    - Sensitive Data Collection – Scan databases for sensitive data

        - The Sensitive Data category options require you to install the Sensitive Data Discovery
          Add-on on the Enterprise Auditor Console before the NoSQL Data Collector can collect
          sensitive data. See the
          [Sensitive Data Discovery Add-On Installation](/docs/accessanalyzer/11.6/install/sensitivedatadiscovery/overview.md)
          topic for additional information.

- MongoDB

    - Utilities

        - Remove Storage Tables — Removes the tables created for the MongoDB Data Collector

    - Database Sizing

        - Database Sizing — Determines MongoDB database size

- NoSQL

    - NoSQL Utilities

        - Remove NoSQL Storage Tables — Removes all connection-related and filter data for
          NoSQL databases
