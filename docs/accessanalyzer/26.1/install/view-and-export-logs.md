---
title: View and Export Logs
description: Read, follow, and filter Access Analyzer service logs with nwxctl log view, list cluster events, and collect logs or a support bundle for Netwrix Support.
sidebar_position: 5.5
---

Every Access Analyzer service runs as a pod on the server's Kubernetes cluster. `nwxctl` has commands for reading those pods' logs without `kubectl`:

- `nwxctl log view` prints or follows the logs of the services you name, on screen.
- `nwxctl log events` lists the cluster's events.
- `nwxctl log export` writes the logs into one file that you can send to Netwrix Support.
- `nwxctl support bundle` writes the logs, events, and reports of every other `nwxctl` check into one support bundle.

Run all of them on the Access Analyzer server, with `sudo`. They read the cluster's credentials from `/etc/rancher/k3s/k3s.yaml`, which only root can read, and without `sudo` they exit with code `3`.

## Command Summary

| Task | Command |
|---|---|
| Show the last 200 lines of `core-api` | `sudo nwxctl log view` |
| Show the last 200 lines of a service | `sudo nwxctl log view connector-api` |
| Show a set number of lines | `sudo nwxctl log view core-api --tail 50` |
| Follow new lines as they arrive | `sudo nwxctl log view core-api -f` |
| Show the logs from before the last restart | `sudo nwxctl log view core-api --previous` |
| Show only the last hour | `sudo nwxctl log view core-api --since 1h` |
| Read only the pods that are failing or not ready | `sudo nwxctl log view --unhealthy` |
| Read a system namespace | `sudo nwxctl log view -n kube-system` |
| List warning events from the last hour | `sudo nwxctl log events` |
| Write the logs to a file | `sudo nwxctl log export` |
| Write the logs of one service to a file | `sudo nwxctl log export core-api -o ./core-api-logs.tar.gz` |
| Write a support bundle | `sudo nwxctl support bundle` |

## Choose Which Services to Read

`nwxctl log view` takes any number of service names. With more than one, it merges their lines in time order and adds a `POD` column. With none, it shows `core-api`.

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

A name that matches no service gets `Did you mean ...?` with the closest one.

By default, `nwxctl log view` searches the `access-analyzer` namespace.

| Flag | Effect |
|---|---|
| `-n <namespace>` | Search only this namespace. Repeat the flag for more than one. Replaces the default namespace. |
| `--all` | Also search `argocd`, `cert-manager`, `adcs-issuer`, and `kube-system`. |
| `--since <duration>` | Only include lines newer than this duration, such as `30m` or `2h`. |
| `--unhealthy` | Only read pods that are failing or not ready. |
| `--no-color` | Turn off color, for example when you save the output to a file. |
| `--kubeconfig <path>` | The cluster credentials file, if it isn't `/etc/rancher/k3s/k3s.yaml`. |
| `--argocd-namespace <name>` | The ArgoCD namespace, if it isn't `argocd`. |

## Read a Service's Logs

`nwxctl log view <service>` prints the last 200 lines of the service's pods. Each line shows the time, the level, and the message, as `HH:MM:SS  LEVEL  message`.

```bash
sudo nwxctl log view core-api --tail 3
```

![nwxctl log view core-api printing the last three lines of the core-api pod](/images/accessanalyzer/26.1/install/nwxctl-log-view-target.webp)

`--tail` sets the number of lines to print. Use `--tail -1` for every line the pods still hold.

## Follow Logs as They Arrive

Add `-f` to keep the command running and print each new line as the service writes it. Press **Ctrl+C** to stop.

```bash
sudo nwxctl log view webapp -f --tail 2
```

![nwxctl log view webapp -f printing new web application log lines until you press Ctrl+C](/images/accessanalyzer/26.1/install/nwxctl-log-view-follow.webp)

## Read the Logs from Before a Restart

When a service crashes, Kubernetes restarts its container, and the new container's log starts empty. The error that caused the crash is in the previous container's log. Add `--previous` to read it.

```bash
sudo nwxctl log view core-api --previous --tail 4
```

