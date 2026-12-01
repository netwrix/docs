---
description: "Run a scripted, unattended installation of PingCastle Enterprise using MSI properties for licensing, database, authentication, and email."
sidebar_position: 20
sidebar_label: Silent installation
---
# Silent Installation of PingCastle Enterprise

`PingCastleEnterpriseInstaller.exe` supports a fully scripted, unattended installation. Use this for automated deployments, such as installing PingCastle Enterprise from a configuration management tool or a CI/CD pipeline.

:::note
The downloadable file is named `PingCastle-Enterprise-Installer-<version>.exe` on the Netwrix website. The two names refer to the same file — this page uses `PingCastleEnterpriseInstaller.exe` throughout.
:::

## How It Works

`PingCastleEnterpriseInstaller.exe` is a thin wrapper around an embedded Windows Installer (MSI) package. The wrapper requires elevation: running it triggers a UAC prompt, and nothing runs until you accept it. After that, the wrapper:

1. Extracts the embedded MSI to `%ProgramData%\PingCastle\Installer\<version>\`.
2. Runs `msiexec.exe /i` against the extracted MSI, forwarding every command-line argument you passed to the wrapper unchanged.

Because the wrapper forwards its arguments verbatim, `PingCastleEnterpriseInstaller.exe` passes every install option and every logging switch through to `msiexec` as an MSI switch or property. The wrapper also preserves quoting verbatim, so quote any property value that contains spaces exactly as you would for `msiexec` directly.

## Prerequisites

The installer checks for IIS and the ASP.NET 10.0 Hosting Bundle before it begins. For a full list of requirements, see [Requirements](../requirements/index.md).

In `/quiet` mode, the installer runs the prerequisite check but doesn't install missing prerequisites — it fails if any prerequisite is missing. Pass `SKIP_PREREQUISITE_CHECK=1` to bypass that check.

:::warning
The license key and any other secrets you pass as MSI properties appear in plain text in Task Manager and other process command-line auditing tools while the install runs. See [Collecting Support Logs](../troubleshooting/support-logs.md#installer-logs) for how installer logging works.
:::

## Installation Options

Run `PingCastleEnterpriseInstaller.exe` with the same arguments you'd give `msiexec /i`:

```
PingCastleEnterpriseInstaller.exe /quiet /norestart PROPERTY1=value PROPERTY2="value with spaces"
```

The following tables list the switches and MSI properties that control a silent installation, grouped by what they configure.

### Core Install Switches

| Switch/property | Purpose |
|---|---|
| `/quiet` | Runs a fully silent install with no UI. |
| `/passive` | Runs an unattended install that still shows progress UI. |
| `/norestart` | Suppresses any restart the install would otherwise trigger. |
| `SERIALNUMBERPROPERTY="<key>"` | Sets the license key. Required. |
| `CUSTOM_INSTALL_PATH="<dir>"` | Sets a custom install directory. Optional. |
| `SKIP_PREREQUISITE_CHECK=1` | Bypasses the prerequisite validation the wizard normally runs. Optional. The installer skips the IIS and ASP.NET Hosting Bundle checks, but any missing prerequisite still prevents PingCastle Enterprise from running. |

### Database Connection Properties

See [Remote Database Configuration](install.md#remote-database-configuration) for background on connecting to an existing database.

| Property | Purpose | Notes |
|---|---|---|
| `CONNECTIONSTRINGWAY` | `AUTO` \| `MANUAL` | Default `AUTO`. `AUTO` builds a connection string from the other properties in this table; `MANUAL` uses `CONNECTIONSTRINGPROPERTY` as-is. |
| `DB_SERVER_TYPE` | `LOCAL` \| `REMOTE` | Default `LOCAL`. `LOCAL` uses SQL Express on the local server (`.\SQLExpress`). `REMOTE` uses `DATABASE_SERVER` as the SQL host, along with `SQL_AUTH_TYPE` and any SQL authentication credentials it requires. |
| `DATABASE_SERVER` | SQL Server instance (`AUTO` mode) | The installer uses this to build the connection string. Required when `DB_SERVER_TYPE=REMOTE`. |
| `SQL_AUTH_TYPE` | `WINDOWS` \| `SQL` | Default `WINDOWS`. `SQL` requires `SQL_USERNAME`/`SQL_PASSWORD`. |
| `SQL_USERNAME` / `SQL_PASSWORD` | SQL authentication credentials | Required when `SQL_AUTH_TYPE=SQL`. |
| `USE_ENCRYPTION` | Appends `Encrypt=True;` to the connection string | Pass `USE_ENCRYPTION=1` to append `Encrypt=True;`. Omit the property to append `Encrypt=False;`. |
| `TRUST_SERVER_CERTIFICATE` | Appends `TrustServerCertificate=True;` to the connection string | Pass `TRUST_SERVER_CERTIFICATE=1` to append `TrustServerCertificate=True;`. Omit the property to append `TrustServerCertificate=False;`. |
| `CONNECTIONSTRINGPROPERTY` | Full manual connection string | Required when `CONNECTIONSTRINGWAY=MANUAL`. |

### Authentication

Enable one or more authentication providers by setting the corresponding `AUTH_*` property to `1`. See [Authentication](../configuration/settings/authentication.md#authentication) for background on each method.

| Authentication method | Enable with | Property details |
|---|---|---|
| Windows Authentication | `AUTH_WINDOWS=1` | [Windows Authentication Properties](#windows-authentication-properties) |
| SAML | `AUTH_SAML=1` | [SAML Properties](#saml-properties) |
| OpenID Connect | `AUTH_OIDC=1` | [OpenID Connect Properties](#openid-connect-properties) |

:::note
You can enable multiple authentication methods at the same time by setting more than one `AUTH_*` property.
:::

#### Windows Authentication Properties

| Property | Purpose | Notes |
|---|---|---|
| `WINDOWSGROUP` | SID of the Windows group granted general access | Default `S-1-1-0` (`Everyone`). Optional. |
| `WINDOWSGROUPADMIN` | SID of the Windows group granted admin access | No default. Set this explicitly to grant admin rights to a specific group. Optional. |

#### SAML Properties

| Property | Purpose | Notes |
|---|---|---|
| `SAML_ALLOWED_ISSUER` | Expected issuer/entity ID from the identity provider | Required. |
| `SAML_SSO_URL` | Identity provider single sign-on URL | Required. Must be a valid `http`/`https` URL. |
| `SAML_ISSUER` | This service provider's issuer/entity ID | Optional. |
| `SAML_DISPLAY_NAME` | Label that appears on the sign-in page | Optional. |
| `SAML_METADATA_URL` | Identity provider metadata URL | Alternative to manual issuer/single sign-on URL entry. Optional. |
| `SAML_CERTIFICATE_PATH` | Path to the identity provider's signing certificate | Optional. If you supply one, the installer verifies the file exists. |

#### OpenID Connect Properties

See [OpenID Connect](../configuration/settings/authentication.md#openid-connect) for background.

| Property | Purpose | Notes |
|---|---|---|
| `OIDC_AUTHORITY` | OpenID Connect authority/issuer URL | Required. Must be a valid absolute `http`/`https` URL. |
| `OIDC_CLIENT_ID` | Application (client) ID registered with the identity provider | Required. |
| `OIDC_CLIENT_SECRET` | Application client secret | The installer doesn't echo this in the UI and masks it in the verbose log. Optional. |
| `OIDC_DISPLAY_NAME` | Label that appears for this provider on the sign-in page | Optional. Defaults to `Entra ID` if you omit it. |
| `OIDC_GROUP_ID` | Group claim/ID used for role mapping | Optional. |

### IIS Application Pool Identity Properties

| Property | Purpose | Notes |
|---|---|---|
| `APPPOOL_IDENTITY_TYPE` | `APPPOOL_IDENTITY` \| `LOCAL_SYSTEM` \| `CUSTOM` | Default `APPPOOL_IDENTITY` (recommended). `APPPOOL_IDENTITY` runs the IIS application pool under the built-in virtual app pool identity (`IIS AppPool\<poolname>`); no credentials needed. `LOCAL_SYSTEM` runs it under the Local System account. `CUSTOM` runs it under an explicit domain or service account and requires `APPPOOL_USERNAME`/`APPPOOL_PASSWORD`. |
| `APPPOOL_USERNAME` | Custom account to run the app pool as | Required when `APPPOOL_IDENTITY_TYPE=CUSTOM`. |
| `APPPOOL_PASSWORD` | Password for `APPPOOL_USERNAME` | Required when `APPPOOL_IDENTITY_TYPE=CUSTOM`, unless `APPPOOL_USERNAME` ends in `$` (a group Managed Service Account (gMSA)), which doesn't need a password. |

### Scheduler Service Account Properties

| Property | Purpose | Notes |
|---|---|---|
| `SCHEDULER_ACCOUNT_CHOICE` | `SAME_AS_APPPOOL` \| `CUSTOM` | Selects which account the Scheduler Windows service logs on as. |
| `SCHEDULER_SERVICE_ACCOUNT` | Resolved service account | Default `LocalSystem`. The installer sets this to the app pool's account automatically when `SCHEDULER_ACCOUNT_CHOICE=SAME_AS_APPPOOL`. Optional. |
| `SCHEDULER_USERNAME` / `SCHEDULER_PASSWORD` | Custom account credentials | Required when `SCHEDULER_ACCOUNT_CHOICE=CUSTOM`. |
| `SCHEDULER_ADD_TO_LOCAL_ADMINS` | Adds the scheduler account to local Administrators | Optional. |
| `SCHEDULER_API_KEY` | API key the Scheduler service uses to call the Enterprise API | The installer generates one if you don't supply it. Optional. |

### CloudAPI Properties

The CloudAPI component has its own database and secrets, separate from the main Enterprise application. You don't typically set these on a fresh install.

| Property | Purpose | Notes |
|---|---|---|
| `CLOUDAPI_CONNECTIONSTRINGPROPERTY` | CloudAPI's own database connection string | If `CONNECTIONSTRINGWAY` is `AUTO`, the installer derives this from `DATABASE_SERVER`, `SQL_AUTH_TYPE`, and the other database properties when you leave it empty. If `CONNECTIONSTRINGWAY` is `MANUAL`, you must pass this property explicitly. |
| `CLOUDAPI_MICROSERVICE_API_KEY` | API key for calls to the CloudAPI microservice | The installer generates one if you leave it empty. Optional. |
| `CLOUDAPI_HMAC_KEY` | HMAC signing key for CloudAPI requests | The installer generates one if you leave it empty. Optional. |
| `CLOUDAPI_ENCRYPTION_KEY` | Encryption key for CloudAPI stored data | The installer generates one if you leave it empty. Optional. |

### Email and Notification Properties

Set `EMAIL_PROVIDER` to `None`, `SMTP`, or `Graph` (default `SMTP`). See [Email](../configuration/settings/email.md#email) for background.

Common to both `SMTP` and `Graph`:

| Property | Purpose | Notes |
|---|---|---|
| `EMAIL_PROVIDER` | `None` \| `SMTP` \| `Graph` | Default `SMTP`. |
| `EMAILFROM` | From address for outgoing email | Required for `SMTP`/`Graph`. The installer validates this as a well-formed email address. |
| `FULLHTTPFQDN` | URL of the PingCastle instance that appears in email bodies | The installer validates this as a well-formed URI. Optional. |

**`EMAIL_PROVIDER=SMTP`:**

| Property | Purpose | Notes |
|---|---|---|
| `SMTPSERVER` | SMTP host | Required. |
| `SMTPPORT` | SMTP port | Default `25`. Must parse as an integer. Optional. |
| `SMTPLOGIN` | SMTP authentication username | Optional. |
| `SMTPPASSWORD` | SMTP authentication password | Optional. |

**`EMAIL_PROVIDER=Graph`** (send mail through Microsoft Graph):

| Property | Purpose | Notes |
|---|---|---|
| `EMAIL_TENANT_ID` | Entra ID tenant ID | Required. |
| `EMAIL_CLIENT_ID` | App registration client ID | Required. |
| `GRAPH_AUTH_METHOD` | `ClientSecret` \| `Certificate` | Default `ClientSecret`. |
| `GRAPH_CLIENT_SECRET` | Client secret | Required when `GRAPH_AUTH_METHOD=ClientSecret`. |
| `GRAPH_CERT_MODE` | `File` \| `Store` | Applies only when `GRAPH_AUTH_METHOD=Certificate`. Default `File`. |
| `GRAPH_CERT_PATH` | Path to certificate file | Required when `GRAPH_CERT_MODE=File`. |
| `GRAPH_CERT_PASSWORD` | Certificate file password | Optional. |
| `GRAPH_CERT_STORE_LOCATION` | `CurrentUser` \| `LocalMachine` | Applies only when `GRAPH_CERT_MODE=Store`. Default `CurrentUser`. |
| `GRAPH_CERT_STORE_NAME` | Certificate store name | Required when `GRAPH_CERT_MODE=Store`. Default `Personal`. |
| `GRAPH_CERT_THUMBPRINT` | Certificate thumbprint | Required when `GRAPH_CERT_MODE=Store`. |

### SSL and HTTPS Properties

See [Configuring HTTPS](https-setup.md#configuring-https) for background.

| Property | Purpose | Notes |
|---|---|---|
| `SSL_ENABLED` | Default `1` (HTTPS enabled). Pass `SSL_ENABLED=0` to stay HTTP-only. | Optional. |
| `SSL_PORT` | HTTPS port for the IIS binding | Default `443`. Must be an integer from `1`–`65535`. Optional. |
| `SSL_CERT_TYPE` | `SELFSIGNED` \| `EXISTING` \| `STORE` | Default `SELFSIGNED` (installer generates a self-signed certificate). |
| `SSL_CERT_PATH` | Path to a `.pfx`/certificate file | Required when `SSL_CERT_TYPE=EXISTING`. |
| `SSL_CERT_PASSWORD` | Password for the certificate file | Optional. |
| `SSL_CERT_THUMBPRINT` | Thumbprint of a certificate already in the Windows certificate store | Required when `SSL_CERT_TYPE=STORE`. |
| `SSL_FORCE_REBIND` | Forces the installer to reconfigure the IIS binding even if it hasn't changed | Optional. Applies mainly to upgrade scenarios. |

## Example Installations

Each example is a PowerShell snippet. Edit the variables at the top, then paste the whole block into a PowerShell session running as Administrator.

### Basic Installation

The minimum needed to install: a license key. The installer keeps every other default: it creates the database locally, generates a self-signed certificate, and enables no authentication provider besides local login.

```powershell
$installer = "C:\Temp\PingCastle-Enterprise-Installer-4.0.exe"
$licenseKey = "<your-license-key>"

