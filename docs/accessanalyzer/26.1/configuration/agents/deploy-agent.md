---
title: Deploy an Agent
description: Prepare a Linux host, generate an install command in the Add agent panel, run it on the host, and edit or remove the agent later.
sidebar_position: 1
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

You deploy an agent by running one command on the Linux host that becomes the agent. The **Add agent** panel generates the command. When you run it, the host joins the installation and registers itself under the name and labels you chose. The Access Analyzer server never connects to the host, so you don't give Access Analyzer a username, password, or SSH key for it.

You need the Admin role for everything on this page. Viewers can see the Agents page but can't deploy, edit, or remove agents.

## How the Install Command Works

The command is `nwxctl agent install`, the same binary you use on the server. It carries a registration bundle in its `--token` value. The bundle holds what the host needs to join the installation and to name itself afterward.

A bundle is valid for 30 minutes. `nwxctl agent install` refuses to start a bundle with less than 10 minutes left, so you have about 20 minutes to start the command after you generate it. The panel shows the latest start time next to the command. If that time passes, click **Regenerate command** and use the new command.

Which steps the command takes on the host depends on how you installed the server:

| Server installed | What the agent host does |
|---|---|
| In hybrid mode (a connected install) | Downloads the Kubernetes distribution (k3s) and the agent kit from the server, and installs from them. |
| In air-gapped mode | Installs from offline media that you copy to the host and name with `--bundle-dir`. |

`nwxctl` has no registry mode, so a server installed from the Netwrix registry isn't supported. On the release that still has the conversion, convert it to downloaded media before you add agents to it.

{/* TODO(owner): confirm the wording for registry installs */}

The panel text under the command tells you which case applies. For a server that runs from offline media, it says either that the cluster is offline (air-gapped) or that the machine downloads the release's offline media (about 3.5 GB, needing about 8 GB of free disk).

## Prepare the Host

The agent host needs a Linux server of its own. You can't run `nwxctl agent install` on the Access Analyzer server.

