---
title: Run Common Operations with nwxctl
description: Check service status, open database shells, restart services, and run kubectl on the Access Analyzer server with nwxctl.
sidebar_position: 5.6
---

Every Access Analyzer service runs as a pod on the server's Kubernetes cluster. Day-to-day tasks such as checking that the services are up, opening a database shell, or restarting a service would otherwise need `kubectl` commands that name the `access-analyzer` namespace, the pod, the container, and the cluster credentials every time. The `nwxctl` command fills those in for you.

{/* TODO: name the Access Analyzer release whose installer first provides nwxctl */}

The installer adds `nwxctl` to the server when it installs Access Analyzer. `/usr/local/bin/nwxctl` is a link to the host binary at `/var/lib/dspm/installer/nwxctl`. Before every command, the host binary compares its version with the cluster's and refreshes itself when the cluster is newer, so it always matches the release the server runs. `nwxctl uninstall` removes Access Analyzer from the server.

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
| Run any `kubectl` command in the Access Analyzer namespace | `nwxctl kubectl <kubectl arguments>` |
| Pick a common `kubectl` command from a list | `nwxctl kubectl` |
| Show the Access Analyzer, installer, Kubernetes, and operating system versions | `sudo nwxctl version` |
| Show or follow a service's logs | `sudo nwxctl log view <service>` |
| Write a support bundle | `sudo nwxctl support bundle` |
| Show help for a command | `nwxctl <command> --help` |

## Pick a Task from the Menu

If you don't remember a command, run `nwxctl menu`. A menu lists 20 tasks in seven groups: Health, Logs, Databases, Services, Scans, kubectl, and Support. Each task shows the command that runs it. Select a task by its number and press **Enter**. When a task needs a service, such as a restart, `nwxctl` then asks which one. `nwxctl` prints the command it runs, so you can type it directly next time, and it exits with that command's exit code.

```bash
sudo nwxctl menu
```

![The aa menu listing tasks grouped as Health, Logs, Databases, Services, Scans, kubectl, and Support, each with its command, and running aa events after the task is picked](/images/accessanalyzer/26.1/install/aa-menu.webp)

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

When a name doesn't match a service, `nwxctl` suggests the closest one, for example `Did you mean core-api?`.

## Find Problems with nwxctl doctor

Start here when something is wrong. `nwxctl doctor` checks the server and every part of Access Analyzer, marks each check as passed (✓), a warning (⚠), or a problem (✗), and prints the command to run next, on a `Next:` line, for each warning and problem. It ends with a count such as `7 passed, 2 warnings, 4 failed.`

```bash
sudo nwxctl doctor
```

![aa doctor opening with the Access Analyzer, installer, Kubernetes, and operating system versions, then passing every check except one warning about a service that restarted recently, with the aa why command to run next](/images/accessanalyzer/26.1/install/aa-doctor.webp)

`nwxctl doctor` checks:

- How full every directory the install writes to is. It warns from 85% and reports a problem from 95%, which is how the kubelet measures eviction.
- That the Kubernetes service on the host is running, and that each server in the cluster is ready.
- That every Argo CD component is `Synced` and `Healthy`.
- That every service is ready.
- That every persistent volume is healthy.
- That PostgreSQL, ClickHouse, and Redis accept connections.
- That the web application answers an HTTP probe.
- How long the web TLS certificate stays valid.
- Whether auto-update is on.

The first line names the Access Analyzer version, the Kubernetes and operating system versions, and the hostname of the server, which Netwrix Support usually asks for first.

When a service is failing, `nwxctl doctor` ends with a `Likely cause` block that follows the dependency chain down to the first independent fault, and a `Fix, in order` block with the commands to run.

If the Kubernetes API doesn't respond, `nwxctl doctor` still checks the disk and the Kubernetes service on the host, reports the API as a problem, and points you to `systemctl status k3s-dspm`.

`nwxctl doctor` only reads. It never restarts a service or changes a setting. It exits with code `1` when it finds a problem and with code `10` when the Kubernetes API isn't answering, so a script that tests for exit code `1` must accept `10` too.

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

![aa why metabase showing a pod with 28 restarts, its last exit with code 137, its memory limit, liveness probe failures in its events, and the last log lines before the restart](/images/accessanalyzer/26.1/install/aa-why.webp)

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

![aa top listing CPU and memory per node and per pod, then each volume claim with its used space, requested size, and percentage](/images/accessanalyzer/26.1/install/aa-top.webp)

- Volume use is measured on the server, against the size each claim requested. Access Analyzer doesn't stop a volume from growing past its requested size, so a percentage above 100% means the volume uses more than it asked for, not that it's full. How full the disk itself is appears in `nwxctl host disk` and in `nwxctl doctor`.
- Add `--no-metrics` to leave out CPU and memory from the Kubernetes metrics service, which is useful when that service doesn't answer.