& $installer /quiet /norestart SERIALNUMBERPROPERTY="$licenseKey"
```

### Secure Installation

Adds HTTPS using a certificate that's already in the Windows certificate store, which you identify by its thumbprint.

```powershell
$installer = "C:\Temp\PingCastle-Enterprise-Installer-4.0.exe"
$licenseKey = "<your-license-key>"
$sslThumbprint = "<40-character-certificate-thumbprint>"
$fqdn = "https://pingcastle.example.com"

& $installer /quiet /norestart `
  SERIALNUMBERPROPERTY="$licenseKey" `
  SSL_ENABLED=1 `
  SSL_CERT_TYPE=STORE `
  SSL_CERT_THUMBPRINT="$sslThumbprint" `
  FULLHTTPFQDN="$fqdn"
```

### Connect to an Existing Database

Uses a manual connection string to connect to a database you've already provisioned, instead of letting the installer create one.

```powershell
$installer = "C:\Temp\PingCastle-Enterprise-Installer-4.0.exe"
$licenseKey = "<your-license-key>"
$connectionString = "Server=sql01;Database=PingCastleEnterprise;User Id=svc_pc;Password=<pwd>;MultipleActiveResultSets=True;Encrypt=True;TrustServerCertificate=True;"
$cloudApiConnectionString = "Server=sql01;Database=PingCastleCloudAPI;User Id=svc_pc;Password=<pwd>;MultipleActiveResultSets=True;Encrypt=True;TrustServerCertificate=True;"

& $installer /quiet /norestart `
  SERIALNUMBERPROPERTY="$licenseKey" `
  CONNECTIONSTRINGWAY=MANUAL `
  CONNECTIONSTRINGPROPERTY="$connectionString" `
  CLOUDAPI_CONNECTIONSTRINGPROPERTY="$cloudApiConnectionString"
```

