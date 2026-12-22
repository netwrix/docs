---
title: "FSAA Manual Certificate Configuration"
description: "Create and store the certificates for FSAA scans with manual certificate exchange using FSAACertificateManager.exe in Enterprise Auditor."
sidebar_position: 10
---

# FSAA Manual Certificate Configuration

To create and store the certificates needed to set up FSAA scans using manual certificate exchange,
use the `FSAACertificateManager.exe` tool. The `FSAACertificateManager.exe` tool is located in the
`StealthAUDIT\PrivateAssemblies\FILESYSTEMACCESS\Applet` directory. All commands in the tool are
case-sensitive.

## Create and store the required certificates

:::note
In these steps, you run some commands on the Enterprise Auditor console and others on
the Proxy host. In the provided example commands:
:::


- The Certificate Manager places any files it generates, or that you copy to the Enterprise Auditor
  console, in the
  `%SAInstallDir%\PrivateAssemblies\FILESYSTEMACCESS\Applet\My Certificates` directory. The tool creates this folder
  if it doesn't already exist.
- When you run the tool on the proxy host, it places files into the root of the **FSAA** folder

:::tip
Remember, all commands in the `FSAACertificateManager.exe` tool are case-sensitive.
:::


**Step 1 –** Create a Certificate Authority (CA). The CA is a self-signed certificate that signs
the client and server certificates. On the Enterprise Auditor console, run the
following command:

```
.\FSAACertificateManager.exe -createCertificate -subjectDN CN=FSAA CA NEAConsole.my.domain.com -purpose CertificateAuthority -friendlyName FSAA_CA -outputPath ".\My Certificates" -name MyFSAACA
```

- Replace the Common Name (CN) in this example command (`FSAA CA NEAConsole.my.domain.com`) with a
  unique and descriptive name
- The tool stores the output file at the specified output path `.\My Certificates`

The following message appears when the command completes successfully:

```
Successfully wrote certificate to .\My Certificates\MyFSAACA.pfx
```

**Step 2 –** Create a client certificate using the CA from the previous step. On the Enterprise
Auditor console, run the following command:

```
.\FSAACertificateManager.exe -createCertificate -issuer ".\My Certificates\MyFSAACA.pfx" -subjectDN CN=NEAConsole.my.domain.com -purpose ClientAuth -subjectAlternativeNames NEAConsole -friendlyName FSAA_Client_Auth -outputPath ".\My Certificates" -name MyFSAAClientCert
```

- Replace the CN (`NEAConsole.my.domain.com`) with the fully qualified domain name (FQDN) of your
  Enterprise Auditor console
- Replace the alternate subject name (`NEAConsole`) with the short name for the Enterprise Auditor
  console
- The tool stores the output file at the specified output path `.\My Certificates`

The following message appears when the command completes successfully:

```
Successfully wrote certificate to .\My Certificates\MyFSAAClientCert.pfx
```

**Step 3 –** Store the CA in an FSAA managed certificate store. As the user that runs the Enterprise
Auditor console, run the following command on the Enterprise Auditor console:

```
.\FSAACertificateManager.exe -storeCertificate -certificate ".\My Certificates\MyFSAACA.pfx" -store CertificateAuthority -location CurrentUser
```

The following message appears when the command completes successfully:

```
Successfully added FSAA_CA to CertificateAuthority
```

**Step 4 –** Store the client certificate in an FSAA managed certificates store. As the user that
runs the Enterprise Auditor console, run the following command on the Enterprise Auditor console:

```
.\FSAACertificateManager.exe -storeCertificate -certificate ".\My Certificates\MyFSAAClientCert.pfx" -store Client -location CurrentUser
```

The following message appears when the command completes successfully:

```
Successfully added FSAA_Client_Auth to Client
```

**Step 5 –** Convert the CA from a PFX file to a CER file. On the Enterprise Auditor console, run
the following command:

