---
title: "Select Processing Mode"
description: "Choose a processing (indexing) mode in the Data Classification wizard: No Index, Keyword, or Compound Term, and compare disk space and search support."
sidebar_position: 10
---

# Select Processing Mode

At this step of the wizard, select processing (indexing) mode for your environment.

![processing_modes](/images/dataclassification/5.7/install/initialconfiguration/processing_modes.webp)

For starter and evaluation purposes, select Keyword mode.

Review the short description below and select mode:

## No Index

In this mode, the core search index will be disabled, heavily reducing the disk space requirements
for the CSE files and improving overall document throughput for classification. Under this mode
Search isn't available and Browse functionality isn't subject to security trimming. Recommended
for data discovery, data security governance and compliance use cases.

## Keyword

In this mode the search index will be created; however, disk space required for the core search
index will be of medium size. Both **Browse** and **Search** by keyword are supported. Overall
throughput is capable of supporting large number of documents (> 1M). Recommended for compliance,
data discovery and classification rules tuning.

## Compound Term

In this mode you will get a fully featured index, supporting **Search** by compound term. Note
that data storage for compound term processing will require significantly more space, and overall throughput 
may decrease (compared to the Keyword mode). Recommended for knowledge management, data storage optimization, 
legal search, and other content services.

Proceed with configuring processing settings. See [Processing Settings](/docs/dataclassification/5.7/introduction/initialconfiguration/processingsettings.md) next.
