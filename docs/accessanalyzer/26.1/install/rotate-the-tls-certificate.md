---
title: Rotate the TLS Certificate
description: Replace the TLS certificate on a running Access Analyzer installation with nwxctl cert update, and roll back to a previous certificate if needed.
sidebar_position: 5
---

Rotate the TLS certificate with `nwxctl cert update`, a command of the same `nwxctl` binary you used to install Access Analyzer. `cert update` and its counterpart, `cert rollback`, talk to the cluster directly instead of through the product API, so they work even when the `platform-service` workload is failing because it doesn't trust the current certificate.

Run both commands with `sudo`. Only root can read the default kubeconfig at `/etc/rancher/k3s/k3s.yaml`, so without `sudo`, a cluster command exits with code `3`.

## When to Rotate the Certificate

Use `nwxctl cert update` when:

- The current certificate is expiring or has expired.
- An internal certificate authority (CA) issued the current certificate and pods are failing because they don't trust it, even though the install itself completed.
- You want to replace a self-signed demo certificate with a CA-issued one.

:::warning
Don't re-run the installer to change the certificate. The installer writes only the Kubernetes Secret that holds the certificate and key (`dspm-tls`)—it doesn't update the CA bundle every pod trusts, and ArgoCD reverts a hand-edited Secret on its next sync. `nwxctl cert update` updates both and waits for the cluster to load them.
:::

## Before You Start

1. Stage the new certificate and key on the install host. The conventional paths are:

   ```bash
   /etc/dspm/tls.crt    # PEM, full chain, leaf certificate first
   /etc/dspm/tls.key    # PEM private key matching the certificate
   ```

   Both files must be PEM. If you received a PFX or P12 file, convert it first:

   ```bash
   openssl pkcs12 -in cert.pfx -clcerts -nokeys -out /etc/dspm/tls.crt
   openssl pkcs12 -in cert.pfx -nocerts -nodes  -out /etc/dspm/tls.key
   ```

