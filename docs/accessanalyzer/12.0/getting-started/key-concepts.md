---
title: "Key Concepts"
description: "Learn the building blocks of Access Analyzer: data collectors, analysis modules, action modules, jobs, job groups, solutions, hosts, and reports."
sidebar_position: 2
---

# Key Concepts

Access Analyzer organizes its work into a small set of building blocks. The rest of the documentation assumes you know them.

## Data Collectors

Data collectors gather data from the systems and applications in your environment. They use a range of APIs and protocols, and most data comes from agentless scans and log collection. See the [Data Collectors](/docs/accessanalyzer/12.0/admin/datacollector/overview.md) topic for additional information.

## Analysis Modules

Analysis modules work on the collected data. They find unique data, detect changes in job results, and send notifications when a specified event occurs. See the [Analysis Modules](/docs/accessanalyzer/12.0/admin/analysis/overview.md) topic for additional information.

## Action Modules

Action modules change users, permissions, files, and objects in your environment. Most action modules require a special Access Analyzer license. See the [Action Modules](/docs/accessanalyzer/12.0/admin/action/overview.md) topic for additional information.

## Reports

Jobs publish reports, and you view them in the Access Analyzer Console or the Web Console. See the [Reporting](/docs/accessanalyzer/12.0/admin/report/overview.md) topic for additional information.

## Jobs and Job Groups

A job is the fundamental unit of Access Analyzer. Jobs run all data collection queries, analysis tasks, notification tasks, action tasks, and report generation. A job group holds jobs that work together and controls the order they run in. Job groups run data collection jobs before analysis and reporting jobs. See the [Jobs Tree](/docs/accessanalyzer/12.0/admin/jobs/overview.md) topic for additional information.

## Solutions

A solution is a pre-configured job group for auditing a specific type of environment, such as Active Directory, file systems, or databases. A few solutions are core components available to all users. Most solutions require a license. You install solutions with the Instant Job Wizard. See the [Solutions](/docs/accessanalyzer/12.0/solutions/overview.md) and [Instant Job Wizard](/docs/accessanalyzer/12.0/admin/jobs/instantjobs/overview.md) topics for additional information.

## Hosts and Host Lists

Hosts are the machines that data collection targets. Access Analyzer discovers hosts or you add them manually, then groups them into host lists that you assign to job groups or jobs. See the [Host Management](/docs/accessanalyzer/12.0/admin/hostmanagement/overview.md) topic for additional information.

## Global Settings and Inheritance

Global settings affect how every job runs. Jobs inherit them through the Jobs tree unless you break inheritance at the job group or job level. See the [Global Settings](/docs/accessanalyzer/12.0/configuration/overview.md) topic for additional information.
