---
title: Schedule and Data Freshness
description: Turn automatic discovery and classification on or off, set how often each source's data must refresh, read the freshness warnings, and add blackout schedules.
sidebar_position: 2
---

Each process of a source (discovery and classification) has three schedule settings on the **Schedule** step of the source page: a switch for automatic runs, a refresh interval, and an optional blackout schedule. There are no start times or frequencies to choose. With automatic runs on, Access Analyzer runs the process again and again, and uses the refresh interval to decide which sources go first when it can't run them all at once.

![Schedule step of the Add source page with the automatic switch, the refresh interval, and the blackout schedule switch for discovery and classification](/images/accessanalyzer/26.1/discovery/schedule-step.webp)

## Automatic Runs

**Enable automatic discovery** and **Enable automatic classification** are on for a new source. The help text under each switch reads: "When enabled, the system will automatically determine how often to scan the source based on available compute capacity and the desired refresh interval."

While a switch is on, the process starts its next run as soon as its previous run and that run's report refresh have finished, as [How runs start](index.md#how-runs-start) describes. While it's off, the process runs only when someone clicks **Run now**, and the **Discovery** and **Classification** steps say so with **Automatic discovery is off** or **Automatic classification is off**.

On a new source with automatic discovery off and automatic classification on, the **Schedule** step shows **Classification waits for discovery**: classification starts only after the source's first discovery run, so click **Run now** on the source's **Discovery** card to run one.

You can also flip either switch in the [source dialog](index.md#the-source-dialog), where it saves at once. Turning a switch off never stops a run in progress: the run finishes, and no automatic run follows it.

## Data Freshness

**Refresh at least every** sets the most days a process's data may age, from 1 to 90 days. The default is 5 days. The help text reads: "The maximum age between scans. Sources that are near the end of their refresh interval will be prioritized. Refresh intervals are not guaranteed, and depend on how long it takes to scan the source and how much compute capacity is available."

The interval counts from when the newest completed run's data reached the reports, so it includes the run's report refresh. For a process that has no data yet, such as a new source or a classification you just turned on, it counts from when the process could first run.

### How the Interval Sets the Order

While the server has spare capacity, every process runs back to back, and the interval changes nothing. When capacity runs short, Access Analyzer compares how close each process is to the end of its interval, based on how long its recent runs took:

1. Manual runs, started with **Run now**, go first.
2. Processes that are past due or overdue go next. They can take capacity from processes that aren't due yet.
3. Processes that are due soon follow. They can also take capacity from processes that aren't due yet.
4. Processes with time to spare use only the capacity that's left.

A run that gives up its capacity this way doesn't fail. It waits for capacity again, behind the runs already waiting in its group, and then continues: discovery picks up its remaining work, and classification skips the files it has already classified.

Within each group, runs start in the order they were queued. A run that waits for room keeps its place: until it starts, no run behind it, in its group or a later one, starts on the server or an agent it waits for, even a smaller run that would fit. A large file server's discovery therefore isn't held back by a stream of short Active Directory and Entra ID runs. A run behind it can still start on the server or an agent that the waiting run can't use, for example when the waiting source is pinned to an [agent label](../../configuration/agents/agent-labels.md).

A process that has never collected counts as due, so a new source's first discovery runs before sources that still have time. Time inside a blackout window doesn't count as time the process can run.

A process whose newest run failed retries with the lowest priority, on spare capacity only, until a run succeeds. A source that keeps failing, for example because its credentials are wrong, then can't take capacity from healthy sources. Its **Overdue** and **Behind** warnings still show, and the wait between its retries doesn't change.

For example, a large file server with a 2-day interval and a small one with a 7-day interval share a busy server. As the large server's data nears 2 days old, its next discovery run goes ahead of the small server's, even though the small server's run was waiting first.

A shorter interval asks for more frequent runs, but it can't make a run finish sooner or add capacity. If a source keeps missing its interval, lengthen the interval or add capacity: [change the deployment size](../../install/change-the-deployment-size.md), or [deploy an agent](../../configuration/agents/deploy-agent.md).

### Freshness Badges and Warnings

The Sources page has a **Freshness** column and a **Freshness** filter:

| Badge | Meaning |
|---|---|
| **Fresh** | Every process with automatic runs on has data within its interval and keeps up with it. |
| **Overdue** | The data of at least one process is older than its interval. |
| **Behind** | At least one process keeps finishing past its interval: its newest three runs each reached the reports late, or its runs take longer than the interval itself. Runs from before the process was last turned on, or from before an upgrade, don't count as late. |
| — | Both processes are off. |

**Overdue** takes precedence over **Behind**. The **Freshness** filter offers **Overdue** and **Behind**.

The [source dialog](index.md#the-source-dialog) shows each process's **Data freshness** with one of these badges and the times the data dates from and goes stale, such as **Data as of Dec 07, 12:00:00 PM · stale after Dec 12, 12:00:00 PM**, or **No data yet** for a process with no data:

| Badge | Meaning |
|---|---|
| **Fresh** | The data is within its interval, with time to spare. |
| **Due soon** | The process needs to run soon to stay within its interval. |
| **Past due** | A run that starts now may not finish before the data goes stale. |
| **Overdue** | The data is older than its interval. |

Two alerts appear on the process's card when they apply. **Data overdue** says how far past its interval the data is, for example "Discovery data is 9 h past its 5-day freshness window." **Falling behind** says the process has fallen behind its interval run after run: "Lengthen the window or add scanning capacity to catch it up."

The **Discovery and classification** card on Home lists the same processes under **Data overdue** and **Falling behind**. See [Run health on Home](index.md#run-health-on-home).

## Blackout Schedules

A blackout schedule names the days and times when a process's automatic runs must not run, such as business hours on a busy file server. Each process has its own schedule, so you can keep classification, which reads file content, out of business hours while discovery runs at any time.

Inside a window, the process starts no automatic run, and an automatic run in progress pauses until the window ends. **Run now** isn't held: a manual run runs inside a window.

1. Go to **Discovery > Sources**.
2. Click the source's row, and click **Edit source**.
3. Go to the **Schedule** step.
4. Under **Discovery** or **Classification**, turn on **Enable blackout schedule**. Its help text reads "Dates and times when automatic discovery of this source should be paused."
5. Check **Time zone**. It starts as your browser's time zone.
6. In **Window 1**, select the **Days** and set **From** and **To**. A new window covers **Mon** to **Fri**, from 08:00 to 18:00.
7. To add another window, click **Add window**. To remove one, click its delete button.
8. Click **Save changes**.

For example, to keep classification of a busy file server out of business hours, turn on its classification blackout schedule with the default window: Monday to Friday, 08:00 to 18:00, in the server's time zone. Classification then runs nights and weekends, and discovery keeps running at any time.

A window whose **To** time is earlier than its **From** time ends the next day, and the field says **Ends the next day**. If you turn **Enable blackout schedule** off by mistake, turn it on again before you save, and its windows come back. Saving with the switch off removes the schedule.

The source dialog lists each process's blackout schedule under **Details**, and a process inside a window reads **Blackout**. A paused run's status reads **Paused · blackout**.

## Pause Everything

To hold every source at once, use **Pause all sources** at the top of the Sources page instead of a blackout schedule. See [Pause all sources](index.md#pause-all-sources).
