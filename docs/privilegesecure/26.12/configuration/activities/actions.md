---
title: "Add actions to an activity"
description: "Add pre-session, session, and post-session actions to an activity so Privilege Secure grants, uses, and removes access in the right order."
sidebar_position: 40
---

# Add actions to an activity

Actions are the steps that Privilege Secure runs for an activity. Each activity has three action groups:

| Group | When the actions run |
| --- | --- |
| **Pre-Session (Grant)** | Before the session begins. Use it to grant access, such as adding the login account to a group. |
| **Session (Connect)** | During the session. |
| **Post-Session (Remove)** | After the session completes. Use it to remove the access that the pre-session actions granted. |

Actions in a group run in the order listed. An empty group shows "(no actions)". To change the order, drag the handle of an action to another position in the same group. All three groups have the handle. It is unavailable while a group holds only one action. The steps that Privilege Secure adds itself, such as creating the login account, have no handle and always keep their place. You can remove some of them. See [Remove the automatic account steps](#remove-the-automatic-account-steps).

An action can be paired. A pre-session action that grants access is often paired with a post-session action that removes it. A blue linked chain icon marks an action that is paired with a remove action. A grey chain icon marks an unpaired action. Deleting one action of a pair also deletes the other.

## Add an action

1. In the left navigation pane, click **Activities**.
1. Select the activity in the list.
1. Click the green **+** button for the action group.
1. In the **Add Action to Pre-Session Group** dialog (the title names the group you chose), select an **Action Type**.
1. Complete the fields that appear. They depend on the action type.
1. Click **Okay**.
1. Repeat for each action in each group.

![The Add Action to Pre-Session Group dialog with Add Sudoers rule selected, showing Run As, Commands, Prompt for password, Username Format, Continue on Error, and Action Name.](/images/privilegesecure/26.12/configuration/add-action-dialog-sudoers.webp)

The action types are available only in the **Action Type** list of this dialog. The console has no separate page for them. See [Action types reference](/docs/privilegesecure/26.12/configuration/activities/action-types.md) for what each type does and its fields.

Fields that most action types share:

| Field | Description |
| --- | --- |
| **Continue on Error** | Continues to the next action if this action fails, instead of stopping. Selected by default for Post-Session (Remove) actions. |
| **Action Name** | Optional. A name for the action in the activity. |
| **Paired Action's Name** | Optional. For a paired action, a name for the action that Privilege Secure adds to the other group. |

The name of a saved action can differ from the name of its action type. For example, an action of type **Add User to Local Group** can appear in the activity as "Add to Local Administrators".

The **Action Type** list depends on the action group, not on the platform.

### Example

This example grants local administrator rights before the session and removes them afterward.

1. In the **Pre-Session (Grant)** group, click **+**.
1. For **Action Type**, select **Add User to Local Group**.
1. For **Group**, select **Administrators**.
1. Click **Okay**.

Privilege Secure names the action Add to Administrators and adds the paired Remove from Administrators action to the **Post-Session (Remove)** group.

## Change or remove an action

You can't change the action type of an existing action. Delete the action, then add a new one with the type you want.

## Remove the automatic account steps

For an activity with the Managed or Activity Token login account, Privilege Secure adds two steps of its own:

| Group | Step | Shows |
| --- | --- | --- |
| **Pre-Session (Grant)** | First step | **Create or Enable Account** when **Create Account** is selected, otherwise **Enable Account** |
| **Post-Session (Remove)** | Last step | **Delete Account** when **Create Account** and **Delete After Use** are selected, otherwise **Disable Account** |

{/* TODO verify: confirm which Entra ID limits customers hit when an activity enables and disables the account for every session. */}

You can remove either step from the activity. Sessions of the activity then don't run it. Remove a step when something else controls the state of the login account.

:::warning
When you remove **Disable Account** or **Delete Account**, the login account stays enabled after the session ends. Ensure that another process disables or removes it.

For a Managed login account, removing a step also removes the password rotation that goes with it. Without the first step, Privilege Secure doesn't rotate the password at session start. Without the last step, it doesn't rotate the password at session end, even when **Rotate on Session End** is selected.
:::

To remove a step:

1. In the left navigation pane, click **Activities**.
1. Select the activity in the list.
1. Click the remove button beside **Enable Account**, **Create or Enable Account**, **Disable Account**, or **Delete Account**. Its hover text is "Remove this step".
1. Click **Save**.

The step stays in the list, struck through and followed by "(removed - will not run)". To put it back, click the add button beside the step (hover text "Restore this step"), and then click **Save**.

For example, to stop Privilege Secure from disabling a managed account after each session, remove **Disable Account** and save. The next session of the activity enables the account at the start and leaves it enabled at the end.

The change applies to sessions that start after you save.

{/* TODO verify: confirm that sessions already running keep the steps they started with. */}

## Vault activities

For an activity with the Vault login account, Privilege Secure adds **Check-out Credential** to **Pre-Session (Grant)** and **Check-in Credential** to **Post-Session (Remove)**. The add buttons for those two groups are disabled. You can't remove these two steps.

## Run protection policies when a session ends

To run the protection policies that apply to the resource when the session completes, add the **Invoke Protection Policy** action to **Post-Session (Remove)**. The policies then run without waiting for the scheduled run. You don't select a protection policy. Privilege Secure runs every protection policy that applies to the session host.

## Related topics

- [Activities](/docs/privilegesecure/26.12/configuration/activities/activities.md)
- [Action types reference](/docs/privilegesecure/26.12/configuration/activities/action-types.md)
- [Grant group or role membership without a resource](/docs/privilegesecure/26.12/configuration/activities/group-role-activities.md)
