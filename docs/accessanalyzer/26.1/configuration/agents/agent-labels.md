---
title: Agent Labels and Source Routing
description: How agent labels and a source's Agent field decide where its discovery, classification, and connection tests run, and what happens when no agent matches.
sidebar_position: 2
---

Labels are how you tell a source where to run. An agent can carry one or more `key=value` labels. A source's **Agent** field names one label, and the source's discovery runs, classification runs, and connection tests then run on an agent that carries it. Leave the field on **Any agent** and they run on any agent, the System agent included.

Agent labels are separate from the labels you put on sources. Source labels group and filter sources; agent labels pick the machine that does the work. They don't interact, and they follow different rules. [Labels](../sources/labels.md) describes source labels.

## Agent Labels

You add labels when you [deploy an agent](deploy-agent.md) and change them later with **Edit**. Labels are optional: an agent needs them only when a source must run on it. The System agent, listed as **Default Agent** on the Agents page, can carry labels too, so you can keep a source on the Access Analyzer server.

The **Labels** field's hint reads "Keys and values are lowercased; spaces become hyphens." Access Analyzer trims surrounding spaces, lowercases the key and the value, and turns each run of spaces inside them into a single hyphen. Enter `Data Center` as the key and `US East` as the value, and the stored label is `data-center=us-east`.

After that clean-up, the key and the value must fit these rules.

| Part | Must start with | Can contain | Maximum length |
|---|---|---|---|
| Key | A letter or number | Letters, numbers, and hyphens | 53 characters |
| Value | A letter or number | Letters, numbers, hyphens, underscores, and dots | 63 characters |

Avoid two keys. Access Analyzer reserves `name`, and `default` marks the System agent internally. Common choices are `region`, `environment`, and `network`, but any keys that make sense for you are fine.

Pick labels around which sources each agent can reach, not around how the hosts are built. `region=us-east` and `network=dmz` describe what a source needs; `cpu=16` doesn't. The **Search agents…** field on the Agents page finds agents by label key, label value, or `key:value`, and the **Labels** filter lists the agents that carry a label, so a consistent scheme helps there too.

## Pin a Source to Agents

The **Agent** field is on the **Connection** step of the source page, after the service account fields. It appears once an agent carries a label. It offers **Any agent** and every `key=value` label your agents carry. Select one label, and any agent that carries it can run the source.

1. Go to **Discovery > Sources**.
2. Click the source's row, and then click **Edit source**. For a new source, click **Add source** instead.
3. On the **Connection** step, in **Agent**, select a label, such as `region=us-east`.
4. Click **Test connection**. The test runs on an agent with the label, so a pass shows that such an agent can reach the source.
5. Click **Save changes**. For a new source, click **Next** through the remaining steps, and then click **Add source**.

For example, pin a file server in a segmented network to `network=dmz`, so that only the agent deployed in that network reads its shares.

Pin a source only when some agents can't reach it. A source on **Any agent** can run on whichever agent has room, which spreads the work across them. To keep a source on the Access Analyzer server, give the System agent a label on the Agents page, and select that label in the source's **Agent** field.

When a run starts, Access Analyzer picks its agent this way:

```mermaid
flowchart TD
    A[A run of the source starts] --> B{Source's Agent field names a label?}
    B -- No --> C[Run on any agent]
    B -- Yes --> D{An agent carries the label?}
    D -- No --> E[Run fails]
    D -- Yes --> F{One of those agents is online?}
    F -- Yes --> G[Run on that agent]
    F -- No --> H[Run waits for one to come back online]
```

Matching is exact: the agent must carry both the key and the value of the label you picked. An agent labeled `region=us-west` doesn't qualify for `region=us-east`, and an agent with only `env=production` doesn't either.

Access Analyzer decides where a run goes each time the run starts, not when you save the source. Relabeling an agent, or changing a source's **Agent** field, takes effect from the next run. A run in progress keeps its agent.

The source's dialog lists the pin under **Details**, as **Agent**: **Any agent**, or the label. See [The source dialog](../../admin/discovery-and-classification/index.md#the-source-dialog).

## Runs With No Matching Agent {#when-no-agent-matches}

The **Agent** field offers only labels that agents carry, but nothing checks again later. If you delete the only agent with a source's label, or remove the label from it, the source keeps the label. Its next run fails shortly after it starts, because no agent can take it. With automatic runs on, the process tries again after a wait that starts at 1 minute and doubles with each failure in a row, up to 1 hour, and the source's **Discovery** or **Classification** column shows **Failing**. See [How runs start](../../admin/discovery-and-classification/index.md#how-runs-start).

When an agent carries the label but shows **Offline** on the Agents page, the run doesn't fail. It stays queued until that agent, or another agent with the label, comes back online.

If a pinned source's runs fail or wait this way:

1. Go to **Configuration > Agents**.
2. In **Search agents…**, enter the source's label as `key:value`, such as `region:us-east`.
3. If no agent is listed, deploy an agent with that label, or edit an agent and add the label. If the listed agents show **Offline**, bring one back online.
4. Or edit the source, and in **Agent**, select a label that a **Healthy** agent carries, or **Any agent**.

A changed pin applies from the next run. A run that's already waiting for an offline agent keeps waiting for it; click **Stop run** on the source's dialog to end it, and the next run uses the new pin. See [Pause, resume, or stop a run](../../admin/discovery-and-classification/index.md#pause-resume-or-stop-a-run). The Home page's **Needs attention** panel lists offline agents, and [Run history](../../admin/discovery-and-classification/history.md) lists every run and its status.

## Example

Suppose you run the Access Analyzer server in your main data center and have two more agents deployed.

| Agent | Labels |
|---|---|
| **Default Agent** (the System agent) | `site=hq` |
| `agent-east` | `env=production`, `region=us-east` |
| `agent-west` | `env=production`, `region=us-west` |

You set the **Agent** field on four sources.

| Source | Agent field | Where its runs go |
|---|---|---|
| HR file server | **Any agent** | On any of the three agents |
| HQ domain | `site=hq` | On the server, because only the System agent carries that label |
| East finance file server | `region=us-east` | On `agent-east`, the only agent with that label |
| Production SharePoint | `env=production` | On either `agent-east` or `agent-west`, since both carry the label |

If `agent-west` goes offline, new runs of "Production SharePoint" go to `agent-east`, and new runs of "HR file server" go to `agent-east` or the server.

Later you delete `agent-east` to rebuild it. "East finance file server" keeps its label, so its runs fail, and the source tries again after each failure, waiting longer each time, up to 1 hour. "Production SharePoint" continues on `agent-west`. After you deploy the rebuilt agent with `region=us-east` again, the next attempt of "East finance file server" runs on it.