| Requirement | Details |
|---|---|
| Operating system | A RHEL-family or Debian-family Linux distribution. Preflight warns on a distribution it doesn't recognize. |
| Access | Root, either directly or through `sudo`. Without root, `nwxctl agent install` exits with code `3`. |
| Architecture | The same CPU architecture as the server when the server runs from offline media. The in-cluster registry holds connector images only for the server's architecture, so `nwxctl agent install` refuses a host with another one. |
| CPU | 4 cores at minimum. See [Agent sizing](#agent-sizing). |
| Memory | 8 GB at minimum. |
| Disk | 5 GB free at minimum. A server that runs from offline media also needs room for the media and its unpacked copy, about 7 GB. The panel says about 8 GB of free disk, and preflight warns below 8 GB. |
| Installer | The `nwxctl` binary for the host's architecture. See [Download the installer](../../install/run-the-installer.md#download-the-installer). |
| Not the server | The host can't be the Access Analyzer server. `nwxctl agent install` refuses to run where `/etc/rancher/k3s/k3s.yaml` exists. |
| Antivirus | The same real-time scanning exclusions as the server. See [Antivirus Exclusions](../../requirements/index.md#antivirus-exclusions). |

For example, an arm64 host can't join a server that runs from offline media on an x86 machine. Use an x86 host, or build the server on matching hardware.

### Agent Sizing

Preflight fails on a host with less than 4 CPU cores, 8 GB of memory, or 5 GB of free disk. Discovery of a File Server source reserves 2 cores on its own, and the operating system and k3s need the rest. The more CPU and memory you give an agent, the more runs it takes at once.

Each run reserves CPU and memory on the agent that runs it. An agent starts a run only when it has that much unreserved. A run that doesn't fit on any agent it can use waits until a running one finishes. Until it starts, runs queued after it at the same or a lower priority don't start on those agents, even smaller runs that would fit; see [How the interval sets the order](../../admin/discovery-and-classification/schedule-and-freshness.md#how-the-interval-sets-the-order). The reservations don't change with the size of the agent or the size of the server.

| Run | Reserves | Runs at once on a 4-core, 8 GB agent |
|---|---|---|
| Discovery of a File Server source | 2 cores and 1 GB | 2 |
| Discovery of a SharePoint Online source | 1 core and 768 MB | 4 |
| Discovery of an Active Directory or Entra ID source | 0.5 cores and 512 MB | 8 |
| Classification of a File Server or SharePoint Online source | About 0.9 cores and 550 MB | 4 |

Runs need more CPU than memory. Every run in the table reserves 1 GB of memory or less for each core it reserves. To run more, add cores, and give the agent about 1 GB of memory for each core, never less than the 8 GB minimum. More memory than that doesn't let the agent start more runs at once. It does give classification runs more room: one can use up to about 5 GB while it runs, far more than it reserves, which is why the minimum is 8 GB.

{/* TODO(owner): confirm the memory-for-each-core advice. A classification run reserves about 550 MB (about 1.5 GB with OCR) but can use up to about 5 GB, so several at once can need more than 1 GB for each core. */}

The agent's disk holds the scan components and the logs of the runs it takes. Results don't stay on the agent, because every run sends them to the server.

More agents or larger agents don't raise the server's capacity. The server still receives and stores the results of every run, so the server's [size](../../requirements/index.md#size) still decides how much data the installation supports.

### Network Paths

Every port in this table is open on the agent host or between the agent host and the server. `nwxctl agent install` opens the host-firewall rules itself; it doesn't open rules on network firewalls between the hosts.

| Direction | Port | Purpose |
|---|---|---|
| Agent host to server | TCP 6443 | The agent joins the installation and talks to the Kubernetes API server. |
| Server to agent host | TCP 10250 | The server reaches the agent's kubelet for logs and exec. |
| Server and agent host, both directions | UDP 8472 | The pod network (flannel VXLAN). |

On a server that runs from offline media, connector images reach the agent over the pod network. If UDP 8472 is blocked, the agent's scan pods stay in `ImagePullBackOff`.

When firewalld or ufw is active on the agent host, `nwxctl agent install` adds what is missing before it joins: the pod and service networks (`10.42.0.0/16` and `10.43.0.0/16`) and the ports `10250/tcp`, `8472/udp`, and `51820/udp`. It stops with an error if it can't. The [firewalld steps for the server](../../install/installer-reference.md#firewalld) don't apply to the agent host.

### Outbound Access

The tabs list what the host needs to install the agent. Preflight tests the hosts the agent needs on TCP 443 and fails if it can't reach the Access Analyzer server on its join address. An agent host on an **SELinux-enforcing** system also needs `rpm.rancher.io`, which is required, and `api.github.com`, which is advisory.

<Tabs groupId="install-mode">
<TabItem value="connected" label="Connected install">

The host downloads k3s and the agent kit from the Access Analyzer server over TCP 6443. If you pass `--bundle-dir`, nothing downloads, and preflight tests only the connection to the server.

</TabItem>
<TabItem value="airgap" label="Air-gapped install">

The host needs no outbound access. Preflight tests only the connection to the server on its join address.

</TabItem>
</Tabs>

Discovery and classification add outbound connections of their own, in every install mode. A run on the agent connects from the agent host to the systems it collects from, so the host needs the same access to them that the server does. For example, an agent that runs SharePoint Online discovery needs TCP 443 to `login.microsoftonline.com`, `graph.microsoft.com`, and `*.sharepoint.com`. [Requirements](../../requirements/index.md#outbound) lists the hosts and ports for each source type. A source's **Test connection** runs where the source's **Agent** field points. With a label selected, a passing test shows that an agent with that label can reach the source. With **Any agent**, the test runs on any agent, so a pass doesn't show that every agent can reach the source.

## Generate the Command

1. Go to **Configuration > Agents**.
2. Click **Add agent**.
3. In **Name**, enter a name for the agent, such as `Production Agent`.
4. Optionally, under **Labels**, add labels, such as `env=production` or `region=us-east`. An agent needs labels only when you must pin a source to it; see [Agent labels and source routing](agent-labels.md).
5. Click **Generate command**. The panel reads **Generating install command…** and then shows the command under **Install command**.
6. Click the **Copy install command** icon. A notification reads `Command copied to clipboard`.

The panel stays open. Leave it open until you have pasted the command into a terminal on the host, because **Regenerate command** is the only way to get the command again.

A generated command looks like this:

```bash
sudo nwxctl agent install --server https://aa.corp.example.com:6443 --token <registration-bundle> --name 'Edge agent' --label region=eu
```

The panel quotes the name for the shell and adds one `--label` for each label. Run the command exactly as the panel gives it.

| Field | What to enter | Rules |
|---|---|---|
| **Name** | A display name, for example `Production Agent` | Required; up to 255 characters |
| **Labels** | `key=value` pairs, for example `region=eu` | Optional; Access Analyzer lowercases keys and values and replaces spaces with hyphens. Access Analyzer reserves the keys `name` and `default`. |

If you close the panel with unsaved changes, Access Analyzer asks you to confirm. After you generate the command, closing the panel needs no confirmation.

:::warning
The `--token` value is a credential. A bundle on a server installed from downloaded media contains your organization's license key. The key is base64-encoded, not encrypted, and unlike the rest of the bundle it doesn't expire. Don't paste the command into tickets, chat, or anywhere else it could persist.

While `nwxctl agent install` runs, the bundle is visible in the process list and in `sudo` logs on the host. Run the command only on a host where you trust everyone who can list processes or read those logs.
:::

## Run the Command

Run the command as root on the agent host before the start time that the panel shows.

:::note
On RHEL and similar distributions, `/usr/local/bin` usually isn't on the `PATH`, so `nwxctl` can fail with `command not found`. Run it by its full path instead, for example `sudo /usr/local/bin/nwxctl agent install …`.
:::

<Tabs groupId="install-mode">
<TabItem value="connected" label="Connected install">

1. On the agent host, confirm that `nwxctl` runs.

   ```bash
   nwxctl version
   ```

2. Paste the command from the panel and press Enter.

   `nwxctl agent install` downloads k3s and the agent kit from the server, joins the node, and waits for it to be Ready. The download must finish before the start time the panel shows, so start the command immediately.

   To use media that's already on the host, add `--bundle-dir <path>` to the command. The path is the archive, such as `/etc/dspm/media/dspm-airgap-media-v<version>-<arch>.tar.gz`, or the extracted directory.

3. Wait for the line `Agent node "<name>" is Ready.` A node that joined but isn't Ready yet makes the command exit with code `0` and say so.

</TabItem>
<TabItem value="airgap" label="Air-gapped install">

An air-gapped server has no license key, so its bundles carry none and the host can't download anything. Copy the release's offline media to the host first.

1. On a connected machine, download the offline media for the **agent host's** architecture and the release that the server runs. The panel shows the release in parentheses after "copy this release's offline media". The download commands are in [Download the installer](../../install/run-the-installer.md#download-the-installer) on the **Air-gapped install** tab. Keep the archive name as downloaded: the installer reads the version and architecture from it.
2. Copy `nwxctl` and the media archive to the agent host with `scp` or removable media.
3. In the command from the panel, add `--bundle-dir` with the path to the archive or to the extracted directory.

   ```bash
   sudo /usr/local/bin/nwxctl agent install --server https://aa.corp.example.com:6443 --token <registration-bundle> --name 'Edge agent' --label region=eu --bundle-dir /etc/dspm/media/dspm-airgap-media-v<version>-<arch>.tar.gz
   ```

   If you give an archive, the installer unpacks it into `/var/lib/dspm/media`.
4. Run the command and wait for the line `Agent node "<name>" is Ready.`

The installer deletes the media it unpacked after the agent joins. An extracted directory that you supplied stays.

</TabItem>
</Tabs>

If the command stops at a preflight warning, it asks whether to continue. Add `--accept-warnings` to continue without the prompt. A preflight failure always stops the command.

### What the Command Does

1. Checks the bundle, the name, and the labels.
2. Stops if the host is the Access Analyzer server, if the command isn't running as root, or if the `--bundle-dir` setting doesn't match the server.
3. Runs the agent preflight: the same checks as the server's [Preflight Checks](../../install/installer-reference.md#preflight-checks), including the antivirus check, with the agent's sizing minimums and network targets. [Prepare the host](#prepare-the-host) lists the requirements.
4. Checks that the server's certificate covers the address that the host joins. See [The certificate doesn't cover the join address](#the-certificate-doesnt-cover-the-join-address).
5. Downloads k3s and the agent kit from the server, or unpacks the offline media you name with `--bundle-dir`, and stops if the media's k3s is newer than the server's.
6. Opens the host firewall if firewalld or ufw is active.
7. Checks the bundle's time again, then joins the installation as a k3s agent. The new node carries the label and taint `dspm.netwrix.com/agent=true`, so only discovery and classification work runs on it.
8. Sets the name and labels you chose on its own node, waits for the node to be Ready, and prints `Agent node "<name>" is Ready.`

Joining takes up to about five minutes. When the command finishes, close the panel. The agent appears in the list on the Agents page and shows **Healthy** and a **Last Heartbeat** after it reports to the server. See [Agents](index.md) for the list columns.

## Troubleshoot a Deployment

### The Bundle Expired

Messages: `registration bundle has expired, generate a new one` or `registration bundle expires too soon to safely start the install`.

The bundle ran past its 30-minute lifetime, or you started the command with less than 10 minutes left. In the panel, click **Regenerate command**, and run the new command.

On a server that runs from offline media, a slow download causes the same failure. A fresh bundle leaves about 20 minutes to start the command, and the 3.5 GB download must finish before the bundle expires. On a slow link, the first run stops with `the registration bundle ran out while the media was prepared; generate a new install command and re-run it — the media on disk is reused`. Click **Regenerate command** and run the new command. The installer kept the downloaded part, so the new run continues where the last one stopped.

### The Certificate Doesn't Cover the Join Address

Message: `the DSPM server's k3s certificate does not cover the address this host would join at`.

The agent checks the server's certificate against the address in `--server`, as any TLS client does. A server installed before the installer added the server's hostname to the certificate doesn't cover that hostname. Without this check, the join would run for about five minutes and fail with `x509: certificate is valid for …` in `journalctl -u k3s-agent`. Pick one of two fixes.

- **Add the hostname to the server's certificate.** On the Access Analyzer server, run these commands. Replace `dspm.corp.example` with the hostname in the `--server` value. The data directory is `/var/lib/rancher/k3s` unless you installed the server with `--storage-dir`, which moves it to `<storage-dir>/rancher/k3s`. The service is `k3s-dspm` unless you changed it with `--k3s-name`.

  ```bash
  sudo sh -c 'echo "tls-san: [dspm.corp.example]" >> /etc/rancher/k3s/config.yaml'
  sudo rm -f /var/lib/rancher/k3s/server/tls/dynamic-cert.json
  sudo systemctl restart k3s-dspm
  ```

  The restart interrupts the API server briefly.
- **Join by IP address.** Run `nwxctl agent install` again with `--server https://<server-ip>:6443`. The certificate already covers the server's IP address.

### The Firewall Blocks the Agent

Exit code `30` means preflight failed or you didn't accept its warnings. If `nwxctl agent install` couldn't open the host firewall rules for firewalld or ufw, it also stops. Read the message that `nwxctl agent install` prints before it exits. Open the pod and service networks (`10.42.0.0/16` and `10.43.0.0/16`) and the ports `10250/tcp`, `8472/udp`, and `51820/udp` yourself, or fix the cause the message names, and run the command again. If a network firewall sits between the hosts, open TCP 6443, TCP 10250, and UDP 8472 on it too.

### The Command Refuses to Run

`nwxctl agent install` stops before it changes the host in these cases.

| Message or cause | What to do |
|---|---|
| `this host runs the DSPM k3s server: run nwxctl agent install on a separate host` | Run the command on a different Linux host. |
| Exit code `3` | Run the command with `sudo`. |
| `this host's architecture differs from the cluster's; its in-cluster registry holds no connector images for it` | Use a host with the server's CPU architecture. |
| `the media's k3s is newer than the cluster's` | The release that the server runs from media moved k3s forward after you installed it. See [Agents can't join after a k3s change](#agents-cant-join-after-a-k3s-change). |
| `this cluster's registration bundle has no license key to download its media with, and its DSPM server serves no agent kit: pass --bundle-dir with the release's offline media, or, if the cluster is not an airgap install, ask its administrator to check the dspm-license Secret` | On an air-gapped server, copy the media to the host and add `--bundle-dir`. On a connected server, ask your administrator to check the license Secret, or run `nwxctl agent stage-kit` on the server so it serves the agent kit. |
| Too little disk for the media | Free space on the volume that holds `/var/lib/dspm/media`. |
| Media can't download, verify, or unpack | Run the command again. The download resumes. |
| Preflight can't reach the server | Open TCP 6443 from the host to the server, and check DNS for the server's hostname. |

### The Host Joined but Its Name and Labels Are Missing

Message: `the host joined the cluster, but its name and labels were not applied`.

The host is part of the installation, but the last step failed. Pick one of two fixes.

- Run the same command again while the bundle is still valid.
- Open the agent's **Actions** menu on the Agents page, click **Edit**, and set the name and labels there.

Don't generate a new command for a host that already joined. A new command joins the host again as a second node, and the first node stays in the list as **Offline** until you delete it. To clean up, delete the stale agent as [Remove an agent](#remove-an-agent) describes.

### The Agent's Scan Pods Stay in ImagePullBackOff

The pod network between the server and the agent host is blocked. Open UDP 8472 in both directions, as [Network paths](#network-paths) describes.

## Known Limits

### Agents Can't Join After a k3s Change

`nwxctl upgrade` leaves the server's k3s as it was installed and has no k3s upgrade. A node can't run a newer kubelet than its API server. After a release that moves k3s forward, agents can't join a media cluster that you installed from an earlier release, and `nwxctl agent install` stops with an error. This check doesn't affect an agent that already joined. The server accepts agents that use an older k3s than its own.

### Servers Installed Before the Hostname Change

A server installed before the installer added the hostname to the server's certificate needs the fix in [The certificate doesn't cover the join address](#the-certificate-doesnt-cover-the-join-address), or agents must join by IP address.

## Edit an Agent

1. Go to **Configuration > Agents**.
2. In the agent's **Actions** menu, click **Edit**.
3. Change the **Name** or the **Labels**, for example add `region=eu`.
4. Click **Save changes**.

**Test connection** sends a short test task through the agent and confirms it runs. Use it to confirm that a deployed agent can accept work. Success shows **Connection successful**; a failure shows the server's message.

You can rename and relabel the System agent, listed as **Default Agent**, in the same way. Give it a label to pin sources that only the server can reach.

A source pinned to a label that you remove from its last agent keeps the label, and its runs fail until an agent carries the label again. See [Runs with no matching agent](agent-labels.md#when-no-agent-matches).

## Remove an Agent

1. Go to **Configuration > Agents**.
2. In the agent's **Actions** menu, click **Delete**.
3. Click **Delete Agent** to confirm.

A notification reads `Agent "<name>" deleted`, and the agent leaves the list.

Removal takes the agent out of Access Analyzer. The server doesn't connect to the host again, and the agent software stays installed there until you remove it yourself. On the host, run `sudo nwxctl agent uninstall`. It stops the agent's pods without draining them and ends with the command to run on the server, such as `nwxctl kubectl delete node <node-name>`, because an agent can't delete its own node.

You can't remove an agent while a run is in progress on it; the dialog shows "Agent node `<id>` still runs pods. Wait for the runs on it to finish or stop them, then delete it again." Wait for the run to finish, or click **Stop run** in the source's dialog, as [Pause, resume, or stop a run](../../admin/discovery-and-classification/index.md#pause-resume-or-stop-a-run) describes, then try again.

Sources pinned to a label that only the removed agent carried keep the label, and their runs fail until another agent carries it, as [Runs with no matching agent](agent-labels.md#when-no-agent-matches) describes. Edit those sources' **Agent** field, or deploy a replacement agent with the same labels.

The System agent's **Delete** item is unavailable and reads "Hosts the platform and can't be removed".