2. If a private CA issued the certificate, get the issuing root CA in PEM form too, for example `/etc/dspm/internal-root-ca.pem`. A certificate from a private CA needs this: a full-chain PEM omits the root by convention, so the certificate file alone doesn't tell `nwxctl cert update` which CA to trust. Without it, `nwxctl cert update` warns `none given; clients that don't trust the issuer will see errors` and rotates anyway, and the services then fail to trust the new certificate. Only a self-signed certificate, or a PFX that carries the chain, can skip this.

3. Confirm the certificate covers the installed hostname. `nwxctl cert update` reads the hostname from `/etc/dspm/installer.yaml` and stops if the certificate's Subject Alternative Names don't cover it. Pass `--hostname` to override the value in that file, or to supply it when the file is missing.

4. Confirm that no automatic issuer is active. `nwxctl cert update` refuses to run while one is, because the issuer would replace the certificate at its next renewal. Check with `nwxctl cert issuer show`, and turn the issuer off with `nwxctl cert issuer set none` if you want to supply the certificate yourself.

If a load balancer, reverse proxy, or split-horizon DNS sits in front of the cluster's ingress, read [If the probe fails behind a reverse proxy](#if-the-probe-fails-behind-a-reverse-proxy) before you start.

## Rotate the Certificate

1. Run a dry run first. It validates the files on the host and changes nothing, so you can run it without cluster access.

   ```bash
   sudo nwxctl cert update \
     --tls-cert /etc/dspm/tls.crt \
     --tls-key /etc/dspm/tls.key \
     --ca-bundle /etc/dspm/internal-root-ca.pem \
     --dry-run
   ```

   Leave out `--ca-bundle` for a self-signed certificate. Fix the certificate or key files if validation fails here—`nwxctl cert update` hasn't written anything yet.

2. Run the rotation.

   :::note
   Restarting the workloads that mount the CA bundle briefly interrupts the web application. A rotation typically finishes in a few minutes; the default `--timeout` gives it up to 30 minutes. Run it during a maintenance window.
   :::

   ```bash
   sudo nwxctl cert update \
     --tls-cert /etc/dspm/tls.crt \
     --tls-key /etc/dspm/tls.key \
     --ca-bundle /etc/dspm/internal-root-ca.pem
   ```

   `nwxctl cert update` validates the certificate and key pair, confirms the certificate covers the hostname, and (with `--ca-bundle`) confirms the certificate chains to the bundle. It then snapshots the certificate the cluster serves to `/etc/dspm/cert-snapshots/<timestamp>/`, applies the new certificate and CA bundle, restarts every workload that mounts the CA bundle, and waits for the ingress. It then probes `<hostname>:443` and exits 0 when the ingress serves the new certificate. Pass `--port` if the ingress uses another port.

   The rotation needs automated sync on for `netwrix`. With sync off, the command saves the snapshot and applies nothing: it prints `root auto-sync is off; run nwxctl component sync netwrix (or nwxctl auto-update on)` and keeps waiting for up to 30 minutes while the ingress still serves the old certificate. Stop it, turn automated sync on with `nwxctl auto-update on`, and run it again. The message ends with `undo with: nwxctl cert rollback --latest`.

3. Confirm the certificate from a client machine. Substitute your installed hostname for `<hostname>`.

   ```bash
   openssl s_client -connect <hostname>:443 -servername <hostname> </dev/null 2>/dev/null \
     | openssl x509 -noout -subject -issuer -dates -fingerprint -sha256
   ```

   The subject, issuer, and dates should match what `nwxctl cert show` reports.

If verification fails, `nwxctl cert update` restores the previous certificate from its snapshot and exits with a non-zero code—unless you passed `--no-rollback`, in which case the new certificate stays in place. See [The `cert update` command](installer-reference.md#the-cert-update-command) in the installer reference for its flags. If the rollback itself fails, see the "Recovering when cert rollback can't restore a snapshot" troubleshooting section under [Check the Result](#check-the-result).

## If the Probe Fails Behind a Reverse Proxy

`nwxctl cert update` verifies the certificate by connecting to `<hostname>:<port>` from the install host. If a load balancer, reverse proxy, or split-horizon DNS sits in front of the cluster's ingress, that verification connects to the intermediary's certificate instead of the one you just installed, and `nwxctl cert update` rolls back a certificate that actually installed correctly. The error message names the expected fingerprint and points you to `--no-rollback`.

In that topology, run with `--no-rollback`, then verify the certificate yourself from a client that reaches the ingress directly, or read it from the Secret:

```bash
sudo nwxctl cert update \
  --tls-cert /etc/dspm/tls.crt \
  --tls-key /etc/dspm/tls.key \
  --ca-bundle /etc/dspm/internal-root-ca.pem \
  --no-rollback

sudo kubectl get secret dspm-tls -n kube-system -o jsonpath='{.data.tls\.crt}' \
  | base64 -d | openssl x509 -noout -fingerprint -sha256
