---
title: "CleanDatabaseJob"
description: "Learn how to use CleanDatabaseJob in Identity Manager to create a job that cleans old tasks and job instances in the InProgress state, with an XML example."
sidebar_position: 10
---

# CleanDatabaseJob

Creates the job to clean old tasks and jobs instances with state InProgress

## Examples

```

**<CleanDatabaseJob />**

```

## Generated XML

Our example generates the following configuration:

```

<Job Identifier="CleanDatabase" DisplayName_L1="Clean Database">  <CleanDataBase Identifier="CleanDatabase_CleanDataBase" DisplayName_L1="Clean Database" DisplayName_L2="Nettoyage de la base de donn�es" Level="0" /></Job>

```
