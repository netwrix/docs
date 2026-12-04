---
title: "How It Works"
description: "Learn how Netwrix Data Classification works, from the Collector, Indexer, and Classifier services to the QueryServer, NDC SQL Database, and NDC Index Database."
sidebar_position: 20
---

# How It Works

1. The user enters data sources using the administrative web console.
2. The configured data sources are added in the NDC SQL database.
3. The NDC Collector service crawls data files in each data source, converts documents into plain
   text and populates file metadata in the NDC SQL database.
4. The NDC Indexer service builds and maintains a full-text search index (NDC Index) based on the
   content and metadata of the collected files.
5. The NDC Classifier service performs data classification by matching collected files against
   installed taxonomies (e.g., Netwrix compliance taxonomies).
6. If Data Tagging is enabled, the assigned classification labels are written to the custom metadata
   columns for supported document types.
7. If Remediation Workflows are enabled, the configured workflows are run on documents that meet the
   workflow conditions.

## QueryServer

All interaction between the application and Netwrix Data Classification is via the QueryServer and
consists of high-level XML transactions over a Web Services interface.

The primary purpose of the QueryServer is to satisfy retrieval requests from the proprietary
probabilistic index (aka NDC Index Database). However, the QueryServer also handles all indexing
requests and stores these in the SQL Database for processing by the conceptCollector and Indexer.

## NDC Collector

The NDC Collector is responsible for importing new documents into the system.

In addition to collecting documents the NDC Collector also performs the following:

- conversion of documents to text format
- automatic language detection

The NDC Collector manages the queue of documents to be indexed, and outputs its results, via the SQL
database.

The NDC Collector is implemented as a Microsoft Windows Service.

## Indexer

The Indexer takes each new document collected by the conceptCollector and inserts the appropriate
information in the NDC Index Database.

This activity can proceed concurrently with retrieval activity. However, heavy-duty indexing activity can significantly impair retrieval performance. If ongoing indexing is very significant, run the conceptIndexer during quiet periods (perhaps overnight) or construct new information offline with a batch process that updates the live index periodically.

If the Indexer is to update the live index as a background task then it is vital that this process
runs on the same server where the NDC Index Database is located.

The Indexer is implemented as a Microsoft Windows Service.

## NDC SQL Database

The NDC SQL Database is used to manage the queue of documents being indexed. It may also be used by
the application to store any application-specific information independently from Netwrix Data
Classification.

The QueryServer will also retrieve selected information for the current hitlist from the SQL
Database such as: the document title, body text, etc. However, this information is always requested
using a primary key and so is very efficient. The hitlist itself is always constructed and ranked
using information contained in the proprietary conceptDatabase.

The current release of Netwrix Data Classification supports SQL Server 2008 R2 or later.

## NDC Index Database

The NDC Index Database contains the probabilistic index to all documents in the system. All files
use the extension “.cse” but will use the extension “.tmp” when merging changes into the index.

The NDC Index Database files should normally be located on the same server as the Netwrix Data
Classification server because the query and indexing processes can be disk intensive.

:::note
“text.cse” isn't supplied since it will be created automatically when the first documents
are collected.
:::

## Classifier

Classifier lets you classify documents after indexing. When this option is being used then an
application can map documents to any external classification system such as a corporate taxonomy or
user profiles.

Classification can be used as a method browsing the document collection or to filter ad hoc queries.

The Classifier is implemented as a Microsoft Windows Service.
