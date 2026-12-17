---
title: "Access policies"
description: "Find out how a Privilege Secure access policy combines users, activities, a connection profile, and resources or credentials for just-in-time access."
sidebar_position: 10
---

# Access policies

An access policy grants users just-in-time access. It defines who can run which activities on which resources, or who can check out which credentials and files, and under which session rules. Users can't start a session unless an access policy allows it.

Each access policy combines four things:

- **Who:** users, groups, collections, application users, and local users.
- **What:** activities and activity groups. See [Activities](/docs/privilegesecure/26.12/configuration/activities/activities.md).
- **Where:** resources and resource groups for a resource-based policy, or credentials and files for a credential-based policy.
- **How:** one connection profile, which sets the session rules. See [Connection profiles](/docs/privilegesecure/26.12/configuration/access-policies/connection-profiles.md).

## Policy types

Every access policy has one of two types.

| Type | Use it to | Page |
| --- | --- | --- |
| **Resource Based** | Let users run activities on remote devices such as computers, databases, and network equipment. | [Create a resource-based access policy](/docs/privilegesecure/26.12/configuration/access-policies/resource-based-policy.md) |
| **Credential Based** | Let users check out managed credentials, and credentials and files in a Privilege Secure secret vault. | [Create a credential-based access policy](/docs/privilegesecure/26.12/configuration/access-policies/credential-based-policy.md) |

## Access Policy menu

In the console, the left navigation has an **Access Policy** item. It expands to these pages:

- **Connection Profiles**. See [Connection profiles](/docs/privilegesecure/26.12/configuration/access-policies/connection-profiles.md).
- **Activity Token Complexity**. See [Activity token complexity](/docs/privilegesecure/26.12/configuration/access-policies/activity-token-complexity.md).
- **Command Restriction**. See [Restrict SSH commands](/docs/privilegesecure/26.12/configuration/access-policies/command-restrictions.md).

Select **Access Policy** to open the policy list.

## Policy list

The page uses a list on the left and the selected policy on the right. The list has these controls:

- **Search Policies...** filters the list by name.
- The plus (**+**) button creates a policy.
- The copy icon clones a policy. It appears when you point to a row.
- The trash icon deletes a policy after you confirm. It appears when you point to a row.

The console selects the first policy in the list when you open the page.

The selected policy shows its **Name**, **Description**, **Type**, and **Connection Profile**. The **Connection Profile** field is required. The round arrow next to it opens the selected connection profile. **Save** and **Cancel** appear when you change a field.

The tabs under the fields hold the users, activities, resources, and credentials that belong to the policy. The tabs depend on the policy type.

## Policy selection for a session

When a user requests a session, the console picks one access policy:

1. If the request names an access policy, the console uses that policy.
1. Otherwise, the console sorts the matching policies alphabetically by name and uses the first one. A policy matches when it includes the requested activity. It must also apply to the user and to the resource or credential.

A policy has no priority setting. The policy name decides which matching policy wins.

Because the first match by name wins, two policies that both match the same request can give different connection profiles. Give overlapping policies names that sort in the order you want them applied, or avoid overlap.

For example, the policies `Server admins` and `Server admins - Ticketed` both include the same activity, and both apply to the same group and resource. `Server admins` sorts first, so a request that doesn't name a policy uses it and its connection profile. To make the ticketed policy apply, rename it so that it sorts before the other policy, or remove the overlap.

If no policy matches, Privilege Secure rejects the request with this message: `Unable to find policy for activity: <activity>, with resource: <resource>. Contact the NPS Administrator to request access.` For a credential request, the message reads `with credential: <credential>` instead.

Privilege Secure includes a policy named `Default` that uses the `Default` connection profile. It contains four activities: Activity Token for Local Admin Access, Add Requester to Local Administrators, Activity Token for wheel Group, and Activity Token for Domain Admin Access.

## How group membership applies

A policy applies to a user in these cases:

