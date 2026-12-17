---
title: "Gateway settings reference"
description: "Look up the keys in the Remote Access Gateway appsettings.json file, their defaults, and which ones you can change."
sidebar_position: 30
---

# Gateway settings reference

The Remote Access Gateway reads its settings from JSON files on the gateway server. This page lists each key, its default value, and what it controls.

## Locate the settings file

The gateway settings are in the following folder on the gateway server:

```text
C:\ProgramData\Stealthbits\PAM\RagGateway
```

The gateway loads the following settings files in this order. A later file overrides an earlier one.

| File | Purpose |
| --- | --- |
| `appsettings.default.json` | The shipped defaults. Don't edit it. |
| `appsettings.json` | The settings that `Configure-Gateway.ps1` writes. |
| `appsettings.user.json` | Optional overrides. The gateway creates the file with a `RestService` block (`Url` and `InsecureSkipVerify`) when it is missing. |
| `appsettings.log.json` | Installed with the gateway. It holds the log settings under `Serilog` and sets `InsecureSkipVerify`. See [Log level](#log-level) and [Skip certificate validation for Privilege Secure](#skip-certificate-validation-for-privilege-secure). |
| `appsettings.svc.json` | The service identity, `ServiceInfo`, with `ScmName` and `RegisteredServiceType`. |
| Command-line flags | Flags passed to the gateway on the command line. They override every file. |

Make your changes in `appsettings.json`, except where a section on this page names another file.

`Configure-Gateway.ps1` sets `NPS.Uri`, `Guacd.Hostname`, `Guacd.ServerThumbprint`, and `Guacd.InsecureSkipVerify` for you. Until the script writes the file, the gateway runs on the defaults, and `Guacd.ServerThumbprint` reads "Guacd:ServerThumbprint not set!". For the install order, see [Install the gateway and guacd](/docs/privilegesecure/26.12/remote-access-gateway/install/install-gateway.md).

:::note
Keep a copy of `appsettings.json` before you change it.
:::

The gateway reads most settings once, when it starts. After you change a setting, recycle the gateway application pool so that it takes effect:

```powershell
Restart-WebAppPool -Name NPSGatewayAppPool
```

`AllowedLoginMethods` is the exception. The gateway reads it again on each sign-in request, so a saved change applies without a recycle.

## Settings

| Key | Default | Description |
| --- | --- | --- |
| `Uri` | `https://*:6550` | The address and port the gateway listens on. |
| `Cors.AllowOrigins` | `[]` | The origins that the gateway allows for cross-origin requests. |
| `NPS.Uri` | `https://localhost:6500` | The Netwrix Privilege Secure for Access Management (Privilege Secure) web service the gateway forwards requests to. `Configure-Gateway.ps1 -NPSHost` sets this value. Use the form `https://<nps-server>:6500`. |
| `Guacd.Hostname` | `localhost` | The host name or IP address of the guacd server. `Configure-Gateway.ps1 -NPSGuacdHost` sets this value. |
| `Guacd.Port` | `4822` | The port guacd listens on. |
| `Guacd.ServerThumbprint` | `Guacd:ServerThumbprint not set!` | The thumbprint of the guacd certificate. The gateway accepts only a guacd certificate with this thumbprint. `Configure-Gateway.ps1` sets this value. |
| `Guacd.InsecureSkipVerify` | `false` | When `true`, the gateway connects to guacd without TLS. Keep it `false`. |
| `Client.DefaultArguments` | Per protocol | The default connection arguments the gateway passes to guacd for each protocol, such as the default port and the display size. |
| `Client.UnencryptedArguments` | Per protocol | The arguments the browser may pass outside the encrypted token, such as `width`, `height`, and `dpi`. |
| `AllowedLoginMethods` | `0` | The sign-in methods the portal offers. See [Configure sign-in for the Remote Access Gateway portal](/docs/privilegesecure/26.12/remote-access-gateway/configuration/authentication.md). |

In the table, `Section.Key` means a nested JSON key. For example, `NPS.Uri` is `"NPS": { "Uri": ... }`.

The default `Client.UnencryptedArguments` are `width`, `height`, `dpi`, and `server-layout` for `rdp`, `width`, `height`, and `dpi` for `vnc`, and `color-scheme`, `font-name`, `font-size`, `width`, `height`, and `dpi` for `ssh` and `telnet`.

### Gateway address

The gateway listens on port 6550. The portal connects to the gateway on this port. The installer binds the **NPS Gateway Web Service** site in Internet Information Services (IIS) to it.

Don't change the port. The gateway runs inside IIS, so the IIS binding of the **NPS Gateway Web Service** site decides the port, not `Uri`. The portal's nginx upstream expects port 6550.

### Connection to Privilege Secure

`NPS.Uri` must point to the web service address that the gateway server can reach and whose certificate the gateway server trusts. The gateway forwards only a fixed list of Privilege Secure API calls from the portal.

### Connection to guacd

The gateway connects to guacd on `Guacd.Hostname` and `Guacd.Port` over TLS. The gateway trusts the guacd certificate only when its thumbprint equals `Guacd.ServerThumbprint`. If you regenerate the guacd certificate, run `Configure-Gateway.ps1` again so the thumbprint matches. See [Portal and gateway certificates](/docs/privilegesecure/26.12/remote-access-gateway/configuration/certificates.md).

:::warning
Keep `Guacd.InsecureSkipVerify` set to `false`. When it is `true`, the gateway sends session traffic to guacd without TLS, and it logs a warning.
:::

In the default networking mode, Windows Subsystem for Linux 2 (WSL 2) runs behind network address translation (NAT). The address of the WSL instance can change when WSL or the server restarts. After a restart, run `wsl hostname -I` on the gateway server. If the address changed, run `Configure-Gateway.ps1 -NPSGuacdHost <new address> -NPSHost <Privilege Secure URL>`. Then recycle the `NPSGatewayAppPool` application pool so the gateway reads the new value. The script also resets `NPS.Uri`, `Guacd.ServerThumbprint`, and `Guacd.InsecureSkipVerify`.

### Skip certificate validation for Privilege Secure

The root-level `InsecureSkipVerify` key controls whether the gateway validates the Privilege Secure certificate when it forwards requests to `NPS.Uri`. The key is at the root of the file, not under `NPS`. It isn't in `appsettings.default.json`, and the shipped `appsettings.log.json` sets it to `true`. Because `appsettings.log.json` loads after `appsettings.json`, a value in `appsettings.json` doesn't override it.

When the key is `true`, the gateway doesn't validate the Privilege Secure certificate. To make the gateway validate it, set the key to `false` in `appsettings.log.json`, and then recycle the gateway application pool.

The `-I` flag on the command line also turns off validation. When you pass `-I`, the gateway sets `InsecureSkipVerify` to `true` in memory. The flag overrides every settings file, including `appsettings.log.json`.

:::warning
When `InsecureSkipVerify` is `true`, the gateway accepts any certificate from the server it forwards to. The shipped value of `true` is for initial setup. Set it to `false` for production. Ensure that the gateway server trusts the certificate on `https://<nps-server>:6500`, for example by importing the root certificate authority (CA) certificate on the gateway server.
:::

### Default connection arguments

`Client.DefaultArguments` holds the arguments the gateway uses when the browser doesn't supply them. The shipped defaults are:

| Protocol | Defaults |
| --- | --- |
| RDP | `args=connect`, `port=3389`, `width=1024`, `height=768`, `dpi=96`, `security=any`, `ignore-cert=true` |
| VNC | `args=connect`, `port=5900`, `width=1024`, `height=768`, `dpi=96`, `version=1.5.0` |
| SSH | `args=connect`, `port=22`, `width=1024`, `height=768`, `dpi=96`, `version=1.5.0` |
| Telnet | `args=connect`, `port=23`, `width=1024`, `height=768`, `dpi=96`, `version=1.5.0` |

For the arguments listed in `Client.UnencryptedArguments`, a non-empty value from the browser request overrides the value from the connection token. A value from the token overrides a default. To change the default display size, change `width` and `height`. The browser normally sends its own `width` and `height`, so these defaults apply only when it doesn't. Leave the other values unchanged unless Netwrix Support asks you to change them. The RDP default `ignore-cert=true` tells guacd to accept the certificate of the target without validating it.

### Set the RDP keyboard layout

guacd turns the keys that a user types into key codes for the keyboard layout of the target server. When no layout is set, guacd assumes the English (United States) layout, `en-us-qwerty`. On a target with another layout, some characters arrive wrong. For example, on a German Windows server, `@` typed with `AltGr+Q` arrives as `"`.

To set one layout for every RDP session through this gateway, add `server-layout` to the RDP defaults:

1. On the gateway server, open `C:\ProgramData\Stealthbits\PAM\RagGateway\appsettings.json` in a text editor.
2. Add `server-layout` under `Client.DefaultArguments.rdp`, with the layout name of your targets:

   ```json
   "Client": {
     "DefaultArguments": {
       "rdp": {
         "server-layout": "de-de-qwertz"
       }
     }
   }
   ```

3. Save the file, and recycle the gateway application pool:

   ```powershell
   Restart-WebAppPool -Name NPSGatewayAppPool
   ```

4. Open a new RDP session through the portal, and enter a character that needs the layout, such as `@` on a German target. The character appears as typed.

Common layout names are `de-de-qwertz` (German), `de-ch-qwertz` (Swiss German), `fr-fr-azerty` (French), and `en-gb-qwerty` (UK English). For the full list, see the `server-layout` parameter in the Apache Guacamole manual.

Write the layout name in lowercase. guacd matches layout names exactly, and if it doesn't know a name, it falls back to its own default layout.

`server-layout` is also in the default RDP `Client.UnencryptedArguments`, so a request can set the layout for one session, which overrides the default. The gateway accepts a per-session value only in the form of a layout name, such as `de-de-qwertz`, or the value `failsafe`, and converts it to lowercase. It ignores a value with another form, such as `de-de-qwertz;x`, and keeps the default.

{/* TODO verify: whether the portal offers users a way to choose the keyboard layout for a single session, or whether only the gateway default applies. */}

### Set the RDP security mode

The `security` argument selects the security protocol for the RDP connection that guacd opens. In a gateway deployment, guacd connects to the Privilege Secure proxy, and the proxy then connects to the target. The proxy handles Network Level Authentication (NLA) with the target. See [Network Level Authentication for RDP](/docs/privilegesecure/26.12/requirements/target-environments.md#network-level-authentication-for-rdp).

The default is `any`, which selects the security mode that both sides support. Leave it at `any` unless Netwrix Support asks you to change it. The Apache Guacamole manual lists these values:

| Value | Meaning |
| --- | --- |
| `any` | Select the mode automatically from the protocols that the client and the server support. This is the default. |
| `nla` | Use NLA. Credentials are required in advance, and authentication happens before the session starts. |
| `nla-ext` | Use NLA and also require the server to send an "Early User Authorization Result". |
| `tls` | Use RDP authentication and encryption over TLS. |
| `vmconnect` | Use only the protocols that Hyper-V VMConnect supports. |
| `rdp` | Use the legacy RDP encryption. Newer Windows versions disable it. |

To change the value, add `security` under `Client.DefaultArguments.rdp` in `appsettings.json`, and recycle the gateway application pool as in [Set the RDP keyboard layout](#set-the-rdp-keyboard-layout).

{/* TODO verify: that each value works for the connection from guacd to the Privilege Secure proxy, and which values Netwrix supports. */}

### Correct the colors in RDP sessions

guacd 1.6.0 can draw RDP sessions with the red and blue color channels swapped. To correct this, the browser applies a color filter to RDP sessions. The application server setting `Client:ColorChannelSwap` turns the filter on or off. It's `true` by default.

Turn the filter off only if RDP sessions show swapped colors while the filter is on, for example red and blue swapped on a guacd version other than 1.6.0. First confirm the guacd version. See [Match the guacd version](/docs/privilegesecure/26.12/remote-access-gateway/install/upgrade.md#match-the-guacd-version).

The setting is on the Privilege Secure application server, not on the gateway server:

1. On the application server, open `C:\ProgramData\Stealthbits\PAM\WebService\appsettings.json` in a text editor.
2. Add or change the `Client` section:

   ```json
   "Client": {
     "ColorChannelSwap": false
   }
   ```

3. Save the file, and recycle the `SbPAMAppPool` application pool.
4. Sign out of the portal, and sign in again. The setting reaches the browser in its sign-in token.
5. Open a new RDP session, and check that the colors look right.

To turn the filter on again, set `ColorChannelSwap` to `true`. The filter applies only to RDP sessions, not to SSH, VNC, or Telnet sessions.

{/* TODO verify: whether the setting also applies to RDP sessions that open in the browser from the Privilege Secure console, and that SbPAMAppPool is the pool to recycle. */}

## Log level

The gateway takes its log level from `Serilog.MinimumLevel.Default` in `appsettings.log.json`. The default is `Information`. The values are `Verbose`, `Debug`, `Information`, `Warning`, `Error`, and `Fatal`. Don't use a level below `Information` in production, because the log then includes sensitive information. After you change the level, recycle the gateway application pool.

## Find the gateway log

The gateway writes to `PAM-RagGateway*.log` in `C:\ProgramData\Stealthbits\PAM\Log`. The file stays empty until the gateway handles its first request. For more log locations, see [Troubleshoot the Remote Access Gateway](/docs/privilegesecure/26.12/remote-access-gateway/troubleshooting.md).
