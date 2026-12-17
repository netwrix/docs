---
title: "Resource groups"
description: "Group resources, map an Active Directory OU or group to a resource group, auto-onboard its computers, and prefer service nodes for a group."
sidebar_position: 120
---

# Resource groups

A resource group collects resources so that you can manage their common settings together. A group can also map to an Active Directory organizational unit (OU), a container (CN), or an Active Directory group, so that the computers in it join the resource group automatically. Groups also assign preferred Host Scan and Action services to their resources.

## Default resource groups

Netwrix Privilege Secure for Access Management (Privilege Secure) includes default groups for several platforms, and a resource joins the default group of its platform. You set the platform when you onboard the resource, and you can change it later on the resource.

Default groups include **Cisco**, **Linux**, **Website**, and **Windows**.

A fresh install has four default groups. Creating a platform, or saving changes to a built-in platform, adds a group for it. You can't delete a default group or a group that a platform created.

## Create a resource group

1. Select **Resources** > **Resource Groups** in the left navigation.
1. Select the plus (**+**) button above the group list.
1. Enter a **Name**.
1. (Optional) Enter **Notification Emails (comma-delimited list)**. Privilege Secure sends events for the group's resources to these addresses.
1. Select an option in **Manage Local Administrator Accounts**. This field is required.
   - **Off (do not manage accounts)** is the default. Privilege Secure manages no local Administrator accounts on the group's resources.
   - **On (manage all accounts)** manages the local Administrator accounts on all resources in the group.
   - **Per individual resource** lets you set the option on each resource.
1. Select **Save**.

The managed account corresponds to the **Built-in Account** field on the resource's platform. See [Platforms](/docs/privilegesecure/26.12/resources/platforms/platforms.md).

For example, enter the name `Branch servers`, enter `ops@example.com` as the notification email, and leave **Manage Local Administrator Accounts** set to **Off (do not manage accounts)**.

The four default groups start with **Manage Local Administrator Accounts** set to **Off (do not manage accounts)**.

![The New Resource Group form with Map to OU or CN selected.](/images/privilegesecure/26.12/resources/new-resource-group-form.webp)

## Map a group to an OU or CN

Mapping adds the computers in an Active Directory OU or CN to the group.

### Prerequisites

- An Active Directory domain resource. See [Active Directory domains](/docs/privilegesecure/26.12/resources/domains.md).
- (For auto-onboarding) A least-privilege Active Directory service account that can scan the computers. See [Service accounts](/docs/privilegesecure/26.12/configuration/service-accounts/service-accounts.md).

### Steps

1. Open the group or create a new one.
1. Select **Map to OU or CN**. This shows **Sync Now**, **Distinguished Name**, **Include Child OUs**, and **Auto-Onboard**. **Sync Now** becomes available after you save.
1. Enter the **Distinguished Name** of the OU or CN. The format is `OU=Name,DC=domain,DC=com` or `CN=Name,DC=domain,DC=com`.
1. (Optional) Select **Include Child OUs** to include the OUs below the one you entered.
1. (Optional) Select **Auto-Onboard** to have Privilege Secure manage the computers it finds. See the next section.
1. Select **Save**.
1. Select **Sync Now** to map the OU to the group immediately.

For example, enter `OU=Servers,DC=example,DC=com` as the **Distinguished Name** and select **Include Child OUs**.

The mapping runs again after every manual or scheduled domain sync, for all groups of that domain. It follows the schedule you set on the domain. See [Active Directory domains](/docs/privilegesecure/26.12/resources/domains.md). **Sync Now** starts a domain sync and then maps every OU-mapped group of that domain. When it runs, Privilege Secure removes members that are no longer in the OU from the group.

**Sync Now** is unavailable until you save the group, and while you edit it. When you select it, the **Confirm Resource Group - OU sync** window explains that a domain sync runs first, followed by an OU sync for all domain resource groups. Select **Sync Now** in that window to continue.

### Auto-onboard computers

When you select **Auto-Onboard**, two more fields appear.

1. Select a **Default Platform**. The default is **(Auto-detect)**, which detects the platform of each computer.
1. Select a **Default Service Account**. The default is **(None)**. Choose a least-privilege Active Directory service account so that Privilege Secure can scan the computers it onboards.
1. Select **Save**.

**Auto-Onboard** manages every computer in the OU that Privilege Secure doesn't already manage. It then schedules a host scan for each new resource with the service account of the domain. When **Default Service Account** is **(None)**, Privilege Secure assigns no service account to the new resources. With **(Auto-detect)**, Privilege Secure picks the platform from the operating system name of the computer. It recognizes Windows, Linux (including Red Hat, CentOS, and Ubuntu), and Cisco. A computer with any other or no operating system name gets the **Unspecified** platform until a scan identifies it.

## Map a group to an Active Directory group

Mapping a resource group to an Active Directory group makes the computers in that Active Directory group the resources of the resource group. When a computer joins or leaves the Active Directory group, it joins or leaves the resource group at the next synchronization. Use it when your directory already groups servers by role or owner, such as a group of SQL servers.

