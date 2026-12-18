---
title: Discovery and Classification
description: Each source runs discovery and, for file servers and SharePoint Online, classification on its own. Learn how runs start and how to run, pause, or stop them.
---

Every source collects its data through two processes. **Discovery** collects the source's objects and permissions, or its identities, and runs on every source type. **Classification** reads the source's files for sensitive data, and runs on File Server and SharePoint Online sources. Each time a process collects, it makes one run. A run ends with a report refresh, which brings the run's data into the dashboards and reports.

| Source type | Discovery collects | Classification |
|---|---|---|
| **File Server** | Shares, folders, and files, with their owners and permissions | Reads file content and runs classifiers against it |
| **SharePoint Online** | Site collections, sites, lists, folders, and documents, with their permissions, sharing links, and SharePoint groups | Reads document content and runs classifiers against it |
| **Active Directory** | Users, groups, computers, managed service accounts, and group memberships | None |
| **Entra ID** | Users, groups, directory roles, memberships, owners, and role assignments | None |

You set up both processes when you [add a source](../../configuration/sources/index.md#add-a-source). The **Discovery** and **Classification** steps set what each one collects, and the **Schedule** step sets when it runs. [Discovery and classification settings](settings.md) lists every setting. [Schedule and data freshness](schedule-and-freshness.md) covers automatic runs, refresh intervals, and blackout schedules. [Run history](history.md) covers following a run after it starts.

## How Runs Start

There's no schedule to set up and no start time to pick. While **Enable automatic discovery** is on, discovery starts its next run as soon as the previous run and its report refresh have finished. **Enable automatic classification** works the same way for classification. Each source keeps collecting, one run after the other, and its reports stay as current as the source's size and the server's capacity allow.

```mermaid
flowchart LR
    A[Discovery run] --> B[Report refresh]
    B --> A
    B -. first discovery run ended .-> C[Classification run]
    C --> D[Report refresh]
    D --> C
```

A few rules shape when the next run starts:

- **After a failure.** A process waits 1 minute before it starts again after a failed run. The wait doubles with each failure in a row, up to 1 hour, and returns to none after a run that doesn't fail. Until a run succeeds, its retries use spare capacity only.
- **Classification waits for discovery.** A source's classification starts only after one of its discovery runs has ended without failing, because classification picks its files from what discovery found. On a new source, the first classification run starts after the first discovery run.
- **Capacity.** When the server can't run every process at once, the processes whose data is closest to the end of its refresh interval go first. See [Data freshness](schedule-and-freshness.md#data-freshness).
- **Blackout windows.** A process with a blackout schedule starts no automatic run inside its windows, and a run in progress pauses for the window. See [Blackout schedules](schedule-and-freshness.md#blackout-schedules).
- **Pause all sources.** While it's on, no run starts. See [Pause all sources](#pause-all-sources).

With automatic runs off, a process runs only when someone clicks **Run now**.

For example, a File Server source with both switches on runs discovery, refreshes its reports, and starts discovery again. Once its first discovery run has ended, classification starts as well and repeats in the same way, alongside discovery.

## Follow a Source's Processes

The **Discovery** and **Classification** columns on the Sources page show one badge per process:

| Badge | Meaning |
|---|---|
| **On** | Automatic runs are on, and the newest run that ended didn't fail. |
| **Off** | Automatic runs are off. The process runs only when someone clicks **Run now**. |
| **Failing** | The newest run that ended failed. The next run that ends without failing clears it. |
| **Paused** | A run is paused, including while **Pause all sources** is on. |

A dash means the source type has no such process: Active Directory and Entra ID sources have no classification. The **Freshness** column summarizes data freshness; see [Data freshness](schedule-and-freshness.md#data-freshness).

### The Source Dialog

Click a source's row to open its dialog. The header shows the source's name, type, and connection. A card for each process follows, then **Recent runs**, which lists the source's newest 10 runs with **View all runs**, and **Details**, which lists the source's settings, including each process's freshness window and blackout schedule and the agent the source runs on.

![Source dialog of a SharePoint Online source with its Discovery card, showing the automatic switch, the current run, data freshness, and the Run now, Pause run, and Stop run buttons, and the Classification card with a Falling behind alert](/images/accessanalyzer/26.1/discovery/source-dialog.webp)

Each process card shows:

- **Enable automatic discovery** or **Enable automatic classification**, the switch for automatic runs. It saves as soon as you flip it.
- The process's state, followed by the run's progress or by when the last run ended and when the next one starts, such as **Running · 1,200 objects so far** or **Waiting · Last run completed 5 m ago · Starts soon**. The states are **Running**, **Queued**, **Paused**, **Waiting**, **Blackout** (inside a blackout window), **Paused for all sources**, and **Off**.
- **Current run**, while a run is in progress, with its status, whether it started **Manual** or **Scheduled**, when it started, how long it has run, and **View run**.
- **Last run** and **Last success**.
- **Data freshness**, with a badge and the time the data dates from and goes stale. See [Data freshness](schedule-and-freshness.md#data-freshness).
- A chart of the objects the run saved per minute.
- **Run now**, **Pause run** or **Resume run**, and **Stop run**.

A run's status badge can say why it waits: **Queued** is waiting for capacity to start, **Paused · blackout** is held by a blackout window, **Paused · manual run first** has made room for a manual run, and **Paused · all sources** is held by **Pause all sources**.

The dialog's footer has **Delete source** and **Edit source**. See [Sources](../../configuration/sources/index.md).

## Run a Process Now

**Run now** starts one run of the process at high priority: a manual run goes ahead of the automatic runs waiting for capacity. It also runs inside a blackout window, and it leaves the automatic switch as it is.

1. Go to **Discovery > Sources**.
2. Click the source's row.
3. On the **Discovery** or **Classification** card, click **Run now**.

For example, after you grant the service account access to a new share, click **Run now** on the **Discovery** card of the file server, so the share appears in the reports without waiting for the next automatic run.

If the process already has a run in progress, **Run now** resumes a paused run, or moves a queued discovery run ahead of the automatic runs, instead of starting a second run. A queued classification run keeps its place in the queue until it starts. **Run now** on a classification refuses to start until a discovery run of the source has ended: run discovery first. While **Pause all sources** is on, **Run now** is unavailable.

## Pause, Resume, or Stop a Run

**Pause run** pauses the run where it is, and the run keeps its progress. It stays paused until you click **Resume run** or **Run now**, or stop it. You can pause a run only while it's running: not while it waits to start, and not during its report refresh, which shows **Post-processing cannot be paused**.

**Stop run** ends the run, and the run's progress is lost.

1. On the process card, click **Stop run**.
2. In **Stop the discovery run of `<source>`?**, read what happens next, and click **Stop run**.

The confirmation says whether a new run follows:

| Situation | What follows the stop |
|---|---|
| Automatic runs are off | No new run starts. |
| Automatic discovery is on | A new run is queued right away. |
| Automatic classification is on | A new run starts after the stopped run has reported and the source's report refresh has finished. |
| The process has a blackout schedule | The new run also waits until no blackout window holds it. |
| **Pause all sources** is on | A new run starts once all sources are resumed. |

For example, stop a classification run that you started by mistake with the wrong classifiers, correct the classifiers on the **Classification** step, and let the next run pick them up.

Turning automatic runs off never stops a run in progress. The run goes on to its end, and only the next automatic run doesn't start.

The run page and the run's dialog on the History page offer the same controls as **Pause**, **Resume**, and **Stop**. See [Run history](history.md#the-run-page).

## When Discovery Queue Storage Fills Up

A discovery run keeps the work it still has to do, such as the folders a file server crawl hasn't read yet, in a discovery queue on the server. A paused or failed discovery run keeps its queue, so its next run continues where it stopped. Every queue shares one dedicated volume, and the space the queues can use depends on the [deployment size](../../requirements/index.md#size):

| Size | Discovery queue storage |
|---|---|
| small | 21 GiB |
| medium | 42 GiB |
| large | 88 GiB |
| enterprise | 308 GiB |

When that storage fills up, Access Analyzer protects the runs in progress:

- **New discovery runs wait.** While the queues of running discovery runs fill 85% of the storage, a discovery run that needs a new queue stays **Pending**. Access Analyzer tries to start it every minute, for up to 24 hours. If it still can't start, the run ends as **Failed**, and the process starts its next run after the wait that follows a failure. See [How runs start](#how-runs-start). The queues of paused and failed runs don't count toward the 85%.
- **Running discovery runs wait for room.** A running discovery run that finds the storage full waits until there is room, and doesn't fail.
- **Access Analyzer frees space when every run is stuck.** When the storage is full and no running discovery run makes progress for 10 minutes, Access Analyzer frees space one queue at a time. It first deletes the queue of a discovery run that isn't running, such as a paused or failed run, and the run's page notes that its queue was deleted. That source's next discovery run starts its crawl from the beginning. Only when no such queue is left does Access Analyzer stop a running discovery run, which then shows **Stopped**. In both cases it picks the least urgent run first: automatic runs of processes with time to spare, then due soon, then past due or overdue, then manual runs. Among runs in the same group, it picks the one that started most recently. See [How the interval sets the order](schedule-and-freshness.md#how-the-interval-sets-the-order).

When Access Analyzer frees space this way, the run's page notes that its queue was deleted, or the run shows **Stopped** on the **History** page although nobody stopped it. If that happens regularly, the server's size is too small for the discovery runs that run at the same time. [Change the deployment size](../../install/change-the-deployment-size.md) to a larger size, or schedule fewer large file servers to run at the same time.

## Change Settings While a Run Is in Progress

Most settings reach a run in progress. On the **Discovery** and **Classification** steps, a setting marked **Applies to the current run at once** takes effect in the running job, such as **Workers**.

A setting that changes what the process collects, such as **Include shares** or **Exclude site collections**, is marked **Changing this restarts a run in progress**. When you save such a change while the process's run is in progress and its automatic runs are on, Access Analyzer asks **Save and restart discovery?** first. **Save and restart** stops the current run and starts it over with the new scope.

## Pause All Sources

**Pause all sources** is a switch at the top of the Sources page. It holds discovery and classification on every source at once, for example while you resize the deployment or troubleshoot the server.

![Pause all sources switch at the top right of the Sources page](/images/accessanalyzer/26.1/discovery/pause-all-sources.webp)

While it's on:

- Every run in progress pauses where it is and keeps its progress.
- No run starts, **Run now** included. **Run now** and **Resume run** show **All sources are paused**.
- A report refresh that's already running finishes.
- The Sources, History, and Home pages show the banner **All sources are paused**, and the source dialog shows **Paused for all sources**.

Turning it off resumes the runs it paused, and they pick up where they left off. A run that an Admin paused with **Pause run** stays paused. The switch applies at once, with no confirmation, and only an Admin can change it.

## Run Health on Home

The **Discovery and classification** card on Home sums up every source's processes:

- **Running**, **Queued**, and **Paused** count the runs in each state, split into discovery and classification. **Running** includes runs whose report refresh is still going.
- **Last run failed** lists each process whose newest run failed, with **Run now** and a dismiss button on each row, and **View failed runs**. A dismissed failure leaves the list for everyone, and the process stays off it until one of its runs succeeds and a later run fails again.
- **Data overdue** and **Falling behind** list the processes behind their refresh interval, with **View overdue sources** and **View sources falling behind**. See [Data freshness](schedule-and-freshness.md#data-freshness).

## Who Can Do What

Only Admins can turn automatic runs on or off, click **Run now**, pause, resume, or stop a run, or turn **Pause all sources** on or off. Viewers see the same states, badges, and runs, and can open a run's page with **View run**, but its **Logs** tab shows **Logs available to administrators only**. See [Users and roles](../users.md).
