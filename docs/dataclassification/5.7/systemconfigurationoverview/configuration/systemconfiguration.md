---
title: "System Configuration Settings"
description: "Configure Netwrix Data Classification system settings, including AD Domains Excluded, Attachments Excluded, No Index, Proxy Server, and Suspend Services."
sidebar_position: 50
---

# System Configuration Settings

This section contains information on additional configuration settings specific to different source
types.

- AD Domains Excluded
- Attachments Excluded
- No Index
- Proxy Server
- Suspend Services (Scheduler)

[](#)AD Domains Excluded

The AD Domains Excluded list is used to disable Active Directory expansion for certain domain names.
This is useful in a multi-Domain forest, where the Netwrix Data Classification server doesn't have
access to all domains within the forest.

![configaddomainsexcluded](/images/dataclassification/5.7/configuration/configaddomainsexcluded.webp)

**Attachments Excluded**

When indexing files that potentially contain attachments (SharePoint List Items), the Attachments Excluded list defines the file locations to ignore. You can view and modify the definitions in
this list via the Attachments Excluded form:

![configattachementsexcluded](/images/dataclassification/5.7/configuration/configattachementsexcluded.webp)

Any file with a path that matches one of these patterns will be ignored. Wildcards may be used
anywhere in the pattern definition, with:

- The asterisk character (\*) matching any sequence of characters
- The question mark character (?) matching any single character

**No Index**

Sometimes an application may want to remove selected documents from all search results. This may be
implemented by specifying No Index entries.

![confignoindex](/images/dataclassification/5.7/configuration/confignoindex.webp)

Any number of URLs (or Filenames) may be entered and none of these will ever appear in search
results. Wildcards may be used anywhere in the pattern definition, with:

- The asterisk character (\*) matching any sequence of characters
- The Question mark character (?) matching any single character

**Proxy Server**

The Proxy Server form may be used to define a proxy server to be used when crawling websites, the
proxy server isn't used for SharePoint crawling.

![configproxyserver](/images/dataclassification/5.7/configuration/configproxyserver.webp)

Set Bypass Local to Yes to bypass the proxy server for local addresses (localhost etc).

Any other exclusions that shouldn't go through the proxy server should be defined in the Exceptions
list.

**Suspend Services (Scheduler)**

All Netwrix Data Classification services run as Windows services. They are responsible for building
the search index and classifying documents against the registered taxonomies.

It can be useful to suspend these services from running so that they don't impact query performance
during the peak hours of the working day. Sometimes it may be useful to suspend these services for
some lower priority sources but have them continue to process higher priority sources.

![configsuspendservices](/images/dataclassification/5.7/configuration/configsuspendservices.webp)

Service suspensions can be configured in the following ways:

- Source—Which source types the suspension is in place for: all source types, specific source types
  (SharePoint, Web etc) or specifically against Re-Indexing operations.
- Service—Which services are affected by the suspension: All Services, or, a choice of: NDC
  Collector, NDC Indexer, NDC Classifier.
- Day/Times—Allows the configuration of which days and times the suspension will be in place.
