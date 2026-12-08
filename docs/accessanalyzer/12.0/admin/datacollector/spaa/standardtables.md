---
title: "Standard Reference Tables & Views for the SPAA Data Collector"
description: "Look up the standard reference tables and views the SPAA Data Collector writes in Access Analyzer, including structure, trustee, permission, and content tables."
sidebar_position: 10
---

# Standard Reference Tables & Views for the SPAA Data Collector

The SPAA Data Collector gathers essential SharePoint on-premises and SharePoint Online information
into standard reference tables. Unlike most of the other Access Analyzer data collectors, the SPAA
Data Collector writes data to these tables regardless of the job executing the query.

## SharePoint Access Auditing Tables & Views

This section groups the tables and their associated views by type.

**Structure Tables**

| Tables                  | Details                                                                                                                                                                                                                                             |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SA_SPAA_Hosts           | Contains the names and ID of all SharePoint hosts that Access Analyzer scanned for permissions.                                                                                                                                                           |
| SA_SPAA_Resources       | Contains information about all audited resources, which can be site collections, sites, libraries, lists, or folders. This provides information on the hierarchy relationship, as well as references to the name and rights applied to that folder. |
| SA_SPAA_Sharing         | Contains the view and edit links for anonymously shared resources, indicates if a resource is shared directly with trustees, and indicates whether a resource has a pending sharing request.                                                        |
| SA_SPAA_SharingUsers    | Contains information about the users to whom resources are shared with such as their email, login name, title, department, and describes whether the sharing grants is view only or edit permissions.                                               |
| SA_SPAA_SiteCollections | Contains a list of audited site collections and references the SA_SPAA_Resources and SA_SPAA_Trustees tables for the administrators of each site collection.                                                                              |
| SA_SPAA_WebApplications | Contains a list of web applications audited.                                                                                                                                                                                                        |
| SA_SPAA_WebAppURls      | Contains a list of URLs for each web application audited.                                                                                                                                                                                           |

**Trustee Tables**

| Tables                      | Details                                                                                                                                                                                                                             |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SA_SPAA_Trustees            | Contains information about any domain user, group, or security principal with assigned permissions. This table doesn't contain local user and groups, as none of the trustees in this table are specific to any one host. |
| SA_SPAA_TrusteeGroupMembers | Table contains information on SharePoint group membership.                                                                                                                                                                          |

**Access Calculation Tables**

| Tables                 | Details                                                                                                                                                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SA_SPAA_Permissions    | Contains information on the actual permissions granted to resources. Each entry summarizes the rights assigned to every trustee that would appear on the permissions of a SharePoint resource. |
| SA_SPAA_Roles          | Contains information about all of the roles on all of the site collections.                                                                                                                                   |
| SA_SPAA_RolesProxy     | Contains a mapping of role sets to individually assigned role definitions. A role set is a distinct set of roles that are applied to one or more resources.                                                   |
| SA_SPAA_WebAppPolicies | Contains summarized rights for every trustee in a web application policy. Each policy refers to a specific URL within that web application.                                                                   |

**Calculated Tables**

| Tables                 | Details                                                                                                                                                                                                                                     |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SA_SPAA_Exceptions     | Contains information about security issues and concerns. One built-in exception stored inside this table is the Open Resource exception, which identifies where resources are open to Everyone, Authenticated Users, or Domain Users. |
| SA_SPAA_ExceptionTypes | Contains summary information about exceptions. It details how many exceptions are found on each host scanned and breaks them down by exception type.                                                                                        |

**Content Tables**

| Tables                   | Details                                                                                                                                                                                                                                       |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SA_SPAA_DocumentMetaData | Contains all of the details about all of the files found on the audited SharePoint environment. It will list information like the file size, the number of versions of each file, the author editor of the file, and the editor of the file.  |
| SA_SPAA_ProbableOwners   | Contains information about the probable owners of the files stored within the audited SharePoint folders and lists. This table will tell what trustees own the most files and, therefore, may be the owners of the entire folder or the list. |
| SA_SPAA_TagProxies       | Contains a mapping of tag sets to individual tags. A tag set is a distinct collection of tags appearing together in one or more documents.                                                                                                    |
| SA_SPAA_Tags             | Contains the individual tags which were found in documents.                                                                                                                                                                                   |

 Views are the recommended way for Access Analyzer users to obtain the information gathered by the
SPAA Data Collector. They contain additional information for building queries. The following
is an explanation of the corresponding views created for some of the tables generated by the SPAA
Data Collector:

**Permission Views**

| Views                         | Details                                                                                                                                                                                                                                                                                                                                                       |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SA_SPAA_PermissionsView       | Provides any object permission, regardless of whether Access Analyzer made them directly to folders or inherited them. An object includes site, site collection, list, library, folder, and so on.                                                                                                                                                                   |
| SA_SPAA_DirectPermissionsView | Provides permissions directly applied to resources.                                                                                                                                                                                                                                                                                                  |
| SA_SPAA_EffectiveAccessView   | Provides information on every trustee with access to a resource and the trustee’s level of access. This will do complete group expansion, but also take into account security principals such as Authenticated Users. Also, this view will not just expand permissions; it will calculate access by making sure every user has access to the web application. |
| SA_SPAA_WebAppPoliciesView    | Provides details around the web application policies that are applied to the audited SharePoint environment. These policies allow or deny access to the entire web application for the specified trustees.                                                                                                                                                    |