Two other commands check the host and work when the cluster doesn't. `nwxctl host disk` shows free space on every directory the install writes to, and `--path <directory>` adds one. `nwxctl host ports` checks that the ports the install needs, 80, 443, 6443, 9345, and 10250, are in use or free as expected.

## Explain Argo CD Applications That Aren't Healthy

Argo CD deploys Access Analyzer as a set of applications. `nwxctl` calls each one a component. When `nwxctl doctor` or `nwxctl status` shows a component that isn't `Synced` and `Healthy`, `nwxctl component list` shows which ones, and why.

```bash
sudo nwxctl component list
```

Add `--all` to list every component with its sync status, health status, whether auto-sync, self-heal, and prune are on, and its revision.

![aa apps --all listing every Argo CD application as Synced and Healthy with its version](/images/accessanalyzer/26.1/install/aa-apps.webp)

To sync a component, run `sudo nwxctl component sync <component>`. A child of the `netwrix` component is written `netwrix.webapp`.

## Check the Status of Access Analyzer

`nwxctl status` starts with one line that counts the ready services and the healthy Argo CD components. It then names the Access Analyzer version, size, and hostname, and lists every service with its ready count, status, restarts, and age.

```bash
sudo nwxctl status
```

![aa status opening with a summary of ready services and healthy applications, then every Argo CD application as Synced and Healthy, followed by each Access Analyzer pod with its ready count, status, and restarts](/images/accessanalyzer/26.1/install/aa-status.webp)

Read the output this way:

- A service is ready when both numbers in its `READY` column match, such as `2/2`.
- A `RESTARTS` count that keeps growing points to a service that crashes. Run `sudo nwxctl service why <service>` to see why it last stopped and its logs from before the restart.
- Each line below the table names the command to run next, such as `nwxctl service why` for a service that isn't ready and `nwxctl component list` for a component that needs attention.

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

![aa psql opening a psql session on the access_analyzer database, running two queries, and exiting with \q](/images/accessanalyzer/26.1/install/aa-psql.webp)

Type `\q` to leave `psql`, `exit` to leave `clickhouse-client`, and `quit` to leave `redis-cli`. **Ctrl+C** cancels the running query and keeps the session open.

Everything you type after `--` goes to the client, so you can run one statement and return to the prompt:

```bash
sudo nwxctl db shell clickhouse -- --query "SELECT name FROM system.databases ORDER BY name"
sudo nwxctl db shell redis -- ping
```

![aa ch running one query that lists the ClickHouse databases, then aa redis ping returning PONG](/images/accessanalyzer/26.1/install/aa-ch.webp)

To run a file of statements, redirect it into the command, for example `sudo nwxctl db shell postgres < cleanup.sql`.

`nwxctl db query <database> "<query>"` runs one query and prints the result. It refuses a result over 8 MiB or 10,000 rows, so narrow the query.

:::warning
Changes you make in a database shell are permanent. Before you change or delete data, confirm that a recent backup exists, as [Backups](../configuration/settings/backups.md) describes, and change data only when Netwrix Support asks you to. The SQL text of `db query` and the arguments after `--` travel in the request from the host to the pod, which the Kubernetes API server audit log records, so don't put passwords or other secrets in them.
:::

## Restart a Service

`nwxctl service restart` performs a rolling restart of a service: Kubernetes starts a new pod, and stops the old one when the new pod is ready. The command waits for the restart and prints `Restarting <service> ... done`. Name the service by its service name or short name, such as `core-api`, `webapp`, or `clickhouse`.

```bash
sudo nwxctl service restart webapp
sudo nwxctl service list
```

![aa restart webapp restarting the web application, then aa k rollout status waiting until the new pod has rolled out](/images/accessanalyzer/26.1/install/aa-restart.webp)

Add `--no-wait` to return at once, and follow the new pod with `sudo nwxctl service watch <service>`. With no service name, `nwxctl service restart` offers a list to pick from. A name that doesn't match a service gets a suggestion.

## Open a Shell in a Service

`nwxctl service shell <service>` opens a shell in the service's pod, which helps you check files, disk usage, or network access from inside the cluster. Type `exit` to leave the shell.

```bash
sudo nwxctl service shell clickhouse
```

![aa sh clickhouse opening a shell in the ClickHouse pod, checking the size of the data directory, and exiting](/images/accessanalyzer/26.1/install/aa-sh.webp)

To run one command instead of a shell, put it after `--`, for example `sudo nwxctl service shell postgres -- df -h`.

The Access Analyzer application services, such as `core-api` and `connector-api`, run in minimal images that contain no shell, so `nwxctl service shell` fails for them with `executable file not found`. Read their logs with `nwxctl log view` instead.

## List Scans

`nwxctl scan list` lists the scans, oldest first, with the source, scan type, how the run was started, its state, and its age. Finished scans are included.

```bash
sudo nwxctl scan list
```

