---
title: "What's New"
description: "See the new features in Netwrix Privilege Secure for Access Management 26.12 and find the full release notes on the Netwrix Community."
sidebar_position: 10
---

# What's New

Netwrix publishes new features, improvements, and fixes for Netwrix Privilege Secure for Access Management (Privilege Secure) with each release. This documentation describes release 26.12.

For the full list of changes, including fixes and known issues, read the release notes in the [Privilege Secure for Access Management news](https://community.netwrix.com/c/privilege-secure/news/134) on the Netwrix Community.

## New in 26.12

- **Group resources by Active Directory group.** View resources grouped by the Active Directory (AD) group they belong to, with an option to show only groups that contain resources.
- **Resource view.** See resources in a grid instead of activity cards. Search across all columns, and filter and sort each column. Each host appears in one row, even when it has both credential-release and resource-based activities.
- **Audit data retention and archiving.** Set how long Privilege Secure keeps audit data. A scheduled job archives older audit data, verifies the archive path, and then removes the data from the database. See [Data retention](/docs/privilegesecure/26.12/configuration/system-settings/data-retention.md).
- **New platforms based on an existing platform.** Create a platform from an existing permanent platform that you choose in the **Based On** list, including its command plans.
- **System information for Linux and Unix hosts.** The **System Information** tab now shows details for Linux and Unix hosts.
- **Remove the automatic enable and disable steps from an activity.** Remove or restore the steps that enable and disable an account, for example to stay within Microsoft Entra ID limits.
- **Session password options in the credentials view.** See each account's session password options: change on check-out, change on release, and the post-session action.
- **Renamed credential labels.** **Rotate** is now **Rotate PW Now**, **Verify** is now **Verify PW**, **View History** is now **PW History**, and **Password Reset Options** is now **Session PW Options**.
- **PostgreSQL 18.** The bundled database moves from PostgreSQL 16 to PostgreSQL 18, and the high availability (HA) manager supports it. The Setup Launcher migrates the database during the upgrade. See [Upgrade Privilege Secure](/docs/privilegesecure/26.12/install/upgrade.md).
- **Public OpenAPI specification.** The REST API has a published OpenAPI specification. See [REST API overview](/docs/privilegesecure/26.12/api/overview.md).
- **Expected object counts for domain sync.** An API endpoint returns the number of objects that a domain synchronization expects to process.
- **More keyboard layouts in Remote Access Gateway sessions.** RDP sessions through the Remote Access Gateway support keyboard layouts other than English (United States). See [Set the RDP keyboard layout](/docs/privilegesecure/26.12/remote-access-gateway/configuration/gateway-settings.md#set-the-rdp-keyboard-layout).
- **Color correction setting for remote sessions.** Turn the red and blue color correction for RDP sessions on or off. See [Correct the colors in RDP sessions](/docs/privilegesecure/26.12/remote-access-gateway/configuration/gateway-settings.md#correct-the-colors-in-rdp-sessions).
- **Faster Active Directory sync.** AD synchronization runs faster.
- **Localization improvements** in the translated console languages.

{/* TODO verify: link each feature to its page after the 26.12 pages for resource grouping, the resource view, platforms, activities, and credentials are final. */}