```

If the new certificate turns out to be wrong, roll it back with `nwxctl cert rollback`.

## Roll Back a Certificate

`nwxctl` keeps a snapshot under `/etc/dspm/cert-snapshots/` only when a command changed the certificate. `nwxctl cert update` and `nwxctl cert rollback` keep none when they fail before they write anything, and `nwxctl cert update` keeps none when it restores the previous certificate itself. To restore a previous certificate:

1. List the available snapshots.

   ```bash
   sudo nwxctl cert history
   ```

   The output shows the snapshot, subject, and expiry of each one.

2. Restore one.

   ```bash
   # the most recent snapshot
   sudo nwxctl cert rollback --latest

   # or a specific one
   sudo nwxctl cert rollback --snapshot /etc/dspm/cert-snapshots/<timestamp>
   ```

   `nwxctl cert rollback` restores the CA bundle along with the certificate and key, restarts the workloads that consume them, and verifies the result. See [The `cert rollback` command](installer-reference.md#the-cert-rollback-command) in the installer reference for its flags.

   A rollback that changes nothing keeps no snapshot of the certificate it would have replaced, so `--latest` still names the certificate you meant. A rollback that wrote the certificate but couldn't verify it prints the exact command to try again:

   ```bash
   sudo nwxctl cert rollback --snapshot /etc/dspm/cert-snapshots/<timestamp>
   ```

   Use that command and not `--latest`, because `--latest` then names the certificate the failed rollback replaced.

:::note
Snapshots contain private key material. Access Analyzer writes them with restricted file permissions and never prunes them automatically. Remove ones you no longer need:

```bash
sudo ls -l /etc/dspm/cert-snapshots/
sudo rm -rf /etc/dspm/cert-snapshots/<timestamp>
```
:::

## Check the Result

Confirm the cluster's state directly if an exit code left you unsure what happened. `nwxctl cert show` summarizes the certificate the install uses, and these commands read the underlying objects:

```bash
# the certificate and key the ingress serves
sudo kubectl get secret dspm-tls -n kube-system -o jsonpath='{.data.tls\.crt}' \
  | base64 -d | openssl x509 -noout -subject -dates -fingerprint -sha256

# the CA bundle pods trust
sudo kubectl get configmap ca-bundle -n access-analyzer -o jsonpath='{.data}' | head -c 400

# ArgoCD application health
sudo kubectl get applications -n argocd

# platform-service came up after the restart
sudo kubectl rollout status deploy/platform-service -n access-analyzer
sudo kubectl logs deploy/platform-service -n access-analyzer --tail=50
```

The CA bundle should start with `-----BEGIN CERTIFICATE-----`, every application should show `Synced` and `Healthy`, and the `platform-service` log should show OpenID Connect (OIDC) discovery completing rather than exiting on a certificate error.

<details>
<summary>Troubleshooting: recovering when cert rollback can't restore a snapshot</summary>

If `nwxctl cert rollback` itself can't apply a snapshot, the snapshot directory still holds everything you need to recover manually. A snapshot contains:

| File | Contents |
|---|---|
| `tls.crt` | The previous certificate chain. |
| `tls.key` | The previous private key. |
| `params.json` | The previous `customCaBundle` and `caBundle` Helm parameter values (`caBundle` is already base64-encoded). |
| `meta.yaml` | Timestamp, hostname, leaf certificate fingerprint, and expiry. |
| `secret-ca.json` | The `ca.crt` the `dspm-tls` Secret held beside the certificate, or a record that it held none. Not every snapshot has this file. |

Apply them directly:

```bash
SNAP=/etc/dspm/cert-snapshots/<timestamp>
sudo ls "$SNAP"

# 1. Restore the certificate and key Secret.
sudo kubectl create secret tls dspm-tls -n kube-system \
  --cert="$SNAP/tls.crt" --key="$SNAP/tls.key" \
  --dry-run=client -o yaml | sudo kubectl apply -f -

# 2. Restore the CA bundle parameters on the netwrix application.
#    List the parameters, find the 0-based positions of ingress.customCaBundle
#    and ingress.caBundle, and use them as N and M.
sudo kubectl get application netwrix -n argocd \
  -o jsonpath='{range .spec.source.helm.parameters[*]}{.name}{"\n"}{end}'
CUSTOM=$(sudo jq -r .customCaBundle "$SNAP/params.json")
BUNDLE=$(sudo jq -r .caBundle "$SNAP/params.json")
sudo kubectl patch application netwrix -n argocd --type json \
  -p "[{\"op\":\"replace\",\"path\":\"/spec/source/helm/parameters/N/value\",\"value\":\"$CUSTOM\"},
       {\"op\":\"replace\",\"path\":\"/spec/source/helm/parameters/M/value\",\"value\":\"$BUNDLE\"}]"

# 3. Force a refresh and restart the consumers.
sudo kubectl annotate application netwrix -n argocd argocd.argoproj.io/refresh=hard --overwrite
sudo kubectl rollout restart deploy/platform-service -n access-analyzer
sudo kubectl get applications -n argocd -w
```

</details>