There's no watch mode. Run the command again to see new changes. `nwxctl source list` lists the configured sources with the result of each one's last scan.

### Explain a Scan

`nwxctl scan why` shows a scan's state and why it failed, then each of its pods the way `nwxctl service why` shows a service, with the last 50 lines of its log.

```bash
sudo nwxctl scan why scan-8e90
```

Name a scan from `nwxctl scan list`, or a source or connector such as `corp-ad` to see its newest scan. With no name on a terminal, `nwxctl scan why` lists the scans to pick from. Add `--tail <lines>` for more log lines.

To list only the failed scans, with the reason each one failed, run `sudo nwxctl scan list --failed`.

## Run Any kubectl Command

`nwxctl kubectl` runs `kubectl` with the cluster credentials and the `access-analyzer` namespace already set. Everything after `kubectl` goes to `kubectl` unchanged.

```bash
nwxctl kubectl get pvc
```

![aa k get pvc listing the Access Analyzer persistent volume claims with their capacity](/images/accessanalyzer/26.1/install/aa-k.webp)

To work in another namespace, add `-n <namespace>` or `-A` after `kubectl`, for example `nwxctl kubectl -n argocd get applications`. Your namespace takes the place of `access-analyzer`. On a terminal, `nwxctl kubectl` re-runs itself under `sudo` when you can't read the cluster credentials. In a script, run it with `sudo`.

### Pick a Common kubectl Command

Run `nwxctl kubectl` on its own to pick from a list of the `kubectl` commands that help most when something is wrong, such as the pods stuck in `Pending` or `Failed`, every pod with its restarts, node, and IP address, a pod's description, a pod's logs from before its last restart, and recent events. A pod that keeps restarting stays in the `Running` phase, so use `nwxctl service why` to find it. When a command needs a pod or an application, `nwxctl` asks which one. Before it runs the command, `nwxctl` prints it as `$ nwxctl kubectl ...`, so you can type it directly next time.

```bash
nwxctl kubectl
```

![aa k listing common kubectl commands, picking Persistent volume claims, then printing aa k get pvc and its output](/images/accessanalyzer/26.1/install/aa-k-picker.webp)

When `nwxctl kubectl` runs in a script, with its output redirected, or with `--no-input`, it prints the list of commands and runs nothing.

## Show Versions

`nwxctl version` shows the versions to include when you contact Netwrix Support:

- The host binary version, and the version of the `nwxctl` pod in the cluster.
- The newest version available.
- The Access Analyzer release, and the version each Argo CD application deploys. Applications that differ from the release are named.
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

## Read Logs

`nwxctl log view` and `nwxctl log export` read and collect service logs. For targets, flags, and support bundles, see [View and Export Logs](view-and-export-logs.md).

Each support bundle also includes the output of `nwxctl doctor`, the version information, and the cluster events of the last 24 hours, in `doctor.txt`, `version.txt`, and `events-24h.txt`.

## Turn On Tab Completion

`nwxctl completion bash` prints a Bash completion script. Add it to your shell profile to load it each time you sign in:

```bash
echo 'source <(nwxctl completion bash)' >> ~/.bashrc
```

`zsh`, `fish`, and `powershell` work in place of `bash`. With the script loaded, the **Tab** key completes command names, flags, and names such as the scans and connectors that `nwxctl scan why` takes.

![Pressing Tab after aa listing its commands, after aa restart c listing the matching services, and after aa k get pod listing the matching resource types](/images/accessanalyzer/26.1/install/aa-completion.webp)

Completion needs the `bash-completion` package. Most Ubuntu Server installs include it. To add it:

- Ubuntu: `sudo apt install bash-completion`
- Red Hat Enterprise Linux (RHEL): `sudo dnf install bash-completion`

Sign out and back in, or open a new shell, for completion to start working.

Names come from the cluster, so completion offers them only to a user who can read the cluster credentials.

## Troubleshooting

| Problem | Cause and fix |
|---|---|
| `nwxctl: command not found` | On Red Hat Enterprise Linux (RHEL) and similar distributions, `/usr/local/bin` usually isn't on the `PATH`. Run `sudo /usr/local/bin/nwxctl`. If the file is missing, download it as [Download the Installer](run-the-installer.md#download-the-installer) describes. |
| `error: nwxctl <command> needs root: run with sudo` (exit code `3`) | The command needs root, or reads the cluster credentials that only root can read. Run it with `sudo`. |
| `k3s API not answering; see systemctl status k3s-dspm` (exit code `10`) | The Kubernetes service on the server is down, or `--kubeconfig` names the wrong file. Host commands such as `nwxctl preflight` and `nwxctl host disk` still work, and `sudo nwxctl doctor` still checks the disk and the service. |
| A command exits with code `2` and names a flag | The command needed an answer and had no terminal to ask, or `--no-input` was set. Give the value that the message names. |