- The user is on the policy's **Users** tab.
- The user is a direct member of an Active Directory group on the **Users** tab. The user's primary group, such as Domain Users, counts as a direct membership.
- The user is in a collection on the **Users** tab, either directly or as a direct member of a group in the collection.

Privilege Secure doesn't follow nested groups for access policies. A user who belongs to the group on the policy only through another group doesn't get the policy.

For example, the user `jsmith` is a member of the global group `Server Ops`. `Server Ops` is a member of the domain local group `PAM Server Admins`, and `PAM Server Admins` is on the policy. `jsmith` doesn't see the policy's activities. To give `jsmith` access, add `Server Ops` to the policy, add `jsmith` to `PAM Server Admins` directly, or add both groups to a collection on the policy.

Privilege Secure reads group membership from its own copy of the directory, which a domain synchronization updates. It doesn't query Active Directory when the user signs in or requests a session. After you change a group in Active Directory, run a synchronization of the domain, or wait for the next scheduled one. See [Run a synchronization](/docs/privilegesecure/26.12/resources/domains.md#run-a-synchronization).

{/* TODO verify: members from another forest that Active Directory stores as foreign security principals in a domain local group don't resolve to Privilege Secure users. The sync code matches members by distinguished name only. */}

The **Include Nested Groups** option on a resource group follows nested groups of computers. It doesn't change how policies match users. See [Map a group to an Active Directory group](/docs/privilegesecure/26.12/resources/resource-groups.md#map-a-group-to-an-active-directory-group).

## Why a user can't see an activity

**My Activities** shows a card for an activity only when a policy applies to the user and the policy gives the activity something to run on. Check these items in order:

1. **The user belongs to the policy.** Confirm that the user, or a group that the user is a direct member of, is on the **Users** tab. Nested membership doesn't count. See [How group membership applies](#how-group-membership-applies).
1. **The domain synchronized after the group change.** A user added to a group in Active Directory gets the policy only after the next synchronization of the domain.
1. **The policy type fits the activity.** A credential-based policy shows only credential checkout and File Release cards. An activity that signs in to a resource, such as an activity that uses a LAPS vault connector, needs a resource-based policy.
1. **The policy has a resource on the activity's platform.** A resource-based policy shows a card only when it includes at least one resource whose platform is the same as the activity's **Platform**. See [Match the activity platform to the resources](/docs/privilegesecure/26.12/configuration/access-policies/resource-based-policy.md#match-the-activity-platform-to-the-resources).
1. **The resource is still in the policy.** Check the policy's **Resources** tab, and the **Resources** tab of each resource group on it. See [Why resources leave a group](/docs/privilegesecure/26.12/resources/resource-groups.md#why-resources-leave-a-group).

If the user requests a session that no policy allows, the request fails with the message `Unable to find policy for activity`. See [Policy selection for a session](#policy-selection-for-a-session).

## Delegated policy management

Custom roles can delegate parts of policy management. The permissions are **Modify Name**, **Modify Description**, **Modify Connection Profile**, **Modify Activities**, **Modify Users**, and **Modify Resources**. Each permission lets a role member change only that part of a policy. See [Create a custom role](/docs/privilegesecure/26.12/admin/roles/custom-roles.md).

## Set up access policies

1. Create or review the [connection profile](/docs/privilegesecure/26.12/configuration/access-policies/connection-profiles.md) that the policy uses.
1. Create the [activities](/docs/privilegesecure/26.12/configuration/activities/activities.md) that users need, and optionally [activity groups](/docs/privilegesecure/26.12/configuration/activities/activity-groups.md).
1. Create a [resource-based policy](/docs/privilegesecure/26.12/configuration/access-policies/resource-based-policy.md) or a [credential-based policy](/docs/privilegesecure/26.12/configuration/access-policies/credential-based-policy.md).
1. Add users, activities, and resources or credentials to the policy.

![The Access Policy page with the policy list on the left and the CentOS Linux Server Administrator policy open on its Users tab, listing the NPS Administrators and NPS Users groups.](/images/privilegesecure/26.12/configuration/access-policy-list-users-tab.webp)
