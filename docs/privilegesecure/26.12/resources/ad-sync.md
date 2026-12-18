---
title: "How Active Directory synchronization works"
description: "Find out what Privilege Secure reads during Active Directory synchronization, how it finds group members, and how delta sync shortens later runs."
sidebar_position: 60
---

# How Active Directory synchronization works

Synchronization copies users, groups, group memberships, and computers from an Active Directory domain into Netwrix Privilege Secure for Access Management (Privilege Secure). Privilege Secure uses the copied data to find who can sign in, which groups grant roles, and which computers you can onboard as resources.

You add a domain and set its synchronization schedule on the domain's details page. See [Active Directory domains](/docs/privilegesecure/26.12/resources/domains.md).

## What synchronization reads

Each run reads these objects from the domain:

- Users
- Groups
- Group memberships
- Computers

Privilege Secure doesn't write to your directory during synchronization.

## Full and delta synchronization

The first synchronization for a domain is a full synchronization. It reads every object.

Later synchronizations are delta synchronizations. They read only the objects that changed since the last successful run, so they finish faster on large domains.

- Delta synchronization is part of release 26.07.3. Earlier 26.07 releases, including 26.07.1, read every object on each run.
- A run that finishes with errors doesn't move the starting point forward. The next run starts again from the last successful point, so no change is skipped.

The **Sync** button on the domain's details page runs a normal synchronization. The button's menu holds **Full Sync**. **Full Sync** clears the stored starting point for the domain, so the run reads every object again instead of only the changes.

## Which domain controller Privilege Secure reads from

Synchronization reads from the primary domain controller (PDC) emulator for the domain. If Privilege Secure can't identify the PDC emulator, it reads from the domain controller it connected to.

Reading from one domain controller keeps results consistent, because replication delay between domain controllers can't hide a recent change.

## How group members are found

Each synchronization reads the membership of every group that changed since the last successful run. A full synchronization reads the membership of every group. Privilege Secure also reads the membership of the Domain Admins and Enterprise Admins groups on every run, even when they didn't change.

Privilege Secure resolves nested group membership down to 10 levels. It doesn't resolve nesting beyond that.

On the next synchronization, Privilege Secure finds the members of each group that you add on the Users & Groups page. The roles you assign to the group then apply to its members.

:::note
A large group with deep nesting can make the "Processing group members" step take a long time. If a run seems stuck at that step, check the **History** tab on the domain for progress entries such as `Synchronized <n> group member relationships`.
:::

## Groups with the same name in different domains

Privilege Secure supports groups that share a pre-Windows 2000 name (sAMAccountName) in different domains.

## Schedule and run synchronization

| Task | Where |
| --- | --- |
| Set how often a domain synchronizes | **Frequency** on the domain's details page: **Never**, **Hourly**, **Daily**, or **Weekly** |
| Run a synchronization now | **Sync** on the domain's details page |
| See the results of each run | The domain's **History** tab |
| See errors from a run | The domain's **Sync Errors** tab |
| See the scheduled task | **Configuration** > **Scheduled Tasks**. See [Scheduled tasks](/docs/privilegesecure/26.12/admin/service-nodes/scheduled-tasks.md). |

After a synchronization completes, Privilege Secure updates the resource groups that map to an OU, a CN, or a group in the domain. See [Resource groups](/docs/privilegesecure/26.12/resources/resource-groups.md#map-a-group-to-an-active-directory-group).

On a SQL Server database, synchronization skips an object whose distinguished name is longer than 850 characters. See [Objects with a long distinguished name are missing after a sync on SQL Server](/docs/privilegesecure/26.12/troubleshooting/ad-sync-and-scans.md#objects-with-a-long-distinguished-name-are-missing-after-a-sync-on-sql-server).

If a synchronization is slow or fails, see [Active Directory sync and scan problems](/docs/privilegesecure/26.12/troubleshooting/ad-sync-and-scans.md).

For example, to synchronize a domain every night, set **Frequency** to **Daily** and **At** to 2:00 AM, and then select **Save**.

## Get the expected object counts with the API

A script that tracks a synchronization through the REST API can compare its progress against the number of objects that Privilege Secure already stores for the domain. Use this endpoint for those expected totals:

```text
GET https://<nps-server>:6500/api/v1/DomainSync/stats/domain/<domain-configuration-id>/expected
```

To find the domain configuration ID, open the details page of the domain. The ID is the last part of the address, after `/resources/domains/`.

The caller needs the Administrator role. The response holds four counts for the domain:

| Field | Count |
| --- | --- |
| `groups` | Active Directory groups |
| `users` | Active Directory users |
| `computers` | Active Directory computers |
| `members` | Group membership relationships |

For example:

```json
{
  "groups": 1250,
  "users": 8400,
  "computers": 2100,
  "members": 36000
}
```

The counts are what the last synchronization stored. They're all `0` for a domain that has never synchronized. While a synchronization processes objects, the endpoint keeps returning the counts from before it started. Otherwise, it can return counts up to 30 seconds old.

The API reference for this release is generated from the 26.07.3 specification and doesn't list this endpoint. For the base URL and how to get a token, see [REST API overview](/docs/privilegesecure/26.12/api/overview.md) and [Authenticate to the API](/docs/privilegesecure/26.12/api/authentication.md).