### Full Configuration

Combines a license, HTTPS, Windows Authentication, and SMTP email settings in a single install.

```powershell
$installer = "C:\Temp\PingCastle-Enterprise-Installer-4.0.exe"
$licenseKey = "<your-license-key>"
$sslThumbprint = "<40-character-certificate-thumbprint>"
$fqdn = "https://pingcastle.example.com"
$windowsAdminGroupSid = "<admin-group-sid>"
$smtpServer = "smtp.example.com"
$smtpFrom = "pingcastle@example.com"

& $installer /quiet /norestart `
  SERIALNUMBERPROPERTY="$licenseKey" `
  SSL_ENABLED=1 `
  SSL_CERT_TYPE=STORE `
  SSL_CERT_THUMBPRINT="$sslThumbprint" `
  FULLHTTPFQDN="$fqdn" `
  AUTH_WINDOWS=1 `
  WINDOWSGROUPADMIN="$windowsAdminGroupSid" `
  EMAIL_PROVIDER=SMTP `
  EMAILFROM="$smtpFrom" `
  SMTPSERVER="$smtpServer" `
  SMTPPORT=587
```

## Verifying the Installation

After a silent install finishes, check the exit code:

- `0` — the install succeeded.
- `3010` — the install succeeded, but a restart is pending. This code is expected when `/norestart` suppresses a prerequisite-install restart, such as after the ASP.NET Hosting Bundle.
- Any other code — the install failed. See the verbose install log for the cause. If you didn't capture a log, re-run the install with `/l*v "C:\Temp\PingCastleEnterprise_install.log"`.

After a successful install, open `https://<server>` in a browser to confirm the web portal responds. See [Getting Started](../getting-started/architecture.md) for the first steps after installation.

:::tip
See [Collecting Support Logs](../troubleshooting/support-logs.md#installer-logs) for how to capture a verbose install log if a silent installation fails.
:::
