---
title: Run Common Operations with nwxctl
description: Check service status, open database shells, restart services, and run kubectl on the Access Analyzer server with nwxctl.
sidebar_position: 5.6
---

Every Access Analyzer service runs as a pod on the server's Kubernetes cluster. Day-to-day tasks such as checking that the services are up, opening a database shell, or restarting a service would otherwise need `kubectl` commands that name the `access-analyzer` namespace, the pod, the container, and the cluster credentials every time. The `nwxctl` command fills those in for you.

`nwxctl` comes with Access Analyzer 1.4.0 and later. The installer adds `nwxctl` to the server when it installs Access Analyzer, and every upgrade to 1.4.0 or later adds it too, including an upgrade from the **Settings** page or an automatic update. `/usr/local/bin/nwxctl` is a link to the host binary at `/var/lib/dspm/installer/nwxctl`. Before every command, the host binary compares its version with the cluster's and refreshes itself when the cluster is newer, so it's never older than the release the server runs. `nwxctl uninstall` removes Access Analyzer from the server.

If you used `aa` on an earlier release, see [Coming from dspm-installer, dspmctl, and aa](installer-reference.md#coming-from-dspm-installer-dspmctl-and-aa). `aa` is gone, and each of its commands has an `nwxctl` form.

## Before You Begin

- Sign in to the Access Analyzer server with an account that can run `sudo`.
- Type `sudo` before the commands on this page. Only root can read the cluster credentials in `/etc/rancher/k3s/k3s.yaml`, and `nwxctl` doesn't run itself again with `sudo`. A cluster command run by another user exits with code `3`. `nwxctl kubectl` is the one exception: on a terminal it re-runs itself under `sudo` for you.
- Every `nwxctl` command acts with full administrator rights on the cluster. A query you run in a database shell or a service you restart takes effect at once.

## Command Summary

| Task | Command |
|---|---|
| Pick a task from a menu | `sudo nwxctl menu` |
| Check everything and get the next step for each problem | `sudo nwxctl doctor` |
| Explain why a service isn't running | `sudo nwxctl service why <service>` |
| Explain every service that isn't ready | `sudo nwxctl service why` |
| List warning events from the last hour | `sudo nwxctl log events` |
| Show CPU, memory, and volume use | `sudo nwxctl host resources` |
| Explain Argo CD applications that aren't healthy | `sudo nwxctl component list` |
| Explain a scan | `sudo nwxctl scan why <scan, source, or connector>` |
| List failed scans | `sudo nwxctl scan list --failed` |
| Show database sizes | `sudo nwxctl db size` |
| Show the applied database migrations | `sudo nwxctl db migrations` |
| Pick a built-in database query from a list | `sudo nwxctl db query` |
| List the PostgreSQL tables | `sudo nwxctl db query pg-tables` |
| List the ClickHouse tables | `sudo nwxctl db query ch-tables` |
| Show service and application status | `sudo nwxctl status` |
| Open a PostgreSQL shell on the `access_analyzer` database | `sudo nwxctl db shell postgres` |
| Run one PostgreSQL statement | `sudo nwxctl db shell postgres -- -c "<statement>"` |
| Open a ClickHouse shell | `sudo nwxctl db shell clickhouse` |
| Run one ClickHouse query | `sudo nwxctl db query clickhouse "<query>"` |
| Open a Redis shell | `sudo nwxctl db shell redis` |
| Restart a service | `sudo nwxctl service restart <service>` |
| Pick a service to restart from a list | `sudo nwxctl service restart` |
| Open a shell in a service | `sudo nwxctl service shell <service>` |
| Run one command in a service | `sudo nwxctl service shell <service> -- <command>` |
| List scans | `sudo nwxctl scan list` |
| Start scans again after an upgrade or rollback stopped them | `sudo nwxctl scan resume` |
| Run any `kubectl` command in the Access Analyzer namespace | `nwxctl kubectl <kubectl arguments>` |
| Pick a common `kubectl` command from a list | `nwxctl kubectl` |
| Show the Access Analyzer, installer, Kubernetes, and operating system versions | `sudo nwxctl version` |
| Show or follow a service's logs | `sudo nwxctl log view <service>` |
| Write a support bundle | `sudo nwxctl support bundle` |
| Show the mail server | `sudo nwxctl mail show` |
| Set the mail server | `sudo nwxctl mail set --host <host> --from <address>` |
| Remove the mail server | `sudo nwxctl mail unset` |
| Send a test message | `sudo nwxctl mail test --to <address>` |
| Show help for a command | `nwxctl <command> --help` |

## Pick a Task from the Menu

If you don't remember a command, run `nwxctl menu`. A menu lists 20 tasks in seven groups: Health, Logs, Databases, Services, Scans, kubectl, and Support. Each task shows the command that runs it. Select a task by its number and press **Enter**. When a task needs a service, such as a restart, `nwxctl` then asks which one. `nwxctl` prints the command it runs, so you can type it directly next time, and it exits with that command's exit code.

```bash
sudo nwxctl menu
```

![The nwxctl menu listing tasks grouped as Health, Logs, Databases, Services, Scans, kubectl, and Support, each with its command, and running nwxctl log events after the task is picked](/images/accessanalyzer/26.1/install/nwxctl-menu.webp)

Without a terminal, or with `--no-input`, `nwxctl menu` lists the tasks and runs nothing. A task that needs root says so and exits with code `3` when you started the menu without `sudo`.

## Use Short Service Names

Every `nwxctl` command that takes a service accepts these names:

| Service | Short names |
|---|---|
| `core-api` | `api` |
| `connector-api` | `conn` |
| `webapp` | `web`, `ui` |
| `postgres` | `pg`, `postgresql` |
| `clickhouse` | `ch` |
| `redis` | none |
| `metabase` | none |
| `zitadel` | none |
| `postfix-relay` | none |

When a name doesn't match a service, `nwxctl` suggests the closest one, for example `Did you mean core-api?`.

## Find Problems with nwxctl doctor

Start here when something is wrong. `nwxctl doctor` checks the server and every part of Access Analyzer, marks each check as passed (✓), a warning (⚠), or a problem (✗), and prints the command to run next, on a `Next:` line, for each warning and problem. It ends with a count such as `7 passed, 2 warnings, 4 failed.`

```bash
sudo nwxctl doctor
```

![nwxctl doctor opening with the Access Analyzer, Kubernetes, and operating system versions, then passing every check except one warning, with the nwxctl service why command to run next](/images/accessanalyzer/26.1/install/nwxctl-doctor.webp)

`nwxctl doctor` checks:

- How full every directory the install writes to is. It warns from 85% and reports a problem from 95%, which is how the kubelet measures eviction.
- That the Kubernetes service on the host is running, and that each server in the cluster is ready.
- That every Argo CD component is `Synced` and `Healthy`.
- That every service is ready.
- That every persistent volume is healthy. It warns when a volume claim is smaller than the installed size needs, when a claim failed to grow, and when a claim waits for its pod to restart or for its storage driver to finish growing it. Each warning names the next step, such as `sudo nwxctl resize <size>`. See [Grow volumes an earlier resize didn't grow](change-the-deployment-size.md#grow-volumes-an-earlier-resize-didnt-grow).
- That PostgreSQL, ClickHouse, and Redis accept connections.
- That the web application answers an HTTPS request with a certificate that verifies, against the system's trusted roots or the install's own certificate, so a self-signed install passes. When the certificate doesn't verify, for example because it expired, the check also asks the `webapp` service and `core-api` directly and names any that don't answer.
- How long the web TLS certificate stays valid.
- Whether auto-update is on, and if it's off, why, such as an install pinned to one release or a version poller that's missing or suspended. When `nwxctl` can't read the version poller, the row is a warning that reads `unknown`.

The first line names the Access Analyzer version, the Kubernetes and operating system versions, and the hostname of the server, which Netwrix Support usually asks for first.

When a service is failing, `nwxctl doctor` ends with a `Likely cause` block that follows the dependency chain down to the first independent fault, and a `Fix, in order` block with the commands to run.

If the Kubernetes API doesn't respond, `nwxctl doctor` still checks the disk and the Kubernetes service on the host, reports the API as a problem, and points you to `systemctl status k3s-dspm`.

`nwxctl doctor` changes nothing. Before it checks the components, it asks Argo CD to compare each one with its release again, so the health it reports is current. It never restarts a service or changes a setting. It exits with code `1` when it finds a problem and with code `10` when the Kubernetes API isn't answering, so a script that tests for exit code `1` must accept `10` too.

## Explain Why a Service Isn't Running

`nwxctl service why` gathers what you need to understand a failing service in one place:

- Each pod's state, the node it runs on, and when it started.
- Why the container last stopped, with its exit code, such as `OOMKilled` when it ran out of memory.
- The memory and CPU each container requests and is limited to.
- The pod's recent events.
- The last 50 lines of the container's log. When a container restarted, these are the lines from before the restart, which usually show why it stopped.

```bash
sudo nwxctl service why metabase
```

The recording adds `--tail 10` to keep the log short.

![nwxctl service why metabase showing a pod that restarted 3 times, its last exit with code 137, its memory limit, startup probe failures and back-off in its events, and the last log lines before the restart](/images/accessanalyzer/26.1/install/nwxctl-service-why.webp)

With no service name, `nwxctl service why` explains every pod that isn't ready. Add `--all` to explain every pod, or `--tail <lines>` to show more or fewer log lines. You can also name a pod, a Deployment, or a StatefulSet, such as `pod/<name>`, `deployment/<name>`, or `statefulset/<name>`. The output never prints environment values, and it redacts log text.

## List Recent Events

Kubernetes records an event when it can't schedule a pod, pull an image, mount a volume, or pass a health check. `nwxctl log events` lists the warning events from the last hour.

```bash
sudo nwxctl log events
```

- `--since <duration>` changes how far back to look, for example `--since 24h`.
- `--all` adds normal events, such as a container starting.
- `-f` keeps the list open and prints new events as they happen. Press **Ctrl+C** to stop.

## Show CPU, Memory, and Volume Use

`nwxctl host resources` shows the server's CPU, memory, swap, and uptime, then how much CPU and memory each node uses, and then how much disk space each persistent volume claim uses.

```bash
sudo nwxctl host resources
```

![nwxctl host resources listing CPU and memory per node, then each volume claim with its used space, requested size, and percentage](/images/accessanalyzer/26.1/install/nwxctl-host-resources.webp)

- `nwxctl` measures volume use on the server, against the size each claim requested. Access Analyzer doesn't stop a volume from growing past its requested size, so a percentage above 100% means the volume uses more than it asked for, not that it's full. How full the disk itself is appears in `nwxctl host disk` and in `nwxctl doctor`.
- Add `--no-metrics` to leave out CPU and memory from the Kubernetes metrics service, which is useful when that service doesn't answer.

Two other commands check the host and work when the cluster doesn't. `nwxctl host disk` shows free space on every directory the install writes to, and `--path <directory>` adds one. `nwxctl host ports` checks that the ports the install needs, 80, 443, 6443, 9345, and 10250, are in use or free as expected.

## Explain Argo CD Applications That Aren't Healthy

Argo CD deploys Access Analyzer as a set of applications. `nwxctl` calls each one a component. When `nwxctl doctor` or `nwxctl status` shows a component that isn't `Synced` and `Healthy`, `nwxctl component list` shows which ones, and why. It also lists a component whose last sync failed, because a failed step after the sync, such as a database migration, leaves the component `Synced` and `Healthy`. It first asks Argo CD to compare every component with its release again, so a component Argo CD left `Progressing` after its pods became ready shows its real health. The line after the list names the command to run next, to run after you fix the cause. For a component whose last sync failed, it's `nwxctl component sync <component>` and then `nwxctl component sync netwrix`: a sync of `netwrix` fails at once until that component syncs again. For a component that's `OutOfSync`, it's `nwxctl component sync <component>`, and for one that's `Synced` but not `Healthy`, it's `nwxctl service why`.

```bash
sudo nwxctl component list
```

Add `--all` to list every component with its sync status, health status, whether auto-sync, self-heal, and prune are on, and its revision.

![nwxctl component list --all listing every Argo CD component as Synced and Healthy with its revision](/images/accessanalyzer/26.1/install/nwxctl-component-list.webp)

To sync a component, run `sudo nwxctl component sync <component>`. Write a child of the `netwrix` component as `netwrix.webapp`.

## Check the Status of Access Analyzer

`nwxctl status` starts with one line that counts the ready services and the healthy Argo CD components. It then names the Access Analyzer version, size, and hostname, and lists every service with its ready count, status, restarts, and age.

```bash
sudo nwxctl status
```

![nwxctl status opening with a summary of ready services and healthy components, then each service with its ready count, status, and restarts](/images/accessanalyzer/26.1/install/nwxctl-status.webp)

Read the output this way:

- A service is ready when both numbers in its `READY` column match, such as `2/2`.
- A `RESTARTS` count that keeps growing points to a service that crashes. Run `sudo nwxctl service why <service>` to see why it last stopped and its logs from before the restart.
- Each line after the table names the command to run next, such as `nwxctl service why` for a service that isn't ready and `nwxctl component list` for a component that needs attention.

Add `--wait` to block until everything is healthy, for example after an upgrade or a restart. `--timeout` sets how long to wait, 30 minutes by default, and the command exits with code `40` when it runs out. `nwxctl info` shows the version, mode, size, hostname, certificate source, auto-update setting, last upgrade, and license expiry.

## Open a Database Shell

`nwxctl db shell postgres`, `nwxctl db shell clickhouse`, and `nwxctl db shell redis` open the database's own client inside its pod. The client signs in with the credentials the pod already holds, so you never type or see a database password. `pg` and `ch` work as short names.

| Command | Opens | Signed in as |
|---|---|---|
| `nwxctl db shell postgres` | `psql` on the `access_analyzer` PostgreSQL database | `postgres` |
| `nwxctl db shell clickhouse` | `clickhouse-client` on ClickHouse | The ClickHouse service user |
| `nwxctl db shell redis` | `redis-cli` on Redis | No sign-in needed |

```bash
sudo nwxctl db shell postgres
```

![nwxctl db shell postgres opening a psql session on the access_analyzer database, running two queries, and exiting with \q](/images/accessanalyzer/26.1/install/nwxctl-db-shell-postgres.webp)

Type `\q` to leave `psql`, `exit` to leave `clickhouse-client`, and `quit` to leave `redis-cli`. **Ctrl+C** cancels the running query and keeps the session open.

Everything you type after `--` goes to the client, so you can run one statement and return to the prompt:

```bash
sudo nwxctl db shell clickhouse -- --query "SELECT name FROM system.databases ORDER BY name"
sudo nwxctl db shell redis -- ping
```

![nwxctl db shell clickhouse running one query that lists the ClickHouse databases, then nwxctl db shell redis -- ping returning PONG](/images/accessanalyzer/26.1/install/nwxctl-db-shell-ch-redis.webp)

To run a file of statements, redirect it into the command, for example `sudo nwxctl db shell postgres < cleanup.sql`.

`nwxctl db query <database> "<query>"` runs one query and prints the result. It refuses a result over 8 MiB or 10,000 rows, so narrow the query. For common questions, such as which tables exist, `nwxctl db query` also has built-in queries that need no SQL, as [Run a Built-in Query](#run-a-built-in-query) describes.

:::warning
Changes you make in a database shell are permanent. Before you change or delete data, confirm that a recent backup exists, as [Backups](../configuration/settings/backups.md) describes, and change data only when Netwrix Support asks you to. The SQL text of `db query` and the arguments after `--` travel in the request from the host to the pod, which the Kubernetes API server audit log records, so don't put passwords or other secrets in them.
:::

## Restart a Service

`nwxctl service restart` performs a rolling restart of a service: Kubernetes starts a new pod, and stops the old one when the new pod is ready. The command waits for the restart, prints `Restarting <service> ... done`, and then `<service> is Ready (<n> s).`. Name the service by its service name or short name, such as `core-api`, `webapp`, or `clickhouse`.

```bash
sudo nwxctl service restart webapp
sudo nwxctl service list
```

![nwxctl service restart webapp restarting the web application and waiting, then nwxctl service list showing the new pod ready](/images/accessanalyzer/26.1/install/nwxctl-service-restart.webp)

Add `--no-wait` to return at once, and follow the new pod with `sudo nwxctl service watch <service>`. With no service name, `nwxctl service restart` offers a list to pick from. A name that doesn't match a service gets a suggestion.

## Open a Shell in a Service

`nwxctl service shell <service>` opens a shell in the service's pod, which helps you check files, disk usage, or network access from inside the cluster. Type `exit` to leave the shell.

```bash
sudo nwxctl service shell clickhouse
```

![nwxctl service shell clickhouse opening a shell in the ClickHouse pod, checking the size of the data directory, and exiting](/images/accessanalyzer/26.1/install/nwxctl-service-shell.webp)

To run one command instead of a shell, put it after `--`, for example `sudo nwxctl service shell postgres -- df -h`.

The Access Analyzer application services, such as `core-api` and `connector-api`, run in minimal images that contain no shell, so `nwxctl service shell` with a command fails for them with exit code `1` and a message such as `core-api has no <command> to run: its image may ship no shell`. Read their logs with `nwxctl log view` instead.

## List Scans

`nwxctl scan list` lists the runs of discovery and classification on your sources, oldest first, with the source, the type (`discovery` or `sensitive-data-scan`), how the run was started (`manual` or `scheduled`), its state, and its age. Each row is a run's Kubernetes Job, so the list shows only runs whose Job the cluster still holds, including finished ones.

```bash
sudo nwxctl scan list
```

There's no watch mode. Run the command again to see new changes. `nwxctl source list` lists the configured sources with the result of each one's last discovery or classification run.

### Explain a Scan

`nwxctl scan why` shows a scan's state and why it failed, then each of its pods the way `nwxctl service why` shows a service, with the last 50 lines of its log.

```bash
sudo nwxctl scan why scan-8e90
```

Name a scan from `nwxctl scan list`, or a source or connector such as `corp-ad` to see its newest scan. With no name on a terminal, `nwxctl scan why` lists the scans to pick from. Add `--tail <lines>` for more log lines.

To list only the failed scans, with the reason each one failed, run `sudo nwxctl scan list --failed`.

### Start Scans Again After an Upgrade

An upgrade or rollback stops every scan before it changes anything. When it returns before the new release is healthy, or fails part-way, scans stay stopped and the command says so. When the install is healthy, start them again:

```bash
sudo nwxctl scan resume
```

Scheduled scans then start on their schedule, and you can start one now from the **Sources** page. The command does nothing when scans aren't stopped. See [Stop scans for an upgrade or rollback](installer-reference.md#stop-scans-for-an-upgrade-or-rollback).

### Check When a Source Last Wrote Data

`nwxctl source last-write <source>` shows, for each ClickHouse table, when the source's data last arrived. Use it to tell whether discovery or classification is still writing results.

```bash
sudo nwxctl source last-write corp-ad
```

The output has one row per table with the table name, the time of the last write in UTC, and the scan that wrote it. A table with no rows for the source doesn't appear. The `SCAN` column reads `-` for data written by this release and shows the start of the scan's ID for older rows. A table that can't be read shows `unavailable`. Add `--table <name>` to check one table.

After an upgrade to 1.4.0, the entities, permissions, permission sets, and ownerships tables have no rows until each source's next discovery.

## Run Any kubectl Command

`nwxctl kubectl` runs `kubectl` with the cluster credentials and the `access-analyzer` namespace already set. Everything after `kubectl` goes to `kubectl` unchanged.

```bash
nwxctl kubectl get pvc
```

![nwxctl kubectl get pvc listing the Access Analyzer persistent volume claims with their capacity](/images/accessanalyzer/26.1/install/nwxctl-kubectl-get-pvc.webp)

To work in another namespace, add `-n <namespace>` or `-A` after `kubectl`, for example `nwxctl kubectl -n argocd get applications`. Your namespace takes the place of `access-analyzer`. On a terminal, `nwxctl kubectl` re-runs itself under `sudo` when you can't read the cluster credentials. In a script, run it with `sudo`.

### Pick a Common kubectl Command

Run `nwxctl kubectl` on its own to pick from a list of the `kubectl` commands that help most when something is wrong, such as the pods stuck in `Pending` or `Failed`, every pod with its restarts, node, and IP address, a pod's description, a pod's logs from before its last restart, and recent events. A pod that keeps restarting stays in the `Running` phase, so use `nwxctl service why` to find it. When a command needs a pod or an application, `nwxctl` asks which one. Before it runs the command, `nwxctl` prints it as `$ nwxctl kubectl ...`, so you can type it directly next time.

```bash
nwxctl kubectl
```

![nwxctl kubectl listing common kubectl commands, picking Persistent volume claims, then printing nwxctl kubectl get pvc and its output](/images/accessanalyzer/26.1/install/nwxctl-kubectl-picker.webp)

When `nwxctl kubectl` runs in a script, with its output redirected, or with `--no-input`, it prints the list of commands and runs nothing.

## Show Versions

`nwxctl version` shows the versions to include when you contact Netwrix Support:

- The host binary version, and the version of the `nwxctl` pod in the cluster.
- The newest version available.
- The Access Analyzer release, and the version each Argo CD application deploys. The output names the applications that differ from the release.
- For each server in the cluster, the Kubernetes (k3s), operating system, and kernel versions.

```bash
sudo nwxctl version
```

When the cluster can't be read, the `Release` row reads `(unreachable: ...)` and the command still exits with code `0`.

## Check the Databases

`nwxctl db` runs common queries that only read:

| Command | Shows |
|---|---|
| `nwxctl db size` | The ClickHouse tables with their row counts, disk space, and last write, and the size of each PostgreSQL database, with how full each database volume is |
| `nwxctl db migrations` | The schema version applied to PostgreSQL and ClickHouse, and to the job queue that Access Analyzer keeps in PostgreSQL, with the number of migrations still pending |

Netwrix Support might ask for the output of `nwxctl db migrations` when an upgrade doesn't finish.

### Run a Built-in Query

`nwxctl db query` comes with read-only queries for common support questions, such as which tables exist or which scans failed, so you don't need to know the database schema or write SQL. To see them, run `nwxctl db query` with no arguments:

```bash
sudo nwxctl db query
```

On a terminal, `nwxctl` lists the built-in queries and asks which one to run. When the query needs a scan execution ID, it asks for the ID too. It prints the command it runs as `$ nwxctl db query ...`, so you can type it directly next time. Without a terminal, or with `--no-input`, it lists the queries and runs nothing.

To run a built-in query directly, give its name in place of the database and the query:

```bash
sudo nwxctl db query pg-tables
```

The output names the database and describes the query, then shows the result as a table and the number of rows. A name that doesn't match a built-in query gets a suggestion.

| Query | Database | Shows |
|---|---|---|
| `pg-tables` | PostgreSQL | Which tables exist, with estimated rows and size |
| `ch-tables` | ClickHouse | Which databases and tables exist, with engine, rows, and size |
| `pg-scan-failures-recent` | PostgreSQL | Which scan executions failed in the last 7 days, and with what error |
| `pg-scan-executions-stuck` | PostgreSQL | Which scan executions have been active for over an hour, not counting paused ones |
| `pg-river-jobs-by-state` | PostgreSQL | The background job backlog by queue, kind, and state |
| `pg-river-jobs-failed` | PostgreSQL | Which background jobs are retrying or were discarded, and their last error |
| `pg-blocked-sessions` | PostgreSQL | Which sessions wait on a lock, and who blocks them |
| `pg-active-statements` | PostgreSQL | What PostgreSQL is running right now |
| `pg-connections` | PostgreSQL | Connections in use against `max_connections` |
| `ch-running-queries` | ClickHouse | What ClickHouse is running right now |
| `ch-unfinished-mutations` | ClickHouse | Mutations that are stuck or failing. A mutation is an `ALTER TABLE` change that ClickHouse applies in the background. |
| `ch-active-parts-per-partition` | ClickHouse | Tables accumulating too many parts, listed by partition |
| `ch-disks` | ClickHouse | How full the data disk is, as ClickHouse sees it |
| `ch-error-counts-hourly` | ClickHouse | Which services logged errors in the last 24 hours |
| `ch-execution-logs <scan-execution-id>` | ClickHouse | The log lines of one scan execution from the last 7 days, newest first |
| `ch-failed-queries` | ClickHouse | Which queries failed yesterday and today, and why. Needs **Log queries** turned on |

Built-in queries can only read, and the database enforces it: PostgreSQL runs each one in a read-only transaction, and ClickHouse runs it with the `readonly` setting. The database stops a built-in query that runs longer than 60 seconds.

Each built-in query returns a limited number of rows, such as 200 tables or 100 log lines. When a result reaches that limit, the output ends with a line such as `ch-disks stops at 10 rows, so there may be more.` The output shortens statement text, errors, and log lines to 200 or 300 characters.

`ch-execution-logs` takes the ID of a scan execution, which is a UUID, for example `sudo nwxctl db query ch-execution-logs 0b7e2c1a-4d5f-4e8a-9c3b-2f1a6d8e7b90`. Give it the ID of the execution that did the work. A parent execution starts child executions and logs little of its own. `pg-scan-failures-recent` and `pg-scan-executions-stuck` show each execution's ID in the `ID` column, and its parent's ID in the `PARENT_EXECUTION_ID` column. The `PROCESS` column says whether the execution was `discovery` or `classification`.

`ch-failed-queries` reads ClickHouse's query log, which Access Analyzer leaves off. With it off, the query returns one row that says `Query logging is off`, so an empty result never means that nothing failed. To turn it on, go to **Settings** > **Retention** and switch on **Log queries** under **Database query logs**. The change reaches ClickHouse within a few minutes, and the query lists only failures from after that. Switch it off when you finish, because the logs take disk space.

`nwxctl` redacts credentials in the result the way it redacts log text, on a best-effort basis only. Statement text, errors, and log lines can still hold file paths and values quoted in SQL statements, so read the output before you share it.

## Read Logs

`nwxctl log view` and `nwxctl log export` read and collect service logs. For targets, flags, and support bundles, see [View and Export Logs](view-and-export-logs.md).

Each support bundle also includes the output of `nwxctl doctor`, the version information, and the cluster events of the last 24 hours, in `doctor.txt`, `version.txt`, and `events-24h.txt`.

## Set and Test the Mail Server

Access Analyzer sends email through the in-cluster relay `postfix-relay`. Until you set a mail server, the relay discards email. Set the mail server with `nwxctl mail set`, check it with `nwxctl mail test`, and remove it with `nwxctl mail unset`. If a message doesn't arrive, run `sudo nwxctl service why postfix-relay`. For the flags, see [The `mail` Commands](installer-reference.md#the-mail-commands).

```bash
sudo nwxctl mail set --host smtp.corp.example.com --from access-analyzer@corp.example.com
sudo nwxctl mail test --to admin@corp.example.com
```

## Turn On Tab Completion

`nwxctl completion bash` prints a Bash completion script. `zsh`, `fish`, and `powershell` work in place of `bash`. With no shell, the command exits with code `2` and says `a shell is required: bash | zsh | fish | powershell`.

The Bash script needs the `bash-completion` package, which provides `_get_comp_words_by_ref`. Without it, each **Tab** prints `-bash: _get_comp_words_by_ref: command not found`.

With the script loaded, pressing **Tab** after `nwxctl scan why` offers the connectors and the scan job names of the scans the cluster still lists, newest first.

The recording shows the command names. It was made on a server with no scans, so it doesn't show the scan names.

![Pressing Tab twice after nwxctl completing the command names, each with a short description](/images/accessanalyzer/26.1/install/nwxctl-completion.webp)

Completion reads the install's kubeconfig, so it offers names only to a user who can read it, which is root. For anyone else, and when the cluster doesn't answer within 3 seconds, it offers nothing, and never file names.

## Troubleshooting

| Problem | Cause and fix |
|---|---|
| `nwxctl: command not found` | On Red Hat Enterprise Linux (RHEL) and similar distributions, `/usr/local/bin` usually isn't on the `PATH`. Run `sudo /usr/local/bin/nwxctl`. An install of 1.4.0 or later, or an upgrade to it, puts `nwxctl` there, including an upgrade from the **Settings** page or an automatic update. If that file doesn't exist, download it as [Download the Installer](run-the-installer.md#download-the-installer) describes. A server on a release before 1.4.0 has no `nwxctl` until you [upgrade it](upgrade-to-a-new-version.md#upgrade-from-a-release-with-no-nwxctl-pod). |
| `error: nwxctl <command> needs root: run with sudo` (exit code `3`) | The command needs root, or reads the cluster credentials that only root can read. Run it with `sudo`. |
| `k3s API not answering; see systemctl status k3s-dspm` (exit code `10`) | The Kubernetes service on the server is down, or `--kubeconfig` names the wrong file. Host commands such as `nwxctl preflight` and `nwxctl host disk` still work, and `sudo nwxctl doctor` still checks the disk and the service. |
| `the cluster runs a release from before the nwxctl pod, so this command cannot run on it yet` (exit code `10`) | The server still runs a release without the `nwxctl` pod, so commands that run in the cluster can't work yet. If an upgrade is running, wait for it to finish. If not, run `sudo nwxctl upgrade`, and add `--bundle-dir <directory>` on an air-gapped install. |
| A command exits with code `2` and names a flag | The command needed an answer and had no terminal to ask, or `--no-input` was set. Give the value that the message names. |
