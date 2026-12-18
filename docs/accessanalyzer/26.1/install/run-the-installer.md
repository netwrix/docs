---
title: Install Access Analyzer
description: Download the installer, copy the TLS certificate to the server, and run nwxctl install by answering prompts or passing flags.
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

The installer is a single Linux binary, `nwxctl`. Run `nwxctl install` as root on the server, and it checks the hardware, asks for anything you haven't supplied, sets up every service, and prints the address and credentials for the first sign-in.

Before you start, work through [Requirements](../requirements/index.md). You need the license key, the server's fully qualified hostname, the TLS certificate and private key files, the email address and name of the first administrator, and about 16 GB of free disk for the install media.

## Download the Installer

Access Analyzer installs from offline media in both install modes. The modes differ in who downloads the media.

- A **connected** install is the default. You download only the installer. The installer then downloads the release's offline media from Netwrix, verifies it, and installs from it. The cluster stays connected to the internet, but it doesn't pull charts and images from the Netwrix registry. They come from a registry and a git server inside the cluster.
- An **air-gapped** install uses the same media, but you download it in advance and the installer reads it from disk. The server needs no network access and no license key at install time.

Pick one mode and use its tab in this section and in [Run the Installer](#run-the-installer).

The Netwrix package registry hosts the installer binary and the media archive, and your license key authenticates the download. Run these commands on the server, or on a connected machine of the same architecture if the server has no network access.

1. Read your license key into an environment variable. The key doesn't appear on screen, and it stays out of your shell history.

   ```bash
   read -rs LICENSE_KEY && export LICENSE_KEY
   ```

:::note
On Red Hat Enterprise Linux (RHEL) and similar distributions, `/usr/local/bin` usually isn't on the `PATH`, so `nwxctl` can fail with `command not found`. Run it by its full path instead, for example `sudo /usr/local/bin/nwxctl install`.
:::

<Tabs groupId="install-mode">
<TabItem value="connected" label="Connected install">

2. Download the installer for the server's architecture and place it in `/usr/local/bin`.

   ```bash
   ARCH=$(uname -m | sed 's/x86_64/amd64/;s/aarch64/arm64/')
   TMP_FILE=$(mktemp)
   curl -Lf -o "$TMP_FILE" \
     "https://raw.pkg.keygen.sh/v1/accounts/netwrix/artifacts/nwxctl-linux-$ARCH?auth=license:${LICENSE_KEY}&channel=stable"
   sudo install -m 0755 "$TMP_FILE" "/usr/local/bin/nwxctl"
   rm -f "$TMP_FILE"
   ```

3. Confirm it runs.

   ```bash
   nwxctl version
   ```

   A `Host binary` row with a version number means the binary is ready. Before the install, the `Release` row reads `(unreachable: ...)` because there's no cluster yet. An error means the download failed: check the license key and confirm the server can reach `raw.pkg.keygen.sh`, as [Outbound](../requirements/index.md#outbound) describes.

   {/* TODO(owner): recording of the nwxctl download, install, and version check to be made at release, once nwxctl is published to Keygen (R4-report.md: row 1 not recorded) */}

</TabItem>
<TabItem value="airgap" label="Air-gapped install">

2. Confirm the server has at least 25 GB free on the volume that holds the media directory (see [Requirements](../requirements/index.md#server)), then download the installer and the offline install media for the server's architecture.

   ```bash
   ARCH=$(uname -m | sed 's/x86_64/amd64/;s/aarch64/arm64/')
   VERSION='{{appVersion}}'  # the latest release; change it to install an earlier one
   TMP_FILE=$(mktemp)
   curl -Lf -o "$TMP_FILE" \
     "https://raw.pkg.keygen.sh/v1/accounts/netwrix/artifacts/nwxctl-linux-$ARCH?auth=license:${LICENSE_KEY}&channel=stable"
   sudo install -m 0755 "$TMP_FILE" "/usr/local/bin/nwxctl"
   rm -f "$TMP_FILE"

   sudo mkdir -p /etc/dspm/media
   sudo curl -Lf -o "/etc/dspm/media/dspm-airgap-media-v${VERSION}-${ARCH}.tar.gz" \
     "https://raw.pkg.keygen.sh/v1/accounts/netwrix/artifacts/dspm-airgap-media-v${VERSION}-${ARCH}.tar.gz?auth=license:${LICENSE_KEY}&channel=stable"
   ```

   The commands save the installer binary to `/usr/local/bin` and the media archive to `/etc/dspm/media`. The media is about 3.5 GB, so the download takes a while.

   Don't extract the archive, and keep its name as downloaded. The installer reads the version and architecture from the file name. If the server has no network access, run these commands on a connected machine, then copy `/usr/local/bin/nwxctl` and the archive to the server with `scp` or removable media.

3. Confirm the installer runs.

   ```bash
   nwxctl version
   ```

   A `Host binary` row with a version number means the binary is ready. An error means the download failed: check the license key and confirm the machine can reach the Netwrix package registry.

4. Confirm the archive downloaded completely.

   ```bash
   ls -lh "/etc/dspm/media/dspm-airgap-media-v${VERSION}-${ARCH}.tar.gz"
   ```

   The file should be about 3.5 GB. If it's much smaller, the download didn't finish. Repeat step 2.

</TabItem>
</Tabs>

:::note
Keep the `channel=stable` parameter on both downloads. Without it, the registry returns the newest artifact across all channels, which can be a pre-release or development build instead of the latest stable release.
:::

## Copy the TLS Certificate to the Server

The installer expects the certificate at `/etc/dspm/tls.crt` and the private key at `/etc/dspm/tls.key`. If you keep them somewhere else, enter the paths when the installer prompts for them, or pass them with `--tls-cert` and `--tls-key`.

:::tip
Supplying your own certificate isn't the only option. `--generate-self-signed-cert` has the installer generate one for you, so you can skip this section. Or hand issuance and renewal to a certificate authority instead: see [Automatic TLS Certificates](automatic-tls-certificates.md) for Let's Encrypt or another Automatic Certificate Management Environment (ACME) certificate authority, and [AD CS TLS Certificates](adcs-tls-certificates.md) for an on-premises Active Directory Certificate Services (AD CS) certificate authority.
:::

1. Create the directory.

   ```bash
   sudo mkdir -p /etc/dspm/media
   ```

2. Move the certificate and key into place.

   ```bash
   sudo mv /path/to/your.crt /etc/dspm/tls.crt
   sudo mv /path/to/your.key /etc/dspm/tls.key
   ```

3. Restrict the key to root.

   ```bash
   sudo chmod 600 /etc/dspm/tls.key
   ```

If a private certificate authority (CA) issued the certificate, copy its CA bundle too. `/etc/dspm/ca-bundle.pem` is a convenient place; the installer asks for the path.

:::note
The installer rejects the certificate if it doesn't cover the hostname you enter at the **Hostname** prompt. Confirm the certificate's subject before you run the installer:

```bash
openssl x509 -in /etc/dspm/tls.crt -noout -subject -nameopt multiline
```

Enter the exact hostname that appears in the output, for example `commonName=dspm.corp.example.com`.
:::

## Run the Installer

Run `nwxctl install` with `sudo`, using the command for the mode you chose when you downloaded it.

<Tabs groupId="install-mode">
<TabItem value="connected" label="Connected install">

Keep the license key off the command line. `--license-key` and `sudo LICENSE_KEY=...` both put the key in the process list, where any local user can read it. Pass it through the environment instead, with the `LICENSE_KEY` variable you set when you downloaded the installer. If you're in a new shell, set it again first:

```bash
read -rs LICENSE_KEY && export LICENSE_KEY
```

Then run the installer. `--preserve-env=LICENSE_KEY` carries the variable through `sudo` to root.

```bash
sudo --preserve-env=LICENSE_KEY nwxctl install --size <size>
```

`--preserve-env` needs sudo 1.8.21 or later. After the first run, the installer saves the key in `/etc/dspm/installer.yaml`, so later runs need only `sudo nwxctl install`. A run with no flags in a terminal starts the wizard, which asks for the key.

The installer:

1. Checks the license key and finds the release to install. That's the newest stable release, the newest one that matches the constraint you give with `--target-revision`, such as `1.4.*`, or the exact release you give it, such as `1.4.2`. The installer refuses a release older than itself, because the app can't upgrade from older releases.
2. Downloads `dspm-airgap-media-v<version>-<arch>.tar.gz` and checks its SHA-512 checksum. An interrupted download resumes on the next run.
3. Unpacks the media and installs from it.
4. Deletes the media once every application is healthy, along with media from any other release in the same directory. If the install fails, the installer keeps the media, so the next run doesn't download it again.

To install from a release line other than the default `1.*`, add `--target-revision` with a constraint:

```bash
sudo --preserve-env=LICENSE_KEY nwxctl install --size <size> --target-revision <constraint>
```

To install one release and keep the install on it, give `--target-revision` that release, such as `1.4.2`. Automatic updates don't move a pinned install: it stays on that release until you run `nwxctl upgrade --to <version>`, or `nwxctl auto-update on 1.*` to follow releases again.

To preview the install without changing anything, add `--dry-run`. It prints the plan, for example `Would install Access Analyzer 1.* on dspm.corp.example.com (medium, hybrid, downloading 1.*, certificates: none). Nothing changed.` A dry run needs no root on a server with no `/etc/dspm/installer.yaml`. Where that file exists, only root can read it, so run the dry run with `sudo` or it exits with code `3`.

#### Download Progress

The installer always shows download progress, in a style that suits the terminal.

| Terminal | Display |
|---|---|
| 256-color or truecolor, UTF-8 locale, `NO_COLOR` not set | Color bar with transfer rate and time remaining |
| Any other terminal that can redraw a line | Plain `[####----]` bar, redrawn in place |
| A pipe or log file, `TERM=dumb` or unset, or a window narrower than 50 columns | Plain bar, one line every 10% |

If the detection picks the wrong style, force one with `--progress` or `DSPM_PROGRESS`: `auto`, `bar`, `ascii`, or `lines`. For example, `--progress ascii` fixes a progress bar that shows garbled characters.

#### Registry Installs

`nwxctl install` installs from media only: it has no registry mode, and `nwxctl` doesn't convert a registry install. See [Registry installs](convert-or-connect-an-install.md#registry-installs).

{/* TODO(owner): confirm the wording for registry installs */}

</TabItem>
<TabItem value="airgap" label="Air-gapped install">

In air-gapped mode, the installer reads the software it needs from `--bundle-dir` instead of the network, so it needs no license key and makes no outbound calls.

```bash
sudo nwxctl install --mode airgap --bundle-dir /etc/dspm/media/dspm-airgap-media-v<version>-<arch>.tar.gz --size <size>
```

`--bundle-dir` takes the downloaded archive directly. You don't need to extract it first. The installer reads the version and architecture from the file name, unpacks the archive into the [media directory](../requirements/index.md#install-media), and removes the unpacked copy when the install finishes. It leaves your archive where it is. Keep the archive outside the media directory, because the installer cleans that directory.

An extracted directory still works as `--bundle-dir`, and the installer never deletes it.

[Installer reference](installer-reference.md#flags) covers the full `--mode` and `--bundle-dir` flag details.

</TabItem>
</Tabs>

Replace `<size>` with `small`, `medium`, `large`, or `enterprise`. See [Size](../requirements/index.md#size) to pick the one that matches your CPU, RAM, and expected data volume; the installer defaults to `medium` if you omit the flag.

The installer runs its preflight checks first, then collects any value it doesn't have yet. You can let it ask, or supply everything in advance.

<Tabs groupId="install-method">
<TabItem value="prompts" label="Answer the prompts">

When you run the installer with no flags in a terminal, it asks for each value it needs, one screen at a time: the hostname, the mode, the bundle directory for an air-gapped install, the first administrator, the size tier, and the certificate method. `--mode` and `--size` answer the mode and size prompts in advance. A connected install also asks for the license key unless `LICENSE_KEY` is set in the environment. Use `sudo --preserve-env=LICENSE_KEY` to pass it through `sudo`. It asks only for values it doesn't already have, so a re-run skips what you answered before.

1. **Hostname** - enter the fully qualified domain name users open in their browsers, for example `dspm.corp.example.com`. If the server's own name is a valid choice, the installer offers it as a suggestion.
2. **Mode** - choose **hybrid** for a connected install or **airgap** for an install from downloaded media. If you choose **airgap**, the installer then asks for the **Bundle directory**: the release you carried in, as the downloaded archive or an extracted directory.
3. **License Key** - appears only on a connected install when `LICENSE_KEY` isn't set in the environment. Paste your Netwrix license key in the form `XXXX-XXXX-XXXX-XXXX-XXXX-V3`. The installer validates it online before moving on. An air-gapped install skips this prompt.
4. **First Admin Email** and **First Admin Name** - enter the email address of the first administrator, and optionally their full name. The address becomes their username.
5. **Size** - choose the size tier. See [Size](../requirements/index.md#size).
6. **Certificate** - choose how the installer gets the certificate: PEM files, a PFX file, a generated self-signed certificate, or ACME or AD CS. The installer asks this unless you set the certificate with flags or in `installer.yaml`. Choose the self-signed certificate and the installer writes a certificate and key for your hostname to `/etc/dspm/tls.crt` and `/etc/dspm/tls.key`, valid for 365 days, and moves any existing pair to `.bak` files. Browsers warn about a self-signed certificate, so use one for evaluation and replace it before production. If you choose PEM files, the installer then asks for **TLS Certificate File**, **TLS Private Key File**, and **CA Bundle File (optional)**. Press Enter to accept `/etc/dspm/tls.crt` and `/etc/dspm/tls.key`, or enter other paths. Fill in the CA bundle only if a private certificate authority issued the certificate. The installer checks that the certificate and key match, that the certificate hasn't expired, and that it covers the hostname you entered.
7. Check the review screen. It lists the hostname, the license, the first administrator, the size, the mode, the certificate, the storage directory, the mail server when you gave one, and whether auto-update is on. The license key shows only its first and last groups, for example `NWX-••••-••••-7F3Q`. An air-gapped install shows `taken from the bundle (not validated online)` instead.
8. Answer **Yes** to **Install?**. If you answer **No**, the installer exits with code `1` and `error: installation cancelled: review declined`, and installs nothing.

Yes/No prompts submit as soon as you press `y` or `n`, so you don't need to press Enter afterwards.

The wizard doesn't ask for a mail server. Name one with the mail server flags, described in [Mail Server Flags](installer-reference.md#mail-server-flags), or later with `nwxctl mail set`. Until you do, Access Analyzer sends no email.

The recording walks through the prompts for a self-signed certificate, then declines at the review screen.

![The nwxctl install wizard asking for the hostname, mode, first administrator, size tier, and self-signed certificate, then showing the review screen and ending when the install is declined](/images/accessanalyzer/26.1/install/nwxctl-install-wizard.webp)

The installer saves your answers to `/etc/dspm/installer.yaml` before it asks you to confirm the review. If you decline the review, or cancel with Esc or Ctrl-C, the installer exits with `installation cancelled`, and your answers stay in that file. The next run pre-fills them.

</TabItem>
<TabItem value="flags" label="Pass flags">

Pass every value as a flag and the installer asks nothing. Use this form in scripts or over a connection without a terminal, where the installer can't prompt. Without a terminal, `--hostname`, a license key, `--first-admin-email`, one certificate source, and `--yes` are all required, and a missing value exits with code `2` and names the flags. This example installs a connected cluster. It reads the license key from the `LICENSE_KEY` environment variable instead of `--license-key`, which keeps the key out of the process list. To install an air-gapped cluster instead, drop `LICENSE_KEY` and add `--mode airgap --bundle-dir <path-to-archive>`.

```bash
sudo --preserve-env=LICENSE_KEY nwxctl --no-input install \
  --hostname dspm.corp.example.com \
  --tls-cert /etc/dspm/tls.crt \
  --tls-key /etc/dspm/tls.key \
  --size medium \
  --first-admin-email admin@corp.example.com \
  --first-admin-name "Alice Smith" \
  --accept-warnings \
  --yes
```

`--accept-warnings` lets the install continue past preflight warnings. Without a terminal the installer can't ask you, so it exits with code `2` on warnings unless you pass this flag. Leave it out the first time if you'd rather see the warnings and decide. `--yes` skips the review screen.

To send product email through your mail server, add `--mail-host` and `--mail-from`, plus any other [mail server flags](installer-reference.md#mail-server-flags). Without `--mail-host`, Access Analyzer sends no email.

`--size` defaults to `medium` when you omit it. Pass `--tls-cert` and `--tls-key` together. Without a terminal there's no default certificate path, so give one certificate source: those two flags, `--tls-pfx`, `--generate-self-signed-cert`, or an `--issuer-mode` other than `none`. Add `--ca-bundle <path>` for a certificate from a private certificate authority.

If `/etc/dspm/installer.yaml` exists from an earlier run and you're in a terminal, the installer still shows the review screen before it starts. Add `--yes` to skip it.

Every flag also has an environment variable, listed in the [Installer reference](installer-reference.md).

</TabItem>
<TabItem value="yaml" label="installer.yaml">

Whether you answer prompts or pass flags, the installer saves the following values to `/etc/dspm/installer.yaml`. A later run reads this file first and asks for (or requires) only the values that are still missing.

```yaml
first-admin-email: admin@example.com
first-admin-name: Jane Doe
hostname: dspm.example.com
license-key: XXXX-XXXX-XXXX-XXXX-XXXX-XXXX-XXXX-XXX9
tls-cert: /etc/dspm/tls.crt
tls-key: /etc/dspm/tls.key
ca-bundle: /etc/dspm/ca-bundle.pem
```

`ca-bundle` appears only if you gave a CA bundle path. The installer stores the license key in plain text in this file, so restrict access to it the same way you restrict `/etc/dspm/tls.key`.

</TabItem>
</Tabs>

## Preflight Checks

The installer checks the server first. Each check prints one row marked ✓ for a pass, ⚠ for a warning, or ✗ for a failure. A warning or failure also gets a `Next:` line that names the fix, and the list ends with a count, for example:

```text
⚠  Staging   3.2 GB free on /var/lib/rancher/k3s/bundle-tmp; the 4.1 GB install bundle is expanded there and wants about 8.2 GB
     Next: free space in /var/lib/rancher/k3s/bundle-tmp or pass --tmp-dir DIR

14 passed, 1 warnings, 0 failed.
```

To run the same checks without installing, use `sudo nwxctl preflight`. It checks CPU, memory, and disk for the size tier the install will use. It reads the tier from `/etc/dspm/installer.yaml`, or uses `medium` when that file doesn't exist, and it has no `--size` flag. On a host meant for a smaller tier, run it after the answers file sets the tier, or expect the CPU and memory checks to fail for `medium` with exit code `30`. Add `--airgap --bundle-dir <path>` to check an air-gapped host and its media.

A ✗ stops the install with exit code `30`. There's no way to override it: fix the server or choose a smaller size, then run the installer again. Failures cover CPU cores, RAM, the 40 GB disk floor, DNS resolution of the hosts the installer connects to, and the availability of cgroups, a kernel feature the platform depends on.

A ⚠ is a condition the install can continue past, such as less disk than the size recommends, less than about 16 GB free for the install media, less than 10 GB free on the volume that holds `/var/log`, no time-sync service, antivirus software that may need exclusions, or a hostname that resolves to an address on this server's networks that the server can't reach (often a stale `/etc/hosts` entry). In a terminal the installer asks **Continue despite these warnings?**; answer **Yes** to continue. Without a terminal, warnings stop the install with exit code `2` unless you pass `--accept-warnings`.

The full list of checks, thresholds, and messages is in the [Installer reference](installer-reference.md#preflight-checks). The installer also writes the complete result of each run to `/var/log/dspm-preflight.json` (a `--dry-run` doesn't write it).

## Install Phases

After the checks and prompts, the installer validates the certificate and hostname, confirms the license key online, and saves your answers. Then it works through these phases, printing a progress line for each. The recording, sped up, shows a connected install at the `micro` size from install media already on the server (`--bundle-dir`), from the command to the install summary:

![nwxctl install run with --bundle-dir at the micro size, checking the host, installing the platform, deploying every component, creating the first administrator, and printing the install summary](/images/accessanalyzer/26.1/install/nwxctl-install-phases.webp)

1. Downloads and verifies the install media on a connected install, as [Run the Installer](#run-the-installer) describes. An air-gapped install unpacks the archive you supplied instead.
2. Sets up the platform Access Analyzer runs on, including the in-cluster registry and git server. The installer waits up to 5 minutes for the platform to become ready.
3. Loads and starts the Access Analyzer services from the media. A live line reads `Starting Access Analyzer (<n> of <total> services running)` and counts up. The installer waits up to 30 minutes for every service to become healthy.
4. Creates the first administrator account, under `Provisioning first admin user...`.

If the platform or the services don't become ready inside those limits, the installer stops with a non-zero exit code; the [Installer reference](installer-reference.md#exit-codes) lists the codes. If an application's sync fails while the installer waits, the installer stops at once instead of waiting out the 30 minutes. It exits with code `1` and names the application and the error ArgoCD recorded, for example `an application's sync failed: <application>: <message>`. Fix the cause, run `sudo nwxctl component sync <application>` and then `sudo nwxctl component sync netwrix`, then run `sudo nwxctl status --wait`. If the applications are still starting when the wait ends, the installer exits with code `40`. If creating the first administrator fails, the installer prints a warning and still finishes. The installer logs everything it does to `/var/log/dspm-installer.log`.

<details>
<summary>Troubleshooting: check per-service status in ArgoCD</summary>

The installer's progress line reports only how many services are running, not which ones are degraded. If phase 2 is taking longer than expected and you need a visual, service-by-service view, open the ArgoCD UI.

Retrieve the initial admin password:

```bash
sudo kubectl get secret -n argocd argocd-initial-admin-secret -o jsonpath='{.data.password}' | base64 -d && echo
```

Forward the ArgoCD server so you can reach it in a browser:

```bash
sudo kubectl port-forward -n argocd svc/argocd-server 8080:80 --address 0.0.0.0
```

Open `http://<server-address>:8080`, sign in as `admin` with the password you retrieved, and check each application's health and sync status.

</details>

## Troubleshooting the Media Download

**The install stops and says the cluster was installed from the registry, or that an unfinished registry install left `/etc/rancher/k3s/registries.yaml` on this host.** The install exits with code `1` and changes nothing, because `nwxctl` has no registry mode. If the host has a registry install, back up what you need, run `sudo nwxctl uninstall` (it deletes all the install's data), then install again. If nothing is installed and only the file is left, delete `/etc/rancher/k3s/registries.yaml`, then install again. See [Registry installs](convert-or-connect-an-install.md#registry-installs). {/* TODO(owner): confirm the wording for registry installs */}

**The install stops and mentions free space.** Free space on the media volume, or point the media elsewhere with `--tmp-dir`. The check counts media from other releases as free, because the installer would delete them, but it deletes nothing unless the check passes.

**The download stops partway.** Run the same command again. The installer resumes an interrupted download and keeps verified media from a failed install, so it doesn't download it twice.

**The progress bar shows garbled characters.** Run `nwxctl install` with `--progress ascii`, or set `DSPM_PROGRESS=ascii`.

**The install stops with exit code `16`, or `15` for an air-gapped install, and names `dspm-installer 1.3.1-alpha.7 or newer`.** You ran the old installer, `dspm-installer` 1.0.23, which can't install 1.4.0 or later. Nothing changed. [Download the installer](#download-the-installer), which is `nwxctl`, and run `nwxctl install` as [Run the Installer](#run-the-installer) describes.

## Install Summary

The installer prints a summary. It contains:

- The web application URL, `https://<hostname>`.
- **First Admin Credentials**: the **Username**, which is the email address you gave, and a one-time **Password**.
- A reminder to allow inbound port 443 through the firewall.
- The installation log path, `/var/log/dspm-installer.log`.

Copy the password somewhere safe. It works once, and Access Analyzer asks you to replace it when you first sign in. Then open the URL in a browser and continue with [Sign in for the first time](first-sign-in.md), which also explains how to read the password back from the server if you lose it.