A resource group maps to an OU or CN, or to an Active Directory group, but not to both. When you select one option, the other becomes read-only. You can map only a resource group that you created. The default groups and the groups that a platform created don't show the mapping options.

### Prerequisites

- An Active Directory domain resource that has synchronized at least once. The group list shows the groups that the last synchronization read. See [Active Directory domains](/docs/privilegesecure/26.12/resources/domains.md).
- (For auto-onboarding) A service account on the domain. Privilege Secure scans the computers it onboards with the domain's service account. See [Service accounts](/docs/privilegesecure/26.12/configuration/service-accounts/service-accounts.md).

### Steps

1. Select **Resources** > **Resource Groups** in the left navigation.
1. Open the group or create a new one.
1. Select **Map to AD Group**.
1. In **Domain**, select the domain.
1. In **AD Group**, enter part of the group's name, pre-Windows 2000 name, or distinguished name, and then select the group. Each entry in the list shows the group name and its distinguished name. Scroll to load more groups.
1. (Optional) Select **Only groups with resources** to list only the groups that have a computer as a direct member.
1. (Optional) Select or clear **Include Nested Groups**. See [Nested groups](#nested-groups).
1. (Optional) Select **Auto-Onboard**, and then select a **Default Platform** and a **Default Service Account**. See [Auto-onboard computers](#auto-onboard-computers).
1. Select **Save**.

For example, select the domain `example.com`, enter `sql` in **AD Group**, and select the group `SQL Servers`. Select **Include Nested Groups** and **Auto-Onboard**, and then select **Save**. The **Resources** tab then lists the computers in `SQL Servers` and in the groups nested in it.

When you save, Privilege Secure reads the current members of the Active Directory group from the domain and updates the resources of the group. If it can't reach the domain, it uses the members from the last synchronization. Privilege Secure does this again when you change the Active Directory group, **Include Nested Groups**, or **Auto-Onboard**.

If the resource group already has resources when you turn on the mapping, the **Enable AD Group Mapping** window opens. It explains that the mapping replaces the current resources of the group with the computers that are members of the Active Directory group. Select **Enable AD Group Mapping** to continue.

{/* TODO screenshot: a resource group with Map to AD Group selected, showing Domain, AD Group, Only groups with resources, Include Nested Groups, and Auto-Onboard. */}

### Nested groups

**Include Nested Groups** controls two things:

- The **AD Group** list. With the option cleared, the list shows only groups that aren't members of another group. With it selected, the list also shows nested groups.
- The members. With the option selected, the resource group also takes the computers in groups nested in the Active Directory group, down to 10 levels. With it cleared, it takes only the direct computer members.

**Include Nested Groups** is selected by default on a new resource group.

### How the mapping updates the group

Privilege Secure maps the group again in these cases:

- After each synchronization of the domain that completes. It maps every resource group that maps to a group in that domain. A synchronization that fails doesn't change the groups.
- When you select **Sync Now** next to **Map to AD Group**. The **Synchronize AD Group** window explains that Privilege Secure refreshes the membership of the Active Directory group from the domain and updates the resources to match. Select **Sync Now** in that window to continue. **Sync Now** is unavailable until you save the group, and while you edit it.
- When you save a change to the mapping.

Each mapping does the following:

- Adds each managed resource whose computer is a member of the Active Directory group.
- Removes each resource whose computer is no longer a member. The resource stays in Privilege Secure. It leaves only the resource group.
- With **Auto-Onboard** selected, onboards the member computers that Privilege Secure doesn't manage yet and schedules a host scan for each. The scan uses the domain's service account. If the domain has no service account, Privilege Secure doesn't onboard them.
- With **Auto-Onboard** cleared, leaves those computers unmanaged. They appear on the **Resources** tab with the state **Not Onboard**, and you can onboard them there. See [Resources tab](#resources-tab).
- Applies **Default Platform** and **Default Service Account**, if you set them, to the resources it adds.
- When **Manage Local Administrator Accounts** is **On (manage all accounts)**, starts managing the local Administrator account on each resource it adds and stops managing it on each resource it removes.

After **Sync Now**, a message shows the result, for example `AD group synchronized: 3 added, 1 removed, 2 onboarded, 0 not onboarded`.

### Control access with Active Directory group membership

An access policy that includes the resource group grants access to every resource in it. With the mapping, the members of the Active Directory group decide which resources those are. To give users of the policy access to another server, add its computer account to the Active Directory group. To take access away, remove it. The change applies after the next domain synchronization, or after you select **Sync Now** on the resource group.

For example, the access policy `<sql-admins>` includes the resource group `SQL Servers`, which maps to the Active Directory group of the same name. You add the computer `SQL04` to the Active Directory group and select **Sync Now**. `SQL04` joins the resource group, and the users of `<sql-admins>` can request sessions on it.

See [Resource-based access policies](/docs/privilegesecure/26.12/configuration/access-policies/resource-based-policy.md).

## Prefer service nodes for a group

By default, Host Scan and Action services take the next available job. A resource group can name preferred services. This setting is called affinity. A common use is a group per site, with the closest service nodes assigned to it.

1. Open the resource group.
1. Select the **Host Scan Services** or **Action Services** tab.
1. Select **Add**. The **Add Host Scan Services** or **Add Action Services** window opens.
1. Select the services to prefer, and confirm.

When you add more than one service, any of them can take a job for the group on a next-available basis. Jobs for the group's resources run only on the services you add. If none of them is available, the jobs wait in the queue; Privilege Secure doesn't hand them to another service. Add each service type separately: a group with preferred Host Scan services but no preferred Action services still uses any Action service.

For example, add the Host Scan service on the `<east-service-node>` node to the `East region` group. Scans of the group's resources run only on that node.

Both tabs have **Add** and **Remove** buttons. Their columns are **Service Name**, **Status**, **Description**, **Version**, and **Added**. See [Service nodes](/docs/privilegesecure/26.12/admin/service-nodes/service-nodes.md).

![The Linux resource group on the Host Scan Services tab, showing an empty list with the message that all host scan services are eligible for resources in this group.](/images/privilegesecure/26.12/resources/resource-group-host-scan-services-tab.webp)

## Resource group tabs

A saved group has these tabs. The **Host Scan Services** and **Action Services** tabs appear when the resource group affinity feature is on. The feature is on by default.

| Tab | Shows |
| --- | --- |
| **Resources** | The resources in the group. |
| **Access Policies** | The access policies that include the group. |
| **Connection Profiles** | The connection profiles that include the group. The default profile appears here. |
| **Host Scan Services** | The Host Scan services preferred for the group. |
| **Action Services** | The Action services preferred for the group. |

### Resources tab

The toolbar has **Manage**, **Unmanage**, **Add**, **Remove**, **Change Platform**, **Change Service Account**, and **Rotate PW Now**. A search box filters the table.

- **Add** adds resources to the group.
- **Remove** takes the selected resources out of the group. It doesn't remove them from Privilege Secure.
- **Manage** and **Unmanage** set whether Privilege Secure manages the local Administrator account on the selected resources (the **Managed** column). They are available only when **Manage Local Administrator Accounts** is **Per individual resource**.
- **Change Platform** and **Change Service Account** update the selected hosts.

The table has these columns: **Managed**, **Local Admin**, **Resource**, **Operating System**, **Platform**, **DNS Host Name**, **IP Address**, **Service Account**, and **Last Scanned**.

On a group that maps to an OU, a CN, or an Active Directory group, the tab also lists the member computers that Privilege Secure doesn't manage yet. It adds a **State** column, and **Onboard** replaces **Add** and **Remove**:

| State | Meaning |
| --- | --- |
| **In Group** | The resource is managed and belongs to the group. |
| **Pending** | The computer joins the group at the next mapping. Either Privilege Secure already manages it, or **Auto-Onboard** is selected and Privilege Secure onboards it then. |
| **Not Onboard** | Privilege Secure doesn't manage the computer. Select it and select **Onboard** to manage it and add it to the group. |

**Onboard** is unavailable when **Auto-Onboard** is selected on the group.

## Why resources leave a group

A resource leaves a resource group in these cases:

- A user selects it on the group's **Resources** tab and selects **Remove**.
- The group maps to an OU, a CN, or an Active Directory group. Each mapping run removes the resources that are no longer in the OU, CN, or group. Turning on AD group mapping replaces the resources that the group had before.
- Someone removes the resource from Privilege Secure, or deletes its domain. Removal deletes the resource and its group memberships. If the resource comes back later, it doesn't rejoin the groups you added it to by hand.
- The resource changes platform. A default group holds the resources of its platform, so the resource moves to the default group of its new platform.

To find who removed a resource, open **Auditing & Reporting** > **DB Change History**. Set **Change type** to **Deletes** and **Data table** to **Managed Resource Join**. The **BY** column shows the user. Changes that a mapping makes show `<NPS Internal>`. See [Database change history](/docs/privilegesecure/26.12/admin/audit-reporting/db-change-history.md).

For example, the resource `app05.example.com` is missing from the group `Branch servers`. In **DB Change History**, a **Managed Resource Join** deletion shows the user who removed it and the time.

{/* TODO verify: the exact Data table label for group membership (expected Managed Resource Join), what WHICH RECORD shows for it, and whether OU mapping removals appear (they use direct SQL and might not be recorded). */}

## Copy or delete a group

Hover over a group in the list to show the copy and delete icons. The copy icon duplicates the group. The trash icon deletes it after you confirm.

Deleting a group doesn't delete its resources. They stay in Privilege Secure and leave the group. If **Manage Local Administrator Accounts** is **On (manage all accounts)**, Privilege Secure stops managing the local Administrator accounts on the group's resources before it deletes the group. The trash icon is unavailable for the default groups and for groups that a platform created.
