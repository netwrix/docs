---
title: "TLS Recommendations"
description: "Enable TLS 1.2 or later, disable older protocols, replace the self-signed web certificate, and verify TLS on Directory Manager servers."
sidebar_position: 70
---

# TLS Recommendations

Directory Manager uses Transport Layer Security (TLS) to encrypt traffic between browsers and the
Directory Manager web applications and services hosted in IIS. This page describes which TLS versions
are supported, which Windows Server and IIS settings control them, and how to prepare the web
certificate.

To secure a Directory Manager server, complete these tasks:

1. Replace the self-signed web certificate with a certificate issued by a certificate authority (CA).
2. Enable TLS 1.2, and TLS 1.3 where the operating system supports it.
3. Disable SSL 3.0, TLS 1.0, and TLS 1.1.
4. Allow Authenticated Encryption with Associated Data (AEAD) cipher suites and disable weak cipher suites.
5. Choose how users reach the site over HTTPS.
6. Verify the configuration.

## How Directory Manager Uses TLS

| Area                                                                   | What uses TLS                                                                                                                         |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Web UI (Admin Center, Client Portal, and Security Token Service (STS)) | HTTPS through IIS, bound to the Directory Manager site                                                                                |
| Directory Manager services                                             | HTTPS calls to the [Data Service](/docs/directorymanager/11.2/admincenter/service/dataservice/overview.md) in IIS (default port 4443) |

Directory Manager doesn't select cipher suites or TLS versions for inbound IIS traffic. The Windows
host sets the TLS version offered to browsers and clients through its Secure Channel (Schannel)
protocol settings.

:::note
Because the TLS version is an operating-system setting, two servers running the same Directory Manager
build can negotiate different TLS versions if their Windows or Schannel settings differ.
:::

## Supported Versions

| Component       | Minimum                             | Recommended                                                     | Notes                                                                                                                    |
| --------------- | ----------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Windows Server  | 2019                                | 2022 or 2025                                                    | TLS 1.3 is supported only on Windows Server 2022 and later. Windows Server 2019 supports TLS 1.2 as its highest version. |
| IIS             | IIS 10.0                            | IIS 10.0 on a supported Windows Server                          | The installer prerequisite check installs the required IIS features.                                                     |
| TLS protocol    | TLS 1.2                             | TLS 1.2 and TLS 1.3 enabled                                     | Disable SSL 3.0, TLS 1.0, and TLS 1.1 on the server.                                                                     |
| .NET runtimes   | Installed by the prerequisite check | Current .NET 10 Desktop Runtime and ASP.NET Core Hosting Bundle | Directory Manager runs on .NET 10, and the installer checks for these runtimes.                                          |
| Windows updates | Current cumulative update           | Current cumulative update                                       | Schannel protocol fixes ship through Windows updates.                                                                    |

:::note
TLS 1.2 is the minimum because TLS 1.0 and TLS 1.1 are deprecated. If your organization follows a
compliance standard, confirm its TLS requirements with your auditor.
:::

## Certificate Recommendations

### Web Certificate

This section covers the certificate for the Directory Manager IIS site. For the certificates used for
LDAP and authentication, see
[SSL Certificate for LDAP/Authentication](/docs/directorymanager/11.2/requirements/sslcertificate.md).

The [Configuration Tool](/docs/directorymanager/11.2/install/configure/configure.md) creates a self-signed certificate for the Directory Manager IIS site:

- Subject: `CN=Imanami_GroupID_Certificate`
- Validity: 365 days
- Key: RSA 2048-bit
- Location: `LocalMachine\My`, bound to the Directory Manager IIS site

:::warning
Browsers and other computers don't trust a self-signed certificate, and it expires after one year.
Replace it with a CA-issued certificate.
:::

To replace the self-signed certificate with a CA-issued certificate:

1. Request a certificate from your CA with these properties:
   - An RSA key of at least 2048 bits, signed with SHA-256. Don't use SHA-1.
   - In the Subject Alternative Name (SAN), every host name used to reach the site: the names that users type, and the server name in the Directory Manager service URLs (by default, the computer name).

   To check the key size and signature algorithm of the issued certificate, run:

   ```powershell
   certutil -dump <certificate file>
   ```
2. Use `certlm.msc` to import the certificate with its private key (for example, a .pfx file) into **Personal** > **Certificates** of the local computer.
3. In IIS Manager, edit the **https** binding of the Directory Manager site and select the new certificate.
4. Record the expiry date, and renew the certificate at least 30 days before it expires.

:::warning
The Configuration Tool creates a new self-signed certificate whenever it finds no valid
`Imanami_GroupID_Certificate`, for example after the certificate expires or is deleted. After you run the
Configuration Tool, check that the **https** binding of the site still uses your certificate.
:::

## Configure Windows Server

### Protocols

:::warning
Test protocol changes in a non-production environment first. A change to Schannel affects every
application on the server.
:::