:::note
This conversion to a CER file is necessary so that the private key of the CA isn't
shared.
:::


```
.\FSAACertificateManager.exe -createCER -certificate ".\My Certificates\MyFSAACA.pfx" -outputPath ".\My Certificates" -name MyFSAACA
```

The following message appears when the command completes successfully:

```
Successfully wrote CER certificate to .\My Certificates\MyFSAACA.cer
```

**Step 6 –** Copy `FSAACertficateManager.exe` and the CA CER file (`.\My Certificates\MyFSAACA.cer`)
to the proxy host that will be running `FSAAAppletServer.exe`. Place both files in the same
directory.

:::note
You will delete these copied files from the destination directory later in Step 12.
:::


**Step 7 –** Generate the server certificate signing request and key on the Proxy host. On the proxy
host, run the following command out of the FSAA folder where the `FSAACertificateManager.exe` was
copied to:

```
.\FSAACertificateManager.exe -createCertificateSigningRequest -subjectDN CN=proxy01.my.domain.com -subjectAlternativeNames Proxy01 -outputPath . -name Proxy01
```

- Replace the CN (`proxy01.my.domain.com`) with the FQDN of the proxy host
- Replace the alternate subject name (`proxy01`) with the short name for the proxy host
- The tool stores the generated certificate signing request and key in the same directory as
  `FSAACertificateManager.exe` on the proxy host

The following message appears when the command completes successfully:

```
Successfully wrote certificate signing request to .\Proxy01.csr
Successfully wrote certificate key to .\Proxy01.key
```

**Step 8 –** Store the CA on the proxy host in an FSAA managed certificate store. As the user that
runs the proxy scanner (`FSAAAppletServer.exe`), run the following command on the proxy host:

```
.\FSAACertificateManager.exe -storeCertificate -certificate .\MyFSAACA.cer -store CertificateAuthority -location CurrentUser
```

The following message appears when the command completes successfully:

```
Successfully added FSAA_CA to CertificateAuthority
```

**Step 9 –** Complete the server certificate signing request on the Enterprise Auditor console. Copy
the CSR file from the proxy host to the **My Certificates** directory on the Enterprise Auditor
console (where the original CA PFX file is located), then run the following command on the
Enterprise Auditor console:

```
.\FSAACertificateManager.exe -completeCertificateSigningRequest -certificateSigningRequest ".\My Certificates\Proxy01.csr" -purpose ServerAuth -issuer ".\My Certificates\MyFSAACA.pfx" -days 365 -outputPath ".\My Certificates" -name Proxy01
```

The following message appears when the command completes successfully:

```
Successfully completed certificate signing request to .\My Certificates\Proxy01.cer
```

**Step 10 –** Store the server certificate on the proxy host in an FSAA managed certificate store.
Copy the Proxy CER file back to the proxy host from the Enterprise Auditor console. Then, as the
user that runs the proxy scanner (`FSAAAppletServer.exe`), run the following command on the proxy
host:

```
.\FSAACertificateManager.exe -storeCertificate -certificate .\Proxy01.cer -key .\Proxy01.key -friendlyName FSAA_Server_Auth -store Server -location CurrentUser
```

The following message appears when the command completes successfully:

```
Successfully added FSAA_Server_Auth to Server
```

**Step 11 –** Repeat Steps 6-10 for each proxy host.

**Step 12 –** Delete all the PFX, CER, and Key files generated or copied in the earlier
steps from the output locations.

You have now stored all the required FSAA certificates in the FSAA managed certificate stores.
Configure the FSAA queries to use the **Manual** certificate exchange option. You can find this
option under Applet Settings in the FSAA Data Collector Wizard. See the
[FSAA: Applet Settings](/docs/accessanalyzer/11.6/admin/datacollector/fsaa/appletsettings/appletsettings.md)
topic for additional information.

For additional information on how to use the `FSAACertificateManager.exe` tool, run the
`.\FSAACertificateManager.exe -help` command.
