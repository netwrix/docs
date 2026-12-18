---
title: Installer Reference
description: The nwxctl flags, environment variables, configuration file keys, exit codes, preflight checks, and the commands that upgrade, connect, add agents, and replace certificates.
sidebar_position: 6
---

`nwxctl install` takes its settings from four places. A flag overrides an environment variable, an environment variable overrides the configuration file, and the configuration file overrides the built-in default. When the installer runs in a terminal, it prompts for any required value still missing; without a terminal, a missing required value is an error.

```bash
nwxctl install [flags]
nwxctl preflight [flags]
nwxctl status --wait [flags]
nwxctl upgrade [flags]
nwxctl upgrade-status [flags]
nwxctl downgrade [flags]
nwxctl connect [flags]
nwxctl agent install --server <url> --token <bundle> --name <name> [flags]
nwxctl cert update [flags]
nwxctl cert rollback [flags]
nwxctl mail show|set|unset|test [flags]
nwxctl backup create|list|restore <target> [flags]
nwxctl backup schedule show|set [flags]
nwxctl --help
nwxctl version
```

Run `nwxctl <command> --help` for what each command and flag does. Every command name is flat: there's no `server` group. To pick a command for your situation:

- Install on a new server: `nwxctl install`. See [Run the installer](run-the-installer.md).
- Check a host before an install or upgrade: `nwxctl preflight`. See [Preflight-only mode](#preflight-only-mode).
- Resume the wait after an install or upgrade times out: `nwxctl status --wait`. See [Wait for the services](#wait-for-the-services).
- Upgrade a connected install: `nwxctl upgrade`. See [Upgrade to a new version](upgrade-to-a-new-version.md).
- Upgrade an air-gapped install: `nwxctl upgrade --bundle-dir <path>`. See [Upgrade to a new version](upgrade-to-a-new-version.md).
- Go back to an earlier release: `nwxctl downgrade`. See [Rolling back to a previous version](roll-back-to-a-previous-version.md).
- Upgrade a registry install: `nwxctl` can't. Convert it first. See [Registry installs](convert-or-connect-an-install.md#registry-installs). {/* TODO(owner): confirm the wording for registry installs */}
- Connect an air-gapped install that now has internet access: `nwxctl connect`. See [Convert or connect an install](convert-or-connect-an-install.md#connect-an-air-gapped-install).
- Add an agent on a separate Linux host: `nwxctl agent install`. See [The `agent install` command](#the-agent-install-command).
- Replace or roll back the TLS certificate: `nwxctl cert update` and `nwxctl cert rollback`. See [Rotate the TLS certificate](rotate-the-tls-certificate.md).
- Set the mail server Access Analyzer sends email through, or test it: `nwxctl mail`. See [The `mail` commands](#the-mail-commands).
- Back up, change when backups run and how many are kept, or restore a database: `nwxctl backup`. See [The `backup` commands](#the-backup-commands).
- Check health, read logs, and run day-to-day checks: see [Run common operations with nwxctl](run-common-operations-with-nwxctl.md) and [View and export logs](view-and-export-logs.md).

## Flags

Two environment variable names need care: `--hostname` reads `DSPM_HOSTNAME`, not `HOSTNAME`, because the shell sets `HOSTNAME` itself, and `--yes` has no environment variable.

### Global Flags

These flags work on every command.

| Flag | Default | Description |
|---|---|---|
| `--no-input` | off | Never prompt. A command that would prompt exits with code `2` and names the flag to give. It's implied when standard input isn't a terminal. |
| `--log-level` | `info` | Detail the installer writes to the log file: `debug`, `info`, `warn`, or `error`. |
| `--log-path` | `/var/log/dspm-installer.log` | Path to the installer's log file. |
| `--kubeconfig` | `/etc/rancher/k3s/k3s.yaml` | Path to the kubeconfig file. |
| `--argocd-namespace` | `argocd` | Kubernetes namespace for ArgoCD. A media install doesn't support a non-default value. |
| `--tmp-dir` | `/var/lib/rancher/k3s/bundle-tmp` | The directory the offline package manager expands the media into. It accepts `/dev/shm`, so a host with enough free RAM can expand the media in memory. See [Install media](../requirements/index.md#install-media). |

### Install Flags

| Flag | Environment variable | Default | Description |
|---|---|---|---|
| `--license-key` | `LICENSE_KEY` | none | Netwrix license key. Required unless you pass `--mode airgap`. The installer validates it online before the install starts. Prefer the `LICENSE_KEY` environment variable: a flag value is visible in the process list. |
| `--mode` | `DSPM_AIRGAP` (`true` selects `airgap`) | `hybrid` | `hybrid` downloads releases through the version poller. `airgap` installs fully offline from the media at `--bundle-dir`, with no network calls and no license key needed at install time. `airgap` requires `--bundle-dir`. |
| `--bundle-dir` | `DSPM_BUNDLE_DIR` | none | Path to the offline install media: the downloaded `.tar.gz` archive or an extracted directory. Required with `--mode airgap`. Netwrix publishes media for both `amd64` and `arm64`; download the media that matches the host's architecture, since the installer rejects media built for the wrong one. The installer reads the version and architecture from the archive's file name, so keep the name as downloaded. On a hybrid install, `--bundle-dir` seeds the install from media you already have. |
| `--hostname` | `DSPM_HOSTNAME` | none | Fully qualified domain name users open in their browsers. The installer lowercases it before use. |
| `--first-admin-email` | `FIRST_ADMIN_EMAIL` | none | Email address of the first administrator. Required. Becomes that person's username. |
| `--first-admin-name` | `FIRST_ADMIN_NAME` | none | Full name of the first administrator. |
| `--tls-cert` | `TLS_CERT_FILE` | `/etc/dspm/tls.crt` in the wizard; none without a terminal | PEM TLS certificate file, full chain with the leaf certificate first. Requires `--tls-key`. |
| `--tls-key` | `TLS_KEY_FILE` | `/etc/dspm/tls.key` in the wizard; none without a terminal | PEM TLS private key file. Requires `--tls-cert`. |
| `--ca-bundle` | `TLS_CA_BUNDLE_FILE` | none | PEM certificate authority (CA) bundle. Needed when a private CA issued the certificate. |
| `--tls-pfx` | `TLS_PFX_FILE` | none | PFX or P12 file, in place of `--tls-cert` and `--tls-key`. |
| `--tls-pfx-password-file` | `TLS_PFX_PASSWORD_FILE` | none | File that holds the PFX password. Without it, the installer reads `NWX_TLS_PFX_PASSWORD` or prompts. |
| `--generate-self-signed-cert` (alias `--self-signed`) | `DSPM_GENERATE_SELF_SIGNED_CERT` | `false` | Generate a self-signed certificate and key pair at the resolved TLS paths instead of requiring one on disk. Requires `--hostname` and absolute `--tls-cert` and `--tls-key` paths. You can't combine it with `--tls-pfx` or with a CA bundle, whether the bundle comes from `--ca-bundle`, `TLS_CA_BUNDLE_FILE`, or a `ca-bundle` line in `/etc/dspm/installer.yaml`; delete that line before you run the installer again with this flag. The installer generates a new pair on every run. It renames an existing certificate or key at those paths to a `.bak` file (`.bak.2`, `.bak.3`, and so on if that name is taken) rather than reusing it. It skips generation under `--dry-run`. |
| `--tls-cert-validity-days` (alias `--cert-days`) | `DSPM_TLS_CERT_VALIDITY_DAYS` | `365` | Validity period, in days, for a certificate `--generate-self-signed-cert` generates. Maximum `36500`. |
| `--issuer-mode` (alias `--cert-manager-issuer-mode`) | `CERT_MANAGER_ISSUER_MODE` | `none` | Hand issuance and renewal of the `dspm-tls` certificate to cert-manager instead of managing it yourself: `none`, `selfsigned`, `adcs`, or `acme`. Don't combine it with a certificate flag. See [Automatic TLS Certificates](automatic-tls-certificates.md) for the `acme` mode. The installer saves this to `/etc/dspm/installer.yaml`, so later runs keep the mode — see [Configuration File](#configuration-file). |
| `--connector-proxy` | `DSPM_CONNECTOR_PROXIES` (a comma-separated list of `NAME=URL`) | none | Route a connector through an HTTP proxy, as `NAME=URL`. `NAME` is `active-directory`, `entra-id`, `file-server`, or `sharepoint`. Repeat the flag for more connectors. Change proxies later with `nwxctl proxy set`. |
| `--size` | `SIZE` | `medium` | Deployment size: `small`, `medium`, `large`, or `enterprise`. Case-insensitive. See [Size](../requirements/index.md#size) for the CPU, RAM, and disk each size requires. A re-run on an existing install never shrinks it. Without `--size`, `SIZE`, or a `size:` key in `/etc/dspm/installer.yaml`, the re-run keeps the installed size, and a smaller size exits with code `1`. To grow an install, pass a larger `--size`, or run `nwxctl resize`, which also grows the volume claims. See [Change the deployment size](change-the-deployment-size.md). |
| `--target-revision` | `TARGET_REVISION` | `1.*` | The releases the version poller follows afterwards, as a constraint such as `1.*` or `1.4.*`, or one exact release such as `1.4.2`, which pins the install to it: automatic updates don't move it until `nwxctl upgrade --to <version>` or `nwxctl auto-update on 1.*`. The default installs the latest 1.x release. |
| `--progress` | `DSPM_PROGRESS` | `auto` | Download progress style: `auto`, `bar`, `ascii`, or `lines`. Also applies to `upgrade`. See [Download progress](run-the-installer.md#download-progress). |
| `--storage-dir` | `DSPM_STORAGE_DIR` | `/var/lib` | Directory holding everything the Kubernetes platform writes: container image layers, the server datastore, and every persistent volume. Set it at install time only. It also moves the install media to `<dir>/dspm/media`. See [Storage Location](#storage-location) and [Install media](../requirements/index.md#install-media). |
| `--postgres-data-dir` | `POSTGRES_DATA_DIR` | none | Custom directory for the application database's data. |
| `--clickhouse-data-dir` | `CLICKHOUSE_DATA_DIR` | none | Custom directory for the analytics store's data. |
| `--log-exports-storage` | `LOG_EXPORTS_STORAGE` | none | Persistent volume claim (PVC) size for log exports, such as `10Gi`. |
| `--accept-warnings` | `ACCEPT_WARNINGS` | `false` | Continue past preflight warnings without asking. |
| `--skip-preflight` | `SKIP_PREFLIGHT` | `false` | Skip the preflight checks. For testing only. |
| `--config` | none | `/etc/dspm/installer.yaml` | Answers file to read. Flags override it. See [Configuration File](#configuration-file). |
| `--yes` | none | `false` | Skip the review screen. Without a terminal, `--no-input` stops at the review screen unless you pass `--yes`. |
| `--dry-run` | none | `false` | Print the planned actions and exit without installing. Needs no root and writes no configuration file. |
| `--help` | — | — | Print flag help and exit. |

The defaults for `--tls-cert` and `--tls-key` apply only in the wizard, when you omit both flags. Supplying one without the other is an error: `--tls-cert and --tls-key must both be provided together`. Without a terminal there's no default certificate path.

Without a terminal, `--hostname`, a license key (unless air-gapped), `--first-admin-email`, one certificate source, and `--yes` are required. A missing value exits with code `2` and names the flags. A certificate source is `--tls-cert` with `--tls-key`, `--tls-pfx`, `--generate-self-signed-cert`, or an `--issuer-mode` other than `none`.

### Storage Location

By default, everything the Kubernetes platform writes goes under `/var/lib/rancher/k3s`: extracted container image layers and every container's writable layer, the server datastore, and, under `storage/`, every persistent volume in the cluster (PostgreSQL, ClickHouse, NATS, Redis, Prometheus, Metabase, log exports, and PostgreSQL backups). The image layers alone take about 13 GB, and the volumes then grow toward the disk figure for the chosen `--size`.

`--storage-dir` replaces `/var/lib`, so the whole tree moves to a mount you choose and you don't have to add space to `/var/lib`:

```bash
sudo --preserve-env=LICENSE_KEY nwxctl install \
  --hostname dspm.corp.example.com \
  --storage-dir /data
```

This puts the platform's data directory at `/data/rancher/k3s` and the volumes at `/data/rancher/k3s/storage`. The `rancher/k3s` tail mirrors the default layout and means the installer owns a subdirectory of your mount rather than the mount itself, so `nwxctl uninstall` can clean up completely without touching anything else you keep on `/data`.

- **The directory doesn't need to exist, but some ancestor of it must.** The installer accepts `--storage-dir /data/dspm/storage` when only `/data` exists and rejects the path when nothing above it does. A mistyped path whose volume isn't mounted would otherwise fill the root filesystem, which is the problem this flag exists to avoid.
- **The installer rejects some paths.** The path must be absolute and can't be `/`. It can't be, or sit under, `/bin`, `/sbin`, `/boot`, `/dev`, `/etc`, `/lib`, `/lib64`, `/proc`, `/root`, `/run`, `/sys`, `/usr`, or `/var/log`, so `/usr/local/dspm` and `/root/dspm` both fail. It can't contain quotes, backslashes, `$`, spaces, tabs, newlines, or the characters `*`, `?`, `[`, and `]`. The nearest existing ancestor must be a directory the installer can write to.
- **A small residual stays on `/var/lib`.** The platform hardcodes the kubelet root at `/var/lib/kubelet`, so pod-local `emptyDir` volumes and rotated container logs under `/var/log` don't move. The charts cap each workload's ephemeral storage at 2 GiB, so preflight only warns when `/var/lib` has less than 10 GB free, while free space on the storage mount is a hard requirement.
- **Set it at install time.** On a server that already has a cluster, the installer compares `--storage-dir` with the directory the cluster uses. If they differ, it exits with code `1` and changes nothing. That includes re-running a relocated install without `--storage-dir`, because the default `/var/lib` no longer matches. The check is best-effort and doesn't run when the installer can't read the installed data directory. Without it, pointing an existing install at a new directory wouldn't migrate anything: the platform would come up as a new, empty cluster and leave every volume, secret, and database stranded at the old path. To move deliberately, run `nwxctl uninstall` first, then install again with the new `--storage-dir`.
- **`nwxctl uninstall` deletes it.** The uninstall removes the relocated data directory and its volumes but leaves the `--storage-dir` parent itself in place. It preserves any directory that's a mountpoint, so it can leave the tree behind; the installer checks afterward and names the path if it survived instead of reporting a clean uninstall.
- **`--postgres-data-dir` and `--clickhouse-data-dir` are independent.** Each replaces one service's volume with a static host-path volume, so a service with its own directory doesn't use the storage directory at all. `nwxctl uninstall` leaves those directories behind and says so.

The interactive wizard doesn't ask for the storage directory. Pass `--storage-dir`, and the installer saves it to the [configuration file](#configuration-file) as `storage-dir`, so re-runs keep it.

### Advanced Flags

These flags control the underlying Kubernetes platform, ArgoCD, and Helm chart the installer manages. `nwxctl install --help-advanced` lists them. Most installs never need them — they exist for troubleshooting and custom environments.

| Flag | Default | Description |
|---|---|---|
| `--k3s-version` | `{{k3sVersion}}` | K3s version to install. |
| `--k3s-name` | `dspm` | K3s service and instance name. |
| `--argocd-version` | `{{argocdVersion}}` | ArgoCD image tag. |
| `--argocd-reconciliation-timeout` | `1h` | How often ArgoCD self-heals configuration drift. The version-poller CronJob detects new releases separately. |
| `--disable-dex` | `true` | Disable the Dex identity provider. |
| `--disable-notifications` | `true` | Disable the ArgoCD notifications controller. |
| `--helm-namespace` | `default` | Kubernetes namespace for the Helm chart. |
| `--helm-values` | none | Path to a Helm values YAML file. |
| `--chart` | none | Chart name, for custom chart sources. |
| `--repo` | none | Helm repository URL, for custom chart sources. |
| `--release` | none | Helm release name, for custom chart sources. |
| `--local-charts-dir` | none | Mount a local Helm chart directory into `argocd-repo-server` and install from it with a `file://` source, instead of a remote repository. Also read from `LOCAL_CHARTS_DIR`. |
| `--set` | none | Inline Helm value override in `key=value` form. Repeatable. |
| `--in-cluster` | `false` | Run as the in-cluster upgrade Job. The app uses this flag. Don't run it on the host. |

Registry mode is gone, so `nwxctl install` refuses `--use-mirrored-images`. It also refuses, before it changes anything, a cluster that was installed from the Keygen registry, and a host where an unfinished registry install left `/etc/rancher/k3s/registries.yaml` naming the Keygen registry. Remove the cluster with `nwxctl uninstall` (it deletes all its data, so back up what you need), or delete that file when nothing is installed, then install again. `nwxctl uninstall` replaces the old uninstall flags. See [Uninstall](#uninstall).

A custom data directory must be an absolute path to an existing, writable directory. It can't be `/`, can't sit under `/bin`, `/sbin`, `/boot`, `/dev`, `/etc`, `/lib`, `/lib64`, `/proc`, `/root`, `/run`, `/sys`, `/usr`, or `/var/log`, and can't contain quotes, backslashes, dollar signs, or backticks.

### Uninstall

`nwxctl uninstall` uninstalls k3s and permanently deletes all Access Analyzer data. It runs on the host and needs root. It asks for confirmation. Pass `--yes` to skip the question. Without `--yes`, `--no-input` stops with exit code `2`. Directories you gave with `--postgres-data-dir` and `--clickhouse-data-dir`, and local backups, stay in place, and the command names them. There's no `--dry-run`.

### Repair

`nwxctl repair` re-runs every install step on a server that already has Access Analyzer, using the answers in `/etc/dspm/installer.yaml`. It runs on the host, needs the Kubernetes API to answer, and keeps the installed release even when the answers file names a newer one. An air-gapped repair needs the media for the installed release. Pass `--accept-warnings` to continue past preflight warnings. Without a terminal, a warning exits with code `2` unless you pass it.

A failed preflight check exits with code `30`. A step that fails exits with code `1`, as does a server with no install, and a cluster that doesn't answer exits with code `10`. Like an install, a repair stops with exit code `1` at the first application whose sync fails, and exits with code `40` when the applications aren't healthy within the wait.

### Certificate Manager Flags

The installer reads the following flags only when `--issuer-mode` selects the matching mode: the Automatic Certificate Management Environment (ACME) flags apply to `acme`, and the Active Directory Certificate Services (AD CS) flags apply to `adcs`. The same flags exist on `nwxctl cert issuer set`, which changes the mode on a running install. See [Automatic TLS Certificates](automatic-tls-certificates.md) for `acme` and `selfsigned`, and [AD CS TLS Certificates](adcs-tls-certificates.md) for `adcs`.

| Flag | Environment variable | Default | Description |
|---|---|---|---|
| `--acme-email` | `ACME_EMAIL` | none | Email address for the ACME account. Required in `acme` mode. |
| `--acme-server` | `ACME_SERVER` | Let's Encrypt production | ACME directory URL. Point this at a private ACME certificate authority (CA) for internal issuance. |

| Flag | Environment variable | Default | Description |
|---|---|---|---|
| `--adcs-url` | `ADCS_URL` | none | The Active Directory Certificate Services (AD CS) server's `/certsrv` web enrollment endpoint URL. Required in `adcs` mode. |
| `--adcs-username` | `ADCS_USERNAME` | none | NT LAN Manager (NTLM) enrollment account for the AD CS server. Required in `adcs` mode. |
| `--adcs-password` | `NWX_ADCS_PASSWORD` | none | Password for `--adcs-username`. Required in `adcs` mode. Prefer the environment variable: a flag value is visible in the process list. The installer never persists it to the configuration file or logs it. |
| `--adcs-template` | `ADCS_TEMPLATE` | `WebServer` | Certificate template to request from the AD CS server. |
| `--adcs-ca-bundle` | `ADCS_CA_BUNDLE` | none | PEM bundle for TLS to the AD CS server itself. This is separate from `--ca-bundle`, which covers Access Analyzer's own certificate chain. |

:::warning
Set Extended Protection for Authentication (EPA) on the AD CS server's `/certsrv` endpoint to **Off** or **Allow**, not **Required**. The `adcs` issuer authenticates over NTLM without channel-binding tokens, so a `/certsrv` endpoint that requires EPA rejects every enrollment attempt with HTTP 401.
:::

:::note
cert-manager's certificate signing request carries only Common Name and Organization in the subject. If the AD CS certificate template you name with `--adcs-template` requires Organizational Unit, Country, State, or Locality, AD CS rejects the enrollment.
:::

There's no interactive wizard step for `adcs` mode — configure it with flags only.

### Mail Server Flags

Pass these flags to name the mail server Access Analyzer sends email through. Without `--mail-host`, the relay discards all email. The flags match those of `nwxctl mail set`, which changes the mail server on a running install: see [The `mail` commands](#the-mail-commands).

| Flag | Environment variable | Default | Description |
|---|---|---|---|
| `--mail-host` | `NWX_MAIL_HOST` | none | The mail server's DNS name or IPv4 address. |
| `--mail-port` | `NWX_MAIL_PORT` | `587` | The mail server's port. |
| `--mail-tls` | `NWX_MAIL_TLS` | `starttls` | `starttls`, `implicit` (use with port `465`), or `none`. |
| `--mail-tls-verify` | `NWX_MAIL_TLS_VERIFY` | `true` | Verify the mail server's certificate. It must stay on when the relay signs in. |
| `--mail-from` | `NWX_MAIL_FROM` | none | The address Access Analyzer sends email from. Required with `--mail-host`. |
| `--mail-sender-domains` | `NWX_MAIL_SENDER_DOMAINS` | none | More sender domains the relay accepts, comma-separated. |
| `--mail-recipient-domains` | `NWX_MAIL_RECIPIENT_DOMAINS` | any domain | The domains email may go to, comma-separated. |
| `--mail-username` | `NWX_MAIL_USERNAME` | none | The account the relay signs in to the mail server with. |
| `--mail-password-file` | `NWX_MAIL_PASSWORD_FILE` | none | A file that holds the password. It can't be under `/etc/dspm` or `/var/lib/dspm`. |
| none | `NWX_MAIL_PASSWORD` | none | The password itself, in place of the file. |

The installer reads the password only when the same run gives the username, through `--mail-username` or `NWX_MAIL_USERNAME`. A password without a username is an error. A username without a password is an error too, with exit code `2`, unless the cluster on this server already stores credentials for that username. The installer stores the password only in the `smtp-relay-credentials` secret, and never saves it or the password file's path in `/etc/dspm/installer.yaml`.

```bash
sudo nwxctl install ... \
  --mail-host smtp.corp.example.com \
  --mail-from access-analyzer@corp.example.com \
  --mail-username relay-user \
  --mail-password-file /root/relay.pw
```

### Value Checks

The installer rejects bad values before it changes anything on the server.

| Value | Rules |
|---|---|
| License key | Letters, digits, hyphens, and underscores only. The installer checks it online; an expired, suspended, unknown, or invalid key stops the install. |
| Hostname | Must contain a dot, must not be an IP address, must not end in `.localhost`, and must not exceed 253 characters. Each dot-separated part is 1 to 63 letters, digits, or hyphens and can't start or end with a hyphen. |
| First administrator email | A plain address such as `admin@corp.example.com`, with a dotted domain and without a display name, quotes, backslashes, or spaces. The installer lowercases it before use. |
| TLS certificate and key | PEM. The pair must match, the certificate must not be expired, and its Subject Alternative Names must include the hostname. A certificate that expires within 30 days produces a warning in the log. |
| CA bundle | PEM with at least one certificate. The TLS certificate must chain to it. If the TLS certificate is self-signed and you give no bundle, the installer uses the certificate as its own bundle. |

## Configuration File

The installer keeps its answers in `/etc/dspm/installer.yaml`. `--config` names another file. It writes the file itself: after every confirmed prompt in an interactive run, or once after license validation in a flag-driven run. On the first save it prints `Progress saved to /etc/dspm/installer.yaml — future runs will pre-fill these values.` A later run reads the file and asks only for what's still missing, so a canceled install resumes where it stopped.

Keys are the flag names. The installer writes `license-key`, `hostname`, `first-admin-email`, `first-admin-name`, `tls-cert`, `tls-key`, `ca-bundle`, and `cert-manager-issuer-mode`, plus `target-revision` when it's anything other than `1.*`, `storage-dir` when you set one other than `/var/lib`, and `connector-proxies`, which maps each connector to its proxy URL. When you name a mail server, it also writes `mail-host`, `mail-port`, `mail-tls`, `mail-tls-verify`, `mail-from`, `mail-sender-domains`, `mail-recipient-domains`, and `mail-username`, and `nwxctl mail set` and `nwxctl mail unset` keep them current. A `mail-password` or `mail-password-file` key is never kept: the installer removes it the next time it saves. It keeps any keys you add, and never saves operational flags such as `--accept-warnings`, `--yes`, `--dry-run`, and `--skip-preflight`. You can also write the file by hand before the first run.

```yaml title="/etc/dspm/installer.yaml"
license-key: XXXX-XXXX-XXXX-XXXX-XXXX-V3
hostname: dspm.corp.example.com
first-admin-email: admin@corp.example.com
first-admin-name: Alice Smith
tls-cert: /etc/dspm/tls.crt
tls-key: /etc/dspm/tls.key
ca-bundle: /etc/dspm/ca-bundle.pem
```

The file holds the license key, so the installer creates it owned by root with mode `0600` inside a `0755` directory. A later run without `sudo` can't read it; the error ends with `re-run with sudo, or remove the file`. If `/etc/dspm/installer.yaml` doesn't exist, the installer also looks for `~/.dspm/installer.yaml`. `--dry-run` never writes the file.

`nwxctl config show` prints the file with the license key hidden. `nwxctl config edit --set <key>=<value>` changes keys without an editor. The keys it accepts are `size`, `hostname`, `target-revision`, `issuer-mode`, and `connector-proxies.<name>`. `target-revision` takes a constraint such as `1.*`, as `nwxctl auto-update on` does, not an exact release. It and the proxies apply at once. `size`, `hostname`, and `issuer-mode` print the command to run, such as `nwxctl resize large`. Add `--dry-run` to preview the change.

When the file supplies every required value and the installer runs in a terminal, it shows the review screen and asks **Install?** before it starts. Declining the review exits with code `1` and `error: installation cancelled: review declined`, and the answers file stays. Pass `--yes` to skip the question.

When you run `nwxctl install` again with the same settings on a server that is already installed and healthy, it changes nothing. It exits with code `0` before the preflight checks and prints `DSPM v<version> is already installed on this host and healthy; nothing was changed.`, with the command for each change: `sudo nwxctl upgrade`, `sudo nwxctl cert update`, `sudo nwxctl resize <tier>`, or a re-run with the flag you want changed. To re-apply every step anyway, run `sudo nwxctl repair`. A run that failed partway, or one that follows an edit to `installer.yaml`, is a full install again.

## Exit Codes

`nwxctl help exit-codes` prints the full table. The numbers are stable across releases, so scripts can branch on them.

| Code | Meaning |
|---|---|
| 0 | Success. |
| 1 | A check failed or the command couldn't do what you asked. The message says what, usually with a `Next:` line. |
| 2 | Bad usage: an unknown command or flag, a missing argument, or a missing required value without a terminal. Also preflight warnings under `--no-input`, which `--accept-warnings` accepts. |
| 3 | The command needs root. Run it with `sudo`. |
| 10 | The cluster isn't reachable: the Kubernetes API is down, or `--kubeconfig` is wrong. Also a cluster that runs a release from before the nwxctl pod: run `nwxctl version` to see what it runs. Host commands still run. |
| 16 | Automated sync is off for `netwrix`, so an upgrade would never apply. While a database restore holds automated sync, `nwxctl upgrade`, `nwxctl downgrade` and `nwxctl auto-update on` exit `16` too: finish the restore first, then run the commands it prints. |
| 20 | No release matches, or the release has no media for this architecture. |
| 21 | The media was rejected: it's missing, has a bad signature, or is for another architecture. |
| 30 | Preflight checks failed (`--accept-warnings` covers only warnings). |
| 40 | The command timed out waiting. After `upgrade` or `downgrade`, it can also mean that running scans didn't stop within `--drain-timeout`, and nothing was upgraded. See [Stop scans for an upgrade or rollback](#stop-scans-for-an-upgrade-or-rollback). |
| 60 | The upgrade is held (`nwxctl upgrade-status` shows the reason), or an application's sync failed after the release was applied (`nwxctl doctor` shows what failed). |
| 70 | `nwxctl backup restore` refused: a database is in use (add `--force`) or no safety backup can be taken (add `--skip-backup`). |
| 130 | You interrupted the command. |

The other commands add codes of their own. See [Upgrade exit codes](upgrade-to-a-new-version.md#upgrade-exit-codes), [The `agent install` command](#the-agent-install-command), [The `mail` commands](#the-mail-commands), and [The `backup` commands](#the-backup-commands).

## Preflight Checks

The following checks run before the installer changes anything on the server, in the order the table lists them. Which disk checks run depends on the install: a connected install adds `media-disk`, and setting `--storage-dir` adds `kubelet-disk`. Each ends as a pass (✓), a warning (⚠), or a failure (✗), and a warning or failure gets a `Next:` line that names the fix. Any failure stops the install with exit code `30`; `--accept-warnings` doesn't override it. Any warning stops it too unless you answer **Yes** to **Continue despite these warnings?** or pass `--accept-warnings`. Without a terminal, a warning exits with code `2`.

The table names each check by its internal name, and its Result column says whether a miss is a WARN or a FAIL. `nwxctl preflight` prints a label for each check, such as `CPU`, `Memory`, `Disk`, `Media disk`, `Firewall`, `DNS`, `Time`, `OS`, `Cgroups`, `Kernel modules`, `HOME`, `SELinux`, `Antivirus`, and `AD domain`. A connected install also checks `Releases`, and an air-gapped one checks `Bundle` and `Staging`.

The installer compares RAM and disk against their thresholds with a 5% tolerance, so a virtual machine provisioned at exactly the stated figure passes. It compares CPU cores exactly.

| Check | What it tests | Result when not met | Message |
|---|---|---|---|
| `ram` | Total RAM against the minimum for the chosen size. | FAIL | `<n> GB RAM; the <size> size requires <n> GB` |
| `cpu` | CPU cores against the minimum for the chosen size. | FAIL | `<n> CPU cores; the <size> size requires <n>` |
| `disk` | Free space on the storage volume (`--storage-dir`, or `/var/lib` by default) against the 40 GB floor. The installer measures the nearest existing parent, since it creates the directory itself during install. | FAIL | `<n> GB free on <path>; at least 40 GB is needed to install` |
| `disk` | Free space on the storage volume against the size's recommended disk. | WARN | `<n> GB free on <path>; the <size> size is designed to hold <n> GB, so it will run out as data accumulates` |
| `kubelet-disk` | Runs only with `--storage-dir`. Free space on `/var/lib` against 10 GB, because the platform keeps pod-local storage there wherever the storage directory points. | WARN | `<n> GB free on /var/lib; kubelet keeps pod-local storage there whatever --storage-dir is set to…` |
| `media-disk` | Connected installs only. Free space for the install media, about 16 GB, on the volume that holds the [media directory](../requirements/index.md#install-media). | WARN | `<n> GB free on <path>; the install media is downloaded and expanded there and wants about 16 GB, checked exactly before the download — point --tmp-dir or --storage-dir at a larger volume` |
| `cgroups` | The kernel exposes cgroups at `/sys/fs/cgroup`. | FAIL | `cgroups not available at /sys/fs/cgroup` |
| `kernel-modules` | The kernel has the `br_netfilter` and `overlay` modules loaded or built in. The install loads missing modules itself, so this check warns only when it can't inspect a module, or during a dry run when a module isn't loaded. | WARN | `kernel module issues: <module>: could not check module: <error>` or `kernel module issues: <module>: not loaded (dry run; will not be modprobed)` |
| `os` | The Linux distribution belongs to a recognized family. | WARN | `unrecognised Linux distribution; installation may not be supported` |
| `selinux` | SELinux isn't in enforcing mode. | WARN | The message says SELinux is enforcing and asks you to allow the platform's container policy or set SELinux to permissive. |
| `antivirus` | The server has no known antivirus product installed or running: `mdatp`, CrowdStrike, ClamAV, Sophos, Carbon Black, or Trend Micro. | WARN | `antivirus software detected: <product> (exclusion hint: <hint>)` |
| `network` | Each required host resolves in DNS and accepts a connection on port 443 within 5 seconds. The hosts are `api.keygen.sh` and the media download host. On an SELinux-enforcing host, the check also tests `api.github.com` and `rpm.rancher.io`. | FAIL when a name doesn't resolve; WARN when a connection times out or the host refuses it | `DNS resolution failed for: <hosts>` or `connection failed (timeout/refused) for: <hosts>` |
| `dns` | Runs on a full-stack install or preflight when a hostname is set. It warns only when the hostname points at an address on one of this server's networks that the server itself cannot reach, such as a stale `/etc/hosts` entry. It passes when the name resolves to this server, and stays silent when the name doesn't resolve, resolves outside the server's networks (NAT), or resolves to an address that answers (a load balancer or virtual IP) or doesn't answer in time. | WARN | `<hostname> resolves to <address>, an address on this host's network that this host cannot reach, not to this host (<own address>)`, with `Next: point <hostname> at <own address> in /etc/hosts or DNS` |
| `domain-join` | Whether the server belongs to an Active Directory domain. Informational only. | — | `no AD domain detected`, or a message naming the detected domain |
| `clock-sync` | A time-sync service (`chronyd`, `ntpd`, or `systemd-timesyncd`) is running. | WARN | `no clock sync daemon detected; Kerberos authentication requires clocks within 5 minutes of the AD domain controller — install chronyd, ntpd, or systemd-timesyncd to eliminate clock-skew risk` |

When the `antivirus` check finds a product, add these paths to that product's exclusion list: `<storage-dir>/rancher/k3s/agent/containerd`, `<storage-dir>/rancher/k3s/data`, and `/run/k3s/containerd`. `<storage-dir>` is `/var/lib` unless you set `--storage-dir`. See [Storage Location](#storage-location). The hint in the message names the product's own command or console for adding exclusions.

The [Requirements](../requirements/index.md) page lists the hosts the `network` check connects to and the CPU, RAM, and disk figures for each size.

### Preflight-only mode

Run `nwxctl preflight` to run the preflight checks and exit, without installing k3s, creating the cluster, or writing a configuration file. Use it to validate a server before you commit to an install. It runs on the host, so it works with the cluster down.

Unlike an install, `nwxctl preflight` prints every check, including the ones that pass. It checks CPU, memory, and disk for the size tier the install will use. It reads the tier from the answers file, `/etc/dspm/installer.yaml`, or uses `medium` when that file doesn't exist. In this example, the server is meant for a smaller tier and no answers file sets it, so the CPU and memory checks fail for `medium` and the command exits with code `30`. Warnings alone, here for disk and clock sync, don't fail it:

```bash
sudo nwxctl preflight
```

![nwxctl preflight on a host too small for the default medium size, listing every check with CPU and memory failing, two warnings for disk and clock sync, and exiting with code 30](/images/accessanalyzer/26.1/install/nwxctl-preflight.webp)

`nwxctl preflight` runs the same checks this section lists. On a host meant for a smaller tier, run it after the answers file sets the tier. It has no `--size` flag. It takes `--airgap` and `--bundle-dir <path>` to check an offline host and its media, and `-o json` for a machine-readable report. `--accept-warnings` isn't a flag of `preflight`. It also writes the same `/var/log/dspm-installer.log` and `/var/log/dspm-preflight.json` files a regular install writes.

An air-gapped check runs against the media instead of the release server: it verifies the bundle and checks that `--tmp-dir` can hold it, and it skips the `network` check, since an air-gapped host can't reach anything.

| Code | Meaning |
|---|---|
| 0 | Every check passed, or the checks raised only warnings. |
| 30 | A check failed. |
| 2 | Bad usage, such as an unknown flag. |

## RHEL and CentOS Preparation

Complete these steps on a Red Hat Enterprise Linux (RHEL) or CentOS server before you run the installer.

### RHEL 10

RHEL 10 splits a kernel module the platform needs into a separate package. Install it first:

```bash
sudo dnf install -y kernel-modules-extra
```

Without it, the `kernel-modules` preflight check can't load `br_netfilter` or `overlay`.

### Firewalld

Turn off `firewalld`:

```bash
systemctl disable firewalld --now
```

To keep it enabled instead, add these rules before you install:

```bash
firewall-cmd --permanent --add-port=6443/tcp
firewall-cmd --permanent --zone=trusted --add-source=10.42.0.0/16
firewall-cmd --permanent --zone=trusted --add-source=10.43.0.0/16
firewall-cmd --reload
```

These open the platform's internal API port and trust its pod and service networks. Also open the ports that [Requirements](../requirements/index.md#inbound) lists for Access Analyzer itself.

### Older RHEL and CentOS Releases

RHEL and CentOS releases before 8.4 ship a version of NetworkManager with a bug that interferes with the platform's networking. Disable `nm-cloud-setup` and reboot before you install:

```bash
systemctl disable nm-cloud-setup.service nm-cloud-setup.timer
reboot
```

## Wait for the Services

`nwxctl status --wait` repeats the readiness wait without reinstalling anything. Use it when an install stopped while waiting for the services, or to check whether they're all ready.

```bash
sudo nwxctl status --wait
```

It exits when every service is healthy. On a server whose services are already healthy, it exits at once with code `0`:

![nwxctl status --wait returning at once with exit code 0 on a healthy server](/images/accessanalyzer/26.1/install/nwxctl-status-wait.webp)

| Flag | Default | Description |
|---|---|---|
| `--timeout` | `30m` | Maximum time to wait. |

Exit codes: 0 when everything is healthy, 40 when the timeout passes, and 1 for any other error. Ctrl-C exits 130.

## The `upgrade` Command

`upgrade` moves an install to a newer release. It has these forms.

| Form | Use it to |
|---|---|
| `nwxctl upgrade` | Upgrade a connected install to the newest release its version constraint allows. It refuses a registry install with exit code `1`. {/* TODO(owner): confirm the wording for registry installs */} |
| `nwxctl upgrade --to <version>` | Upgrade a connected install to an exact release. `--to` doesn't take a constraint. |
| `nwxctl upgrade --bundle-dir <path>` | Upgrade from media you downloaded, such as on an air-gapped install. |
| `nwxctl connect` | Connect an air-gapped install so it can download upgrades. |

The command starts the media upgrade job in the cluster and returns. Add `--wait` to follow it to the end, or run `nwxctl upgrade-status --wait` later. On an air-gapped install, `--bundle-dir` runs on the host and needs root, and a bare `nwxctl upgrade` refuses.

An upgrade loads the new release's charts and container images into the cluster, applies the bundled ArgoCD manifest and the installer's ArgoCD overlay, re-seeds the registry pull secret into every application namespace, re-pins the `netwrix` ArgoCD application to the new version, and waits for every application to become Synced and Healthy. It records the previous version in the `dspm.netwrix.com/previous-target-revision` annotation on the `netwrix` application. See [Upgrade to a New Version](upgrade-to-a-new-version.md) for the full procedure, including the media download and rollback, and [Convert or Connect an Install](convert-or-connect-an-install.md) for connecting an air-gapped install and for registry installs.

```bash
sudo nwxctl upgrade
sudo nwxctl upgrade --bundle-dir /etc/dspm/media/dspm-airgap-media-v<version>-<arch>.tar.gz
```

Each form works on only some installs. On an air-gapped cluster, a bare `nwxctl upgrade` refuses, and `--bundle-dir` refuses a bundle that isn't newer than the installed release unless you pass `--allow-downgrade`.

It doesn't run the prompts, preflight checks, or platform setup. It upgrades the Access Analyzer services and ArgoCD but not the k3s platform or the offline package manager. If the media targets a different version of either, it prints a warning that names both versions and continues with the installed ones.

Before it changes anything, it checks that the kubeconfig reaches a cluster with a `netwrix` application installed from offline media, that automated sync is on for that application, and that the release is newer than the installed one.

| Flag | Default | Description |
|---|---|---|
| `--to` | newest the constraint allows | Exact release to upgrade to, such as `{{appVersion}}`. |
| `--bundle-dir` | none | Path to the offline media of the release to upgrade to. A connected install takes only the extracted directory and refuses an archive with exit code `21`. An air-gapped install takes the archive or the extracted directory. Also read from `DSPM_BUNDLE_DIR`. On an air-gapped install the bundle sets the version, and a `--to` that disagrees is refused. |
| `--allow-downgrade` | `false` | Accept a release equal to or older than the installed release, for a redeploy or an intentional downgrade. |
| `--wait` | `false` | Follow the upgrade until it finishes. |
| `--timeout` | `30m` | How long `--wait` follows the upgrade. |
| `--progress` | `auto` | Download progress style: `auto`, `bar`, `ascii`, or `lines`. |
| `--dry-run` | `false` | Validate the media and preconditions and print the planned changes without changing the cluster, for example `Would upgrade 1.4.2 -> 1.5.0 (downloaded). Nothing changed.` |
| `--drain-timeout` | `15m` | How long to wait for running scans to stop before the upgrade changes anything. |
| `--force` | `false` | Delete the scan jobs still running when `--drain-timeout` passes, and go on. |

`--license-key`, `--issuer-mode`, and the `--acme-*` and `--adcs-*` flags appear in `--help` but `upgrade` refuses them. Use `nwxctl license show`, `nwxctl connect --license-key`, and `nwxctl cert issuer set` instead. The global `--kubeconfig`, `--argocd-namespace`, and `--tmp-dir` flags apply. For the exit codes, see [Upgrade exit codes](upgrade-to-a-new-version.md#upgrade-exit-codes).

### Stop Scans for an Upgrade or Rollback

`nwxctl upgrade` and `nwxctl downgrade` stop every scan before they change anything, so no scan writes while the database schemas change. The release's database migrations also refuse to run while a scan runs.

- **When the installed release is 1.4.0 or later,** `nwxctl` asks `core-api` to hold scans. No new run starts, each run that hasn't ended is stopped with the upgrade as its reason, and the scan jobs that are left are deleted. A paused run stays paused and resumes after the upgrade. The command waits for a run that's still pausing. While it waits, the command prints what's left, for example `Waiting for scans to end: 1 run(s), 1 job(s), 0 pod(s): ...`. The hold stays in place while the new release rolls out. When the new release is healthy, the command releases the hold and prints `Scan dispatch resumed.`, and scheduled scans start again on their schedule.
- **When the installed release is older than 1.4.0,** it has no hold. `nwxctl` pauses the `netwrix` application, scales `core-api-worker` and `connector-api` to zero, deletes the scan jobs, and waits until no scan job or pod is left. The new release's migration marks the runs that didn't end, and the new release brings the two services back.

If scans are still running when `--drain-timeout` passes (15 minutes by default), the command stops with exit code `40` before it changes the release, lets scans start again, and names what still runs:

```text
scans were still running after 15m0s: ...; their runs were stopped, scans were started again and the upgrade was not started. Wait for them to end and run this again, or pass --force to delete their Jobs and go on
```

Wait for those scans to end, or stop them on the **Sources** page, then run the command again, with a longer `--drain-timeout` if you need it. `--force` deletes the scan jobs still running when the timeout passes and goes on. `nwxctl upgrade-status --wait` reports a drain that timed out in the upgrade job as exit code `40` too.

When the hold is in place, a command that returns before the new release is healthy leaves scans stopped and says so. That's `downgrade` without `--wait`, an upgrade without `--wait` to a release whose media the cluster already has, and an upgrade that fails part-way. On the older path, an upgrade that fails part-way brings the two services back with the old release instead. When the install is healthy, start scans again:

```bash
sudo nwxctl scan resume
```

It prints `Scans start again as scheduled; start one now from the Sources page.` and does nothing when no hold is in place. A rollback to a release older than 1.4.0 lets scans start again by itself, because that release has no hold.

### Upgrade From a Release With No nwxctl Pod

A cluster that still runs a release with no `nwxctl` pod, 1.3.0 or earlier, has no pod to run the upgrade, so the host runs it, as `dspm-installer upgrade` did. `sudo nwxctl upgrade --to <version>` downloads the release, and `sudo nwxctl upgrade --bundle-dir <path>` reads media. On an air-gapped server with no `nwxctl` yet, run the `nwxctl-linux-<arch>` binary at the root of the extracted media in place of `nwxctl`. The command needs root and prints `This release has no nwxctl pod yet, so the upgrade runs on this host.` It waits until the install is healthy and ends with `Upgrade finished in <time>.` It also installs `nwxctl` in `/usr/local/bin`. On this path, `--license-key` and `--issuer-mode` reach the installer, and `--download` and `--migrate` are passed on. `dspm-installer upgrade` is the same command only when `dspm-installer` is `nwxctl` under its old name. The old `dspm-installer` binary refuses 1.4.0 and later, unless it's version 1.0.23 on a connected `upgrade --download`, which first switches to `nwxctl`. Every other command that runs in the cluster exits with code `10` on such a release until the upgrade is done.

### Move to an Older Release

On a connected install that follows a release constraint, `nwxctl downgrade` and `nwxctl upgrade --to <older-version> --allow-downgrade` first stop the install from following it, because the version poller would otherwise install the newer release again at its next check. After its first line, the command prints:

```text
No longer following 1.*, so the version poller does not upgrade it again. To follow releases again: nwxctl auto-update on 1.*
```

An air-gapped install keeps its constraint, because it has no version poller. See [Rolling back to a previous version](roll-back-to-a-previous-version.md).

`downgrade` stops every scan first and takes `--drain-timeout` and `--force`, as `upgrade` does. See [Stop scans for an upgrade or rollback](#stop-scans-for-an-upgrade-or-rollback).

### Check Upgrade Status

`nwxctl upgrade-status` shows the latest upgrade, whoever started it:

```bash
sudo nwxctl upgrade-status
```

The output shows the steps and a state: `Idle`, `Running`, `Held`, `Succeeded`, or `Failed`. A succeeded upgrade that left something for you to fix adds a **Note** row, such as a volume claim the upgrade couldn't grow. See [Grow volumes an earlier resize didn't grow](change-the-deployment-size.md#grow-volumes-an-earlier-resize-didnt-grow). A held upgrade names the reason and the command that fixes it: automated sync is off, a host upgrade has not turned sync back on, a database restore holds sync (`Held:  a database restore paused automated sync for netwrix`; finish the restore first), or an upgrade stopped part-way and the version poller won't retry it (`Next: nwxctl upgrade --to <release>` starts it again). Add `--wait` to follow a running upgrade and exit with its code (60 when it is held or an application's sync failed), or `-o json` for `from`, `to`, `startedAgo`, `state`, `held`, and `steps`, plus `message` and `requiredInstallerVersion` when the run recorded them. A run whose application sync failed after the release was applied shows `State: Failed (exit 60)`, a failed `Health checks` row that names the application, and `Next: nwxctl doctor`. After you fix what `doctor` shows, run `sudo nwxctl component sync <application>` and then `sudo nwxctl component sync netwrix`.

On an air-gapped install, `sudo nwxctl upgrade --bundle-dir <path>` turns automated sync off while it deploys the release and back on when it's done. While it runs in another session, or after it stopped before turning sync back on, the state is `Held` with this reason:

```text
Held:  a host upgrade paused automated sync for netwrix and has not turned it back on   Next: wait for it if it is still running; if it stopped, run it again: sudo nwxctl upgrade --bundle-dir DIR; if it ended without restoring sync, run: sudo nwxctl component resume netwrix
```

`--wait` then exits with code `60`. If the upgrade is still running, wait for it, and don't resume automated sync while it runs. If it was interrupted, run it again. If it ended with `Automated sync on the root Application could not be restored. Restore it with: sudo nwxctl component resume netwrix`, run that command.

## The `agent install` Command

`nwxctl agent install` joins the host you run it on to an existing installation as an agent node. You don't write the command by hand: the **Add agent** panel generates it with a registration bundle, as [Deploy an agent](../configuration/agents/deploy-agent.md) describes. Run it as root on a separate Linux host, not on the Access Analyzer server.

```bash
sudo nwxctl agent install \
  --server https://aa.corp.example.com:6443 \
  --token <registration-bundle> \
  --name 'Edge agent' \
  --label region=eu
```

The bundle expires 30 minutes after the panel generates it, and `nwxctl agent install` refuses a bundle with less than 10 minutes left. The `--token` value is visible in the process list while the command runs, and a bundle for a server that isn't air-gapped contains the license key. Treat the command as a credential.

| Flag | Default | Description |
|---|---|---|
| `--server` | none | Required. The Kubernetes API server URL that the host joins, such as `https://aa.corp.example.com:6443`. It overrides the address in the bundle. It isn't the URL of the web application. |
| `--token` | none | Required. The registration bundle from the **Add agent** panel. |
| `--name` | none | Required. The agent's display name. |
| `--label` | none | An agent label as `key=value`. Repeat the flag for more labels. |
| `--bundle-dir` | none | Offline media already on the host: the extracted directory, or the `dspm-airgap-media-v<version>-<arch>.tar.gz` archive, which the installer unpacks. Required for a server installed in air-gapped mode. Without it, the agent host downloads k3s and the agent kit from the Access Analyzer server. |
| `--accept-warnings` | `false` | Continue past preflight warnings without the prompt. |

Before it changes the host, `nwxctl agent install` stops if the host runs the Access Analyzer server, if you don't run it as root, if the host's CPU architecture differs from the server's on a media install, or if the server's certificate doesn't cover the address in `--server`. It then runs the agent preflight, opens the firewall ports on a host that runs firewalld or ufw, and joins the host. It waits for the node to be Ready.

| Check | Minimum |
|---|---|
| Memory | 8 GB |
| CPU cores | 4 |
| Free disk | 5 GB. A media install needs about 7 GB for the media and its unpacked copy, and preflight warns below 8 GB. |

| Code | Meaning |
|---|---|
| 0 | The agent joined. A node that joined but isn't Ready yet exits `0` and says so. |
| 1 | General failure, such as an invalid flag or bundle, an expired bundle, or a refusal listed in [Deploy an agent](../configuration/agents/deploy-agent.md#the-command-refuses-to-run). |
| 3 | The command needs root. Run it with `sudo`. |
| 10 | The server isn't reachable on TCP 6443. |
| 30 | Preflight failed. |

The other `agent` commands manage the node after it joins. `sudo nwxctl agent upgrade` moves the agent's k3s to the server's version, `sudo nwxctl agent refresh` renews its credentials, and `sudo nwxctl agent uninstall` removes it from the host. On the server, `nwxctl agent list` and `nwxctl agent status` show the nodes and their health, with each agent under the name the web app gives it and the Kubernetes node it runs on. The server shows as `server`, and it counts as an agent when it hosts the Default Agent. `nwxctl agent stage-kit` stages the agent kit when the server serves none. When the server already serves a kit for its own k3s version with every file intact, `stage-kit` says so and changes nothing, so it needs `--bundle-dir` or `--download` only when no current kit is served. `--force` stages the kit again anyway.

## The `cert update` Command

`nwxctl cert update` installs a new TLS certificate on a running Access Analyzer installation, without re-running the full installer. Use it to replace a certificate that's expiring or expired, to replace one that pods don't trust, or to swap a self-signed certificate for a CA-issued one. It refuses while an automatic issuer is active: turn that off first with `nwxctl cert issuer set none`.

```bash
sudo nwxctl cert update \
  --tls-cert /etc/dspm/tls.crt \
  --tls-key /etc/dspm/tls.key \
  --ca-bundle /etc/dspm/internal-root-ca.pem
```

`nwxctl cert update` validates the certificate and key pair, confirms the certificate's Subject Alternative Names cover the installed hostname, snapshots the certificate the cluster serves, applies the new certificate and CA bundle, restarts every workload that mounts the CA bundle, and verifies the result before it exits. See [Rotate the TLS certificate](rotate-the-tls-certificate.md) for the full procedure, including how to roll back with `nwxctl cert rollback`.

| Flag | Default | Description |
|---|---|---|
| `--tls-cert` | (required unless `--tls-pfx`) | PEM certificate file, full chain with the leaf certificate first. |
| `--tls-key` | (required unless `--tls-pfx`) | PEM private key file matching `--tls-cert`. |
| `--tls-pfx` | none | PFX or P12 file, in place of `--tls-cert` and `--tls-key`. |
| `--tls-pfx-password-file` | none | File that holds the PFX password. Without it, the command reads `NWX_TLS_PFX_PASSWORD`. |
| `--ca-bundle` | none | PEM CA bundle the certificate chains to. Required unless the certificate is self-signed or the PFX carries the chain. |
| `--hostname` | from `/etc/dspm/installer.yaml` | Hostname the certificate must cover. |
| `--port` | `443` | External HTTPS port for probing the certificate the cluster serves. |
| `--timeout` | `30m` | Time budget for the whole rotation. |
| `--dry-run` | `false` | Validate the certificate files on the host and print the plan without changing the cluster. Doesn't need cluster access. |
| `--no-rollback` | `false` | Leave the new certificate in place if verification fails, instead of restoring the previous one automatically. |

If verification fails, `nwxctl cert update` restores the previous certificate from its snapshot unless you passed `--no-rollback`. It exits with a non-zero code. `nwxctl help exit-codes` lists the codes. The command keeps a snapshot only when it changed the certificate: `cert update` keeps none when it fails before it writes anything, or when it puts the previous certificate back itself.

## The `cert rollback` Command

`nwxctl cert rollback` restores a certificate from a snapshot `cert update` saved during an earlier rotation. Snapshots live under `/etc/dspm/cert-snapshots/`, and Access Analyzer never prunes them automatically. Snapshots contain private key material. See [Roll back a certificate](rotate-the-tls-certificate.md#roll-back-a-certificate) for how to remove ones you no longer need. `nwxctl cert history` lists them.

```bash
sudo nwxctl cert rollback --latest
```

| Flag | Default | Description |
|---|---|---|
| `--latest` | `false` | Restore the most recent snapshot. |
| `--snapshot` | none | Restore the snapshot at the given path, such as `/etc/dspm/cert-snapshots/<timestamp>`. |
| `--hostname` | from `/etc/dspm/installer.yaml` | Hostname the restored certificate must cover. |
| `--port` | `443` | External HTTPS port for verifying the restore. |
| `--timeout` | `30m` | Time budget for the restore. |

`--latest` and `--snapshot` are mutually exclusive. Name one of them.

A rollback that changes nothing keeps no snapshot, so `--latest` still names the certificate you meant. A rollback that wrote the certificate but couldn't verify it prints the exact command to try again, `nwxctl cert rollback --snapshot <directory>`, because `--latest` then names the certificate it replaced.

Other certificate commands read and set the issuer: `nwxctl cert show`, `nwxctl cert list`, `nwxctl cert issuer show`, `nwxctl cert issuer set`, and `nwxctl cert renew`.

## The `mail` Commands

From 1.4.0, Access Analyzer sends email through one relay inside the cluster, the `postfix-relay` service. Sign-in and Reporting send their messages to the relay, and the relay passes them on to the mail server you name. Until you set a mail server, the relay accepts the email and discards it, and Reporting sends no email. Name the mail server at install time with the [mail server flags](#mail-server-flags), or afterwards with `nwxctl mail`. Run these commands with `sudo`.

| Command | What it does |
|---|---|
| `nwxctl mail show` | Shows the mail server, TLS mode, From address, the sender domains, the recipient domains, the sign-in account, and whether the relay runs with these settings. `-o json` prints the same as JSON. It never shows the password. |
| `nwxctl mail set` | Sets or changes the mail server. Only the flags you give change. |
| `nwxctl mail unset` | Removes the mail server, its From address, domains, and stored credentials. The relay discards email again. It takes `--dry-run` and `--timeout`. |
| `nwxctl mail test --to <address>` | Sends a test message through the relay and follows it until the mail server takes, bounces, or defers it. It changes nothing. |

```bash
sudo nwxctl mail set --host smtp.corp.example.com --from access-analyzer@corp.example.com
sudo nwxctl mail test --to admin@corp.example.com
```

`nwxctl mail set` takes these flags:

| Flag | Default | Description |
|---|---|---|
| `--host` | none | The mail server's DNS name or IPv4 address. |
| `--port` | `587` | The mail server's port. |
| `--tls` | `starttls` | `starttls`, `implicit` (use with port `465`), or `none`. |
| `--tls-verify` | `true` | Verify the mail server's certificate. `--tls-verify=false` turns it off, but not when the relay signs in. |
| `--from` | none | The address Access Analyzer sends email from. Required with `--host`. |
| `--sender-domains` | none | More sender domains the relay accepts, comma-separated. |
| `--recipient-domains` | any domain | The domains email may go to, comma-separated. |
| `--username` | none | The account the relay signs in to the mail server with. |
| `--password-file` | none | A file that holds the password. With `--username`, the `NWX_MAIL_PASSWORD` environment variable also works. |
| `--no-credentials` | `false` | Send without signing in, and delete the stored credentials. |
| `--dry-run` | `false` | Print what would change and change nothing. |
| `--timeout` | `10m` | How long to wait for the relay to run with the change. |

`--port`, `--tls`, and `--tls-verify` need a mail server: one already set, or `--host` on the same command. `nwxctl` checks every value before it changes anything, and a bad value exits with code `2`. The relay signs in only over a verified TLS connection, so `--tls none` and `--tls-verify=false` are refused when it signs in. It can't verify a certificate for an IP address, so an IPv4 `--host` needs `--tls-verify=false` or `--tls none`, and then takes no credentials. Use the mail server's DNS name to sign in. A username is one line with no colon and no space at either end, and `--no-credentials` can't be combined with `--username` or `--password-file`.

The password never goes in a flag. `nwxctl` reads it from `--password-file`, or from `NWX_MAIL_PASSWORD` when you also give `--username`, and stores it only in the `smtp-relay-credentials` secret. `nwxctl` refuses a `--password-file` under `/etc/dspm` or `/var/lib/dspm` with exit code `2`. `--password-file` without `--username` replaces the stored account's password. `--username` without a password keeps the stored one, and fails when none is stored for that username. The credentials step runs on the host and exits with code `1` when it can't keep or use a username or password, before anything changes.

`nwxctl mail set` and `nwxctl mail unset` save the settings in the `netwrix` Argo CD application and wait until the relay runs with them. They exit with code `40` when `--timeout` runs out, and the change stays saved: run the same command again to wait. When automated sync is off for `netwrix`, they save the change, say so, and don't wait. Run `nwxctl component sync netwrix` to apply it. A change also updates the `mail-*` keys in `/etc/dspm/installer.yaml`. If that fails, the command prints a warning and still exits with code `0`.

`nwxctl mail test` exits with code `0` when the mail server takes the message. It exits with code `1` when the relay refuses, drops, or holds the message, when the mail server bounces or defers it, when no mail server is set, or when the relay doesn't run the saved settings yet. It exits with code `40` when the message is still queued after `--timeout` (default `1m`). The relay keeps a queued or deferred message and retries it. To see why a message didn't arrive, run `sudo nwxctl service why postfix-relay` or `sudo nwxctl log view postfix-relay`.

## The `backup` Commands

`nwxctl backup` takes backups of PostgreSQL, ClickHouse, and the k3s datastore, lists them, changes when they run and how many are kept, and restores them. The targets are `postgres`, `clickhouse`, and `k3s`.

| Command | What it does |
|---|---|
| `sudo nwxctl backup create <target>` | Takes a backup now and waits for it. `all` takes the three in turn. `--timeout` sets how long to wait (default `30m`). |
| `sudo nwxctl backup list <target>` | Lists the backups of one target, newest first, as `TIER/ARCHIVE` names. The tiers are `son` (daily), `father` (weekly), and `grandfather` (monthly). `-o json` prints JSON. |
| `sudo nwxctl backup schedule show` | Shows each target's schedule, whether its backups are on, where they go, how many are kept, its last run, and its next run. `-o json` prints JSON. |
| `sudo nwxctl backup schedule set` | Changes the schedule, time zone, or retention of every target. |
| `sudo nwxctl backup restore <target>` | Restores a database, or the k3s datastore, from a backup. |

Backups exist only on a size that deploys the backup CronJobs, and a scheduled run writes nothing while the target's backups are off in **Settings** > **Backups**. `backup create all` skips a target that has no CronJob or is off in Settings. Named on its own, it is an error. `backup create` exits with code `1` when a backup failed or none was taken, and `40` when `--timeout` runs out. The job keeps running.

### Change the Schedule

`nwxctl backup schedule set` takes at least one of these flags:

| Flag | Description |
|---|---|
| `--cron <expression>` | A cron expression that runs once a day at one fixed time, such as `30 2 * * *`, read in the schedule's time zone. |
| `--time-zone <zone>` | An IANA time zone name, such as `Europe/Berlin` or `UTC`. The CronJobs are seeded with `UTC`. |
| `--keep-son <n>` | Daily backups to keep. |
| `--keep-father <n>` | Weekly backups to keep. |
| `--keep-grandfather <n>` | Monthly backups to keep. |
| `--dry-run` | Show the change and change nothing. |

`--cron` must be five fields with one minute, one hour, and `*` for the day of month, month, and day of week. A list, range, step, or `@daily` is refused, because the retention counts one backup per calendar day. `Local` isn't a valid time zone, and each `--keep-*` is a whole number of 1 or more. A bad value exits with code `2` before anything is sent. The first time a target's retention is saved, the counts you leave out are 7 daily, 4 weekly, and 12 monthly. The server also refuses a time that the time zone's clocks skip or repeat within the next year. Choose another time, or `UTC`.

The command saves through the same code as **Settings** > **Backups**, so a change made here shows in the web app and the other way around, and Argo CD doesn't undo it. It exits with code `1` when the server refuses a change, or when it saved the change but couldn't update a target's CronJob. The server tries again every few minutes, and `nwxctl backup schedule show` shows the new schedule when the CronJob has it. A pod from an older release can't reach the server: the command stops with `this install's nwxctl pod can't reach core-api to save backup settings yet`. Upgrade the install, or change the settings in the web app.

### Restore a Backup

`nwxctl backup restore <target>` takes these flags:

| Flag | Default | Description |
|---|---|---|
| `--from <tier/archive>` | none | The backup to restore, as `backup list` shows it. For `k3s`, an absolute path to a `.tar.gz` also works. |
| `--latest` | `false` | Restore the newest backup in `--tier`. |
| `--tier <tier>` | `son` | `son`, `father`, or `grandfather`. |
| `--skip-backup` | `false` | Skip the safety backup taken before the restore. `k3s` requires it. |
| `--backup-timeout` | `30m` | How long to wait for the safety backup. |
| `--token-file <file>` | this host's token | `k3s` only: the k3s token the backup was taken under. |
| `--timeout` | `1h` | How long to wait for the restore. |
| `--force` | `false` | Restore while scans run, and stop them. `postgres` and `clickhouse` only. |
| `--yes` | `false` | Skip the confirmation prompt. |

Without `--from` or `--latest`, a terminal offers a list to pick from. With `--no-input`, the command exits with code `2` unless you give `--from` or `--latest` and `--yes`.

For `postgres` and `clickhouse`, the command takes a safety backup of the current state, pauses automated sync for `netwrix` and its components, stops the services that write to the databases, restores, and brings them back. It refuses to start while scans run, unless you pass `--force`. If a restore fails after it began dropping databases, or is still running when `--timeout` ends, the services stay stopped and automated sync stays paused. The output lists the commands that finish the cleanup, and until then `nwxctl upgrade`, `nwxctl downgrade`, and `nwxctl auto-update on` exit with code `16`. `k3s` runs on the host, because the cluster is down for it. It takes no safety backup and rejects `--force`.

`backup restore` exits with code `70` when a database is in use without `--force`, when the safety backup can't be taken (add `--skip-backup`), and when a `k3s` restore is missing `--skip-backup`. It exits with code `40` when a wait runs out, and `130` when you interrupt it.

## Day-to-Day Operations

`nwxctl` also checks service status, opens database shells, restarts services, and runs `kubectl` in the `access-analyzer` namespace. See [Run common operations with nwxctl](run-common-operations-with-nwxctl.md).

## Logs

For the logs of the Access Analyzer services themselves, and for support bundles, see [View and export logs](view-and-export-logs.md).

| File | Contents |
|---|---|
| The `--log-path` file (default `/var/log/dspm-installer.log`) | Everything the installer does, as one JavaScript Object Notation (JSON) object per line, at the detail `--log-level` sets. The installer appends to the file on every run, with mode `0640`, and rejects a symlink at that path. At the default path, a write failure is non-fatal and the installer sends the same output to the terminal's standard error as text instead; with `--log-path` set explicitly, the same failure stops the installer with an error. |
| `/var/log/dspm-preflight.json` | The full result of the most recent preflight run: `timestamp`, `overallStatus`, and a `checks` list with `name`, `status`, and `message` for every check, including the ones that passed. `--dry-run` doesn't write it. |

## Coming from dspm-installer, dspmctl, and aa

From Access Analyzer 1.4.0, `nwxctl` replaces three older tools: `dspm-installer`, `dspmctl`, and `aa`. Every upgrade to 1.4.0 or later, including an upgrade from the **Settings** page or an automatic update, installs `nwxctl` on the server and links `dspm-installer` and `dspmctl` to it. `dspm-installer` and `dspmctl` still work as old names for the same binary. When you type one, it runs the `nwxctl` command and, on a terminal, prints the new spelling:

```text
note: 'dspm-installer install-agent' is now 'nwxctl agent install'
```

A later release removes the old names, so move scripts to `nwxctl` now. Two defaults change when you move: through the old names, an install without a terminal runs unattended and an upgrade waits until the install is healthy. `nwxctl install` without a terminal stops at the review screen (exit 2) unless you pass `--yes`, and `nwxctl upgrade` returns at once unless you pass `--wait`. The old environment selectors, such as `DSPM_PREFLIGHT`, `DSPM_UNINSTALL`, `DSPM_REPAIR`, `DRY_RUN`, `DSPM_ASSUME_YES`, and `DSPM_FORCE`, work only through the old names. They have no effect on `nwxctl`: `DSPM_UNINSTALL=1 nwxctl install` installs.

The old `dspm-installer` binary, version 1.0.22 or earlier, can't install or upgrade to 1.4.0 or later. Version 1.0.23 can only after it switches to the newest stable installer, `nwxctl`. It switches on a connected `dspm-installer upgrade --download`, and on a connected install started with `--license-key` or `LICENSE_KEY`. On any other run, such as an air-gapped or `--bundle-dir` run, an install whose license key you type at the prompt, or a run whose switch fails, it refuses 1.4.0 and later. A refusal stops before it changes anything. Version 1.0.23 exits with code `16`, except for an air-gapped install (`dspm-installer --airgap`), which exits with code `15`. Its message names `dspm-installer 1.3.1-alpha.7 or newer`. That version is a pre-release of `nwxctl`, so any `nwxctl` from 1.4.0 meets it. If a script or pipeline keeps its own copy of the old binary, replace it with `nwxctl`. From 1.4.0, the `dspm-installer` download from the Netwrix package registry is `nwxctl` under its old name.

`aa` is removed. A host-side install, upgrade, or repair, a refresh of the host binary, or any run of `nwxctl` as root deletes the `/usr/local/bin/aa` link and its Bash completion file. An upgrade from the **Settings** page or an automatic update removes only the link, and the next run of `nwxctl` as root removes the completion file. The old `aa` ran itself with `sudo` on every command. `nwxctl` doesn't, so run it with `sudo`. Only `nwxctl kubectl` re-runs itself on a terminal.

### dspm-installer

| Old | New |
|---|---|
| `dspm-installer` | `nwxctl install` |
| `dspm-installer --preflight` | `nwxctl preflight` |
| `dspm-installer --repair` | `nwxctl repair` |
| `dspm-installer --uninstall --force` | `nwxctl uninstall --yes` |
| `dspm-installer --assume-yes` | `nwxctl install --yes` |
| `dspm-installer --airgap --bundle-dir <dir>` | `nwxctl install --mode airgap --bundle-dir <dir>` |
| `dspm-installer --cert-manager-issuer-mode acme` | `nwxctl install --issuer-mode acme`, later `nwxctl cert issuer set` |
| `dspm-installer --connector-proxy <name>=<url>` | The same flag on `nwxctl install`, later `nwxctl proxy set` |
| `dspm-installer --target-revision 1.4.*` | `nwxctl install --target-revision 1.4.*`, later `nwxctl auto-update on 1.4.*` |
| `dspm-installer --target-revision 1.4.2` | `nwxctl install --target-revision 1.4.2` |
| `dspm-installer --use-mirrored-images` | Refused: registry mode was removed |
| `dspm-installer --version` | `nwxctl version` |
| `dspm-installer wait-for-apps` | `nwxctl status --wait` |
| `dspm-installer upgrade --bundle-dir <dir>` | `nwxctl upgrade --bundle-dir <dir>` |
| `dspm-installer upgrade --download --target-revision <version>` | `nwxctl upgrade --to <version>` |
| `dspm-installer upgrade --connect` | `nwxctl connect` or `nwxctl mode set hybrid` |
| `dspm-installer install-agent` | `nwxctl agent install` |
| `dspm-installer update-cert` | `nwxctl cert update` |
| `dspm-installer rollback-cert --list` | `nwxctl cert history` |
| `dspm-installer rollback-cert --latest` | `nwxctl cert rollback --latest` |
| `dspm-installer connector-proxies` | `nwxctl proxy list`, `proxy set`, `proxy unset`, `proxy clear` |
| `dspm-installer logs <service>` | `nwxctl log view <service>` |
| `dspm-installer export-logs` | `nwxctl log export`, or `nwxctl support bundle` for the support bundle |
| `dspm-installer restore postgres --latest` | `nwxctl backup restore postgres --latest` |
| `dspm-installer stage-agent-kit --download` | `nwxctl agent stage-kit --download` |
| `dspm-installer kubelet-reservation --size large` | `nwxctl host kubelet-reservation --size large` |
| `dspm-installer completion bash` | `nwxctl completion bash` |

On a cluster that still runs a release with no `nwxctl` pod, `nwxctl upgrade` runs the upgrade on the host, as `dspm-installer upgrade --download --target-revision <version>` did. Use `nwxctl` for it: the old `dspm-installer` binary refuses 1.4.0 and later, unless it's version 1.0.23 on a connected `upgrade --download`, which first switches to `nwxctl`. See [Upgrade from a release with no nwxctl pod](#upgrade-from-a-release-with-no-nwxctl-pod).

The other install flags keep their names on `nwxctl install`. `--kubeconfig`, `--argocd-namespace`, and `--tmp-dir` are global flags. The old spellings `--license`, `--admin-email`, `--admin-name`, `--self-signed`, and `--cert-days` still work as aliases.

### dspmctl

| Old | New |
|---|---|
| `dspmctl auto-status` | `nwxctl component list --all` |
| `dspmctl enable-auto <component>`, `dspmctl disable-auto <component>` | `nwxctl component resume <component>`, `nwxctl component pause <component>`. For `netwrix`: `nwxctl auto-update on`, `nwxctl auto-update off` |
| `dspmctl sync <component> --prune --dry-run` | `nwxctl component sync <component> --prune --dry-run` |
| `dspmctl set-revision netwrix 1.*` | `nwxctl auto-update on 1.*` |
| `dspmctl set-revision netwrix <version> --wait` | `nwxctl upgrade --to <version> --wait` |
| `dspmctl upgrade-status --wait` | `nwxctl upgrade-status --wait` |
| `dspmctl set-helm-param <component> <key> <value>` | `nwxctl component set <component> <key>=<value>` |
| `dspmctl backup postgres` | `nwxctl backup create postgres` |
| `dspmctl backups postgres` | `nwxctl backup list postgres` |
| `dspmctl restore postgres --latest` | `nwxctl backup restore postgres --latest` |
| `dspmctl resize large` | `nwxctl resize large` |
| `dspmctl get-secret clickhouse-external-secret password` | `nwxctl db secret password` |
| `dspmctl version` | `nwxctl version` |

### aa

| You used to run | Run |
|---|---|
| `aa` | `nwxctl menu` |
| `aa version` | `nwxctl version` |
| `aa status` | `nwxctl status` |
| `aa doctor` | `sudo nwxctl doctor` |
| `aa why <service>` | `nwxctl service why <service>` |
| `aa scans`, `aa scans --failed` | `nwxctl scan list`, `nwxctl scan list --failed` |
| `aa scan <name>` | `nwxctl scan why <name>` |
| `aa psql`, `aa ch`, `aa redis` | `nwxctl db shell postgres`, `nwxctl db shell clickhouse`, `nwxctl db shell redis` |
| `aa db size`, `aa db migrations` | `nwxctl db size`, `nwxctl db migrations` |
| `aa restart <service>` | `sudo nwxctl service restart <service>` |
| `aa sh <service> -- <command>` | `sudo nwxctl service shell <service> -- <command>` |
| `aa logs <service>` | `nwxctl log view <service>` |
| `aa export-logs` | `nwxctl log export`, or `nwxctl support bundle` for the extra reports |
| `aa events -w` | `nwxctl log events -f` |
| `aa top` | `nwxctl host resources` |
| `aa apps --all` | `nwxctl component list --all` |
| `aa k get pods`, `aa k` | `nwxctl kubectl get pods`, `nwxctl kubectl` |
| `aa completion bash` | `nwxctl completion bash` |

`aa scans -w` has no replacement, because `nwxctl scan list` has no watch mode. Run it again. For the new commands in context, see [Run common operations with nwxctl](run-common-operations-with-nwxctl.md).