**Resources Views**

| Views                                | Details                                                                                                                                                                                                 |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SA_SPAA_SiteCollectionsView          | Provides information about each site collection.                                                                                                                                                        |
| SA_SPAA_SiteCollectionsTraversalView | Provides information about resources and about navigation of these resources, such as their URL, the site collection they belong to, how deeply nested they are beneath the site collection, and so on. |

**Calculated Views**

| Views                  | Details                                                                                                                                                                                                                                                                                  |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SA_SPAA_ExceptionsView | Provides information on instances of exceptions that exist on the audited hosts. This view will contain a row for each exception type for each host. Exceptions are specific conditions that Access Analyzer flags as issues, such as folders with open access. |

**Additional Views**

| Views                         | Details                                                                                        |
| ----------------------------- | ---------------------------------------------------------------------------------------------- |
| SA_SPAA_LocalGroupMembersView | Provides information on the local groups present on each host and the members of those groups. |

**Legacy Views**

| Views                            | Details                                                                                                                                                                                                       |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SA_SPAA_PermissionScopeResources | Provides information on the actual permissions granted to resources. Each entry summarizes the rights assigned to every trustee that would appear on the permissions of a SharePoint resource. |

## SharePoint Activity Auditing Tables & Views

Resolving links each activity row to the matching resource or trustee from the SharePoint Access
scan data.

The tables and their associated views are:

**Activity Changes Tables (SPAC)**

| Tables                          | Details                                                                                                                                                      |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SA_SPAC_ActivityDates           | Contains a list of all dates of activities collected during scans.                                                                                           |
| SA_SPAC_ActivityEvents          | Contains all of the logged activity events. Each row holds the ResourceID and TrusteeID of the matching resource and trustee after the event is resolved.    |
| SA_SPAC_ActivityResources       | Contains the resources referenced by activity. Each row holds the ID of the matching resource in SA_SPAA_Resources after the resource is resolved.            |
| SA_SPAC_ActivitySiteCollections | Contains the site collections referenced by activity. Each row holds the ID of the matching resource in SA_SPAA_Resources after the site collection is resolved. |
| SA_SPAC_ActivitySources         | Contains a list of all sources of activity collected during scans.                                                                                           |
| SA_SPAC_ActivityTrustees        | Contains the trustees referenced by activity. Each row holds the ID of the matching trustee in SA_SPAA_Trustees after the trustee is resolved.                |
| SA_SPAC_ActivityWebApplications | Contains the web applications referenced by activity. Each row holds the ID of the matching resource in SA_SPAA_Resources after the web application is resolved. |
| SA_SPAC_EventNames              | Contains a list of SharePoint event names, their IDs, and a description of each event.                                                                       |
| SA_SPAC_GroupMembershipChanges  | Contains the group membership changes recorded in activity events. Each row holds the IDs of the matching group and member trustees in SA_SPAA_Trustees after they are resolved. |

The
[SP_ResolveActivity Job](/docs/accessanalyzer/12.0/admin/jobs/instantjobs/sp_resolveactivity.md)
fills in the resource and trustee IDs in the SA_SPAC_ActivityEvents, SA_SPAC_ActivityResources,
SA_SPAC_ActivitySiteCollections, SA_SPAC_ActivityTrustees, SA_SPAC_ActivityWebApplications, and
SA_SPAC_GroupMembershipChanges tables when it resolves the activity against the SharePoint Access
scan data. Rows imported after the job's last run have empty IDs until you run the job again.

Views are the recommended way for Access Analyzer users to obtain the information gathered by the
SPAA Data Collector. They contain additional information for building queries. The following
is an explanation of the corresponding views created for some of the tables generated by the SPAA
Data Collector:

**Activity Changes Views (SPAC)**

| Views                      | Details                                       |
| -------------------------- | --------------------------------------------- |
| SA_SPAC_ActivityEventsView | Provides detailed activity event information. |

## SharePoint Sensitive Data Discovery Auditing Tables & Views

The tables and their associated views are:

:::note
Access Analyzer excludes lists and libraries from Sensitive Data Discovery Auditing.
:::


**SPDLP Tables**

| Tables             | Details                                                                                                                                                                                                                             |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SA_SPDLP_Criteria  | Contains the sensitive data criteria selected for collection by the scan engine (data collector configuration).                                                                                                           |
| SA_SPDLP_Matches   | Contains rolled up aggregate counts of the sensitive data criteria matches found during the scan.                                                                                                                                   |
| SA_SPDLP_MatchHits | Contains the actual sensitive data within files that matched selected criteria. For example, if the credit card criteria is used, this table will contain the potential credit card numbers identified within each files with hits. |

Views are the recommended way for Access Analyzer users to obtain the information gathered by the
SPAA Data Collector. They contain additional information for building queries. The following
is an explanation of the corresponding views created for some of the tables generated by the SPAA
Data Collector:

**SPDLP Views**

| Views                  | Details                                                                                     |
| ---------------------- | ------------------------------------------------------------------------------------------- |
| SA_SPDLP_MatchesView   | Surfaces all relevant data about the files, its location, and the type of criteria found.   |
| SA_SPDLP_MatchHitsView | Surfaces all actual sensitive data discovered within files which matched selected criteria. |