1. Keep TLS 1.2 enabled. On Windows Server 2022 and later, also keep TLS 1.3 enabled. TLS 1.3 is enabled by default unless a policy disables it.
2. Test your environment, because older clients and integrations can depend on TLS 1.0 or 1.1.
3. Disable SSL 3.0, TLS 1.0, and TLS 1.1. For each protocol, create a key under `HKLM\SYSTEM\CurrentControlSet\Control\SecurityProviders\SCHANNEL\Protocols\<protocol>\Server`, where `<protocol>` is `SSL 3.0`, `TLS 1.0`, or `TLS 1.1`. In each key, set `Enabled` (DWORD) to `0`. For example, to disable TLS 1.0, open PowerShell as an administrator and run:

   ```powershell
   $path = 'HKLM:\SYSTEM\CurrentControlSet\Control\SecurityProviders\SCHANNEL\Protocols\TLS 1.0\Server'
   if (-not (Test-Path $path)) { New-Item -Path $path -Force | Out-Null }
   New-ItemProperty -Path $path -Name Enabled -Value 0 -PropertyType DWord -Force
   ```

   Repeat for `SSL 3.0` and `TLS 1.1`. To apply the change to many servers, deploy these registry values with Group Policy Preferences.
4. Restart the server.
5. After each change, check the Windows System event log for Schannel Event ID 36871. This event can mean
   that an application on the server requested a protocol version that is no longer enabled. If it appears,
   find that application and update it to support TLS 1.2. Re-enable the older protocol only until that update
   is in place. The event doesn't show remote clients that fail to connect, so test older clients and
   integrations directly.
   
### Cipher Suites

**Allow:**

- AEAD cipher suites, such as Advanced Encryption Standard Galois/Counter Mode (AES-GCM), or ChaCha20-Poly1305 where supported.

**Make sure these are disabled:**

- RC4, 3DES, and export-grade cipher suites. The defaults depend on the Windows Server version and on policy, so check each server.

**How to change them:**

- Use the **SSL Cipher Suite Order** Group Policy setting, or the `Enable-TlsCipherSuite` and `Disable-TlsCipherSuite` PowerShell cmdlets. Restart the server after the change.
- Use one method per server, either the **SSL Cipher Suite Order** Group Policy setting or the cmdlets, so that the two configurations don't conflict.
- To find the setting, open **Computer Configuration** > **Administrative Templates** > **Network** > **SSL Configuration Settings**.
- To check which cipher suites are enabled, run `Get-TlsCipherSuite | Format-Table Name` and look for names that contain `RC4`, `3DES`, or `EXPORT`.
- To disable a cipher suite, run `Disable-TlsCipherSuite -Name <suite-name>`, for example `Disable-TlsCipherSuite -Name 'TLS_RSA_WITH_3DES_EDE_CBC_SHA'`.

## Configure HTTPS Access

The Directory Manager applications redirect HTTP requests to HTTPS and send an HTTP Strict Transport
Security (HSTS) header. Whichever option you choose, keep the HTTPS binding of the Directory Manager site.

If the site has an HTTP binding, choose one option:

- **Option A: HTTPS only.** Remove any HTTP binding that users don't need. Users must then type `https` in the address, because nothing redirects them.
- **Option B: Redirect HTTP to HTTPS.** Keep the HTTP binding so the applications can redirect users. Don't enable **Require SSL** in IIS with this option.

:::note
With **Require SSL** enabled, IIS rejects HTTP requests with error 403.4 before the application can
redirect them.
:::

The default HTTPS port is 4443. If 4443 is in use, the Configuration Tool uses another port, or the
port you set under **Advanced Options** in the Configuration Tool. To find the port in use, open
IIS Manager, select the Directory Manager site, and select **Bindings**.

## Verify the Configuration

After you complete the configuration, confirm the following on each Directory Manager server:

- Windows is fully patched. Windows Server 2022 or 2025 is recommended. Windows Server 2019 is supported, but it can't use TLS 1.3.
- TLS 1.2 is enabled. TLS 1.3 is enabled on Windows Server 2022 and later.
- SSL 3.0, TLS 1.0, and TLS 1.1 are disabled, and the System event log has no Schannel Event ID 36871 entries.
- The web certificate is CA-issued, uses SHA-256, and matches the host name. Its expiry date is recorded, and renewal is scheduled.
- You can sign in to the Admin Center and the Client Portal from another computer, with no certificate warning.

To check which TLS versions a server accepts, run the following from a computer that has OpenSSL
installed and can reach the server:

```bash
openssl s_client -connect <host>:<port> -tls1_2
openssl s_client -connect <host>:<port> -tls1_3
openssl s_client -connect <host>:<port> -tls1_1
openssl s_client -connect <host>:<port> -tls1
```

:::note
Replace `<host>` with the host name of the Directory Manager server, and `<port>` with the HTTPS port
of the Directory Manager site. To find the port, see
[Configure HTTPS Access](#configure-https-access).
:::

Expected results:

- `-tls1_2` must complete the handshake.
- `-tls1_3` must complete the handshake on Windows Server 2022 and later. On Windows Server 2019, it fails.
- `-tls1_1` and `-tls1` must fail. If either completes the handshake, that protocol is still enabled.

A completed handshake prints the server certificate and a line such as `Protocol  : TLSv1.2`. 
A failed handshake prints an error, such as handshake failure or a connection reset, and no server certificate. The exact
message varies by OpenSSL version. Press Ctrl+C to close a connection that completes.

:::note
The results depend on the OpenSSL build on the computer you test from:

- Testing `-tls1_3` requires OpenSSL 1.1.1 or later.
- Some OpenSSL builds no longer include the `-tls1` and `-tls1_1` options. If OpenSSL reports that an option is unsupported, use another TLS scanning tool to test that version.

An error about an unsupported option comes from the client, not the server, so it doesn't show whether the server accepts that version.
:::