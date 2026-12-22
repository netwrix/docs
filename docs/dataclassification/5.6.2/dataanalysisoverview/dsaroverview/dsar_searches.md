---
title: "Manage Search Requests"
description: "Learn how to filter search requests by status or owner, cancel pending searches, and use a previous search as a template in Data Classification."
sidebar_position: 40
---

# Manage Search Requests

The **Searches** interface may contain multiple requests. This section explains how to work with searches to address specific tasks.

**NOTE:** To manage the search requests, users require sufficient access rights that are assigned by
the **Super User** (DSAR Administrator). See
[DSAR Roles](/docs/dataclassification/5.6.2/dataanalysisoverview/dsaroverview/dsar_roles.md) for details on the
available roles, their rights and permissions.

## Customize View

You can filter your requests by status. Select one of the following under Display Status:

- Active – shows all requests with "_Processed_" status (default view).
- Completed – shows all completed requests. Review the
  [View Search Query Results](/docs/dataclassification/5.6.2/dataanalysisoverview/dsaroverview/dsar_view_search_results.md)
  section to learn how to complete your request.
- Canceled – shows all canceled requests. [See Cancel Search for more information.](#cancel-search)
- All – shows all search requests.

In addition to status, a DSAR Manager can filter search requests by owner. Select one of the
following under Owner:

- All – shows search requests submitted by anyone.
- Me – shows all requests submitted by current user.

In addition to filtering capabilities, you can sort search request by any column, e.g., _Percentage
Complete_, _Updated Date_, etc.

## Cancel Search

If a search request is pending, you can cancel it — this prevents the system from using the search terms when it runs.

To cancel a search request, do the following:

1. In administrative web console, navigate to Data Analysis → DSAR.
2. Locate the Searches tab.
3. Select queued search and click Cancel on the right.

## Template Search

You can use previous searches as a template i.e., clone the parameters of a previous search in order
to minimize the time required to initiate a similar (or identical) search.

To template search request, do the following:

1. In administrative web console, navigate to Data Analysis→DSAR.
2. Locate the Searches tab.
3. Select search and click Template on the right.

A new search window will appear, pre-populated with the same criteria.
