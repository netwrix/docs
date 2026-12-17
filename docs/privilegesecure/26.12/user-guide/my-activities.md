---
title: "My Activities"
description: "Find and group the activities your access policies grant, browse your resources in a grid, and start a session from a card or a resource row."
sidebar_position: 40
---

# My Activities

The **My Activities** page lists the activities that your access policies grant to you. An activity is a defined set of actions that Privilege Secure runs before, during, and after a session, such as adding you to a local group on a server. Select **My Activities** in the navigation menu to open the page.

Each activity appears as a card. If your access policies contain only one activity, the console opens that card automatically.

![The My Activities page with activity cards and the Group by control.](/images/privilegesecure/26.12/user-guide/my-activities-cards.webp)

## Search and group activities

The page has two controls:

- **Search activities...**: type part of an activity name to filter the cards.
- **Group by**: choose how to organize the cards.
  - **Activities (a-z)** lists the cards alphabetically. This is the default.
  - **Access Policy (a-z)** groups the cards under the access policy that grants them.
  - **Resources** replaces the cards with a grid of your resources. See [Find a resource in the Resources view](#find-a-resource-in-the-resources-view).

If two access policies grant you the same activity, the console merges them into one card when you sort by activity. When you request a session, you can still choose which access policy to use. When you group by access policy, an activity appears under every policy that includes it.

For example, if the access policies `<policy-a>` and `<policy-b>` both grant the same activity, grouping by **Activities (a-z)** shows one card. Grouping by **Access Policy (a-z)** shows the activity under both policies.

![The Group by menu open, listing Activities (a-z) and Access Policy (a-z).](/images/privilegesecure/26.12/user-guide/my-activities-group-by-menu.webp)

{/* TODO screenshot: the Group by menu with the Resources option added. */}

## Find a resource in the Resources view

The **Resources** view lists the resources that your access policies give you access to, one row for each resource. Use it when you know which server you need but not which activity to request. A resource appears once, even when several activities or access policies include it. Each credential that a credential release activity grants you gets its own row, with **Credential** in the **Operating System** column.

1. Select **My Activities** in the navigation menu.
1. In **Group by**, select **Resources**.
1. (Optional) Enter text in the search box to filter the rows.
1. (Optional) Filter by **Operating System**, **Platform**, or **Domain**. Each filter accepts more than one value.
1. (Optional) Select a column heading to sort by that column.
1. Select a row to expand it. The panel shows your sessions on the resource and the button to create one.
1. Select **+** (**Create a session**). If more than one activity is available for the resource, the **Choose an activity** window opens. Select the activity.
1. In **Configure session**, choose the access policy, enter any notes or ticket number that the policy requires, and select **Start Session**. The resource is already selected and shows as read-only, except for a file release activity.

For example, enter `sql01` in the search box, select the `SQL01` row, and select **+** (**Create a session**). Select the activity you need, and then select **Start Session**. The new session appears in the expanded row, and the **Sessions** column counts it.

The grid has these columns:

| Column | Shows |
| --- | --- |
| **Pinned** | A checkbox that pins the resource. |
| **Sessions** | The number of your sessions on the resource. A number above zero shows in green. |
| **Resource** | The name of the resource or credential. |
| **Operating System** | The operating system and platform icon. A credential shows **Credential**. |
| **Platform** | The platform of the resource. |
| **Domain** | The domain of the resource. |
| **DNS Host Name** | The DNS name of the resource. |
| **IP Address** | The IP address of the resource. |

If an expanded row shows "No activity is available for this resource", none of your access policies grants an activity that you can request on it. Your existing sessions on the resource still appear in the panel.

{/* TODO screenshot: the Resources view with a pinned row, the filters, and an expanded row that shows a session tile. */}

### Pin resources

Pin the resources you use most so that they stay at the top of the grid.

1. Select the checkbox in the **Pinned** column of the row.
1. (Optional) To change the order of pinned rows, drag a pinned row by its handle to a new position.

Pinned rows sort first, in the order you set. Privilege Secure saves your pins and their order with your account, so they appear in any browser you sign in from. To unpin a resource, clear its checkbox.

## Start a session from an activity

Expand a card to see your sessions for that activity and to create a new one. Select **+** (**Create a session**) on the card to open the **Configure session** dialog. The activity is already selected. Choose the access policy and the resources, enter any notes or ticket number that the policy requires, and select **Start Session**. This dialog is shorter than the **Activity Request** wizard that **Create Session** on the Dashboard opens. The wizard takes you through activity, group, and resource selection, notes, scheduling, and a review step. See [Request a session](/docs/privilegesecure/26.12/user-guide/request-session.md).

When a session is ready, you launch it from the card or from the Dashboard. See [Connect to a session](/docs/privilegesecure/26.12/user-guide/connect-session.md). What you can do after you connect, such as viewing a password, depends on the connection profile in your access policy. See [Connection profiles](/docs/privilegesecure/26.12/configuration/access-policies/connection-profiles.md).

Each card shows the activity name and the name of the resource under it. Select a card to expand a panel under it. When you have no session for the activity, the panel shows "Create your first session!", the note "The session will be recorded and created with temporary credentials", and a **Create session** button.

When you have sessions for the activity, the panel shows a tile for each session, with a **+** (**Create a session**) button beside the tiles. A card that has a session also shows a green dot. Each tile shows the resource name, the login account, when the session started and when it ends, and its status, such as "Waiting for approval". The **...** menu on a tile that waits for approval has **Copy username** and **Stop session**.

{/* TODO verify: the menu on a tile for a running session, and the tile for a session that has started. The lab sessions are still waiting for approval. */}
![An expanded activity card with a session tile that shows the resource, login account, start time, end time, and an Available status.](/images/privilegesecure/26.12/user-guide/my-activities-expanded-session.webp)

## When the page is empty

If the page shows no cards, you don't belong to an access policy that grants an activity. Ask your Privilege Secure administrator to add you to an access policy. Group membership that you get only through a nested group doesn't count. Administrators can find the cause with [Why a user can't see an activity](/docs/privilegesecure/26.12/configuration/access-policies/overview.md#why-a-user-cant-see-an-activity).