![nwxctl log view core-api --previous showing the core-api container's last lines before it restarted](/images/accessanalyzer/26.1/install/nwxctl-log-view-previous.webp)

The `RESTARTS` count in `nwxctl status` shows which services restarted. `nwxctl service why <service>` also prints the logs from before the last restart, together with the reason the container stopped.

## Narrow by Namespace and Time

Use `-n` to read the pods of another namespace, such as `kube-system`, and `--since` to skip older lines. `-n` reads every pod in the namespace, so `--tail 3` prints three lines for each of them and the output for `kube-system` is long.

```bash
sudo nwxctl log view -n kube-system --tail 3
sudo nwxctl log view clickhouse --since 10m --tail 4
```

![nwxctl log view reading every pod in the kube-system namespace, then ClickHouse logs from the last 10 minutes](/images/accessanalyzer/26.1/install/nwxctl-log-view-scope.webp)

## List Cluster Events

Kubernetes records an event when it can't schedule a pod, pull an image, mount a volume, or pass a health check. `nwxctl log events` lists the warning events from the last hour.

```bash
sudo nwxctl log events
```

- `--since <duration>` changes how far back to look, for example `--since 6h`.
- `--all` adds normal events, such as a container starting.
- `-f` keeps the list open and prints new events as they happen. Press **Ctrl+C** to stop.

## Export the Logs

`nwxctl log export` collects the logs for a support case into one file. With no service, it includes every pod in the selected namespaces. It takes the same service names and the `-n`, `--all`, `--since`, and `--unhealthy` flags as `nwxctl log view`.

```bash
sudo nwxctl log export --since 2h
sudo nwxctl log export core-api -o ./core-api-logs.tar.gz
```

![nwxctl log export collecting the logs of every pod into a compressed file, then writing a core-api file](/images/accessanalyzer/26.1/install/nwxctl-log-export.webp)

By default the command names the file `nwx-logs-<date>-<time>.tar.gz` and saves it in the current folder. Use `-o` to choose the path: a file name ending in `.tar.gz`, or a directory, in which the command writes a new `nwx-logs-<date>-<time>.tar.gz`. The file also includes the host log, `/var/log/dspm-installer.log`. The command redacts the logs, and it writes the file with mode `0600`. In the mail relay's logs, it also replaces the part of each email address before the `@` with `…`, so `alice@corp.example` reads `…@corp.example`. `nwxctl log view postfix-relay` doesn't mask addresses.

When the `access-analyzer` namespace is included, the file also holds `access-analyzer/_metabase.txt`: Metabase's version, license status and expiry, and the size of its application database. It never holds the license token or an API key.

## Create a Support Bundle

`nwxctl support bundle` writes one `.tar.gz` file with everything Netwrix Support asks for first: the output of `nwxctl doctor`, the version information, the components, the agents, the certificates, the mail server settings, the host checks, the cluster events of the last 24 hours, the scans, and the current and previous logs of the pods that aren't healthy.

```bash
sudo nwxctl support bundle
sudo nwxctl support bundle -o /root/support.tar.gz --since 2h
```

The bundle holds these files:

| File | Contents |
|---|---|
| `doctor.txt` | The output of `nwxctl doctor` |
| `version.txt` | The output of `nwxctl info`, with `First admin` reading `(unknown)` |
| `components.txt` | `nwxctl component list --all` |
| `agents.txt` | `nwxctl agent list` |
| `certs.txt` | `nwxctl cert list` |
| `mail.txt` | `nwxctl mail show`, without the sign-in username and never the password |
| `host.txt` | `nwxctl host disk`, `host resources`, and `host ports` |
| `events-24h.txt` | `nwxctl log events --since 24h`. With `--since`, the file name shows that span, such as `events-2h.txt`. |
| `scans.txt` | `nwxctl scan list` and `nwxctl scan list --failed` |
| `README.txt` | What the bundle holds, when it was taken, and why any file is missing or partial |
| `logs/` | The current and previous logs of the pods that aren't healthy and always those of the mail relay, and `logs/access-analyzer/_metabase.txt` |

By default the command names the file `nwx-support-<date>-<time>.tar.gz`. Use `-o` to choose the file, which is always a file and never a directory, `--since` to shorten the events window and limit the logs to that span, `--all` to include the platform namespaces, and `-n` to add namespaces. If the command can't read a part, it shows a `✗` or `⚠` with the reason and still writes the bundle, and the command exits with code `0`. It exits with code `1` only when every file failed. The pod that builds the bundle caps it at 256 MiB.

:::warning
Pod logs can contain credentials, and `nwxctl` redacts them on a best-effort basis only, so treat the logs and the bundle as sensitive. Send them to Netwrix Support over an encrypted channel, and delete them after Netwrix Support closes the case.
:::

## Related Pages

The [Installer reference](installer-reference.md#logs) describes the installer's own log file and the preflight results file. [Run common operations with nwxctl](run-common-operations-with-nwxctl.md) describes `nwxctl service why` and the rest of the daily checks.
